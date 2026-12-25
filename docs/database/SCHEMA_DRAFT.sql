-- REVIEW DRAFT ONLY: not applied or tested against Supabase. Private schema by default.
CREATE SCHEMA raahi_v1;
CREATE TABLE raahi_v1.profiles (id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE, language text NOT NULL DEFAULT 'en' CHECK(language IN ('en','ur','roman','sd')));
CREATE TABLE raahi_v1.areas (id uuid PRIMARY KEY, label text NOT NULL);
CREATE TABLE raahi_v1.operators (id uuid PRIMARY KEY, label text NOT NULL);
CREATE TABLE raahi_v1.pack_versions (id uuid PRIMARY KEY, pack_key text NOT NULL, version text NOT NULL, source text NOT NULL, license text NOT NULL, checksum text NOT NULL, published_at timestamptz NOT NULL, UNIQUE(pack_key,version));
CREATE TABLE raahi_v1.stops (version_id uuid REFERENCES raahi_v1.pack_versions(id), id text, area_id uuid REFERENCES raahi_v1.areas(id), label text NOT NULL, demo_x numeric, demo_y numeric, PRIMARY KEY(version_id,id));
CREATE TABLE raahi_v1.routes (version_id uuid REFERENCES raahi_v1.pack_versions(id), id text, operator_id uuid REFERENCES raahi_v1.operators(id), direction text NOT NULL CHECK(direction IN ('OUT','IN')), PRIMARY KEY(version_id,id));
CREATE TABLE raahi_v1.route_stops (version_id uuid, route_id text, stop_id text, seq int CHECK(seq>=0), minutes_from_previous int CHECK(minutes_from_previous>=0), PRIMARY KEY(version_id,route_id,seq), FOREIGN KEY(version_id,route_id) REFERENCES raahi_v1.routes(version_id,id), FOREIGN KEY(version_id,stop_id) REFERENCES raahi_v1.stops(version_id,id));
CREATE TABLE raahi_v1.fare_rules (version_id uuid, route_id text, fare_pkr int NOT NULL CHECK(fare_pkr>=0), PRIMARY KEY(version_id,route_id), FOREIGN KEY(version_id,route_id) REFERENCES raahi_v1.routes(version_id,id));
CREATE TABLE raahi_v1.crowd_reports (reporter_id uuid REFERENCES raahi_v1.profiles(id) ON DELETE CASCADE, client_id uuid, version_id uuid, route_id text, status text NOT NULL, observed_at timestamptz NOT NULL, PRIMARY KEY(reporter_id,client_id), FOREIGN KEY(version_id,route_id) REFERENCES raahi_v1.routes(version_id,id));
CREATE INDEX crowd_route_time ON raahi_v1.crowd_reports(version_id,route_id,observed_at);
CREATE TABLE raahi_v1.journeys (id uuid PRIMARY KEY, owner_id uuid NOT NULL REFERENCES raahi_v1.profiles(id) ON DELETE CASCADE, version_id uuid NOT NULL REFERENCES raahi_v1.pack_versions(id), ended_at timestamptz, expires_at timestamptz NOT NULL);
CREATE INDEX journey_owner ON raahi_v1.journeys(owner_id);
CREATE TABLE raahi_v1.share_grants (id uuid PRIMARY KEY, journey_id uuid NOT NULL REFERENCES raahi_v1.journeys(id) ON DELETE CASCADE, token_hash text NOT NULL UNIQUE, expires_at timestamptz NOT NULL, revoked_at timestamptz);
CREATE TABLE raahi_v1.last_positions (journey_id uuid PRIMARY KEY REFERENCES raahi_v1.journeys(id) ON DELETE CASCADE, location geography(point,4326), observed_at timestamptz NOT NULL);
CREATE TABLE raahi_v1.notifications (id uuid PRIMARY KEY, owner_id uuid NOT NULL REFERENCES raahi_v1.profiles(id) ON DELETE CASCADE, kind text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE raahi_v1.audit_events (id uuid PRIMARY KEY, actor_id uuid REFERENCES raahi_v1.profiles(id) ON DELETE SET NULL, event_type text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
-- Requires isolated PostGIS extension/schema review. No direct client grants until verified.
DO $$ DECLARE t text; BEGIN FOR t IN SELECT tablename FROM pg_tables WHERE schemaname='raahi_v1' LOOP EXECUTE format('ALTER TABLE raahi_v1.%I ENABLE ROW LEVEL SECURITY',t); END LOOP; END $$;
CREATE POLICY own_profile ON raahi_v1.profiles FOR SELECT TO authenticated USING (id=(SELECT auth.uid()));
CREATE POLICY own_journey ON raahi_v1.journeys FOR SELECT TO authenticated USING (owner_id=(SELECT auth.uid()));
CREATE POLICY own_report ON raahi_v1.crowd_reports FOR SELECT TO authenticated USING (reporter_id=(SELECT auth.uid()));
CREATE POLICY own_notifications ON raahi_v1.notifications FOR SELECT TO authenticated USING (owner_id=(SELECT auth.uid()));
-- No mutation policies or client grants yet. Grants, latest position, revocation, expiry,
-- admin permissions, and PostGIS deployment must be separately tested before any connection.
