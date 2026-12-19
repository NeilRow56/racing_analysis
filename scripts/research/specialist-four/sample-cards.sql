\set ON_ERROR_STOP on
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SET LOCAL statement_timeout='5s';
SET LOCAL lock_timeout='150ms';
SET LOCAL timezone='Europe/London';
SELECT transaction_timestamp() AS cutoff \gset
WITH cards AS (
 SELECT r.id, r.source_id, r.race_date, r.race_datetime, c.display_name AS course, c.country, si.fetched_at, si.source_type,
   encode(sha256(convert_to(si.payload::text, 'UTF8')), 'hex') AS body_sha256,
   si.payload #> '{props,pageProps,race,race_summary}' AS summary,
   si.payload #> '{props,pageProps,race,rides}' AS rides
 FROM races r JOIN courses c ON c.id=r.course_id
 JOIN source_imports si ON si.source=r.source AND si.source_id=r.source_id AND si.source_type='racecard-next-data'
 WHERE r.source='sporting_life' AND r.race_date BETWEEN CAST(:'cutoff' AS timestamptz)::date-5 AND CAST(:'cutoff' AS timestamptz)::date
   AND r.id=ANY(string_to_array(:'race_ids', ',')::uuid[]) AND si.fetched_at<r.race_datetime - interval '10 minutes'
)
SELECT json_build_object('record','card','id',r.id,'provider',r.source_id,'date',r.race_date,
 'source','sporting_life','sourceType',r.source_type,'bodySha256',r.body_sha256,
 'scheduled',r.race_datetime,'captured',r.fetched_at,'course',r.course,'country',r.country,
 'card',json_build_object('provider',r.summary #>> '{race_summary_reference,id}','date',r.summary->>'date',
 'stage',r.summary->>'race_stage','name',r.summary->>'name','type',r.summary->>'race_type',
 'raceClass',r.summary->>'race_class','trip',r.summary->>'distance','going',r.summary->>'going',
 'surface',r.summary #>> '{course_surface,surface}','handicap',r.summary->'has_handicap','scheduled',r.summary->>'time'),
 'rides',(SELECT json_agg(json_build_object('uuid',rr.id,'horseUuid',rr.horse_id,'ride',v #>> '{ride_reference,id}',
 'horse',v #>> '{horse,horse_reference,id}','name',v #>> '{horse,name}','status',v->>'ride_status',
 'trainer',v #>> '{trainer,business_reference,id}','jockey',v #>> '{jockey,person_reference,id}',
 'or',v->>'official_rating','quotes',v->'bookmakerOdds') ORDER BY v #>> '{ride_reference,id}')
 FROM jsonb_array_elements(CASE WHEN jsonb_typeof(r.rides)='array' THEN r.rides ELSE '[]'::jsonb END) AS v
 LEFT JOIN horses h ON h.source='sporting_life' AND h.source_id=v #>> '{horse,horse_reference,id}'
 LEFT JOIN race_runners rr ON rr.source='sporting_life' AND rr.race_id=r.id AND rr.horse_id=h.id
 AND rr.source_id=v #>> '{ride_reference,id}'))
 FROM cards r ORDER BY r.race_datetime,r.id;
ROLLBACK;
