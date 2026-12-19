\set ON_ERROR_STOP on
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SET LOCAL timezone='Europe/London';
SET LOCAL statement_timeout='10s';
SELECT json_build_object('type','scope','at',transaction_timestamp(),'database',current_database(),
 'readOnly',current_setting('transaction_read_only'),'priceOverlay',to_regclass('race_current_prices') IS NOT NULL,
 'latestDate',(SELECT max(race_date) FROM races));
SELECT json_build_object('type','import','sourceType',source_type,'count',count(*),'latestAt',max(fetched_at))
 FROM source_imports WHERE source='sporting_life' AND fetched_at>=current_date-2 GROUP BY source_type ORDER BY source_type;
SELECT json_build_object('type','card','id',r.id,'provider',r.source_id,'date',r.race_date,'off',r.race_datetime,
 'course',c.display_name,'country',c.country,'cardAt',si.fetched_at,
 'summary',json_build_object('stage',summary.s->>'race_stage','date',summary.s->>'date',
   'provider',summary.s #>> '{race_summary_reference,id}','name',summary.s->>'name',
   'surface',summary.s #>> '{course_surface,surface}','type',summary.s->>'race_type',
   'handicap',summary.s->'has_handicap','class',summary.s->>'race_class','going',summary.s->>'going'),
 'roster',coalesce((SELECT json_agg(json_build_object('ride',ride #>> '{ride_reference,id}',
   'horse',ride #>> '{horse,horse_reference,id}','status',ride->>'ride_status',
   'runner',rr.id,'horseId',rr.horse_id,
   'quotes',jsonb_typeof(ride->'bookmakerOdds')='array',
   'trainer',ride #>> '{trainer,business_reference,id}','jockey',ride #>> '{jockey,person_reference,id}')
   ORDER BY ride #>> '{ride_reference,id}')
 FROM jsonb_array_elements(CASE WHEN jsonb_typeof(si.payload #> '{props,pageProps,race,rides}')='array'
   THEN si.payload #> '{props,pageProps,race,rides}' ELSE '[]'::jsonb END) ride
 LEFT JOIN horses h ON h.source=r.source AND h.source_id=ride #>> '{horse,horse_reference,id}'
 LEFT JOIN race_runners rr ON rr.source=r.source AND rr.race_id=r.id AND rr.source_id=ride #>> '{ride_reference,id}'
   AND rr.horse_id=h.id),'[]'::json))
 FROM races r JOIN courses c ON c.id=r.course_id
 LEFT JOIN source_imports si ON si.source=r.source AND si.source_id=r.source_id AND si.source_type='racecard-next-data'
 CROSS JOIN LATERAL (SELECT si.payload #> '{props,pageProps,race,race_summary}' AS s) summary
 WHERE r.source='sporting_life' AND r.race_date>=current_date-2 ORDER BY r.race_date,r.race_datetime,r.id;
ROLLBACK;
