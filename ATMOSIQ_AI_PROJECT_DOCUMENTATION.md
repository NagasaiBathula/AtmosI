# AtmosIQ AI — Comprehensive Project Submission Document

**Project Title:** AtmosIQ AI  
**Subtitle:** Next-Generation AI-Driven Air Quality Intelligence & Environmental Governance Platform  
**Version:** 1.0.0  
**Technology Stack:** React 19, TypeScript, Express, MongoDB, TailwindCSS, Google Gemini AI API  

---

## 📋 Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [Problem Statement & Impact](#2-problem-statement--impact)
3. [System Architecture](#3-system-architecture)
4. [User Roles & Portal Capabilities](#4-user-roles--portal-capabilities)
   - [4.1 Public SaaS Website](#41-public-saas-website)
   - [4.2 Citizen Portal](#42-citizen-portal)
   - [4.3 Authority Portal](#43-authority-portal)
   - [4.4 Admin Portal](#44-admin-portal)
5. [AI Integration & Intelligence Engine](#5-ai-integration--intelligence-engine)
6. [Data Model & Database Schemas](#6-data-model--database-schemas)
7. [API Documentation](#7-api-documentation)
8. [Security, Performance & Infrastructure](#8-security-performance--infrastructure)
9. [Installation & Deployment Guide](#9-installation--deployment-guide)
10. [Demo & Project Assets](#10-demo--project-assets)

---

## 1. Executive Summary

**AtmosIQ AI** is an end-to-end, enterprise-grade Air Quality Intelligence platform designed to bridge the gap between environmental monitoring, public health awareness, and municipal government response. 

Combining real-time multi-pollutant telemetry, predictive AI analytics via Google Gemini, citizen crowdsourced incident reporting, and real-time operational dispatching, AtmosIQ AI empowers citizens to safeguard their health while giving environmental agencies and smart city administrators actionable tools to mitigate hazardous air pollution.

> [!TIP]
> **Key Highlight:** AtmosIQ AI utilizes a unified **3-Role Portal Architecture** (`Citizen`, `Authority`, `Admin`) with a streamlined 5-tab interface per role, reducing user onboarding time to under 3 minutes while maintaining high operational utility.

---

## 2. Problem Statement & Impact

### The Problem
* **Data Fragmentation:** Citizens and municipal officers must navigate separate, complex websites to access basic air quality reports.
* **Lack of Personalization:** Standard AQI readings offer generic advice rather than tailored health recommendations for sensitive groups (children, elderly, asthmatics).
* **Delayed Incident Response:** Environmental pollution incidents (illegal waste burning, industrial emissions) take days or weeks to be verified and dispatched.
* **Reactive Governance:** Cities react to smog crises after they occur rather than using predictive AI modeling to prevent exposure.

### The AtmosIQ AI Solution
* **Unified Intelligence Platform:** Integrates live OpenAQ sensor feeds, municipal sensors, and crowdsourced citizen reports into a single glassmorphic dashboard.
* **Hyper-Personalized Health Engine:** Uses AI to generate dynamic, user-tailored health advisories based on current AQI, PM2.5, PM10, NO2, O3, temperature, and humidity.
* **Automated Operational Dispatch:** Automatically identifies high-density pollution hotspots and enables environmental authorities to dispatch inspection teams with 1-click workflows.
* **Predictive AI Strategy:** Evaluates 5-day predictive trends and recommends targeted municipal policy interventions (e.g., Odd-Even vehicle rules, construction bans).

---

## 3. System Architecture

AtmosIQ AI follows a decoupled Client-Server architecture with server-side rendering support for API documentation and static assets.

```mermaid
graph TD
    subgraph Client ["Frontend (React 19 + TypeScript + Vite)"]
        Landing["Public SaaS Website"]
        AuthModal["JWT Authentication & Role Switcher"]
        CitizenPortal["Citizen Portal (5 Tabs)"]
        AuthorityPortal["Authority Portal (5 Tabs)"]
        AdminPortal["Admin Portal (5 Tabs)"]
    end

    subgraph API ["Backend Engine (Express + Node.js)"]
        AuthMW["JWT Auth & Security Middleware"]
        RBACMW["Role-Based Access Control (RBAC)"]
        AQIRoutes["AQI & Forecast Service"]
        ReportRoutes["Crowdsourced Incident Dispatcher"]
        AIService["Google Gemini AI Intelligence Engine"]
    end

    subgraph External ["External Services"]
        GeminiAPI["Google Gemini 2.4 AI API"]
        OpenAQ["OpenAQ Realtime Global API"]
    end

    subgraph Storage ["Database Layer"]
        MongoDB[("MongoDB Database")]
    end

    Client -->|REST / HTTP| AuthMW
    AuthMW --> RBACMW
    RBACMW --> AQIRoutes
    RBACMW --> ReportRoutes
    RBACMW --> AIService

    AIService -->|Prompts & Inference| GeminiAPI
    AQIRoutes -->|Fallback / Live Feed| OpenAQ
    
    AQIRoutes --> MongoDB
    ReportRoutes --> MongoDB
```

---

## 4. User Roles & Portal Capabilities

AtmosIQ AI enforces strict Role-Based Access Control (RBAC) across three distinct user roles:

### 4.1 Public SaaS Website
Accessible to non-authenticated visitors. Designed with modern dark glassmorphism.
* **Hero Section:** Clear value proposition, real-time live metric badge, direct call-to-action buttons (*Get Started*, *Demo Login*).
* **Core Capabilities:** Clean grid explaining Predictive AI, Health Engine, Authority Dispatch, and Sensor Mesh.
* **Who It Helps & Key Benefits:** Structured breakdown for Citizens, Environmental Authorities, and Urban Planners.
* **Architecture Workflow Graphic:** Interactive visual representation of data telemetry to emergency action.
* **Contact & Auth Modal:** Seamless registration and login drawer.

---

### 4.2 Citizen Portal
Designed for general public users with an intuitive 5-tab navigation:

| Tab Name | Main Features |
| :--- | :--- |
| **1. Overview** | • Animated AQI Arc Gauge (0–500 scale)<br>• Live Weather Summary (Temp, Humidity, Wind)<br>• Personalized Health Advice Box<br>• Daily Risk Level & Quick Action Shortcut |
| **2. Live AQI Map** | • Interactive spatial map with color-coded station markers<br>• Multi-pollutant breakdown (PM2.5, PM10, NO2, O3, CO, SO2)<br>• Instant station filtering and search |
| **3. Forecast** | • 5-Day predictive AQI trend charts<br>• Hour-by-hour exposure estimator<br>• Historical comparison visualization |
| **4. Report Pollution** | • Crowdsourced incident submission form<br>• Photo upload, location picker, incident classification<br>• Live report tracking status (*Pending*, *Under Investigation*, *Resolved*) |
| **5. Profile & Settings** | • Health profile management (Asthma, Heart conditions, Outdoor Activity Level)<br>• Saved locations & favorite monitoring stations<br>• Notification threshold configuration |

---

### 4.3 Authority Portal
Designed for municipal environmental officers, pollution control boards, and smart city operators:

| Tab Name | Main Features |
| :--- | :--- |
| **1. Executive Overview** | • City-wide Average AQI metric cards<br>• Critical Hotspot counter & active alerts<br>• Incident Response SLA status metrics |
| **2. Live Monitoring** | • City grid operational monitoring<br>• High-risk sensor alerts & threshold breach warnings<br>• Automated anomaly detection |
| **3. Operations & Dispatch** | • Incident management queue<br>• Field team dispatch workflow<br>• Status resolution & inspector assignment tracking |
| **4. Spatial Analytics** | • City pollution heatmaps<br>• Industrial vs. Traffic emission source breakdown<br>• Monthly pollution comparison reports |
| **5. AI Strategy Assistant** | • Interactive Google Gemini strategic prompt console<br>• Automated municipal intervention recommendations<br>• Emergency policy simulation |

---

### 4.4 Admin Portal
Designed for system administrators and IT infrastructure teams:

| Tab Name | Main Features |
| :--- | :--- |
| **1. System Overview** | • Server Uptime, API Latency, Database Load<br>• Total Active Users across roles<br>• Storage and Memory utilization metrics |
| **2. User RBAC Management** | • Complete user directory with search and filter<br>• 1-click role modification (`Citizen` ↔ `Authority` ↔ `Admin`)<br>• User account status toggle (*Active*, *Suspended*) |
| **3. City & Sensor Config** | • Physical sensor mesh registration<br>• Sensor calibration factor adjustment<br>• OpenAQ API integration management |
| **4. Infrastructure & Keys** | • Environment variable status check<br>• Gemini API key connection test<br>• Database index and backup monitoring |
| **5. System Audit Logs** | • Full system security log stream<br>• Admin activity auditing (Timestamp, User ID, Action, IP) |

---

## 5. AI Integration & Intelligence Engine

AtmosIQ AI integrates **Google Gemini 2.4** via `@google/genai` to deliver real-time intelligence across two key modules:

1. **Public Health Advisory Engine (`AiAssistantModal.tsx`):**
   * Processes live AQI values, specific pollutant concentrations (PM2.5), weather factors, and user health profile.
   * Generates natural language risk evaluations, outdoor exercise recommendations, and mask suggestions (N95/KN95).

2. **Municipal Strategy & Policy Assistant (`GovernmentDashboard.tsx`):**
   * Analyzes multi-station telemetry across urban zones.
   * Formulates actionable emergency response plans (e.g., GRAP Stage 1–4 interventions) based on severe air quality degradation.

---

## 6. Data Model & Database Schemas

The application utilizes MongoDB via Mongoose with clean TypeScript models:

### User Schema (`server/models/user.model.ts`)
```typescript
interface IUser {
  name: string;
  email: string;
  passwordHash: string;
  role: 'Citizen' | 'Authority' | 'Admin';
  healthProfile?: {
    hasAsthma: boolean;
    hasCardiovascularCondition: boolean;
    ageGroup: 'child' | 'adult' | 'senior';
  };
  savedLocations?: Array<{
    name: string;
    latitude: number;
    longitude: number;
  }>;
  createdAt: Date;
}
```

### AQI Measurement Schema (`server/models/aqi.model.ts`)
```typescript
interface IAqiMeasurement {
  locationName: string;
  coordinates: { latitude: number; longitude: number };
  aqi: number;
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  co: number;
  so2: number;
  temperature: number;
  humidity: number;
  timestamp: Date;
  source: 'SensorMesh' | 'OpenAQ' | 'Simulated';
}
```

### Pollution Incident Report Schema (`server/models/report.model.ts`)
```typescript
interface IReport {
  reporterId: mongoose.Schema.Types.ObjectId;
  title: string;
  category: 'Waste Burning' | 'Industrial Smoke' | 'Construction Dust' | 'Vehicle Emissions' | 'Other';
  description: string;
  location: { address: string; latitude: number; longitude: number };
  imageUrl?: string;
  status: 'Pending' | 'Under Investigation' | 'Resolved' | 'Rejected';
  assignedTo?: string;
  createdAt: Date;
}
```

---

## 7. API Documentation

All API endpoints are documented and protected via JWT Bearer Token / HTTP-Only Cookies.

| Method | Endpoint | Access Level | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register new user account |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT |
| `GET` | `/api/auth/me` | Authenticated | Fetch current user session & profile |
| `GET` | `/api/aqi/current` | Public / Auth | Get latest AQI readings and telemetry |
| `GET` | `/api/aqi/history` | Authenticated | Historical AQI trends for charts |
| `GET` | `/api/forecast` | Authenticated | 5-day predictive AQI forecast |
| `POST` | `/api/reports` | Citizen / Auth | Submit a new pollution report |
| `GET` | `/api/reports` | Authority / Admin | Get list of all submitted reports |
| `PATCH`| `/api/reports/:id` | Authority / Admin | Update report status / assign field officer |
| `POST` | `/api/ai/chat` | Authenticated | Query Gemini AI Assistant |
| `GET` | `/api/users` | Admin Only | List all platform users |
| `PATCH`| `/api/users/:id/role`| Admin Only | Change user role (`Citizen`, `Authority`, `Admin`) |
| `GET` | `/api/health` | Public | System health check & database ping |

---

## 8. Security, Performance & Infrastructure

* **Authentication & Authorization:** Secure JWT token handling with `bcryptjs` password hashing (10 rounds).
* **Security Headers:** `helmet` integration providing Content Security Policy (CSP), XSS protection, and HTTP Strict Transport Security (HSTS).
* **Rate Limiting:** `express-rate-limit` configured to prevent brute-force attacks on authentication routes.
* **Data Sanitization:** Strict input validation via `express-validator`.
* **Compression:** `compression` middleware enabled for Gzip response compression, reducing payload sizes by up to 70%.

---

## 9. Installation & Deployment Guide

### Prerequisites
* **Node.js**: v18.0.0 or higher
* **MongoDB**: Local MongoDB instance (`mongodb://localhost:27017`) or MongoDB Atlas URI
* **Google Gemini API Key**: Obtainable from Google AI Studio

### Environment Setup (`.env`)
Create a `.env` file in the root directory:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/atmosiq-ai
JWT_SECRET=your_super_secret_jwt_key_here
GEMINI_API_KEY=your_google_gemini_api_key_here
NODE_ENV=development
```

### Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (Frontend + Express API combined)
npm run dev

# App will launch at http://localhost:3000
```

### Production Build

```bash
# Build frontend and bundle server
npm run build

# Start production server
npm start
```

---

## 10. Demo & Project Assets

### Recorded Video Walkthrough
A complete, high-definition video walkthrough of the platform demonstrating all three roles, live AQI data, incident reporting, and the Gemini AI assistant is available:

- **Format:** MP4 (1902 × 1092, 10 FPS)
- **Path:** [atmosiq_ai_demo.mp4](file:///d:/projects/atmosiq-ai/atmosiq_ai_demo.mp4)

---

> **Document Author:** AtmosIQ AI Engineering & Product Team  
> **Repository Location:** `d:/projects/atmosiq-ai`  
> **Date:** July 2026  
