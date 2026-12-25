# Raahi Offline
Internet khatam, safar nahi. CodeStorm / Moving the City. Founder: Sufiyan Faisal.

**Local fictional MVP, not real Karachi transit or a production cloud platform.**

## Windows
Extract this folder to D:\Raahi-Offline (or a fresh folder; do not overwrite existing work). Node.js 22.13+ required. In CMD inside the folder:
```
npm ci
npm run build
npm run start
```
Open http://127.0.0.1:3000/ (API http://127.0.0.1:4100/api/v1/health, Swagger http://127.0.0.1:4100/docs). Keep CMD open. If ports conflict, in CMD use `set PORT=5318` and `set API_PORT=4318` before start. Alternatively Install-Raahi.cmd then Start-Raahi.cmd. No credentials or paid service required for MVP. npm installation requires Internet once. Local SQLite file lives in data/; never overwrite your existing data.

## Demo
1. Choose language and enter as guest. Open Downloads, save DEMO v1, wait for Offline ready.
2. Disable network; close/reopen localhost and refresh. Home → College, budget 60 PKR selects R3 via Park.
3. Scan R3 printable card (image supported), or use exact manual code RAAHI|1|DEMO|v1|R3|OUT.
4. Start journey, choose 500 m and play simulator; foreground reminder. No real GPS.
5. Queue voluntary crowd report while offline, reconnect and Sync now.
6. Local assistant: "Home se College 60 rupay mein". Use fare calculator, save trips and prepare an SMS check-in.
7. Use Settings for language, theme and local data controls.

## Checks
`npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e`. For Playwright on Windows, first run `npx playwright install chromium`.

No public deployment; real Auth, live PostgreSQL/PostGIS/RLS, Gemini online mode, verified geographical routes, family viewer, real transport feeds and admin operations are not implemented yet. The SQL schema is review-only. See docs/STATUS.md.

Additional failure test: `npm run test:failures` (requires Chromium as above).
