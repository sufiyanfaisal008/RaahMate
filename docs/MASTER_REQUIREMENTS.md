You are my lead Senior Full-Stack Software Engineer,
Software Architect, UI/UX Designer, AI Engineer,
Database Architect and QA Engineer.

I am developing a project called Raahi Offline for
CodeStorm Hack Day Karachi.

PROJECT NAME: Raahi Offline
FOUNDER: Sufiyan Faisal
TRACK: Moving the City
TAGLINE: Internet khatam, safar nahi.

I have attached two important project documents:

1. Raahi-Offline-Dot-Brief.pdf
2. Raahi-Offline-Master-Prompt.md

Read both files completely before starting development.

Treat them as the master project requirements.

Your responsibility is to build the actual working
full-stack application with frontend, backend, database,
offline functionality, animations and complete testing.

====================================================
1. PROJECT OBJECTIVE
====================================================

Build an intelligent public transportation platform
for Karachi that continues working without internet
after the initial installation and route download.

A citizen should be able to download transport information
once and continue using important features offline.

The application should help students, employees,
elderly people, families, tourists and people with
limited mobile data.

Focus exclusively on the Moving the City track.

====================================================
2. PROJECT SETUP
====================================================

Preferred project directory:

D:\Raahi-Offline

Inspect my Windows environment first if accessible.

Check Node.js, npm, Git, available disk space,
existing projects and available ports.

Preserve all previous projects including SheherSaathi.

Do not overwrite any existing database or project.

If you cannot access my Windows machine, build the
complete application in your available workspace
and provide a downloadable Windows-ready source ZIP.

Do not purchase any services.

====================================================
3. TECHNICAL STACK
====================================================

Frontend:

- Next.js App Router
- React
- Strict TypeScript
- Tailwind CSS
- Shadcn UI
- Framer Motion
- Lucide React
- Zustand
- TanStack Query
- React Hook Form
- Zod
- PWA support

Backend:

- NestJS
- TypeScript
- REST APIs
- Swagger documentation
- Authentication guards
- DTO validation
- Realtime updates

Online database:

- Supabase PostgreSQL
- Supabase Auth
- PostGIS
- Supabase Realtime
- Row Level Security

Offline database:

- IndexedDB
- Dexie.js
- Service Worker
- Cache Storage
- Versioned offline route packs
- Local sync queue

Maps:

- MapLibre
- Licensed offline map packages
- Browser Geolocation API
- Local route calculation
- Dijkstra or A* algorithm

Artificial intelligence:

- Gemini API through backend
- Offline multilingual intent detection
- Local route search
- Deterministic fare calculation

QR system:

- Offline QR scanner
- QR generator
- Manual code entry
- Printable bus QR cards

====================================================
4. PREMIUM UI AND DESIGN
====================================================

Build a premium international-quality mobility
application with a strong Karachi identity.

The interface should feel modern, futuristic,
trustworthy, smooth and professional.

Brand colors:

Midnight Navy: #071D32
Electric Lime: #B6F34B
Emerald: #087E69
Cloud White: #F4F7FA

Use Manrope or a compatible modern font.

Use appropriate Urdu and Sindhi fonts.

Create an original logo combining transportation,
location and navigation.

Design requirements:

- Animated Karachi skyline
- Animated bus routes
- Smooth page transitions
- Premium interactive cards
- Floating map controls
- Animated location indicators
- Modern bottom navigation
- Responsive sidebar
- Light and dark themes
- Skeleton loading
- Smooth hover effects
- Responsive mobile layouts
- Accessible typography
- Professional illustrations

Do not create a generic admin template.

Do not leave excessive empty spaces.

Every screen must have consistent design,
responsive layouts and working interactions.

====================================================
5. LANGUAGE AND ACCESSIBILITY
====================================================

The first screen should allow language selection.

Default language must be English.

Support:

- English
- Urdu
- Roman Urdu
- Sindhi

Implement RTL layouts where required.

Store languages locally so they work offline.

Use simple conversational language.

Provide:

- Large readable buttons
- Icons with text
- Voice guidance where supported
- Manual search
- Readable stop names
- Low-data mode
- Accessible navigation
- Reduced motion

Make the application understandable for people
with limited literacy.

====================================================
6. REQUIRED APPLICATION SCREENS
====================================================

Build complete working pages for:

01. Splash screen
02. Language selection
03. Landing page
04. Registration
05. Login
06. Guest access
07. Citizen dashboard
08. Offline download manager
09. Interactive Karachi map
10. Journey planner
11. Route search results
12. Bus details
13. Bus stop details
14. QR scanner
15. Active journey
16. Wake Me Up alerts
17. Family journey sharing
18. Family viewer
19. SMS check-in
20. Crowd reporting
21. Fare calculator
22. Saved journeys
23. Travel history
24. Raahi AI assistant
25. Notifications
26. Profile
27. Settings
28. Privacy and permissions
29. Admin dashboard
30. Transport data management

Prioritize the offline passenger journey first.

====================================================
7. OFFLINE SYSTEM — HIGHEST PRIORITY
====================================================

This is the most important feature.

The website must continue working after the
internet connection is disabled.

Implement a real offline-first architecture.

When online, allow users to download:

- Route information
- Bus stops
- Local transport data
- Fare information
- Landmarks
- Map data
- Translation files
- Required application assets
- Offline assistant rules

After downloading, the user must be able to:

- Reopen the application offline
- Refresh the application offline
- Search saved destinations
- Calculate routes
- Calculate fares
- Scan bus QR codes
- View saved maps
- Follow journey progress
- Use supported GPS functionality
- Receive foreground stop reminders
- Use local assistant functionality

Show accurate connectivity states:

Online
Offline
Downloading
Update Available
Offline Ready
Sync Pending
Sync Failed

Do not depend on any remote API for the critical
offline journey.

Implement interrupted download recovery.

Verify downloaded data before activating it.

Preserve the previous working route pack.

Do not claim offline availability if the required
data has not been downloaded.

====================================================
8. SMART JOURNEY PLANNER
====================================================

Allow users to enter:

- Starting location
- Destination
- Travel budget
- Preferred arrival time
- Maximum walking distance
- Preferred transport
- Maximum transfers

Provide route options:

- Cheapest
- Fastest
- Balanced
- Minimum walking
- Minimum transfers

Display:

- Estimated fare
- Number of buses
- Transfer stops
- Estimated journey duration
- Total distance
- Boarding instructions
- Destination stop
- Route diagram

Use actual local routing logic.

Use the fictional transport network provided in
the attached master prompt for initial implementation.

Never fabricate real Karachi route information.

====================================================
9. SMART BUS QR SCANNER
====================================================

Implement a fully functioning offline QR scanner.

The attached PDF contains printable test QR codes.

Support these example payloads:

RAAHI|1|DEMO|v1|R1|OUT

RAAHI|1|DEMO|v1|R3|OUT

When scanned:

- Validate the QR code
- Identify the route
- Display direction
- Display stops
- Display saved fare
- Allow destination selection
- Start journey
- Activate stop reminder

Provide camera permission handling.

Allow manual code entry.

Reject invalid or unknown QR codes.

Never execute arbitrary QR content.

====================================================
10. OFFLINE GPS AND WAKE ME UP
====================================================

Build an active journey screen containing:

- Current location when available
- Current selected bus
- Next stop
- Remaining stops
- Remaining distance
- Journey progress
- Destination
- End journey button

Wake Me Up options:

- 2 kilometres before destination
- 1 kilometre before destination
- 500 metres before destination
- One stop before destination

Provide:

- Visual alert
- Supported vibration
- Supported browser notification
- Optional locally available voice guidance

Add a clearly labelled GPS simulator for the
fictional demo network.

Provide manual journey progression if GPS is denied.

Never promise continuous locked-screen tracking
from a browser application.

====================================================
11. FAMILY JOURNEY SHARING
====================================================

When internet is available:

- Start journey
- Explicitly authorize location sharing
- Generate secure temporary invitation
- Show permitted last position
- Show last update timestamp
- Allow check-in
- Confirm arrival
- End sharing
- Revoke viewing access

When internet is unavailable:

- Prepare an SMS check-in
- Allow copying a message
- Open supported SMS composer
- Include optional user-approved location details

Do not silently send messages.

Do not allow unauthorized tracking.

Do not show stale GPS information as live.

====================================================
12. CROWDBUS INTELLIGENCE
====================================================

Create a voluntary passenger reporting system.

Allow users to report:

- Seats available
- Moderate crowd
- Very crowded
- Bus full
- Bus delayed
- Bus arrived
- Route disruption

When offline, store eligible reports locally
with timestamps.

Sync only fresh permitted reports after reconnecting.

Implement a simulated crowd-based bus movement
demonstration.

Never expose individual passenger coordinates.

Show insufficient information when the system
cannot confidently estimate a vehicle position.

====================================================
13. RAAHI AI ASSISTANT
====================================================

Implement two modes.

ONLINE MODE

Use Gemini securely through NestJS.

OFFLINE MODE

Use local dictionaries, stop aliases, search,
budget extraction and route algorithms.

Example:

"Home se College 60 rupay mein jana hai."

The assistant should identify:

Origin: Home
Destination: College
Budget: PKR 60

Then calculate the correct route from local data.

The assistant must support English, Urdu,
Roman Urdu and Sindhi.

Do not invent missing transport information.

Never expose API keys to the frontend.

====================================================
14. FARE AND TRAVEL EXPENSE CALCULATOR
====================================================

Implement:

- Single journey fare
- Return fare
- Daily expense
- Weekly expense
- Monthly expense
- Annual estimate
- Budget-based route comparison
- Transfer cost calculation

All calculations must work offline.

Allow user-defined fares and travel days.

====================================================
15. ADMIN DASHBOARD
====================================================

Create an administration dashboard for:

- User management
- Route management
- Bus stops
- Fare management
- Route direction
- QR generation
- Printable QR cards
- Offline pack versions
- Crowd reports
- Report moderation
- Transport operators
- Data sources
- System analytics
- Audit logs

Implement actual backend operations.

Require proper permissions.

====================================================
16. DATABASE AND SECURITY
====================================================

Design the database based on the attached documents.

Include normalized tables for:

Profiles
Areas
Transport operators
Bus routes
Bus stops
Route stops
Fare rules
Route versions
Route packs
Crowd reports
Journeys
Journey grants
Last positions
Notifications
Audit logs

Implement local IndexedDB tables for offline data.

Generate:

- Complete ERD
- DBML
- SQL migrations
- Foreign keys
- Indexes
- RLS policies
- Fictional seed data

Protect private information.

Do not store permanent personal GPS history.

Do not expose credentials.

Do not depend on frontend-only authorization.

====================================================
17. REQUIRED TESTING
====================================================

The most important acceptance test:

1. Build the production application.
2. Open the application online.
3. Download the fictional route pack.
4. Verify offline readiness.
5. Disable internet.
6. Close the application.
7. Reopen the application.
8. Refresh the page.
9. Search a destination.
10. Calculate an affordable route.
11. Scan the provided QR code.
12. Start a simulated journey.
13. Trigger the destination reminder.
14. Restore internet.
15. Verify synchronization.

Also test:

- Invalid QR
- Camera denied
- GPS denied
- Missing route pack
- Incorrect budget
- Unknown destination
- Failed download
- Corrupt route update
- Slow internet
- No Gemini key
- Missing database connection
- Duplicate submissions
- Language switching
- Mobile layouts
- Family sharing revocation

Do not mark offline functionality complete until
the production build passes the offline test.

====================================================
18. FINAL PROJECT DELIVERY
====================================================

Deliver:

- Complete frontend
- Complete backend
- Offline database
- Online database schema
- Working PWA
- QR scanner and generator
- Fictional transport network
- Working route planner
- GPS simulator
- AI fallback
- Responsive dashboard
- Admin dashboard
- Source code ZIP
- Installation guide
- Windows start scripts
- Database ERD
- API documentation
- Testing report
- Desktop screenshots
- Mobile screenshots
- Hackathon demonstration guide

Preferred localhost URLs:

Frontend:
http://localhost:3000

Backend:
http://localhost:4100

Provide working commands:

npm install
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
npm run test
npm run test:e2e

====================================================
19. STRICT WORKING INSTRUCTIONS
====================================================

Do not stop after planning.

Do not stop after creating the landing page.

Do not create a frontend-only project.

Do not leave non-functional buttons.

Do not fake successful API responses.

Do not claim simulated data is real.

Do not claim features are completed without testing.

Do not publicly deploy without my permission.

Do not purchase paid infrastructure.

Do not repeatedly ask me for routine decisions.

Maintain a professional development progress report.

Execute implementation in phases.

Fix errors as they are discovered.

Continue working on all independent tasks when
an external integration is unavailable.

Prioritize the complete 12-hour hackathon MVP
described in the attached documents.

After the MVP is working, continue implementing
the remaining authorized modules.

====================================================
FINAL INSTRUCTION
====================================================

Read both attached files completely.

Start development immediately.

Create the actual working Raahi Offline application.

The most important feature is that the user should
be able to disconnect the internet and still
complete an offline journey.

Make the application beautiful, intelligent,
fast, reliable and practical for Karachi residents.

Build it like a serious technology startup.

PROJECT: Raahi Offline
FOUNDER: Sufiyan Faisal
TRACK: Moving the City

Internet khatam, safar nahi.

START NOW.