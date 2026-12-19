\set ON_ERROR_STOP on
\if :{?include_meeting_going}
\else
\set include_meeting_going off
\endif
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
 WHERE r.source='sporting_life' AND r.race_date BETWEEN CAST(:'cutoff' AS timestamptz)::date AND CAST(:'cutoff' AS timestamptz)::date+2
   AND r.race_datetime > CAST(:'cutoff' AS timestamptz) AND si.fetched_at<=CAST(:'cutoff' AS timestamptz)
)
SELECT json_build_object('record','scope','cutoff',:'cutoff','database',current_database(),'transaction',current_setting('transaction_read_only'),
 'latestLocalRaceDate',(select max(race_date) from races), 'forthcoming',count(*)) FROM cards;
WITH cards AS (
 SELECT r.id, r.source_id, r.race_date, r.race_datetime, c.display_name AS course, c.country, si.fetched_at, si.source_type,
   encode(sha256(convert_to(si.payload::text, 'UTF8')), 'hex') AS body_sha256,
   si.payload #> '{props,pageProps,race,race_summary}' AS summary,
   si.payload #> '{props,pageProps,race,rides}' AS rides
\if :include_meeting_going
   , c.source_id AS course_id,
   si.payload #> '{props,pageProps,meeting,0,meeting_summary}' AS meeting,
   si.payload #> '{props,pageProps,meeting,0,races}' AS meeting_races
\endif
 FROM races r JOIN courses c ON c.id=r.course_id
 JOIN source_imports si ON si.source=r.source AND si.source_id=r.source_id AND si.source_type='racecard-next-data'
 WHERE r.source='sporting_life' AND r.race_date BETWEEN CAST(:'cutoff' AS timestamptz)::date AND CAST(:'cutoff' AS timestamptz)::date+2
   AND r.race_datetime > CAST(:'cutoff' AS timestamptz) AND si.fetched_at<=CAST(:'cutoff' AS timestamptz)
)
SELECT json_build_object('record','card','id',r.id,'provider',r.source_id,'date',r.race_date,
 'source','sporting_life','sourceType',r.source_type,'bodySha256',r.body_sha256,
 'scheduled',r.race_datetime,'captured',r.fetched_at,'course',r.course,'country',r.country,
 'card',json_build_object('provider',r.summary #>> '{race_summary_reference,id}','date',r.summary->>'date',
 'stage',r.summary->>'race_stage','name',r.summary->>'name','type',r.summary->>'race_type',
 'raceClass',r.summary->>'race_class','trip',r.summary->>'distance','going',r.summary->>'going',
 'surface',r.summary #>> '{course_surface,surface}','handicap',r.summary->'has_handicap','scheduled',r.summary->>'time'),
\if :include_meeting_going
 'meetingGoing',CASE WHEN r.summary #>> '{meeting_summary_reference,id}' = r.meeting #>> '{meeting_reference,id}'
   AND r.meeting->>'date'=r.race_date::text AND r.meeting #>> '{course,course_reference,id}'=r.course_id
   AND jsonb_typeof(r.meeting_races)='array' THEN json_build_object(
     'text',r.meeting->>'going','meetingId',r.meeting #>> '{meeting_reference,id}',
     'surfaces',(SELECT json_agg(DISTINCT item #>> '{course_surface,surface}') FROM jsonb_array_elements(r.meeting_races) item),
     'raceListed', EXISTS (SELECT FROM jsonb_array_elements(r.meeting_races) item
       WHERE item #>> '{race_summary_reference,id}'=r.source_id
       AND item #>> '{meeting_summary_reference,id}'=r.meeting #>> '{meeting_reference,id}'
       AND item #>> '{course_surface,surface}'=r.summary #>> '{course_surface,surface}')) END,
\endif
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
