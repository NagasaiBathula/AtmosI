import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AQILevel } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getAQILevel(aqi: number): AQILevel {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 200) return 'Moderate';
  if (aqi <= 300) return 'Poor';
  if (aqi <= 400) return 'Very Poor';
  return 'Severe';
}

export function getAQIColor(aqi: number): {
  bg: string;
  text: string;
  border: string;
  badgeBg: string;
  glow: string;
  accent: string;
} {
  if (aqi <= 50) {
    return {
      bg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
      text: 'text-emerald-700 dark:text-emerald-400',
      border: 'border-emerald-500/30',
      badgeBg: 'bg-emerald-500 text-white',
      glow: 'shadow-emerald-500/20',
      accent: '#10b981',
    };
  }
  if (aqi <= 100) {
    return {
      bg: 'bg-lime-500/10 dark:bg-lime-500/20',
      text: 'text-lime-700 dark:text-lime-400',
      border: 'border-lime-500/30',
      badgeBg: 'bg-lime-600 text-white',
      glow: 'shadow-lime-500/20',
      accent: '#84cc16',
    };
  }
  if (aqi <= 200) {
    return {
      bg: 'bg-amber-500/10 dark:bg-amber-500/20',
      text: 'text-amber-700 dark:text-amber-400',
      border: 'border-amber-500/30',
      badgeBg: 'bg-amber-500 text-white',
      glow: 'shadow-amber-500/20',
      accent: '#f59e0b',
    };
  }
  if (aqi <= 300) {
    return {
      bg: 'bg-orange-500/10 dark:bg-orange-500/20',
      text: 'text-orange-700 dark:text-orange-400',
      border: 'border-orange-500/30',
      badgeBg: 'bg-orange-500 text-white',
      glow: 'shadow-orange-500/20',
      accent: '#f97316',
    };
  }
  if (aqi <= 400) {
    return {
      bg: 'bg-rose-500/10 dark:bg-rose-500/20',
      text: 'text-rose-700 dark:text-rose-400',
      border: 'border-rose-500/30',
      badgeBg: 'bg-rose-600 text-white',
      glow: 'shadow-rose-500/20',
      accent: '#e11d48',
    };
  }
  return {
    bg: 'bg-purple-500/10 dark:bg-purple-500/20',
    text: 'text-purple-700 dark:text-purple-400',
    border: 'border-purple-500/30',
    badgeBg: 'bg-purple-700 text-white',
    glow: 'shadow-purple-500/20',
    accent: '#7e22ce',
  };
}

export function getAQIHealthSummary(aqi: number): {
  headline: string;
  maskRecommended: boolean;
  outdoorActivities: string;
  vulnerableAdvice: string;
} {
  if (aqi <= 50) {
    return {
      headline: 'Air quality is pristine. Perfect for outdoor sports and walks.',
      maskRecommended: false,
      outdoorActivities: 'Ideal for all outdoor activities.',
      vulnerableAdvice: 'No health restrictions for sensitive groups.',
    };
  }
  if (aqi <= 100) {
    return {
      headline: 'Air quality is acceptable for most people.',
      maskRecommended: false,
      outdoorActivities: 'Safe for normal outdoor exercise.',
      vulnerableAdvice: 'Exceptionally sensitive individuals should monitor respiratory symptoms.',
    };
  }
  if (aqi <= 200) {
    return {
      headline: 'Breathing discomfort possible for sensitive individuals.',
      maskRecommended: false,
      outdoorActivities: 'Take normal breaks during outdoor exertion.',
      vulnerableAdvice: 'Children and seniors should reduce prolonged outdoor physical exertion.',
    };
  }
  if (aqi <= 300) {
    return {
      headline: 'Unhealthy air quality. Mask recommended near high traffic zones.',
      maskRecommended: true,
      outdoorActivities: 'Avoid outdoor exercise during morning and evening rush hours.',
      vulnerableAdvice: 'Sensitive groups should remain indoors in air-purified spaces.',
    };
  }
  if (aqi <= 400) {
    return {
      headline: 'Very Poor air quality. Respirator mask strongly advised outside.',
      maskRecommended: true,
      outdoorActivities: 'Minimize all outdoor physical activities.',
      vulnerableAdvice: 'Seniors, children, and asthma patients must remain indoors with HEPA air purifiers.',
    };
  }
  return {
    headline: 'Emergency Health Hazard. Hazardous atmospheric pollution levels.',
    maskRecommended: true,
    outdoorActivities: 'Avoid stepping outdoors completely. Keep all windows tightly shut.',
    vulnerableAdvice: 'Emergency protocol active. Seek medical attention if experiencing throat tightness or wheezing.',
  };
}
