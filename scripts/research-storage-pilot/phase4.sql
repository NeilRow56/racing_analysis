BEGIN;
DO $$
BEGIN
  IF current_database() <> 'research_pilot' OR current_user <> 'pilot_owner'
    OR inet_server_addr() IS NOT NULL OR current_setting('listen_addresses') <> ''
    OR current_setting('port') <> '55493'
    OR current_setting('data_directory') !~ '^/(private/)?tmp/racing-pilot[.][A-Za-z0-9]+/pg$'
    OR current_setting('unix_socket_directories') <> regexp_replace(current_setting('data_directory'), '/pg$', '/socket')
    OR current_setting('unix_socket_permissions') <> '0700' THEN
    RAISE EXCEPTION 'migration requires a disposable research pilot cluster';
  END IF;
END;
$$;
CREATE SCHEMA research_source_evidence;
SET LOCAL search_path=research_source_evidence,pg_catalog;
CREATE ROLE pilot_source_receiver NOLOGIN;
CREATE TABLE content (
  sha256 text PRIMARY KEY,
  bytes bytea NOT NULL CHECK (sha256=encode(pg_catalog.sha256(bytes),'hex'))
);
CREATE TABLE receipt (
  id text PRIMARY KEY CHECK (id<>''),
  content_sha256 text NOT NULL REFERENCES content,
  source_identity text NOT NULL CHECK (source_identity<>''),
  kind text NOT NULL CHECK (kind IN ('archive_projection','racecard','tissue','result')),
  race_id text,
  runners text[] NOT NULL,
  parser_revision text NOT NULL CHECK (parser_revision<>''),
  source_revision text NOT NULL CHECK (source_revision ~ '^[a-f0-9]{40}$'),
  epoch text REFERENCES research_pilot.epoch,
  completeness text NOT NULL CHECK (completeness IN ('archive_projection','complete_fixture','partial_fixture')),
  recorded_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  CHECK ((kind='archive_projection' AND completeness='archive_projection' AND race_id IS NULL
       AND epoch IS NULL AND cardinality(runners)=0)
      OR (kind<>'archive_projection' AND completeness<>'archive_projection' AND race_id IS NOT NULL
       AND epoch IS NOT NULL AND cardinality(runners)>0))
);
CREATE TABLE capture_source (
  programme text,
  race_id text,
  card_receipt text NOT NULL REFERENCES receipt,
  tissue_receipt text NOT NULL REFERENCES receipt,
  PRIMARY KEY(programme,race_id),
  FOREIGN KEY(programme,race_id) REFERENCES research_admission.capture
);
CREATE TABLE settlement_source (
  event_digest text PRIMARY KEY REFERENCES research_admission.settlement(source_digest),
  result_receipt text NOT NULL REFERENCES receipt
);
DO $$
DECLARE name text;
BEGIN
  FOREACH name IN ARRAY ARRAY['content','receipt','capture_source','settlement_source'] LOOP
    EXECUTE format('CREATE TRIGGER freeze_rows BEFORE UPDATE OR DELETE ON %I FOR EACH ROW EXECUTE FUNCTION research_pilot.reject_mutation()',name);
    EXECUTE format('CREATE TRIGGER freeze_table BEFORE TRUNCATE ON %I FOR EACH STATEMENT EXECUTE FUNCTION research_pilot.reject_mutation()',name);
  END LOOP;
END;
$$;

CREATE FUNCTION receive_source(receipt_id text, payload bytea, expected_sha text, origin text, category text,
  race text, parser text, revision text, epoch_id text, completeness_label text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path=research_source_evidence,pg_catalog AS $$
DECLARE document jsonb;
DECLARE associated text[];
DECLARE prior receipt;
BEGIN
  IF expected_sha IS DISTINCT FROM encode(sha256(payload),'hex') THEN RAISE EXCEPTION 'invalid source SHA-256'; END IF;
  IF category='archive_projection' THEN
    associated := ARRAY[]::text[];
  ELSE
    document := convert_from(payload,'UTF8')::jsonb;
    IF document->>'raceId' IS DISTINCT FROM race OR document->>'source' IS DISTINCT FROM origin
      OR document->>'kind' IS DISTINCT FROM category OR document ? 'receivedAt' THEN
      RAISE EXCEPTION 'incorrect source identity or fabricated receipt timestamp';
    END IF;
    SELECT array_agg(r->>'runnerId' ORDER BY r->>'runnerId') INTO associated
      FROM jsonb_array_elements(document->'runners') r;
    IF cardinality(associated) IS NULL OR cardinality(associated)=0 OR array_position(associated,NULL) IS NOT NULL
      OR cardinality(associated)<>(SELECT count(DISTINCT name) FROM unnest(associated) name) THEN
      RAISE EXCEPTION 'invalid runner associations';
    END IF;
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(receipt_id,4));
  SELECT * INTO prior FROM receipt WHERE id=receipt_id;
  IF FOUND THEN
    IF ROW(prior.content_sha256,prior.source_identity,prior.kind,prior.race_id,prior.runners,prior.parser_revision,
      prior.source_revision,prior.epoch,prior.completeness) IS DISTINCT FROM
      ROW(expected_sha,origin,category,race,associated,parser,revision,epoch_id,completeness_label) THEN
      RAISE EXCEPTION 'conflicting receipt identity';
    END IF;
    RETURN 'replay';
  END IF;
  INSERT INTO content VALUES(expected_sha,payload) ON CONFLICT DO NOTHING;
  INSERT INTO receipt(id,content_sha256,source_identity,kind,race_id,runners,parser_revision,source_revision,epoch,completeness)
    VALUES(receipt_id,expected_sha,origin,category,race,associated,parser,revision,epoch_id,completeness_label);
  RETURN 'retained';
END;
$$;

CREATE FUNCTION bind_capture(packet bytea, proof bytea, signer text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path=research_source_evidence,pg_catalog AS $$
DECLARE doc jsonb := convert_from(packet,'UTF8')::jsonb;
DECLARE card receipt;
DECLARE tissue receipt;
DECLARE card_doc jsonb;
DECLARE tissue_doc jsonb;
DECLARE prior capture_source;
DECLARE result text;
BEGIN
  SELECT * INTO STRICT card FROM receipt WHERE id=doc->>'cardReceipt';
  SELECT * INTO STRICT tissue FROM receipt WHERE id=doc->>'tissueReceipt';
  SELECT convert_from(bytes,'UTF8')::jsonb INTO STRICT card_doc FROM content WHERE sha256=card.content_sha256;
  SELECT convert_from(bytes,'UTF8')::jsonb INTO STRICT tissue_doc FROM content WHERE sha256=tissue.content_sha256;
  IF card.kind<>'racecard' OR tissue.kind<>'tissue'
    OR card.completeness<>'complete_fixture' OR tissue.completeness<>'complete_fixture'
    OR card.race_id IS DISTINCT FROM doc->>'raceId' OR tissue.race_id IS DISTINCT FROM doc->>'raceId'
    OR card.epoch IS DISTINCT FROM doc->>'epoch' OR tissue.epoch IS DISTINCT FROM doc->>'epoch'
    OR card.source_revision IS DISTINCT FROM tissue.source_revision
    OR card.content_sha256 IS DISTINCT FROM doc->>'cardDigest' OR tissue.content_sha256 IS DISTINCT FROM doc->>'tissueDigest'
    OR card.source_identity IS DISTINCT FROM doc->>'sourceId'
    OR card_doc->>'stage' IS DISTINCT FROM 'PRE_RACE'
    OR card_doc->>'scheduledOff' IS DISTINCT FROM doc->>'scheduledOff'
    OR tissue_doc->>'scheduledOff' IS DISTINCT FROM doc->>'scheduledOff'
    OR tissue_doc->>'modelVersion' IS DISTINCT FROM doc->>'modelVersion'
    OR tissue_doc->>'modelChecksum' IS DISTINCT FROM doc->>'modelChecksum'
    OR tissue_doc->'picks' IS DISTINCT FROM doc->'picks'
    OR tissue_doc->'runners' IS DISTINCT FROM doc->'runners'
    OR (SELECT jsonb_agg(r-'rank'-'modelInputs' ORDER BY r->>'runnerId') FROM jsonb_array_elements(doc->'runners') r)
       IS DISTINCT FROM
       (SELECT jsonb_agg(r ORDER BY r->>'runnerId') FROM jsonb_array_elements(card_doc->'runners') r)
    OR (doc->>'capturedAt')::timestamptz IS DISTINCT FROM card.recorded_at
    OR COALESCE((doc->>'attestedAt')::timestamptz < GREATEST(card.recorded_at,tissue.recorded_at),true)
    OR COALESCE((doc->>'attestedAt')::timestamptz >= (doc->>'scheduledOff')::timestamptz,true)
    OR (doc->>'attestedAt')::timestamptz > clock_timestamp()
  THEN RAISE EXCEPTION 'capture source, frozen fields or receipt time mismatch'; END IF;
  result := research_admission.admit_capture(packet,proof,signer);
  SELECT * INTO prior FROM capture_source WHERE programme=doc->>'programme' AND race_id=doc->>'raceId';
  IF FOUND THEN
    IF (prior.card_receipt,prior.tissue_receipt)<>(card.id,tissue.id) THEN RAISE EXCEPTION 'conflicting capture binding'; END IF;
  ELSE
    IF result<>'admitted' THEN RAISE EXCEPTION 'unbound historical replay'; END IF;
    INSERT INTO capture_source VALUES(doc->>'programme',doc->>'raceId',card.id,tissue.id);
  END IF;
  RETURN result;
END;
$$;

CREATE FUNCTION bind_result(packet bytea, proof bytea, signer text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path=research_source_evidence,pg_catalog AS $$
DECLARE doc jsonb := convert_from(packet,'UTF8')::jsonb;
DECLARE raw receipt;
DECLARE raw_doc jsonb;
DECLARE capture_link capture_source;
DECLARE prior settlement_source;
DECLARE result text;
DECLARE event_key text := encode(sha256(packet),'hex');
BEGIN
  SELECT * INTO STRICT raw FROM receipt WHERE id=doc->>'resultReceipt';
  SELECT * INTO STRICT capture_link FROM capture_source WHERE programme=doc->>'programme' AND race_id=doc->>'raceId';
  SELECT convert_from(bytes,'UTF8')::jsonb INTO STRICT raw_doc FROM content WHERE sha256=raw.content_sha256;
  IF raw.kind<>'result' OR raw.completeness<>'complete_fixture'
    OR raw.race_id IS DISTINCT FROM doc->>'raceId'
    OR raw.epoch IS DISTINCT FROM (SELECT epoch FROM receipt WHERE id=capture_link.card_receipt)
    OR raw.content_sha256 IS DISTINCT FROM doc->>'resultDigest'
    OR raw_doc->>'version' IS DISTINCT FROM 'canonical_settlement_v3'
    OR COALESCE(raw_doc->>'stage','') NOT IN ('WEIGHEDIN','OFFICIAL','COMPLETED','ABANDONED')
    OR (raw_doc->>'stage'='ABANDONED' AND doc->>'status'<>'void')
    OR COALESCE(doc->>'status','') NOT IN ('settled','NR','void')
    OR (doc->>'status'='settled' AND (
      COALESCE((doc->>'decimalSP')::numeric <= 1,true)
      OR jsonb_typeof(doc->'won') IS DISTINCT FROM 'boolean'
      OR COALESCE((doc->>'deadHeatDivisor')::integer < 1,true)
      OR (NOT (doc->>'won')::boolean AND (doc->>'deadHeatDivisor')::integer <> 1)
    ))
    OR (doc->>'status' IN ('NR','void') AND (
      doc->'decimalSP' IS DISTINCT FROM 'null'::jsonb OR doc->'won' IS DISTINCT FROM 'null'::jsonb
      OR doc->'deadHeatDivisor' IS DISTINCT FROM 'null'::jsonb
    ))
    OR (doc->>'resultAt')::timestamptz > raw.recorded_at
    OR raw_doc - ARRAY['kind','source','stage','runners'] IS DISTINCT FROM jsonb_build_object(
      'raceId',doc->'raceId','horseId',doc->'horseId','runnerId',doc->'runnerId','version',doc->'version',
      'resultAt',doc->'resultAt','importId',doc->'importId','reference',doc->'reference','status',doc->'status',
      'won',doc->'won','decimalSP',doc->'decimalSP','deadHeatDivisor',doc->'deadHeatDivisor')
    OR NOT COALESCE((doc->>'runnerId')=ANY(raw.runners),false)
    OR (doc->>'predecessor' IS NOT NULL AND NOT EXISTS (
        SELECT FROM settlement_source b WHERE b.event_digest=doc->>'predecessor' AND b.result_receipt<>raw.id))
  THEN RAISE EXCEPTION 'unsupported canonical result source or correction'; END IF;
  result := research_admission.admit_result(packet,proof,signer);
  SELECT * INTO prior FROM settlement_source WHERE event_digest=event_key;
  IF FOUND THEN
    IF prior.result_receipt<>raw.id THEN RAISE EXCEPTION 'conflicting settlement binding'; END IF;
  ELSE
    IF result<>'admitted' THEN RAISE EXCEPTION 'unbound historical replay'; END IF;
    INSERT INTO settlement_source VALUES(event_key,raw.id);
  END IF;
  RETURN result;
END;
$$;

REVOKE ALL ON SCHEMA research_source_evidence FROM PUBLIC;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA research_source_evidence FROM PUBLIC;
GRANT USAGE ON SCHEMA research_source_evidence TO pilot_source_receiver,pilot_evidence_verifier;
GRANT EXECUTE ON FUNCTION receive_source(text,bytea,text,text,text,text,text,text,text,text) TO pilot_source_receiver;
GRANT EXECUTE ON FUNCTION bind_capture(bytea,bytea,text),bind_result(bytea,bytea,text) TO pilot_evidence_verifier;
REVOKE EXECUTE ON FUNCTION research_admission.admit_capture(bytea,bytea,text),
  research_admission.admit_result(bytea,bytea,text) FROM pilot_evidence_verifier;
COMMIT;
