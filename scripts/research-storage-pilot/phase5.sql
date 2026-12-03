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
SET LOCAL search_path=research_source_evidence,pg_catalog;
CREATE TABLE http_receipt (
  request_id uuid PRIMARY KEY,
  content_sha256 text NOT NULL REFERENCES content,
  endpoint text NOT NULL CHECK (endpoint ~ '^https?://[a-z0-9.-]+/path-sha256/[a-f0-9]{64}$'),
  status integer NOT NULL CHECK (status BETWEEN 100 AND 599),
  observed_at timestamptz NOT NULL,
  body_complete boolean NOT NULL,
  parser_revision text NOT NULL CHECK (parser_revision <> ''),
  media_type text,
  content_encoding text,
  charset text
);
CREATE TABLE parsed_http_source (
  source_receipt text PRIMARY KEY REFERENCES receipt,
  request_id uuid NOT NULL REFERENCES http_receipt
);
CREATE FUNCTION check_http_source() RETURNS trigger LANGUAGE plpgsql
SET search_path=research_source_evidence,pg_catalog AS $$
BEGIN
  IF NOT EXISTS (SELECT FROM http_receipt WHERE request_id=NEW.request_id AND body_complete
    AND status BETWEEN 200 AND 299) THEN
    RAISE EXCEPTION 'source link requires complete successful response evidence';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER valid_source BEFORE INSERT ON parsed_http_source FOR EACH ROW EXECUTE FUNCTION check_http_source();
DO $$
DECLARE name text;
BEGIN
  FOREACH name IN ARRAY ARRAY['http_receipt','parsed_http_source'] LOOP
    EXECUTE format('CREATE TRIGGER freeze_rows BEFORE UPDATE OR DELETE ON %I FOR EACH ROW EXECUTE FUNCTION research_pilot.reject_mutation()',name);
    EXECUTE format('CREATE TRIGGER freeze_table BEFORE TRUNCATE ON %I FOR EACH STATEMENT EXECUTE FUNCTION research_pilot.reject_mutation()',name);
  END LOOP;
END;
$$;
COMMIT;
