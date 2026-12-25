# Raahi Offline V5/V6 pilot status — 2026-12-25

## Verified V5 on Windows
- Source: D:\Raahi-Offline-v5; preview http://127.0.0.1:5331/; earlier previews preserved.
- 23 unit tests, TypeScript, production compile, dependency audit (0 findings), passenger browser test, offline close/reopen/refresh, QR image decoding and mobile account validation passed.
- Actual detailed online basemap failed because its worker did not load; saved map worked. V6 local worker fix under verification.
- Karachi place search uses the saved OSM place pack plus published transport stops; filtered source is a published non-live pilot snapshot.
- Source: PakBus data portal https://pakbus.app/data (non-commercial use; commercial permission required); feed https://pakbus.app/gtfs/feeds.json, release 10677193a36cc65d80f45a0da3ee99d5e515f5babd3fd3a184041f8458803143, SHA-256 verified, 2026-12-16 to 2027-01-15. Import: 20 routes, 849 mapped stops, 40 directional patterns, 4 scheduled patterns, 841 scheduled trips, 37 route shapes, no published Karachi fares. Reference directory https://smta.gos.pk/route-map.
- Online street map source: https://openfreemap.org/ (OpenFreeMap, OpenMapTiles and OSM contributors). External availability not guaranteed; no third-party tiles bulk-downloaded; user selection controls viewport.
- No fabricated fare, live vehicle position or arrival time. Practice network explicitly fictional; real stops/routes pilot and no commercial release without rights.

## Supabase cloud pilot
- Separate free project Raahi Offline, owner-authorized organization, no prior project modified.
- Real Auth email/password API and owner-only profile RLS; anonymous profile GET HTTP 401. Local account form validation passed. Actual confirmation email and real signup/password reset must be tested by owner. Production requires confirmed redirect allowlist, custom SMTP and mail delivery tests.
- Private family RPC migration applied. Three RLS tables with direct anonymous/authenticated SELECT denied; anon cannot execute RPC. Transactional synthetic fixture test passed owner/create, email-bound invitation, outsider isolation, consent gate, rounded check-in, owner-only removal, revocation, membership removal and replay. Fixture users rolled back (count 0); no real family locations or credentials used.
- V6 frontend and reset flow currently being tested. Cloud sharing uses manual opt-in, 1-hour consent, coordinates rounded to 3 decimals and hidden beyond 2 minutes. No background GPS. Offline account/route fallback deliberately separate.
- Actual two-phone account acceptance, email delivery and hosted load/security testing pending.
- Redirect allowlist for pilot: http://127.0.0.1:5333/** (or exact http://127.0.0.1:5333/?account=confirm and http://127.0.0.1:5333/?account=recovery); configure the correct project only. No production public URL yet.

## Release blockers
Commercial transit license, validated real routes/fare/timetable sourcing, real inbox confirmation/password reset, cross-phone signed-in verification, hosted URL with TLS, email policy/SMTP, capacity and privacy review. Do not expose SQLite/local practice or use guest IDs as real accounts.

## V6 verification (completed)
- Build, lint, typecheck, 23/23 unit tests, production dependency audit 0 findings.
- Browser with actual detailed street map and transit markers, offline reopen + real published planner, styled QR upload and decoding, login/signup and forgot-password UI, cloud-family sign-in gate, local practice entry, mobile layout all passed. No email was sent by browser test.
- Cloud expiry/revocation further verified through rollback-only synthetic fixture. Cron cleanup scheduled each minute to erase stale/expired last check-ins; actual job execution will be checked separately.
- Supabase security advisor: intentional private tables have RLS with no direct policies or grants; authenticated SECURITY DEFINER RPC is deliberately narrow and tested; password breach protection warning still requires account/plan settings. Reference https://supabase.com/docs/guides/security/production-checklist.
- Supabase default SMTP is limited to organization-member email addresses and a small shared quota; for real users configure custom SMTP and exact redirect allowlist. Reference https://supabase.com/docs/guides/auth/auth-smtp and https://supabase.com/docs/guides/auth/redirect-urls.
