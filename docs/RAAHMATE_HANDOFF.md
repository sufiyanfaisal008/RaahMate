# RaahMate — release handoff (renamed Raahi Offline)
Brand approved: RaahMate. Tagline: Online or offline, keep moving.
Folder: D:\RaahMate. Expected local preview: http://127.0.0.1:5344/ (only once health is verified).
Backend remains the separate Raahi Offline Supabase project. Internal raahi_* table/function names, prior auth records and data remain unchanged. Old V7/V8 preview folders preserved.

## Verified pre-brand baseline
- V8 local preview http://127.0.0.1:5342/?account=login, API health HTTP 200.
- 23 unit tests, typecheck, lint, production build, dependency audit (0 findings), browser map + offline flow + QR upload + signup name / password mismatch / forgot-password / resend input validation + anonymous recovery denial PASS.
- Automatic profile bootstrap migration applied, verified in rollback-only database test: unconfirmed record creates no profile; confirmation or confirmed admin creation creates profile; user-owned update persists; synthetic test fixtures not retained.
- Private family RPC consent, ownership, invitation binding, revocation, expiry tests passed; cleanup cron actual job succeeded.
- Community ODbL candidate review fixture 3 routes / 48 OSM-provenance stops, not integrated in commercial release. PakBus pilot remains non-commercial.
- Updated RaahMate source branding, manifest, separate top Sign in / Create account buttons, login form wordmark and account links in this copy; final branded build/testing pending.

## Pending production evidence
- Actual demo/real verified account and profile save from user browser (last observed: 1 unconfirmed account, 0 profiles).
- Actual production SMTP sender/redirect settings and inbox confirmation/password recovery, actual two verified phones and restricted family consent/revocation.
- Official or appropriately licensed transit feed and commercial permission, real hosted HTTPS capacity/security, reviewed privacy/terms and operator support/contact.
- No privileged test endpoint was deployed (security review rejected temporary demo method). No real account was force-confirmed. No paid services purchased.

Run `node scripts/check-public-release.mjs` for honest release blockers; `npm run build` creates a local artifact and is not production readiness proof.
