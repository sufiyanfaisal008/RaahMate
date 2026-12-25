<PARSED TEXT FOR PAGE: 1 / 12>
CODESTORM    /   MOVING THE CITY                                KARACHI




Raahi Offline
Internet khatam, safar nahi.




                                      R3


                                    E Park




                 R1                                        R2


A Home                  B Market               C Library            D College




The offline test
Save the demo network. Turn off data. Reopen the app, choose a
route under PKR 60 and get a stop reminder.




SUFIYAN FAISAL / PRODUCT & ENGINEERING BRIEF                     01 / 12
<PARSED TEXT FOR PAGE: 2 / 12>
RAAHI   /   MOVING THE CITY                                                    BRIEF / 01



Build Raahi Offline
Act as my full-stack engineer, product designer and QA lead. Build and run a working
offline-first transport PWA for Sufiyan Faisal in Karachi, Pakistan. Enter only the
CodeStorm Moving the City track. Use the tagline “Internet khatam, safar nahi.”




   01       The primary promise
  A first-time commuter saves one route pack online. After losing data, they reopen Raahi,
  compare fares, scan a bus card, follow stops and receive a foreground reminder. Make this
  work without a server response or an AI key.




   02       Inspect and preserve
  Check OS, Node, npm, Git status, free space and ports. Prefer D:\Raahi-Offline on
  Windows. Preserve existing files, SheherSaathi and its Supabase project. If Windows is
  unavailable, build in your workspace and return a tested Windows-ready ZIP. Never claim
  remote PC access without evidence.



   03       Scope and cost
  Use fictional stops, routes and prices throughout the demo. Keep a visible Demo network
  label. Do not buy services, deploy publicly, reset databases or send real messages. Run
  locally without credentials. Use a separate test database or an isolated persistent local
  adapter.



   04       How to work
  Start coding after a short audit. Finish the offline journey first. Run tests as you go.
  Continue independent tasks if an integration is unavailable. Keep STATUS.md with
  implemented, tested, simulated, planned and blocked items. Report failures honestly.




RAAHI OFFLINE / SUFIYAN FAISAL                                                           02 / 12
<PARSED TEXT FOR PAGE: 3 / 12>
RAAHI   /   MOVING THE CITY                                                    BRIEF / 02



Design for a commuter
Someone carrying a bag at a busy stop should be able to find the next action with one
hand. Put the next stop and remaining distance ahead of secondary information.




   01       Entry and language
  Start with English selected. Offer Urdu, Roman Urdu and Sindhi. Save the choice locally.
  Use RTL for Urdu and Sindhi, preserve number direction and test script shaping. Bundle
  fonts locally. Changing language must preserve route and download state.




   02       Visual identity
  Create an original bus and route-pin logo. Use midnight navy #071D32, lime #B6F34B,
  emerald #087E69 and cloud #F4F7FA. Use navy text on lime. Choose Manrope and a
  tested Arabic-script font. Draw a Karachi skyline and route line with local SVG assets.




   03       Home and navigation
  Show Offline ready, Needs download or Update available with pack date. Put From, To,
  Swap, Budget and Find route above the fold. Offer saved trips and Scan bus. Mobile tabs
  are Home, Routes, Scan, Trip and Settings. Desktop uses a left panel with a map beside it.




   04       Accessible interaction
  Use 16 to 18 px body text, 48 px touch targets, visible focus and short transitions. Respect
  reduced motion. Pair icons with text. Provide a stop list, manual code entry, typed search
  and visual alerts. Offer previously downloaded voice prompts only when available.




RAAHI OFFLINE / SUFIYAN FAISAL                                                           03 / 12
<PARSED TEXT FOR PAGE: 4 / 12>
RAAHI   /   MOVING THE CITY                                                     BRIEF / 03



Make offline mode real
Use Next.js App Router, React and strict TypeScript for the PWA. Use Tailwind,
accessible controls, motion sparingly, Dexie over IndexedDB and a service worker. Keep
core screens independent of server rendering after installation.




   01       Prepare the device
  Precache the versioned shell, scripts, styles, local fonts, icons, translations, scanner and
  offline navigation fallback. Test every core screen after a cold reopen. Avoid online-only
  imports, remote fonts and navigation that needs a fresh server payload.




   02       Download a pack
  Show area, size, version, source, licence, last review and date. Check available space.
  Fetch, validate structure and checksum, then switch the active version atomically. Keep
  the last good copy if interrupted. Pin the active journey to its original version.




   03       Offline map
  Ship a small original, labelled schematic for the fictional network. Include a searchable stop
  list and routes as local data. For real coverage use licensed offline vector packages with
  attribution and local styles. Never bulk-download public tiles without permission.




   04       Failure handling
  Mark ready only after a local read-back and cache check. If storage is missing or cleared,
  explain how to download again. On first launch without a pack, show an honest unavailable
  state where the shell exists. Keep saved routing usable during API failure.




RAAHI OFFLINE / SUFIYAN FAISAL                                                            04 / 12
<PARSED TEXT FOR PAGE: 5 / 12>
RAAHI   /   MOVING THE CITY                                                   BRIEF / 04



Build a reproducible route engine
Use this invented teaching network. Coordinates below are metres on a fictional grid.
Never feed them to GPS or present these stops, fares and times as Karachi travel
advice.




   01       Fixture
  A Home (0,0), B Market (600,0), C Library (1200,0), D College (1800,0), E Park (900,500), F
  Depot (2500,900). F is isolated. Service R1 goes A > B > C in 8 + 7 minutes for PKR 40. R2
  goes C > D in 10 minutes for PKR 30. R3 goes A > E > D in 18 + 17 minutes for PKR 50.




   02       Rules
  All three services run one way in this fixture. Charge once per boarding. Add five minutes
  per transfer, zero initial wait. Track stop and boarded service in the graph. Preserve
  nondominated time and fare labels for budget searches. Limit transfers and avoid cycles.




   03       Expected results
  A to D fastest takes 30 minutes for PKR 70 via C. Cheapest takes 35 minutes for PKR 50 via
  E. A PKR 60 budget selects R3. PKR 40 gives no affordable route. A to F returns no
  connection. A to A returns already there. Do not invent a reverse route.




   04       Journey details
  Show stop sequence, boarding points, transfer instructions, cost breakdown and
  assumptions. Add leave-by planning with an editable buffer. For equal outward and return
  costs, monthly expense equals one-way fare times two times travel days. Allow a different
  return fare.




RAAHI OFFLINE / SUFIYAN FAISAL                                                          05 / 12
<PARSED TEXT FOR PAGE: 6 / 12>
RAAHI   /   MOVING THE CITY                                                     BRIEF / 05



Scan, travel and get off
Generate a printable demo QR for R1 outbound plus a second for R3. The scanner must
decode locally after the pack is installed. Include the printed code under each QR for
camera-free use.




   01       Bus card
  Encode RAAHI|1|DEMO|v1|R1|OUT as a plain payload. Validate exact field count, format
  version, pack, service and direction against local data. Never open arbitrary links or
  execute QR contents. Reject unknown routes and explain pack mismatches.




   02       Travel screen
  Show direction, next stop, stops remaining, destination, progress, offline status and End
  trip. Offer missed-bus replanning from the selected stop. If the rider reaches the end of R1,
  show a transfer to R2 for College.




   03       Two location modes
  Use an explicitly labelled simulator for the fictional grid. Include Play, Pause, Advance,
  Reset and GPS unavailable. For a verified geographic pack, request GPS only after a tap.
  Reject stale or inaccurate fixes. Stop watchers on end, sign-out or consent withdrawal.




   04       Wake Me Up
  Let riders choose 500 m, 1 km, 2 km or one stop before. Use remaining route distance.
  Require two fresh, reliable approach samples and fire once per selected leg. Offer a large
  visual alert and optional supported vibration. Provide Next stop manually if location fails.
  Never promise locked-screen delivery.




RAAHI OFFLINE / SUFIYAN FAISAL                                                             06 / 12
<PARSED TEXT FOR PAGE: 7 / 12>
RAAHI   /   MOVING THE CITY                                                    BRIEF / 06



Help without a data connection
Offline assistance must work with deterministic local rules. Optional cloud assistance
can interpret a question but must never invent a bus, departure, fare, road condition or
vehicle position.




   01       Local assistant
  Use a multilingual alias dictionary, stop search and number extraction. Parse “Home se
  College 60 rupay mein” into A, D and PKR 60. Ask one short question for missing or
  ambiguous stops. Route the result through the same local planner. Test equivalent
  prompts in all four languages.



   02       Online assistant
  Call Gemini through NestJS only when configured and explicitly selected. Validate
  structured intent, origin, destination, budget and language. Resolve all stop IDs locally.
  Reject unsupported actions. On timeout, no key or network loss, return to local search and
  keep user input.



   03       Family check-in
  Offline, prepare a short SMS with an optional chosen landmark, destination and time.
  Preview the audience and message before opening the device composer. Offer Copy text.
  Sending requires a supported mobile service and may cost money. Never mark a draft
  delivered or silently retry.



   04       Share a route
  Create a separate itinerary QR with pack version, origin, destination and route IDs. Exclude
  identity, phone and GPS. Validate it on a second device with a compatible pack. This
  transfers instructions, not live tracking. Make all offline drafts removable.




RAAHI OFFLINE / SUFIYAN FAISAL                                                           07 / 12
<PARSED TEXT FOR PAGE: 8 / 12>
RAAHI   /   MOVING THE CITY                                                  BRIEF / 07



Connect only when needed
Build a NestJS TypeScript API with validated DTOs, controllers, services, repositories,
permission guards and OpenAPI. Run Next on 3000 and Nest on 4100 where free. Keep
planning and scanning available to guests.




   01       API contract
  Under /api/v1 expose GET /health, /packs, /packs/:id/versions/:version, /routes and
  /stops. Add POST /reports, /sync and GET /routes/:id/crowding. Return validation errors,
  source timestamps and stable IDs. Add POST /assistant/intent with local fallback.




   02       Sync queue
  Keep opt-in crowd reports in an IndexedDB outbox with client UUID, route, direction,
  status, observed time and retry count. Use an idempotency key. Recheck permission and
  freshness before upload. Drop expired reports and retry transient failures with backoff.
  Offer Sync now and Delete pending.



   03       CrowdBus extension
  Offer voluntary boarding and seat availability reports. Group by route, direction, segment
  and time. Separate conflicting or ambiguous signals. Suppress sparse groups, test against
  known trips and show Unknown if evidence is weak. Label estimates and simulations
  clearly.



   04       Family extension
  Create a temporary invitation with explicit traveller consent. Offer POST /journeys,
  /journeys/:id/grants, /viewer/exchange and /journeys/:id/end. Support a latest-position
  update and revocation. Show last update time when offline. Do not queue old GPS points
  for later upload.




RAAHI OFFLINE / SUFIYAN FAISAL                                                         08 / 12
<PARSED TEXT FOR PAGE: 9 / 12>
RAAHI   /   MOVING THE CITY                                                    BRIEF / 08



Keep data small and private
Use versioned local tables for offline use and a separate PostgreSQL or Supabase
schema for optional network features. Generate SQL migrations, foreign keys, indexes,
fictional seeds, DBML and an ERD.




   01       On the phone
  Store packs, stops, aliases, routes, ordered route_stops, fare_rules, preferences,
  favourites, trip_state and outbox. Key transport records by pack version and entity ID.
  Store progress as a stop index instead of a raw GPS trail. Support delete pack and clear
  private data.



   02       Transport database
  Use pack_versions(id, source, licence, checksum, published_at), stops(id, version_id,
  label, point), routes(id, version_id, direction, fare_pkr), route_stops(route_id, stop_id,
  sequence, minutes_from_previous). Enforce version consistency and unique route
  sequence.



   03       Optional online tables
  Use profiles, crowd_reports, journeys, share_grants, last_positions and audit_events.
  Unique reporter plus client UUID prevents duplicate reports. One latest point per trip.
  Store grant hashes and expiry. Ended journeys lose precise data. Separate public
  aggregates from private writes.



   04       Security checks
  Use Supabase Auth and row-level policies where enabled. Check ownership in NestJS too.
  Require short-lived viewer access, expiry on every read, immediate revocation online and
  redacted logs. Never cache private responses. Keep DATABASE_URL and GEMINI_API_KEY
  server-side. Supply a blank .env.example.




RAAHI OFFLINE / SUFIYAN FAISAL                                                           09 / 12
<PARSED TEXT FOR PAGE: 10 / 12>
RAAHI   /   MOVING THE CITY                                                   BRIEF / 09



Build in twelve hours
Prioritize a complete offline journey. The six time blocks are estimates. If time runs
short, protect the offline demonstration and defer optional connected services.




   01       Hours 00 to 04
  Inspect the workspace. Create apps/web, apps/api, packages/contracts, fixtures, tests
  and docs. Build language selection, navigation and download manager in the first two
  hours. Use the next two for schema validation, local search, a schematic and the route
  engine.



   02       Hours 04 to 08
  Implement scanner, manual code and printable bus cards by hour six. Then build trip
  progress, transfer instructions, simulated location, the reminder and manual fallback.
  Confirm that none of these flows needs the backend.




   03       Hours 08 to 12
  Add local language intents, expense planning, a small persisted API and sync tests by hour
  ten. Spend the last two hours on offline regression, keyboard and RTL checks, mobile
  layout, screenshots and rehearsal. Do not risk the demo for an unverified integration.




   04       After the prototype
  Prioritize route data partnerships and field checks. Then pilot crowd estimates, family
  viewer links, accessible route attributes and approved map downloads. Evaluate native
  background support separately. Do not advertise citywide coverage from the pilot.




RAAHI OFFLINE / SUFIYAN FAISAL                                                             10 / 12
<PARSED TEXT FOR PAGE: 11 / 12>
RAAHI   /   MOVING THE CITY                                                       BRIEF / 10



Prove the result
Run all available checks. Give exact commands, results and limitations. The acceptance
standard is a second launch with networking disabled, followed by a complete journey
with no server dependency.




   01       Offline test
  Build production assets. Open online, save v1, wait for worker control and verify readiness.
  Disable the network, close all app tabs, reopen the saved URL and refresh. Search A to D,
  select R3 under PKR 60, scan the R3 QR and simulate two fresh approaches within 500 m.
  Show exactly one reminder.



   02       Failure tests
  Test a corrupted v2 update, missing pack, camera denial, invalid QR, unknown stop, stale
  GPS, budget failure and no Gemini key. Reconnect and retry one queued report twice.
  Verify one server row and persistence after restart. With online grants, test revocation
  from another session.



   03       Interface checks
  Test 360, 390, 768 and 1366 px, keyboard navigation, zoom, reduced motion and RTL. Use
  Playwright for repeatable offline tests. Distinguish a simulator pass from a physical phone
  test. Include a manual camera test with printed QR and a secure origin.




   04       Deliverables
  Provide a source ZIP, lockfile, Windows start guide, setup scripts, .env.example, demo
  fixtures, QR cards, screenshots, ERD, API docs and test evidence. Provide working dev,
  build, start, lint, typecheck, test and test:e2e scripts. Start both services and verify actual
  URLs. Begin now.




RAAHI OFFLINE / SUFIYAN FAISAL                                                              11 / 12
<PARSED TEXT FOR PAGE: 12 / 12>
PRINTABLE TEST KIT / FICTIONAL NETWORK



Scan a bus without mobile data
                                           R3


                                        E Park




                 R1                                                     R2


A Home                     B Market                   C Library                  D College




Print this page or open it on a second device. Use the Raahi scanner after saving DEMO
v1. These codes contain text only. Depot F has no service.




  R1 / via Market                                 R3 / via Park




    RAAHI|1|DEMO|v1|R1|OUT                          RAAHI|1|DEMO|v1|R3|OUT



Expected result / R1 ends at Library. Transfer to R2 for College. R3 goes directly to
College via Park for PKR 50.



RAAHI OFFLINE / SUFIYAN FAISAL                                                      12 / 12