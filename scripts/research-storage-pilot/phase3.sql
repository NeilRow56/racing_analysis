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
CREATE SCHEMA research_archive_audit;
CREATE TABLE research_archive_audit.artifact (
  name text PRIMARY KEY,
  sha256 text NOT NULL CHECK (sha256 ~ '^[a-f0-9]{64}$')
);
CREATE TABLE research_archive_audit.capture_review (
  capture_id bigint PRIMARY KEY REFERENCES research_pilot.capture,
  programme text NOT NULL REFERENCES research_admission.programme,
  classification text NOT NULL CHECK (classification IN ('internal_only','insufficient')),
  details jsonb NOT NULL
);
CREATE TABLE research_archive_audit.result_review (
  event_id bigint PRIMARY KEY REFERENCES research_pilot.settlement_event,
  classification text NOT NULL CHECK (classification IN ('archive_corroborated','missing','conflict')),
  details jsonb NOT NULL
);
DO $$
DECLARE name text;
BEGIN
  FOREACH name IN ARRAY ARRAY['artifact','capture_review','result_review'] LOOP
    EXECUTE format('CREATE TRIGGER freeze_rows BEFORE UPDATE OR DELETE ON research_archive_audit.%I FOR EACH ROW EXECUTE FUNCTION research_pilot.reject_mutation()',name);
    EXECUTE format('CREATE TRIGGER freeze_table BEFORE TRUNCATE ON research_archive_audit.%I FOR EACH STATEMENT EXECUTE FUNCTION research_pilot.reject_mutation()',name);
  END LOOP;
END;
$$;
REVOKE ALL ON SCHEMA research_archive_audit FROM PUBLIC;
COMMIT;
