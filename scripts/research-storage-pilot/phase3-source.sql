BEGIN READ ONLY;
DO $$
BEGIN
  IF current_database() <> 'archive_evidence' OR current_user <> 'pilot_owner'
    OR inet_server_addr() IS NOT NULL OR current_setting('listen_addresses') <> ''
    OR current_setting('port') <> '55493'
    OR current_setting('data_directory') !~ '^/(private/)?tmp/racing-pilot[.][A-Za-z0-9]+/pg$'
    OR current_setting('unix_socket_directories') <> regexp_replace(current_setting('data_directory'), '/pg$', '/socket')
    OR current_setting('unix_socket_permissions') <> '0700' THEN
    RAISE EXCEPTION 'export requires the disposable archive restore';
  END IF;
END;
$$;
WITH wanted AS (
  SELECT race,source_id FROM jsonb_to_recordset(:'wanted'::jsonb) AS requested(race uuid,source_id text)
)
SELECT jsonb_build_object('raceId',w.race,'expectedSourceId',w.source_id,
  'raceSourceId',r.source_id,'raceSource',r.source,'actualRunnerCount',r.actual_runner_count,'date',r.race_date,
  'offTime',r.off_time,'winningTime',r.winning_time,
  'runners',(SELECT coalesce(jsonb_agg(jsonb_build_object('runnerId',rr.id,'rideId',rr.source_id,
     'horseId',rr.horse_id,'sourceHorseId',h.source_id,'position',rr.finishing_position,'status',rr.result_status,
     'outcomeCode',rr.outcome_code,'sp',rr.starting_price,'decimal',rr.starting_price_decimal::text) ORDER BY rr.id),'[]')
     FROM race_runners rr JOIN horses h ON h.id=rr.horse_id WHERE rr.race_id=w.race),
  'imports',(SELECT coalesce(jsonb_agg(jsonb_build_object('id',i.id,'sourceId',i.source_id,
     'type',i.source_type,'fetchedAt',i.fetched_at,'race',i.payload #> '{props,pageProps,race}') ORDER BY i.source_type),'[]')
     FROM source_imports i WHERE i.source='sporting_life' AND i.source_id=w.source_id
       AND i.source_type IN ('racecard-next-data','full-result-next-data')))
FROM wanted w LEFT JOIN races r ON r.id=w.race ORDER BY w.race;
COMMIT;