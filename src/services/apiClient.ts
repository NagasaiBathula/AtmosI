export const API_BASE_URL = '/api';

export async function fetchApi<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const defaultHeaders = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok || data.success === false) {
    const errorMsg = data?.error?.message || data?.message || 'API request failed';
    throw new Error(errorMsg);
  }

  return data.data;
}

export const api = {
  // Health
  checkHealth: () => fetchApi('/health'),

  // Auth
  register: (userData: any) => fetchApi('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  login: (credentials: any) => fetchApi('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  logout: () => fetchApi('/auth/logout', { method: 'POST' }),
  getCurrentUser: () => fetchApi('/auth/me'),

  // Cities
  getCities: () => fetchApi('/cities'),
  getCityDetails: (name: string) => fetchApi(`/cities/${encodeURIComponent(name)}`),

  // AQI & Telemetry
  getLiveAqi: (city?: string) => fetchApi(`/aqi/live${city ? `?city=${encodeURIComponent(city)}` : ''}`),
  getAqiHistory: (city: string) => fetchApi(`/aqi/history?city=${encodeURIComponent(city)}`),

  // Forecast
  get24hForecast: (city: string) => fetchApi(`/forecast/24h?city=${encodeURIComponent(city)}`),
  get7DayForecast: (city: string) => fetchApi(`/forecast/7day?city=${encodeURIComponent(city)}`),

  // Weather
  getCurrentWeather: (city: string) => fetchApi(`/weather/current?city=${encodeURIComponent(city)}`),

  // Hotspots
  getHotspots: (city?: string) => fetchApi(`/hotspots${city ? `?city=${encodeURIComponent(city)}` : ''}`),

  // Alerts
  getActiveAlerts: (city?: string) => fetchApi(`/alerts${city ? `?city=${encodeURIComponent(city)}` : ''}`),
  broadcastAlert: (alertData: any) => fetchApi('/alerts/broadcast', { method: 'POST', body: JSON.stringify(alertData) }),

  // Reports
  getReports: (city?: string) => fetchApi(`/reports${city ? `?city=${encodeURIComponent(city)}` : ''}`),
  submitReport: (reportData: any) => fetchApi('/reports', { method: 'POST', body: JSON.stringify(reportData) }),
  updateReportStatus: (id: string, statusData: any) =>
    fetchApi(`/reports/${id}/status`, { method: 'PATCH', body: JSON.stringify(statusData) }),

  // AI Copilot
  analyzeWithAi: (payload: {
    role?: string;
    location?: string;
    aqi?: number;
    promptType?: string;
    userQuery?: string;
  }) => fetchApi('/ai/analyze', { method: 'POST', body: JSON.stringify(payload) }),

  // Search
  searchGlobal: (query: string) => fetchApi(`/search?q=${encodeURIComponent(query)}`),

  // Notifications
  getNotifications: () => fetchApi('/notifications'),
};
