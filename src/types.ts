export type UserRole = 'citizen' | 'authority' | 'admin';

export type AQILevel = 'Good' | 'Satisfactory' | 'Moderate' | 'Poor' | 'Very Poor' | 'Severe';

export interface PollutantBreakdown {
  pm25: number; // µg/m³
  pm10: number; // µg/m³
  no2: number;  // ppb
  so2: number;  // ppb
  co: number;   // ppm
  o3: number;   // ppb
}

export interface WeatherData {
  temperature: number; // °C
  humidity: number;    // %
  windSpeed: number;   // km/h
  windDirection: string; // e.g. "SW"
  pressure: number;    // hPa
  uvIndex: number;
  visibility: number;  // km
}

export interface SensorStation {
  id: string;
  name: string;
  district: string;
  city: string;
  lat: number;
  lng: number;
  aqi: number;
  status: 'active' | 'calibration_needed' | 'offline';
  pollutants: PollutantBreakdown;
  lastUpdated: string;
  isHotspot?: boolean;
}

export interface HotspotZone {
  id: string;
  zoneName: string;
  city: string;
  currentAqi: number;
  primarySource: string;
  riskLevel: 'Critical' | 'High' | 'Moderate';
  lat: number;
  lng: number;
  contributingFactors: string[];
  recommendedAction: string;
}

export interface PollutionSourceShare {
  category: string;
  percentage: number;
  color: string;
  details: string;
}

export interface AIIntervention {
  id: string;
  title: string;
  description: string;
  impactPercent: number; // e.g. 15 = -15% AQI
  costLevel: 'Low' | 'Medium' | 'High';
  timeframe: string; // e.g. "3-6 hours"
  category: 'Traffic' | 'Industrial' | 'Dust Control' | 'Agricultural' | 'Public Advisory';
  priority: 'Immediate' | 'High' | 'Moderate';
  status: 'recommended' | 'approved' | 'in_progress' | 'completed';
  assignedZone: string;
}

export interface FieldTask {
  id: string;
  title: string;
  officerName: string;
  officerRole: string;
  location: string;
  priority: 'Urgent' | 'High' | 'Medium' | 'Routine';
  status: 'Pending' | 'In Inspection' | 'Resolved';
  dueDate: string;
  description: string;
}

export interface SafePlace {
  id: string;
  name: string;
  type: 'Purified Indoor Mall' | 'Botanical Park' | 'Clean Air Hub' | 'Public Library' | 'Oxygen Bar';
  distance: string;
  aqi: number;
  address: string;
  facilities: string[];
  openStatus: string;
  image: string;
}

export interface ForecastPoint {
  time: string; // e.g., "09:00", "Tomorrow", "Thu"
  aqi: number;
  pm25: number;
  confidenceLower: number;
  confidenceUpper: number;
}

export interface AirAlert {
  id: string;
  title: string;
  severity: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
  region: string;
  actionRequired?: string;
  read?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  location: string;
  avatar: string;
  department?: string;
  savedLocations: string[];
  alertPreferences: {
    pushEnabled: boolean;
    smsEnabled: boolean;
    thresholdAqi: number;
    healthGroup: 'General' | 'Asthma/Respiratory' | 'Senior' | 'Parent/Child';
  };
}
