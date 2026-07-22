# AtmosIQ AI – Urban Air Quality Intelligence Platform

AtmosIQ AI is an enterprise-grade, AI-powered Urban Air Quality Intelligence Platform designed for Citizens, Government Officials, Environmental Researchers, and Municipal Administrators. It combines live sensor telemetry, predictive 24-hour machine learning forecasting, interactive spatial hotspot maps, citizen violation reporting, automated alert broadcasts, and a Gemini-powered AI Copilot.

---

## 🌟 Key Features

### 🏢 Citizen Portal
- **Live AQI & Weather Telemetry**: Real-time monitoring of PM2.5, PM10, NO2, SO2, CO, and O3 with dynamic health advisory indices.
- **Interactive Spatial Map**: Vector maps with real-time station markers, pollution heatmap overlays, and sensor detail popups.
- **24-Hour Predictive Forecasts**: Hourly AQI projection visualizers with environmental trend analysis.
- **Citizen Violation Reporting**: Geo-tagged citizen reporting form with image attachment, category selection (stubble burning, industrial emissions, construction dust), and status tracking.

### 🏛️ Government & Municipal Dashboard
- **Emergency Broadcast Center**: Issue localized or city-wide emergency air quality warnings directly to citizens.
- **Pollution Hotspot Radar**: Monitor high-risk zones, industrial clusters, and traffic corridors with real-time severity badges.
- **Citizen Report Management**: Review, assign, approve, or reject field violation reports with action logging.

### ⚙️ Admin & Policy Management
- **Role-Based Access Control (RBAC)**: Secure access tiers for Citizens, Government Authorities, and System Administrators.
- **User Management**: View user registries, manage organization affiliations, and assign city permissions.
- **System Audit Logs**: Track security events, broadcast histories, and configuration updates.

### 🤖 Gemini AI Environmental Copilot
- **Policy & Health Assistant**: Natural language query engine for health advisories, policy analysis, and emission control strategies.
- **Context-Aware Insights**: Tailored responses based on current city air quality metrics, user role, and historical trends.

---

## 🏗️ Architecture & Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Recharts, Framer Motion
- **Backend**: Node.js, Express.js (TypeScript)
- **Database**: MongoDB / Mongoose ODM (with seamless in-memory fallback for offline/demo environments)
- **AI Integration**: Google Gemini API (`@google/genai`)
- **Security & Middleware**: JWT Authentication, Bcrypt password hashing, Helmet, Express Rate Limiting, CORS, Trust Proxy support
- **Build System**: Vite (Frontend), Esbuild & TSX (Backend)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Build application
npm run build

# Start development server
npm run dev
```

---

## 🔑 Environment Variables Setup

Create a `.env` file (or refer to `.env.example`):
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/atmosiq
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

---

## 📡 API Endpoints Summary

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | User Registration |
| `POST` | `/api/auth/login` | User Authentication |
| `GET` | `/api/auth/me` | Fetch Current User Session |
| `GET` | `/api/aqi/live` | Live Station AQI Records |
| `GET` | `/api/aqi/history` | Historical AQI Logs |
| `GET` | `/api/forecast/24h` | 24-Hour AQI Trend Forecast |
| `GET` | `/api/weather/current` | Real-time Meteorological Data |
| `GET` | `/api/hotspots` | Spatial Pollution Hotspot Radar |
| `GET` | `/api/alerts/active` | Active Emergency Air Quality Alerts |
| `POST` | `/api/reports` | Submit Citizen Violation Report |
| `GET` | `/api/reports` | List & Filter Violation Reports |
| `POST` | `/api/ai/chat` | Gemini AI Copilot Query |
| `GET` | `/api/cities` | Supported Cities Registry |
| `GET` | `/api/users` | Admin User Directory |

---

## 🛡️ License

Built for Google AI Studio. Designed for production scale and public health impact.
