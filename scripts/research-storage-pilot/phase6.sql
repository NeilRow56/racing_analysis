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
CREATE ROLE pilot_durable_sink NOLOGIN;
ALTER TABLE http_receipt ADD COLUMN durable_ack boolean NOT NULL DEFAULT false;
CREATE FUNCTION persist_http(receipt jsonb, body bytea) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path=research_source_evidence,pg_catalog AS $$
DECLARE
  proposed http_receipt;
  stored http_receipt;
  inserted integer;
BEGIN
  IF current_setting('synchronous_commit') <> 'on' OR current_setting('fsync') <> 'on'
    OR current_setting('full_page_writes') <> 'on' THEN
    RAISE EXCEPTION 'durable receipt settings required';
  END IF;
  proposed := jsonb_populate_record(NULL::http_receipt, receipt || '{"durable_ack":true}'::jsonb);
  IF proposed.content_sha256 IS DISTINCT FROM encode(sha256(body),'hex') THEN
    RAISE EXCEPTION 'invalid HTTP evidence hash';
  END IF;
  INSERT INTO content VALUES(proposed.content_sha256,body) ON CONFLICT DO NOTHING;
  IF NOT EXISTS (SELECT FROM content WHERE sha256=proposed.content_sha256 AND bytes=body) THEN
    RAISE EXCEPTION 'stored HTTP evidence body is corrupt';
  END IF;
  INSERT INTO http_receipt SELECT (proposed).* ON CONFLICT DO NOTHING;
  GET DIAGNOSTICS inserted = ROW_COUNT;
  SELECT * INTO STRICT stored FROM http_receipt WHERE request_id=proposed.request_id;
  IF stored IS DISTINCT FROM proposed THEN RAISE EXCEPTION 'conflicting HTTP receipt identity'; END IF;
  RETURN CASE WHEN inserted=1 THEN 'stored' ELSE 'replay' END;
END;
$$;

CREATE FUNCTION durable_http_source(source_id text) RETURNS timestamptz
LANGUAGE plpgsql SET search_path=research_source_evidence,pg_catalog AS $$
DECLARE observed timestamptz;
BEGIN
  SELECT h.observed_at INTO observed FROM parsed_http_source p
    JOIN receipt r ON r.id=p.source_receipt JOIN http_receipt h USING(request_id)
    JOIN content c ON c.sha256=h.content_sha256
  WHERE p.source_receipt=source_id AND h.durable_ack AND h.status BETWEEN 200 AND 299 AND h.body_complete
    AND h.observed_at<=r.recorded_at AND h.content_sha256=encode(sha256(c.bytes),'hex');
  IF NOT FOUND THEN RAISE EXCEPTION 'required durable HTTP source is missing or invalid'; END IF;
  RETURN observed;
END;
$$;

CREATE FUNCTION bind_durable_capture(packet bytea, proof bytea, signer text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path=research_source_evidence,pg_catalog AS $$
DECLARE doc jsonb := convert_from(packet,'UTF8')::jsonb;
BEGIN
  IF durable_http_source(doc->>'cardReceipt') >= (doc->>'scheduledOff')::timestamptz
    OR durable_http_source(doc->>'tissueReceipt') >= (doc->>'scheduledOff')::timestamptz THEN
    RAISE EXCEPTION 'durable capture source was received after scheduled off';
  END IF;
  RETURN bind_capture(packet,proof,signer);
END;
$$;

CREATE FUNCTION bind_durable_result(packet bytea, proof bytea, signer text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path=research_source_evidence,pg_catalog AS $$
DECLARE doc jsonb := convert_from(packet,'UTF8')::jsonb;
BEGIN
  IF durable_http_source(doc->>'resultReceipt') < (doc->>'resultAt')::timestamptz THEN
    RAISE EXCEPTION 'durable result source predates reported result';
  END IF;
  RETURN bind_result(packet,proof,signer);
END;
$$;

REVOKE ALL ON FUNCTION persist_http(jsonb,bytea),durable_http_source(text),
  bind_durable_capture(bytea,bytea,text),bind_durable_result(bytea,bytea,text) FROM PUBLIC;
GRANT USAGE ON SCHEMA research_source_evidence TO pilot_durable_sink;
GRANT EXECUTE ON FUNCTION persist_http(jsonb,bytea) TO pilot_durable_sink;
REVOKE EXECUTE ON FUNCTION bind_capture(bytea,bytea,text),bind_result(bytea,bytea,text) FROM pilot_evidence_verifier;
GRANT EXECUTE ON FUNCTION bind_durable_capture(bytea,bytea,text),bind_durable_result(bytea,bytea,text) TO pilot_evidence_verifier;
COMMIT;
