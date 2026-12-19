\set ON_ERROR_STOP on
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SET LOCAL timezone = 'UTC';
\if :{?history_timeout_ms}
SET LOCAL statement_timeout TO :'history_timeout_ms';
\else
SET LOCAL statement_timeout='5s';
\endif
SET LOCAL lock_timeout='150ms';
\if :{?lookback_days}
\else
\set lookback_days 0
\endif
WITH matching_races AS MATERIALIZED (
  SELECT rr.race_id FROM race_runners rr
    WHERE :'purpose'='history' AND rr.source='sporting_life'
      AND rr.horse_id=ANY(string_to_array(:'horses', ',')::uuid[])
  UNION
  SELECT rr.race_id FROM trainers t JOIN race_runners rr ON rr.trainer_id=t.id AND rr.source=t.source
    WHERE :'purpose'='history' AND t.source='sporting_life'
      AND t.source_id=ANY(string_to_array(:'trainers', ','))
  UNION
  SELECT rr.race_id FROM jockeys j JOIN race_runners rr ON rr.jockey_id=j.id AND rr.source=j.source
    WHERE :'purpose'='history' AND j.source='sporting_life'
      AND j.source_id=ANY(string_to_array(:'jockeys', ','))
), scoped_races AS MATERIALIZED (
  SELECT r.* FROM races r
  WHERE r.source='sporting_life' AND r.race_datetime < :'cutoff'::timestamptz
    AND ((:'purpose'='settlement' AND r.id=ANY(string_to_array(:'race_ids', ',')::uuid[]))
      OR (:'purpose'='history' AND r.race_date < :'target_date'::date
        AND (:'lookback_days'::integer=0 OR r.race_date >= :'target_date'::date - :'lookback_days'::integer)
        AND r.id IN (SELECT race_id FROM matching_races)))
)
SELECT json_build_object('source','Sporting Life full-result-next-data','fetchedAt',result.fetched_at,'result',json_build_object(
  'id', r.id, 'source', r.source_id, 'date', r.race_date, 'off', r.race_datetime,
  'course', c.display_name, 'country', c.country, 'name', r.race_name, 'type', r.race_type, 'code', r.race_type_code,
  'class', parts.summary #>> '{race_class}', 'yards', r.distance_yards, 'going', parts.summary #>> '{going}', 'declared', r.declared_runner_count,
  'actual', r.actual_runner_count,
  'resultId', parts.summary #>> '{race_summary_reference,id}',
  'stage', parts.summary #>> '{race_stage}',
  'surface', parts.summary #>> '{course_surface,surface}',
  'handicap', parts.summary #>> '{has_handicap}',
  'starterCount', parts.summary #>> '{ride_count}',
  'resultRides', details.result_rides,
  'runners', coalesce((SELECT json_agg(json_build_array(
    rr.id, rr.source_id, rr.horse_id, h.source_id, rr.trainer_id, rr.jockey_id, rr.finishing_position,
    rr.result_status, rr.outcome_code, rr.official_rating, rr.topspeed_rating, rr.racing_post_rating,
    rr.starting_price_decimal, rr.weight_carried_lbs, rr.horse_age
  ) ORDER BY rr.id) FROM race_runners rr JOIN horses h ON h.id=rr.horse_id
    WHERE rr.race_id=r.id AND rr.source='sporting_life'), '[]'::json)
)
, 'participants', details.participants, 'comments', details.comments)
FROM scoped_races r JOIN courses c ON c.id=r.course_id
CROSS JOIN LATERAL (
  SELECT payload #> '{props,pageProps,race}' AS body, fetched_at FROM source_imports
  WHERE source=r.source AND source_id=r.source_id AND source_type='full-result-next-data'
    AND fetched_at BETWEEN r.race_datetime AND :'cutoff'::timestamptz
  LIMIT 1
) result
CROSS JOIN LATERAL (
  SELECT result.body->'race_summary' AS summary, result.body->'rides' AS rides
  -- Reuse the projected JSON instead of expanding its extraction at every reference.
  OFFSET 0
) parts
CROSS JOIN LATERAL (
  SELECT json_agg(json_build_array(
      ride #>> '{ride_reference,id}', ride #>> '{horse,horse_reference,id}', ride->>'finish_position', ride->>'ride_status',
      coalesce(ride #>> '{casualty,type}', ride #>> '{casualty,short_name}', ride #>> '{casualty,name}', ride #>> '{casualty,reason}'),
      ride #>> '{betting,current_odds}'
    ) ORDER BY ride #>> '{ride_reference,id}') AS result_rides,
    jsonb_object_agg(rr.id,jsonb_build_object(
      'trainer',ride #>> '{trainer,business_reference,id}',
      'jockey',ride #>> '{jockey,person_reference,id}') ORDER BY ordinal) FILTER (WHERE rr.id IS NOT NULL) AS participants,
    jsonb_object_agg(rr.id,coalesce(ride->>'comment',ride->>'runner_comment') ORDER BY ordinal)
      FILTER (WHERE rr.id IS NOT NULL) AS comments
  FROM jsonb_array_elements(CASE WHEN jsonb_typeof(parts.rides)='array' THEN parts.rides ELSE '[]'::jsonb END) WITH ORDINALITY AS raw(ride,ordinal)
  LEFT JOIN race_runners rr ON rr.race_id=r.id AND rr.source=r.source AND rr.source_id=ride #>> '{ride_reference,id}'
) details
WHERE :'purpose'='settlement' OR parts.summary->>'race_stage' IN ('WEIGHEDIN','OFFICIAL','COMPLETED')
ORDER BY r.race_date,r.race_datetime,r.id;
COMMIT;
