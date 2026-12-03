BEGIN;
DO $$
BEGIN
  IF current_database()<>'research_pilot' OR current_user<>'pilot_owner'
    OR inet_server_addr() IS NOT NULL OR current_setting('listen_addresses')<>''
    OR current_setting('port')<>'55493'
    OR current_setting('data_directory') !~ '^/(private/)?tmp/racing-pilot[.][A-Za-z0-9]+/pg$'
    OR current_setting('unix_socket_directories')<>regexp_replace(current_setting('data_directory'),'/pg$','/socket')
    OR current_setting('unix_socket_permissions')<>'0700'
  THEN RAISE EXCEPTION 'migration requires a disposable research pilot cluster'; END IF;
END;
$$;
SET LOCAL search_path=research_source_evidence,pg_catalog;
CREATE ROLE pilot_shadow_worker LOGIN IN ROLE pilot_durable_sink;
CREATE FUNCTION shadow_server_identity() RETURNS jsonb
LANGUAGE sql SECURITY DEFINER SET search_path=pg_catalog AS $$
  SELECT jsonb_build_array(session_user,current_database(),current_setting('data_directory'),
    current_setting('unix_socket_directories'),current_setting('listen_addresses'),inet_server_addr() IS NULL,
    current_setting('unix_socket_permissions'),current_setting('fsync'))
$$;
REVOKE ALL ON FUNCTION shadow_server_identity() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION shadow_server_identity() TO pilot_shadow_worker;
CREATE TABLE shadow_handoff_receipt (
  request_id uuid PRIMARY KEY REFERENCES http_receipt,
  archive_delivery integer NOT NULL REFERENCES archive_http_replay(delivery)
);
CREATE FUNCTION link_shadow_receipt(new_id uuid, delivery_id integer) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path=research_source_evidence,pg_catalog AS $$
DECLARE matched boolean;
BEGIN
  SELECT a.archive_match INTO matched FROM archive_http_replay a
    JOIN http_receipt old ON old.request_id=a.request_id
    JOIN http_receipt fresh ON fresh.content_sha256=old.content_sha256
    JOIN content bytes ON bytes.sha256=fresh.content_sha256
    WHERE a.delivery=delivery_id AND fresh.request_id=new_id
      AND fresh.durable_ack AND fresh.body_complete AND fresh.status BETWEEN 200 AND 299
      AND bytes.sha256=encode(sha256(bytes.bytes),'hex');
  IF NOT FOUND THEN RAISE EXCEPTION 'shadow receipt fails archived body admission'; END IF;
  INSERT INTO shadow_handoff_receipt VALUES (new_id,delivery_id) ON CONFLICT DO NOTHING;
  IF NOT EXISTS(SELECT FROM shadow_handoff_receipt WHERE request_id=new_id AND archive_delivery=delivery_id)
    THEN RAISE EXCEPTION 'conflicting shadow source link'; END IF;
  RETURN CASE WHEN matched THEN 'admitted' ELSE 'durable_conflict' END;
END;
$$;
REVOKE ALL ON FUNCTION link_shadow_receipt(uuid,integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION link_shadow_receipt(uuid,integer) TO pilot_shadow_worker;
CREATE TRIGGER immutable_shadow BEFORE UPDATE OR DELETE ON shadow_handoff_receipt
FOR EACH ROW EXECUTE FUNCTION research_pilot.reject_mutation();
CREATE TRIGGER immutable_shadow_table BEFORE TRUNCATE ON shadow_handoff_receipt
FOR EACH STATEMENT EXECUTE FUNCTION research_pilot.reject_mutation();
CREATE VIEW shadow_archive_settlement AS
SELECT s.request_id, e.event_id FROM shadow_handoff_receipt s
JOIN archive_http_replay a ON a.delivery=s.archive_delivery
JOIN replayed_archive_settlement e ON e.request_id=a.request_id;
COMMIT;
