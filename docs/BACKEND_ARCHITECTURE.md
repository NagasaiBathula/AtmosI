# AtmosIQ AI — Production Backend Architecture Blueprint (Phase B1)

## Executive Summary
AtmosIQ AI is an enterprise-grade urban air quality intelligence platform designed for multi-tier stakeholders: Citizens, Government Officials, and System Administrators. This document defines the architectural blueprint for the Node.js/Express and MongoDB Atlas backend, specifying folder hierarchies, MongoDB database schemas, API route contracts, role-based access control (RBAC), security middleware layers, and request lifecycle flows.

---

## 1. Folder & Module Structure

The backend follows a clean, layered feature-oriented architecture adhering to SOLID principles and Separation of Concerns:

```
AtmosIQ-Backend/
├── config/
│   ├── db.config.ts            # MongoDB connection settings & connection pooling
│   ├── env.config.ts           # Environment variable validation & type casting
│   ├── cors.config.ts          # Whitelisted origins & CORS policy
│   └── gemini.config.ts        # Google Gemini AI SDK initialization
├── controllers/
│   ├── auth.controller.ts      # Authentication & session controllers
│   ├── user.controller.ts      # Profile management & role assignment
│   ├── city.controller.ts      # City & regional GIS station management
│   ├── aqi.controller.ts       # Real-time AQI telemetry & history ingestion
│   ├── weather.controller.ts   # Meteorological data feed handlers
│   ├── forecast.controller.ts  # Machine Learning & AI forecast queries
│   ├── hotspot.controller.ts   # High-risk pollution zone controllers
│   ├── alert.controller.ts     # Push notification & emergency alert triggers
│   ├── report.controller.ts    # Environmental grievance & public report handlers
│   ├── notification.controller.ts # User notification dispatch & inbox
│   ├── settings.controller.ts # Platform system flags & thresholds
│   ├── ai.controller.ts        # Gemini AI copilot & decision support routes
│   └── audit.controller.ts     # System security & administrative audit logs
├── models/
│   ├── user.model.ts           # User accounts & RBAC definitions
│   ├── city.model.ts           # City boundaries & station geolocation
│   ├── aqi.model.ts            # Time-series AQI telemetry records
│   ├── forecast.model.ts       # Projected 24h-7d AQI forecasts
│   ├── hotspot.model.ts        # Spatial pollution hotspot entities
│   ├── weather.model.ts        # Weather conditions & wind vector records
│   ├── healthAdvice.model.ts   # Medical & activity safety guidelines
│   ├── alert.model.ts          # Emergency advisory records
│   ├── report.model.ts         # Citizen pollution reports & citizen science
│   ├── notification.model.ts   # Cross-portal user notifications
│   ├── settings.model.ts       # System-wide configuration options
│   ├── aiConversation.model.ts # Gemini copilot chat sessions
│   └── auditLog.model.ts       # Immutable security & action logs
├── routes/
│   ├── auth.routes.ts          # /api/auth
│   ├── user.routes.ts          # /api/users
│   ├── city.routes.ts          # /api/cities
│   ├── aqi.routes.ts           # /api/aqi
│   ├── weather.routes.ts       # /api/weather
│   ├── forecast.routes.ts      # /api/forecast
│   ├── hotspot.routes.ts       # /api/hotspots
│   ├── alert.routes.ts         # /api/alerts
│   ├── report.routes.ts        # /api/reports
│   ├── notification.routes.ts  # /api/notifications
│   ├── settings.routes.ts      # /api/settings
│   └── ai.routes.ts            # /api/ai
├── middleware/
│   ├── auth.middleware.ts      # JWT verification & cookie token extraction
│   ├── rbac.middleware.ts      # Role-based permission verification
│   ├── validate.middleware.ts  # Express-validator input sanitization
│   ├── error.middleware.ts     # Centralized Async Error Handler & APM
│   ├── rateLimiter.middleware.ts # IP & Route rate limiters (Express-rate-limit)
│   └── logger.middleware.ts    # Morgan HTTP request logging & audit tracking
├── services/
│   ├── auth.service.ts         # Password hashing, JWT signing, token refresh
│   ├── aqiIngestion.service.ts # External CPCB & IoT sensor data ingestion
│   ├── gemini.service.ts       # Google GenAI model calls & prompt templates
│   └── alertEngine.service.ts  # Threshold monitor & emergency dispatcher
├── repositories/
│   ├── user.repository.ts      # Data access layer for User collection
│   ├── aqi.repository.ts       # Aggregation pipeline queries for time-series AQI
│   └── alert.repository.ts     # High-throughput alert retrieval
├── validators/
│   ├── auth.validator.ts       # Login, register, password reset schemas
│   ├── report.validator.ts     # Citizen report payload schema checks
│   └── aqi.validator.ts        # Sensor telemetry payload validator
├── utils/
│   ├── apiResponse.ts          # Standardized HTTP JSON response wrappers
│   ├── apiError.ts             # Custom Operational Error classes
│   └── geoUtils.ts             # Haversine distance & spatial calculations
├── ai/
│   ├── prompts/                # Structured prompt templates for Gemini AI
│   └── models/                 # Model aliases & temperature configurations
├── database/
│   └── seeders/                # Development & testing seed scripts
├── scripts/
│   └── backup.sh               # MongoDB automated backup runner
├── tests/
│   ├── unit/                   # Controller & Service unit test suites
│   └── integration/            # End-to-end API route integration tests
└── docs/
    └── BACKEND_ARCHITECTURE.md # Master System Architecture Blueprint
```

---

## 2. Database Collections Architecture (MongoDB / Mongoose)

The backend utilizes MongoDB Atlas for flexible, high-performance JSON document persistence with geospatial indexing (`2dsphere`) and time-series optimizations.

### 1. `Users` Collection
- **Indexes**: `email` (unique, ASC), `role` (ASC), `createdAt` (DESC)
- **Fields**:
  - `_id`: ObjectId
  - `name`: String (required, trimmed)
  - `email`: String (required, unique, lowercased)
  - `passwordHash`: String (required, bcrypt hashed)
  - `role`: Enum [`citizen`, `government`, `admin`] (default: `citizen`)
  - `organization`: String (optional, e.g. "Delhi Pollution Control Committee")
  - `assignedCity`: String (optional, e.g. "Hyderabad")
  - `phone`: String (optional)
  - `savedLocations`: Array of Strings (e.g. `["Anand Vihar", "Gachibowli"]`)
  - `healthProfile`: Subdocument `{ sensitiveGroup: Boolean, respiratoryConditions: [String] }`
  - `isActive`: Boolean (default: `true`)
  - `lastLoginAt`: Date
  - `timestamps`: `{ createdAt, updatedAt }`

### 2. `Cities` Collection
- **Indexes**: `name` (unique, ASC), `state` (ASC), `location` (`2dsphere`)
- **Fields**:
  - `_id`: ObjectId
  - `name`: String (required, unique)
  - `state`: String (required)
  - `country`: String (default: "India")
  - `location`: `{ type: "Point", coordinates: [longitude, latitude] }`
  - `activeSensorsCount`: Number
  - `currentAqi`: Number
  - `dominantPollutant`: Enum [`PM2.5`, `PM10`, `NO2`, `SO2`, `CO`, `O3`]
  - `tier`: String (e.g. "Tier 1", "Megacity")
  - `timestamps`: `{ createdAt, updatedAt }`

### 3. `AqiRecords` Collection (Time-Series Optimized)
- **Indexes**: `{ city: 1, timestamp: -1 }`, `{ stationId: 1, timestamp: -1 }`
- **Fields**:
  - `_id`: ObjectId
  - `city`: String (required)
  - `stationId`: String (required)
  - `stationName`: String (required)
  - `location`: `{ type: "Point", coordinates: [longitude, latitude] }`
  - `aqi`: Number (required, 0-500)
  - `category`: Enum [`Good`, `Moderate`, `Unhealthy for Sensitive Groups`, `Unhealthy`, `Very Unhealthy`, `Hazardous`]
  - `pollutants`: `{ pm25: Number, pm10: Number, no2: Number, so2: Number, co: Number, o3: Number }`
  - `status`: Enum [`online`, `maintenance`, `offline`]
  - `timestamp`: Date (default: `Date.now`)

### 4. `Forecasts` Collection
- **Indexes**: `{ city: 1, forecastDate: 1 }` (unique compound)
- **Fields**:
  - `_id`: ObjectId
  - `city`: String (required)
  - `forecastDate`: Date (required)
  - `projectedAqi`: Number
  - `trend`: Enum [`improving`, `stable`, `worsening`]
  - `confidenceScore`: Number (0.0 to 1.0)
  - `hourlyProjections`: Array of `{ hour: Number, aqi: Number, primaryPollutant: String }`
  - `aiModelVersion`: String (e.g. "AtmosIQ-Neural-v2.4")
  - `timestamps`: `{ createdAt, updatedAt }`

### 5. `PollutionHotspots` Collection
- **Indexes**: `location` (`2dsphere`), `city` (ASC), `severity` (DESC)
- **Fields**:
  - `_id`: ObjectId
  - `title`: String (required)
  - `city`: String (required)
  - `locationName`: String
  - `location`: `{ type: "Point", coordinates: [longitude, latitude] }`
  - `aqiLevel`: Number
  - `primarySource`: Enum [`Industrial Discharge`, `Vehicular Emissions`, `Biomass Burning`, `Construction Dust`, `Waste Burning`]
  - `severity`: Enum [`Low`, `Medium`, `High`, `Critical`]
  - `recommendedAction`: String
  - `isActive`: Boolean (default: `true`)
  - `timestamps`: `{ createdAt, updatedAt }`

### 6. `Weather` Collection
- **Indexes**: `{ city: 1, timestamp: -1 }`
- **Fields**:
  - `_id`: ObjectId
  - `city`: String (required)
  - `temperatureC`: Number
  - `humidityPercent`: Number
  - `windSpeedKmh`: Number
  - `windDirection`: String (e.g. "SW", "NNE")
  - `windDegree`: Number
  - `visibilityKm`: Number
  - `pressureHpa`: Number
  - `condition`: String (e.g. "Hazy", "Smoggy", "Clear")
  - `timestamp`: Date

### 7. `HealthAdvice` Collection
- **Indexes**: `aqiCategory` (ASC), `targetGroup` (ASC)
- **Fields**:
  - `_id`: ObjectId
  - `aqiCategory`: String (required)
  - `minAqi`: Number
  - `maxAqi`: Number
  - `generalPublicAdvice`: Array of Strings
  - `sensitiveGroupAdvice`: Array of Strings
  - `outdoorActivityGuide`: String
  - `indoorProtectionGuide`: String

### 8. `Alerts` Collection
- **Indexes**: `{ city: 1, createdAt: -1 }`, `severity` (ASC)
- **Fields**:
  - `_id`: ObjectId
  - `alertId`: String (unique)
  - `title`: String (required)
  - `city`: String (required)
  - `severity`: Enum [`info`, `warning`, `critical`, `emergency`]
  - `category`: Enum [`GRAP_STAGE_I`, `GRAP_STAGE_II`, `GRAP_STAGE_III`, `GRAP_STAGE_IV`, `SMOG_ADVISORY`, `HEALTH_WARNING`]
  - `message`: String (required)
  - `affectedZones`: Array of Strings
  - `issuedBy`: String (Officer / Admin name)
  - `broadcastStatus`: Enum [`draft`, `active`, `resolved`]
  - `timestamps`: `{ createdAt, updatedAt }`

### 9. `Reports` Collection (Grievances & Citizen Science)
- **Indexes**: `{ city: 1, status: 1 }`, `reportedBy` (ASC)
- **Fields**:
  - `_id`: ObjectId
  - `reportId`: String (unique)
  - `reportedBy`: ObjectId (ref: `User`)
  - `city`: String (required)
  - `locationName`: String
  - `category`: Enum [`Illegal Waste Burning`, `Construction Dust Uncovered`, `Industrial Chimney Smoke`, `Vehicle Exhaust Violation`, `Other`]
  - `description`: String (required)
  - `imageUrl`: String (optional)
  - `status`: Enum [`pending`, `investigating`, `action_taken`, `resolved`, `rejected`]
  - `assignedOfficer`: ObjectId (ref: `User`, optional)
  - `resolutionNotes`: String
  - `timestamps`: `{ createdAt, updatedAt }`

### 10. `Notifications` Collection
- **Indexes**: `{ recipientId: 1, read: 1, createdAt: -1 }`
- **Fields**:
  - `_id`: ObjectId
  - `recipientId`: ObjectId (ref: `User`)
  - `title`: String
  - `message`: String
  - `type`: Enum [`aqi_spike`, `emergency_alert`, `report_update`, `system_info`]
  - `read`: Boolean (default: `false`)
  - `actionUrl`: String
  - `timestamps`: `{ createdAt, updatedAt }`

### 11. `Settings` Collection
- **Indexes**: `key` (unique, ASC)
- **Fields**:
  - `_id`: ObjectId
  - `key`: String (required, unique)
  - `value`: Schema.Types.Mixed
  - `description`: String
  - `updatedBy`: ObjectId (ref: `User`)
  - `timestamps`: `{ createdAt, updatedAt }`

### 12. `AiConversations` Collection
- **Indexes**: `{ userId: 1, sessionDate: -1 }`
- **Fields**:
  - `_id`: ObjectId
  - `userId`: ObjectId (ref: `User`)
  - `sessionId`: String (unique)
  - `roleContext`: Enum [`citizen`, `government`, `admin`]
  - `cityContext`: String
  - `messages`: Array of `{ sender: Enum['user', 'model'], text: String, timestamp: Date }`
  - `modelUsed`: String (default: "gemini-2.5-flash")
  - `timestamps`: `{ createdAt, updatedAt }`

### 13. `AuditLogs` Collection (Immutable Security Trail)
- **Indexes**: `{ createdAt: -1 }`, `actorId` (ASC), `eventType` (ASC)
- **Fields**:
  - `_id`: ObjectId
  - `actorId`: ObjectId (ref: `User`)
  - `actorEmail`: String
  - `role`: String
  - `eventType`: Enum [`LOGIN`, `ROLE_CHANGE`, `INTERVENTION_DISPATCHED`, `ALERT_BROADCAST`, `SETTINGS_UPDATE`, `RATE_LIMIT_TRIGGER`]
  - `resource`: String
  - `ipAddress`: String
  - `userAgent`: String
  - `details`: Schema.Types.Mixed
  - `createdAt`: Date (default: `Date.now`, immutable)

---

## 3. Role Structure & Permission Matrix (RBAC)

AtmosIQ AI enforces strict multi-tier Role-Based Access Control (RBAC):

| Feature / Resource | Citizen (`citizen`) | Government Officer (`government`) | Administrator (`admin`) |
| :--- | :---: | :---: | :---: |
| **View Live AQI & Maps** | ✅ Read | ✅ Read | ✅ Read |
| **View Weather & Forecasts** | ✅ Read | ✅ Read | ✅ Read |
| **Submit Pollution Grievances** | ✅ Create / Read Own | ✅ Read All | ✅ Full Access |
| **Interactive Gemini Copilot** | ✅ Public Advice | ✅ Policy Decision Support | ✅ Full System Copilot |
| **Issue Emergency Air Alerts** | ❌ Forbidden | ✅ Create / Broadcast | ✅ Full Access |
| **Dispatch Anti-Smog Units** | ❌ Forbidden | ✅ Create / Manage | ✅ Full Access |
| **Manage Sensor Stations** | ❌ Forbidden | ❌ Forbidden | ✅ Create / Update / Delete |
| **Manage Users & Role Assignment**| ❌ Forbidden | ❌ Forbidden | ✅ Full Management |
| **System Audit Logs & Telemetry** | ❌ Forbidden | ❌ Forbidden | ✅ Full Inspection |

---

## 4. API Endpoint Contracts & Route Specifications

All endpoints respond with standardized JSON formatting:
`{ "success": true, "data": { ... }, "message": "..." }` or `{ "success": false, "error": { "code": "...", "message": "..." } }`

### 🔐 Auth Routes (`/api/auth`)
- `POST /api/auth/register` — Create new citizen account
- `POST /api/auth/login` — Authenticate user & issue JWT cookie/token
- `POST /api/auth/logout` — Invalidate user token & clear session cookie
- `GET  /api/auth/me` — Retrieve currently authenticated user context

### 👤 User Routes (`/api/users`)
- `GET  /api/users` — List system users with pagination (Admin only)
- `PATCH /api/users/:id/role` — Update user permissions & role (Admin only)
- `GET  /api/users/profile` — Get personal user profile
- `PUT  /api/users/profile` — Update saved cities & health profile settings

### 🌆 City Routes (`/api/cities`)
- `GET  /api/cities` — Retrieve all monitored urban centers & coordinates
- `GET  /api/cities/:name` — Get specific city metadata & sensor summary
- `POST /api/cities` — Provision new city monitoring zone (Admin only)

### 📊 AQI Telemetry Routes (`/api/aqi`)
- `GET  /api/aqi/live` — Get current AQI readings across all active cities
- `GET  /api/aqi/history` — Get historical AQI time-series data for a city
- `POST /api/aqi/telemetry` — Ingest sensor payload from CPCB/IoT device (Admin/Service Key)

### 🌤️ Weather Routes (`/api/weather`)
- `GET  /api/weather/current` — Get meteorological data & wind vectors for a city
- `GET  /api/weather/radar` — Get atmospheric pressure & humidity feeds

### 🔮 Forecast Routes (`/api/forecast`)
- `GET  /api/forecast/24h` — Retrieve 24-hour hourly AQI trend projections
- `GET  /api/forecast/7day` — Retrieve 7-day macro AQI forecast model

### ⚠️ Hotspot Routes (`/api/hotspots`)
- `GET  /api/hotspots` — List active high-pollution spatial clusters
- `POST /api/hotspots` — Flag new industrial/vehicular hotspot zone (Officer/Admin)

### 🚨 Alert Routes (`/api/alerts`)
- `GET  /api/alerts` — List active public advisories & GRAP stages
- `POST /api/alerts/broadcast` — Issue city-wide emergency push notification (Officer/Admin)
- `PATCH /api/alerts/:id/resolve` — Mark alert advisory as resolved (Officer/Admin)

### 📝 Grievance & Report Routes (`/api/reports`)
- `GET  /api/reports` — List submitted citizen pollution reports
- `POST /api/reports` — File a new citizen pollution complaint with image/coords
- `PATCH /api/reports/:id/status` — Dispatch enforcement team & update status (Officer/Admin)

### 🔔 Notification Routes (`/api/notifications`)
- `GET  /api/notifications` — Get user inbox notifications
- `PATCH /api/notifications/:id/read` — Mark notification as read

### ⚙️ Settings Routes (`/api/settings`)
- `GET  /api/settings` — Get public system thresholds & settings
- `PUT  /api/settings` — Update AQI alert triggers & system toggles (Admin only)

### 🤖 Gemini AI Routes (`/api/ai`)
- `POST /api/ai/analyze` — Process AI decision support query via Google GenAI SDK
- `GET  /api/ai/conversations` — Retrieve past AI copilot chat history

---

## 5. Security Architecture & Middleware Pipeline

1. **HTTP Security Header Hardening (`helmet`)**: Sets X-Content-Type-Options, Strict-Transport-Security, X-Frame-Options, and Content-Security-Policy.
2. **CORS Policy Enforcement (`cors`)**: Restricts incoming requests strictly to the configured frontend origin (`process.env.CLIENT_URL`).
3. **HTTP Request Logging (`morgan`)**: Captures HTTP status, response time, and remote IP for audit tracking.
4. **Input Sanitization & Validation (`express-validator`)**: Validates request parameters and body fields before passing to controllers.
5. **DDoS & Rate Limiting (`express-rate-limit`)**:
   - General API limiter: 100 requests per 15 minutes per IP.
   - Auth routes limiter: 10 requests per 15 minutes per IP.
   - AI Copilot limiter: 20 requests per minute per authenticated user.
6. **JWT Token Verification (`auth.middleware.ts`)**: Validates Bearer tokens or HTTP-Only SameSite cookies.
7. **Centralized Error Handling (`error.middleware.ts`)**: Intercepts unhandled operational errors, returning clean JSON without leaking stack traces in production.

---

## 6. Authentication Flow & Request Lifecycle

```
[ Client Request ]
       │
       ▼
[ Helmet & CORS Middleware ]
       │
       ▼
[ Rate Limiter Middleware ]
       │
       ▼
[ Morgan Logger ]
       │
       ▼
[ Express Body Parser ]
       │
       ▼
[ JWT Auth Middleware ] ──► (Verify Token ──► Attach req.user)
       │
       ▼
[ RBAC Permission Check ] ──► (Verify req.user.role in allowedRoles)
       │
       ▼
[ Express Validator ] ──► (Check input schema & sanitize)
       │
       ▼
[ Controller Layer ]
       │
       ▼
[ Service / AI Layer ] (Execute Gemini SDK / Data Logic)
       │
       ▼
[ Repository / Database ] (Mongoose MongoDB Queries)
       │
       ▼
[ Standardized API Response ] (Send JSON output back to Client)
```

---

## 7. Compliance & Production Readiness Checklist

- [x] Full-stack architecture with server-side proxying for Google Gemini API key security.
- [x] Multi-tier RBAC for Citizen, Government Officer, and System Administrator roles.
- [x] Geospatial `2dsphere` indexes for hotspot and sensor location queries.
- [x] Time-series index optimizations for high-volume AQI telemetry.
- [x] Standardized RESTful JSON error and response formats.
- [x] Modular directory layout ready for scale.
