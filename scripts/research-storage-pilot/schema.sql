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
CREATE SCHEMA research_pilot;
SET LOCAL search_path = research_pilot, pg_catalog;

CREATE TABLE evidence (
  digest text PRIMARY KEY CHECK (digest ~ '^[0-9a-f]{64}$'),
  source text NOT NULL CHECK (source <> ''),
  bytes bytea NOT NULL CHECK (digest = encode(sha256(bytes), 'hex'))
);
CREATE TABLE sealed_snapshot (evidence_digest text PRIMARY KEY REFERENCES evidence);
CREATE TABLE epoch (
  id text PRIMARY KEY,
  activated_at timestamptz NOT NULL,
  predecessor text REFERENCES epoch,
  evidence_digest text NOT NULL REFERENCES evidence,
  CHECK (id <> predecessor)
);
CREATE TABLE programme (
  id text PRIMARY KEY,
  lifecycle text NOT NULL CHECK (lifecycle IN ('prototype','operational','retired')),
  retention text NOT NULL CHECK (retention <> ''),
  backup_class text,
  restore_contract text,
  recovery_evidence text REFERENCES evidence,
  CHECK (lifecycle <> 'operational' OR (
    backup_class IS NOT NULL AND backup_class <> '' AND restore_contract IS NOT NULL
    AND restore_contract <> '' AND recovery_evidence IS NOT NULL))
);
CREATE TABLE policy (
  programme_id text REFERENCES programme,
  version text,
  model_version text NOT NULL,
  model_checksum text NOT NULL CHECK (model_checksum ~ '^[0-9a-f]{64}$'),
  model_evidence text NOT NULL REFERENCES evidence,
  policy_evidence text NOT NULL REFERENCES evidence,
  capture_schema text NOT NULL CHECK (capture_schema <> ''),
  settlement_schema text NOT NULL CHECK (settlement_schema <> ''),
  provenance_contract text NOT NULL CHECK (provenance_contract <> ''),
  PRIMARY KEY (programme_id, version)
);
CREATE TABLE recovery_attestation (
  programme_id text,
  version text,
  archive_evidence text NOT NULL REFERENCES evidence,
  restore_evidence text NOT NULL REFERENCES evidence,
  PRIMARY KEY (programme_id, version, archive_evidence),
  FOREIGN KEY (programme_id, version) REFERENCES policy,
  CHECK (archive_evidence <> restore_evidence)
);
CREATE VIEW operational_registration AS
SELECT p.id FROM programme p
WHERE p.lifecycle = 'operational'
  AND EXISTS (SELECT FROM policy v WHERE v.programme_id = p.id)
  AND NOT EXISTS (
    SELECT FROM policy v WHERE v.programme_id = p.id
    AND NOT EXISTS (SELECT FROM recovery_attestation a
      WHERE (a.programme_id, a.version) = (v.programme_id, v.version)
        AND a.restore_evidence = p.recovery_evidence)
  );
CREATE TABLE capture (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  programme_id text NOT NULL REFERENCES programme,
  race_id text NOT NULL CHECK (race_id <> ''),
  capture_key text NOT NULL CHECK (capture_key <> ''),
  sequence integer NOT NULL CHECK (sequence >= 0),
  decided_at timestamptz NOT NULL,
  scheduled_off timestamptz NOT NULL CHECK (scheduled_off > decided_at),
  epoch_id text REFERENCES epoch,
  evidence_digest text NOT NULL REFERENCES evidence,
  header jsonb NOT NULL,
  UNIQUE (programme_id, race_id, capture_key),
  UNIQUE (evidence_digest, sequence),
  UNIQUE (id, programme_id)
);
CREATE TABLE runner (
  capture_id bigint REFERENCES capture,
  runner_id text CHECK (runner_id <> ''),
  horse_id text NOT NULL CHECK (horse_id <> ''),
  tissue_rank integer NOT NULL CHECK (tissue_rank > 0),
  frozen jsonb NOT NULL,
  PRIMARY KEY (capture_id, runner_id),
  UNIQUE (capture_id, tissue_rank)
);
CREATE TABLE quotation (
  capture_id bigint,
  runner_id text,
  sequence integer CHECK (sequence >= 0),
  bookmaker_id integer NOT NULL,
  bookmaker_name text NOT NULL,
  decimal_odds numeric NOT NULL CHECK (decimal_odds > 1),
  quote jsonb NOT NULL,
  PRIMARY KEY (capture_id, runner_id, sequence),
  FOREIGN KEY (capture_id, runner_id) REFERENCES runner
);
CREATE TABLE decision (
  capture_id bigint,
  programme_id text NOT NULL,
  version text,
  runner_id text,
  PRIMARY KEY (capture_id, version),
  FOREIGN KEY (capture_id, programme_id) REFERENCES capture (id, programme_id),
  FOREIGN KEY (programme_id, version) REFERENCES policy,
  FOREIGN KEY (capture_id, runner_id) REFERENCES runner
);
CREATE TABLE settlement_event (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  capture_id bigint NOT NULL,
  runner_id text NOT NULL,
  evidence_digest text NOT NULL REFERENCES evidence,
  supersedes bigint REFERENCES settlement_event,
  recorded_at timestamptz NOT NULL,
  outcome jsonb NOT NULL,
  FOREIGN KEY (capture_id, runner_id) REFERENCES runner,
  UNIQUE (capture_id, runner_id, evidence_digest),
  UNIQUE (supersedes)
);
CREATE UNIQUE INDEX first_settlement ON settlement_event (capture_id, runner_id) WHERE supersedes IS NULL;

CREATE FUNCTION reject_mutation() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'pilot evidence is append-only';
END;
$$;
DO $$
DECLARE name text;
BEGIN
  FOREACH name IN ARRAY ARRAY['evidence','sealed_snapshot','epoch','programme','policy','recovery_attestation','capture','runner','quotation','decision','settlement_event'] LOOP
    EXECUTE format('CREATE TRIGGER immutable_rows BEFORE UPDATE OR DELETE ON %I FOR EACH ROW EXECUTE FUNCTION reject_mutation()', name);
    EXECUTE format('CREATE TRIGGER immutable_table BEFORE TRUNCATE ON %I FOR EACH STATEMENT EXECUTE FUNCTION reject_mutation()', name);
  END LOOP;
END;
$$;

CREATE FUNCTION reject_sealed_addition() RETURNS trigger LANGUAGE plpgsql
SET search_path = research_pilot, pg_catalog AS $$
DECLARE snapshot_digest text;
BEGIN
  IF TG_TABLE_NAME = 'capture' THEN
    snapshot_digest := NEW.evidence_digest;
  ELSE
    SELECT evidence_digest INTO snapshot_digest FROM capture WHERE id = NEW.capture_id;
  END IF;
  IF EXISTS (SELECT FROM sealed_snapshot WHERE evidence_digest = snapshot_digest) THEN
    RAISE EXCEPTION 'snapshot capture set is sealed';
  END IF;
  RETURN NEW;
END;
$$;
DO $$
DECLARE name text;
BEGIN
  FOREACH name IN ARRAY ARRAY['capture','runner','quotation','decision'] LOOP
    EXECUTE format('CREATE TRIGGER sealed_capture BEFORE INSERT ON %I FOR EACH ROW EXECUTE FUNCTION reject_sealed_addition()', name);
  END LOOP;
END;
$$;

CREATE FUNCTION check_settlement() RETURNS trigger LANGUAGE plpgsql
SET search_path = research_pilot, pg_catalog AS $$
DECLARE
  captured capture;
  prior settlement_event;
  supplied jsonb;
  sp numeric;
  divisor integer;
  expected numeric;
BEGIN
  SELECT * INTO STRICT captured FROM capture WHERE id = NEW.capture_id;
  IF NOT EXISTS (SELECT FROM decision WHERE capture_id = NEW.capture_id AND runner_id = NEW.runner_id)
    OR NEW.recorded_at < captured.scheduled_off
    OR NEW.recorded_at IS DISTINCT FROM (NEW.outcome->>'settledAt')::timestamptz
    OR NEW.outcome->>'settlementVersion' IS DISTINCT FROM 'canonical_settlement_v3'
    OR COALESCE(NEW.outcome->>'status', '') NOT IN ('settled','NR','void') THEN
    RAISE EXCEPTION 'invalid settlement identity or version';
  END IF;

  SELECT convert_from(bytes, 'UTF8')::jsonb INTO STRICT supplied FROM evidence WHERE digest = NEW.evidence_digest;
  IF NEW.evidence_digest = captured.evidence_digest THEN
    IF NEW.supersedes IS NOT NULL OR NEW.outcome IS DISTINCT FROM
      (supplied->'races'->captured.sequence->'outcomes'->NEW.runner_id) THEN
      RAISE EXCEPTION 'settlement has no matching frozen evidence';
    END IF;
  ELSIF supplied IS DISTINCT FROM jsonb_build_object(
      'captureEvidence', captured.evidence_digest, 'sequence', captured.sequence, 'runnerId', NEW.runner_id,
      'supersedes', NEW.supersedes, 'outcome', NEW.outcome) THEN
    RAISE EXCEPTION 'settlement has no matching certified event evidence';
  END IF;

  IF NEW.supersedes IS NOT NULL THEN
    SELECT * INTO STRICT prior FROM settlement_event WHERE id = NEW.supersedes;
    IF (prior.capture_id, prior.runner_id) <> (NEW.capture_id, NEW.runner_id)
      OR prior.recorded_at >= NEW.recorded_at THEN
      RAISE EXCEPTION 'invalid settlement predecessor';
    END IF;
  END IF;

  IF NEW.outcome->>'status' = 'settled' THEN
    sp := (NEW.outcome->>'decimalSP')::numeric;
    divisor := (NEW.outcome->>'deadHeatDivisor')::integer;
    expected := CASE WHEN (NEW.outcome->>'won')::boolean THEN sp / divisor ELSE 0 END;
    IF sp IS NULL OR sp <= 1 OR divisor IS NULL OR divisor < 1
      OR jsonb_typeof(NEW.outcome->'won') IS DISTINCT FROM 'boolean'
      OR (NEW.outcome->>'stake')::numeric IS DISTINCT FROM 1
      OR COALESCE(abs((NEW.outcome->>'grossReturn')::numeric - expected) > 0.000000000001, true)
      OR COALESCE(abs((NEW.outcome->>'profitLoss')::numeric - (expected - 1)) > 0.000000000001, true) THEN
      RAISE EXCEPTION 'invalid v3 settlement economics';
    END IF;
  ELSIF NEW.outcome - ARRAY['status','settlementVersion','settledAt'] <> '{}'::jsonb THEN
    RAISE EXCEPTION 'void and NR outcomes carry no stakes or returns';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER validate_settlement BEFORE INSERT ON settlement_event FOR EACH ROW EXECUTE FUNCTION check_settlement();

CREATE VIEW current_settlement AS
SELECT event.* FROM settlement_event event
WHERE NOT EXISTS (SELECT FROM settlement_event successor WHERE successor.supersedes = event.id);

CREATE VIEW financial_summary AS
SELECT d.version,
  count(*) AS decisions, count(*) FILTER (WHERE d.runner_id IS NULL) AS no_bet,
  count(*) FILTER (WHERE d.runner_id IS NOT NULL AND s.id IS NULL) AS pending,
  count(*) FILTER (WHERE s.outcome->>'status' = 'NR') AS non_runners,
  count(*) FILTER (WHERE s.outcome->>'status' = 'void') AS voids,
  count(*) FILTER (WHERE s.outcome->>'status' = 'settled') AS bets,
  count(*) FILTER (WHERE s.outcome->>'won' = 'true') AS winners,
  COALESCE(sum((s.outcome->>'stake')::numeric),0) AS stakes,
  COALESCE(sum((s.outcome->>'grossReturn')::numeric),0) AS gross_returns,
  COALESCE(sum((s.outcome->>'profitLoss')::numeric),0) AS profit
FROM decision d LEFT JOIN current_settlement s USING (capture_id, runner_id)
GROUP BY d.version;
REVOKE ALL ON SCHEMA research_pilot FROM PUBLIC;
REVOKE ALL ON ALL TABLES IN SCHEMA research_pilot FROM PUBLIC;
COMMIT;
