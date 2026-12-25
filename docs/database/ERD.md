# Draft online ERD (not deployed)
```mermaid
erDiagram
  PROFILES ||--o{ JOURNEYS : owns
  PROFILES ||--o{ CROWD_REPORTS : submits
  PROFILES ||--o{ NOTIFICATIONS : owns
  AREAS ||--o{ STOPS : groups
  OPERATORS ||--o{ ROUTES : operates
  PACK_VERSIONS ||--o{ STOPS : contains
  PACK_VERSIONS ||--o{ ROUTES : contains
  ROUTES ||--o{ ROUTE_STOPS : orders
  STOPS ||--o{ ROUTE_STOPS : references
  ROUTES ||--|| FARE_RULES : prices
  ROUTES ||--o{ CROWD_REPORTS : receives
  JOURNEYS ||--o{ SHARE_GRANTS : authorizes
  JOURNEYS ||--o| LAST_POSITIONS : latest
  PROFILES ||--o{ AUDIT_EVENTS : acts
```
Offline IndexedDB stores verified versioned pack documents, preferences, saved trips and opt-in report outbox. No raw GPS trail.
