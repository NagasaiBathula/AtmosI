import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi' | 'te' | 'ta' | 'mr' | 'bn' | 'es' | 'fr';

export interface HealthPreferences {
  sensitivityGroup: 'General' | 'Asthma/Respiratory' | 'Senior' | 'Parent/Child';
  notifyMask: boolean;
  notifyExercise: boolean;
  thresholdAqi: number;
}

export interface UserPersonalization {
  favoriteCity: string;
  language: Language;
  theme: 'dark' | 'light';
  preferredDashboard: 'citizen' | 'government' | 'admin';
  healthPreferences: HealthPreferences;
  frequentlyVisited: string[];
  recentSearches: string[];
  highContrast: boolean;
  reducedMotion: boolean;
}

interface PersonalizationContextType {
  personalization: UserPersonalization;
  setFavoriteCity: (city: string) => void;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  setHealthPreferences: (prefs: Partial<HealthPreferences>) => void;
  addRecentSearch: (query: string) => void;
  addVisitedView: (viewName: string) => void;
  toggleHighContrast: () => void;
  toggleReducedMotion: () => void;
}

const DEFAULT_PERSONALIZATION: UserPersonalization = {
  favoriteCity: 'Hyderabad',
  language: 'en',
  theme: 'dark',
  preferredDashboard: 'citizen',
  healthPreferences: {
    sensitivityGroup: 'General',
    notifyMask: true,
    notifyExercise: true,
    thresholdAqi: 150,
  },
  frequentlyVisited: ['Portal Dashboard', 'Live GIS Map', 'Forecast Engine'],
  recentSearches: ['Anand Vihar Hotspot', 'N95 Mask Advice', 'Hyderabad AQI', 'GRAP Stage III'],
  highContrast: false,
  reducedMotion: false,
};

const PersonalizationContext = createContext<PersonalizationContextType | undefined>(undefined);

export const PersonalizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [personalization, setPersonalization] = useState<UserPersonalization>(() => {
    try {
      const saved = localStorage.getItem('atmosiq_personalization');
      if (saved) {
        return { ...DEFAULT_PERSONALIZATION, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback
    }
    return DEFAULT_PERSONALIZATION;
  });

  useEffect(() => {
    try {
      localStorage.setItem('atmosiq_personalization', JSON.stringify(personalization));
    } catch {
      // Ignore
    }
  }, [personalization]);

  const setFavoriteCity = (city: string) => {
    setPersonalization((prev) => ({ ...prev, favoriteCity: city }));
  };

  const setLanguage = (lang: Language) => {
    setPersonalization((prev) => ({ ...prev, language: lang }));
  };

  const setTheme = (theme: 'dark' | 'light') => {
    setPersonalization((prev) => ({ ...prev, theme }));
  };

  const setHealthPreferences = (prefs: Partial<HealthPreferences>) => {
    setPersonalization((prev) => ({
      ...prev,
      healthPreferences: { ...prev.healthPreferences, ...prefs },
    }));
  };

  const addRecentSearch = (query: string) => {
    if (!query.trim()) return;
    setPersonalization((prev) => {
      const filtered = prev.recentSearches.filter((s) => s.toLowerCase() !== query.toLowerCase());
      return {
        ...prev,
        recentSearches: [query, ...filtered].slice(0, 8),
      };
    });
  };

  const addVisitedView = (viewName: string) => {
    setPersonalization((prev) => {
      const filtered = prev.frequentlyVisited.filter((v) => v !== viewName);
      return {
        ...prev,
        frequentlyVisited: [viewName, ...filtered].slice(0, 5),
      };
    });
  };

  const toggleHighContrast = () => {
    setPersonalization((prev) => ({ ...prev, highContrast: !prev.highContrast }));
  };

  const toggleReducedMotion = () => {
    setPersonalization((prev) => ({ ...prev, reducedMotion: !prev.reducedMotion }));
  };

  return (
    <PersonalizationContext.Provider
      value={{
        personalization,
        setFavoriteCity,
        setLanguage,
        setTheme,
        setHealthPreferences,
        addRecentSearch,
        addVisitedView,
        toggleHighContrast,
        toggleReducedMotion,
      }}
    >
      {children}
    </PersonalizationContext.Provider>
  );
};

export const usePersonalization = () => {
  const context = useContext(PersonalizationContext);
  if (!context) {
    throw new Error('usePersonalization must be used within a PersonalizationProvider');
  }
  return context;
};
