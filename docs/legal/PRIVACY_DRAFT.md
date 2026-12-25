# RaahMate (formerly Raahi Offline) — Privacy Notice (draft — needs legal review)
Date: 25 December 2026

RaahMate (formerly Raahi Offline) is an offline-first Karachi journey-planning pilot. This draft describes the implemented pilot, not a certified production service.

## Data and purpose
- Guest route searches, downloaded map/route packs, preferences and practice journeys are stored on your device (browser cache / IndexedDB). Practice reports use the local pilot API and local SQLite database. They are not verified transit operations.
- Account email, email-verification state and password authentication are managed by Supabase Auth in the Raahi project. The app does not store plain-text passwords. Your display name and language are saved in the private owner-scoped Raahi profile.
- The cloud family circle stores membership IDs, names via profiles, owner, email-address-bound invitations (hashed invitation code, expiry), consent and the latest approximate location. Only the verified intended account can redeem an invitation. A circle owner can revoke invitations or remove members. An owner cannot enable someone else's sharing.
- Location is requested only after the member explicitly enables sharing and presses Share my approximate location; the browser may request permission. A location is rounded to three decimal places by the service. The latest check-in is visible only within the user's current circle, only while authorization and freshness are valid. Consent lasts at most one hour; coordinates cease to be displayed after two minutes and a scheduled cleanup deletes stale/expired last check-ins. There is no recorded location trail; the local practice circle is separate.
- Cloud authentication and family sharing require internet. Offline user interface hides cloud data rather than presenting it as live. Other circle members may see the last valid approximate point for at most the freshness window if a device loses connectivity. A stop-sharing request can take effect on the server only when connected.
- Detailed online maps use OpenFreeMap and OpenStreetMap-derived maps; map requests indicate the viewed area to the map service and network providers. Family location labels use the downloaded local pack, not an external location request. See https://openfreemap.org/ and https://www.openstreetmap.org/copyright.
- Email verification and recovery use the configured auth email service; production SMTP must be configured and verified. No payment data collected by this pilot.

## User controls and retention
You can stop sharing, leave/remove members, close a family circle, revoke invites, sign out, clear your local cache or local practice reports. A circle is restricted to confirmed accounts. Account deletion and data export contact/process must be defined before production launch. No public sharing links or background tracking. The intended invitation recipient's email is visible to the circle owner until the invitation is handled/expired. Do not invite someone without their permission. Do not use this pilot to monitor individuals without consent.

## Security and limitations
Secure access is enforced at the database in addition to the UI. No guarantee of availability or safety. The app is not an emergency response service. If urgent help is needed, contact the appropriate local authority directly. Transport schedules and stops are published snapshots and may be incomplete or outdated. Fares and service availability must be confirmed before travel. No live bus locations are claimed.

## Before release
Confirm operator identity/contact, applicable privacy rules, retention and deletion policy, email provider/sender, security and incident process, production hosting, minors/safeguarding rules, accurate licenses and data transfers. Legal review required.
