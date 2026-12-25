# Raahi Offline V7 — verified local release candidate
Date: 25 Dec 2026 (PKT)
Folder: D:\Raahi-Offline-v7
Live local preview: http://127.0.0.1:5335/
Account page: http://127.0.0.1:5335/?account=confirm
Launcher: Run-Local.cmd (already-running preview should not be launched twice).

## Completed and verified
- 14-section animated landing from V3, responsive design, dark scrollbar improvements.
- Karachi place search: 3,602 deduplicated mapped places and transport stops; input-only suggestions, From/To, keyboard selection, no prefilled fictional defaults.
- Real published non-commercial transit pilot: 20 routes, 849 stops, 40 directional patterns, scheduled trips where supplied, no invented fares or live positions. Interactive detailed street map, navigation, selected points, route polylines; saved map and route planner work offline.
- Repaired MapLibre module worker with version-pinned local JS asset and correct static MIME; actual Chrome map rendered.
- Styled QR upload and actual image decoding; explicitly practice QR only. Real transit-issued QR codes not supplied.
- Real Supabase email/password Auth UI: sign in, create account, forgot password, reset callback, verified profile; actual app requires confirmed email, owner-only profile RLS. One real account record observed, confirmation not yet observed; no real credentials read.
- Private cloud family: verified email-bound one-use invite, two-minute fresh approximate check-ins, consent up to one hour, stop/revoke/remove/leave/close, no background tracking, private SQL RPC and RLS, local place label never shares check-in with map tile service. Separate local practice stays isolated.
- Cleanup cron scheduled each minute; actual run succeeded. No historical trail retained by implemented app.
- Privacy / Terms drafts in docs/legal, need legal review.

## Verified tests
- Unit 23/23 PASS; TypeScript PASS; production build PASS; lint PASS (vendored third-party worker excluded), production dependency audit 0 vulnerabilities.
- Browser V7 PASS: real input & published route; detailed online map with selected points; offline reopen/refresh; custom QR image decode and filename; sign-in/signup/forgot-password UI; mobile layout; cloud family sign-in gate and local practice entry; recovery callback will not allow password change without valid session. No emails or real login used by automated browser tests.
- API V7 PASS on rerun with realistic startup wait: pack integrity, unknown version, consent, stale reports, duplicate rejection, persistence after API restart and local assistant intent. Initial ten-second startup timeout noted; no app data changed.
- Cloud DB synthetic rollback tests PASS: wrong-email invite, unrelated account access denied, consent/rounding gate, owner-only removal, stop/revoke, membership removal, replay, stale and expired locations hidden, expiry rejects check-in, circle close. Fixtures not retained.
- Supabase anonymous profile SELECT denied; private family tables have RLS and direct anon/authenticated table access denied; RPC only authenticated, validates caller. Supabase Auth endpoint HTTP 200. No actual two-phone workflow verified yet.
- V7 local landing, transit-pack and API health HTTP 200. Earlier user previews preserved.

## Actual production blockers
1. Real inbox confirmation and reset: configure Raahi Authentication URL allowlist, verify user email delivery with user's own account. Default Supabase SMTP is restricted and low-volume; custom SMTP and verified sender required for public users. Do not disable confirmation or expose secrets.
2. Actual two-device signed-in family flow with consent; confirm profile save and cross-account isolation in hosted setting.
3. Published transit snapshot from PakBus is non-commercial. Commercial use needs permission; confirm transport data quality, routes, fares/timetables, expiration and permissions before a live public deployment. OSM attribution/ODbL applies.
4. Production hosting over HTTPS, capacity/security testing, monitoring, privacy/terms legal review, account deletion/data export process; test actual service under intended traffic. Supabase advisor includes intentional RPC/policies design notes and password breach protection warning; review available plan controls.
5. Practice QR, crowd reports and route simulation use test data, not real operator deployment. Offline pack and UI remain useful independently.

No public deployment has been performed. No paid service was purchased. No old project or previous preview data overwritten. App uses the user's separately approved free Raahi Supabase project, not SheherSaathi.

Final additional QA: 14-section landing desktop/mobile/tablet, scroll anchors, mobile menu, budget/reminder demos, FAQ, app CTA, reduced motion and no page errors PASS. Local bounded load: 100 reads, 10 concurrent, 0 failures, p50 27 ms, p95 92 ms, max 109 ms; no hosted capacity claim. API readiness and homepage confirmed on port 5335.
