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
CREATE SCHEMA research_admission;
SET LOCAL search_path = research_admission, pg_catalog;
CREATE ROLE pilot_evidence_verifier NOLOGIN;
CREATE ROLE pilot_research_reader NOLOGIN;

CREATE TABLE programme (
  id text PRIMARY KEY CHECK (length(id)>0),
  capture_schema text NOT NULL CHECK (capture_schema='signed_aw_capture_v1'),
  settlement_schema text NOT NULL CHECK (settlement_schema='canonical_settlement_v3'),
  provenance_rule text NOT NULL CHECK (length(provenance_rule)>0),
  retention_rule text NOT NULL CHECK (length(retention_rule)>0),
  backup_rule text NOT NULL CHECK (backup_rule='required'),
  restore_rule text NOT NULL CHECK (length(restore_rule)>0),
  historical_location text NOT NULL CHECK (length(historical_location)>0)
);
CREATE TABLE policy (
  programme text REFERENCES programme,
  version text,
  model_version text NOT NULL,
  model_checksum text NOT NULL CHECK (model_checksum ~ '^[a-f0-9]{64}$'),
  model_evidence text NOT NULL REFERENCES research_pilot.evidence,
  policy_evidence text NOT NULL REFERENCES research_pilot.evidence,
  PRIMARY KEY (programme,version)
);
CREATE TABLE coverage (
  programme text REFERENCES programme,
  manifest_digest text CHECK (manifest_digest ~ '^[a-f0-9]{64}$'),
  registration_digest text NOT NULL CHECK (registration_digest ~ '^[a-f0-9]{64}$'),
  PRIMARY KEY (programme,manifest_digest)
);
CREATE TABLE lifecycle (
  sequence bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  programme text NOT NULL REFERENCES programme,
  state text NOT NULL CHECK (state IN ('prototype','active','paused','retired','retired_unsettled')),
  manifest_digest text,
  FOREIGN KEY (programme,manifest_digest) REFERENCES coverage,
  CHECK (state <> 'active' OR manifest_digest IS NOT NULL)
);
CREATE VIEW registration AS
SELECT p.*, COALESCE(s.state,'prototype') AS state,
  s.manifest_digest,
  COALESCE((SELECT jsonb_object_agg(v.version,to_jsonb(v)-'programme'-'version') FROM policy v WHERE v.programme=p.id),'{}') AS policies
FROM programme p LEFT JOIN LATERAL (
  SELECT state,manifest_digest FROM lifecycle WHERE programme=p.id ORDER BY sequence DESC LIMIT 1
) s ON true;

CREATE FUNCTION check_activation() RETURNS trigger LANGUAGE plpgsql
SET search_path=research_admission,pg_catalog AS $$
DECLARE previous_state text;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtextextended(NEW.programme,1));
  SELECT state INTO STRICT previous_state FROM registration WHERE id=NEW.programme;
  IF previous_state='retired' OR (previous_state='retired_unsettled' AND NEW.state<>'retired')
    OR (previous_state<>'prototype' AND NEW.state='prototype') THEN
    RAISE EXCEPTION 'invalid programme lifecycle transition';
  END IF;
  IF NEW.state='retired' AND EXISTS (
    SELECT FROM decision_result WHERE programme=NEW.programme AND runner IS NOT NULL AND status IS NULL
  ) THEN RAISE EXCEPTION 'programme has unsettled selections'; END IF;
  IF NEW.state='active' AND NOT EXISTS (
    SELECT FROM registration r JOIN coverage c ON c.programme=r.id
    WHERE r.id=NEW.programme AND c.manifest_digest=NEW.manifest_digest
      AND r.policies <> '{}' AND c.registration_digest=encode(sha256(convert_to(
        (to_jsonb(r)-'state'-'manifest_digest')::text,'UTF8')),'hex')
  ) THEN RAISE EXCEPTION 'complete verified recovery registration required'; END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER activation BEFORE INSERT ON lifecycle FOR EACH ROW EXECUTE FUNCTION check_activation();

CREATE TABLE signed_source (
  digest text PRIMARY KEY,
  kind text NOT NULL CHECK (kind IN ('capture','result')),
  issuer text NOT NULL CHECK (issuer <> ''),
  signature bytea NOT NULL CHECK (length(signature)=64),
  bytes bytea NOT NULL CHECK (digest=encode(sha256(bytes),'hex'))
);
CREATE TABLE capture (
  programme text REFERENCES programme,
  race_id text,
  epoch text NOT NULL REFERENCES research_pilot.epoch,
  attested_at timestamptz NOT NULL,
  scheduled_off timestamptz NOT NULL CHECK (attested_at < scheduled_off),
  source_digest text UNIQUE NOT NULL REFERENCES signed_source,
  PRIMARY KEY(programme,race_id)
);
CREATE TABLE settlement (
  programme text,
  race_id text,
  runner_id text,
  import_id text,
  source_digest text NOT NULL REFERENCES signed_source,
  predecessor text REFERENCES settlement(source_digest),
  result_at timestamptz NOT NULL,
  UNIQUE(source_digest),
  UNIQUE(predecessor),
  PRIMARY KEY(programme,race_id,runner_id,import_id),
  FOREIGN KEY(programme,race_id) REFERENCES capture
);
CREATE UNIQUE INDEX one_first_settlement ON settlement(programme,race_id,runner_id) WHERE predecessor IS NULL;

CREATE FUNCTION admit_capture(payload bytea, proof bytea, signer text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path=research_admission,pg_catalog AS $$
DECLARE
  doc jsonb := convert_from(payload,'UTF8')::jsonb;
  key text := encode(sha256(payload),'hex');
  existing text;
  registry registration;
BEGIN
  IF doc->>'kind' IS DISTINCT FROM 'capture' OR doc->>'issuer' IS DISTINCT FROM signer THEN
    RAISE EXCEPTION 'capture receipt mismatch';
  END IF;
  SELECT * INTO STRICT registry FROM registration WHERE id=doc->>'programme';
  PERFORM pg_advisory_xact_lock(hashtextextended(registry.id,1));
  SELECT source_digest INTO existing FROM capture WHERE programme=registry.id AND race_id=doc->>'raceId';
  IF existing=key THEN RETURN 'replay'; END IF;
  IF existing IS NOT NULL THEN RAISE EXCEPTION 'conflicting frozen capture'; END IF;
  SELECT * INTO STRICT registry FROM registration WHERE id=registry.id;
  IF registry.state NOT IN ('prototype','active') OR registry.policies='{}'
    OR (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(doc->'picks') k)
       IS DISTINCT FROM (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(registry.policies) k)
    OR EXISTS (SELECT FROM jsonb_each(registry.policies) v WHERE
       v.value->>'model_version' IS DISTINCT FROM doc->>'modelVersion' OR
       v.value->>'model_checksum' IS DISTINCT FROM doc->>'modelChecksum')
    OR (registry.state='active' AND NOT EXISTS (
       SELECT FROM coverage c WHERE c.programme=registry.id AND c.manifest_digest=registry.manifest_digest
         AND c.registration_digest=encode(sha256(convert_to((to_jsonb(registry)-'state'-'manifest_digest')::text,'UTF8')),'hex')
    )) THEN RAISE EXCEPTION 'capture does not match registered programme'; END IF;
  IF NOT EXISTS (
    SELECT FROM research_pilot.epoch e WHERE e.id=doc->>'epoch' AND e.activated_at <= (doc->>'attestedAt')::timestamptz
      AND e.evidence_digest=doc->>'epochDigest'
  ) THEN RAISE EXCEPTION 'invalid capture epoch'; END IF;
  INSERT INTO signed_source VALUES(key,'capture',signer,proof,payload);
  INSERT INTO capture VALUES(registry.id,doc->>'raceId',doc->>'epoch',(doc->>'attestedAt')::timestamptz,
    (doc->>'scheduledOff')::timestamptz,key);
  RETURN 'admitted';
END;
$$;

CREATE FUNCTION admit_result(payload bytea, proof bytea, signer text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path=research_admission,pg_catalog AS $$
DECLARE
  doc jsonb := convert_from(payload,'UTF8')::jsonb;
  key text := encode(sha256(payload),'hex');
  captured capture;
  frozen jsonb;
  previous settlement;
BEGIN
  IF doc->>'kind' IS DISTINCT FROM 'result' OR doc->>'issuer' IS DISTINCT FROM signer
    OR doc->>'version' IS DISTINCT FROM 'canonical_settlement_v3' THEN RAISE EXCEPTION 'result receipt mismatch'; END IF;
  SELECT * INTO STRICT captured FROM capture WHERE programme=doc->>'programme' AND race_id=doc->>'raceId' FOR UPDATE;
  IF EXISTS (SELECT FROM settlement WHERE source_digest=key) THEN RETURN 'replay'; END IF;
  SELECT convert_from(bytes,'UTF8')::jsonb INTO STRICT frozen FROM signed_source WHERE digest=captured.source_digest;
  IF doc->>'captureDigest' IS DISTINCT FROM captured.source_digest
    OR (doc->>'resultAt')::timestamptz < captured.scheduled_off
    OR NOT EXISTS (SELECT FROM jsonb_each_text(frozen->'picks') p WHERE p.value=doc->>'runnerId')
    OR NOT EXISTS (SELECT FROM jsonb_array_elements(frozen->'runners') r
      WHERE r->>'runnerId'=doc->>'runnerId' AND r->>'horseId'=doc->>'horseId') THEN
    RAISE EXCEPTION 'result does not match a frozen selection';
  END IF;
  SELECT s.* INTO previous FROM settlement s
    WHERE s.programme=captured.programme AND s.race_id=captured.race_id AND s.runner_id=doc->>'runnerId'
      AND NOT EXISTS (SELECT FROM settlement next WHERE next.predecessor=s.source_digest);
  IF previous.source_digest IS DISTINCT FROM doc->>'predecessor'
    OR previous.result_at >= (doc->>'resultAt')::timestamptz THEN
    RAISE EXCEPTION 'conflicting settlement predecessor';
  END IF;
  INSERT INTO signed_source VALUES(key,'result',signer,proof,payload);
  INSERT INTO settlement VALUES(captured.programme,captured.race_id,doc->>'runnerId',doc->>'importId',key,
    doc->>'predecessor',(doc->>'resultAt')::timestamptz);
  RETURN 'admitted';
END;
$$;

CREATE VIEW decision_result AS
SELECT c.programme,c.race_id,p.key AS policy,p.value AS runner,
  r.doc->>'status' AS status, COALESCE((r.doc->>'won')::boolean,false) AS won,
  CASE WHEN r.doc->>'status'='settled' THEN 1 ELSE 0 END AS stake,
  CASE WHEN r.doc->>'status'='settled' AND (r.doc->>'won')::boolean
    THEN (r.doc->>'decimalSP')::numeric(60,30) / (r.doc->>'deadHeatDivisor')::integer ELSE 0::numeric END AS gross
FROM capture c JOIN signed_source a ON a.digest=c.source_digest
CROSS JOIN LATERAL jsonb_each_text(convert_from(a.bytes,'UTF8')::jsonb->'picks') p
LEFT JOIN LATERAL (
  SELECT convert_from(b.bytes,'UTF8')::jsonb AS doc FROM settlement s JOIN signed_source b ON b.digest=s.source_digest
  WHERE (s.programme,s.race_id,s.runner_id)=(c.programme,c.race_id,p.value)
    AND NOT EXISTS (SELECT FROM settlement next WHERE next.predecessor=s.source_digest)
) r ON true;

DO $$
DECLARE name text;
BEGIN
  FOREACH name IN ARRAY ARRAY['programme','policy','coverage','lifecycle','signed_source','capture','settlement'] LOOP
    EXECUTE format('CREATE TRIGGER freeze_rows BEFORE UPDATE OR DELETE ON %I FOR EACH ROW EXECUTE FUNCTION research_pilot.reject_mutation()',name);
    EXECUTE format('CREATE TRIGGER freeze_table BEFORE TRUNCATE ON %I FOR EACH STATEMENT EXECUTE FUNCTION research_pilot.reject_mutation()',name);
  END LOOP;
END;
$$;
REVOKE ALL ON SCHEMA research_admission FROM PUBLIC;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA research_admission FROM PUBLIC;
GRANT USAGE ON SCHEMA research_admission TO pilot_evidence_verifier,pilot_research_reader;
GRANT EXECUTE ON FUNCTION admit_capture(bytea,bytea,text),admit_result(bytea,bytea,text) TO pilot_evidence_verifier;
GRANT SELECT ON registration,decision_result TO pilot_research_reader;
COMMIT;
