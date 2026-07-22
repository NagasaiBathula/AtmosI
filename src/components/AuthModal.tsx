import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Lock,
  Mail,
  User,
  Shield,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  Eye,
  EyeOff,
  Globe,
  MapPin,
  Bell,
  HeartPulse,
  Building2,
  ShieldAlert,
  SlidersHorizontal,
  Server,
  UserCheck,
  Check,
  AlertTriangle,
  RefreshCw,
  LogOut,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import { UserRole } from '../types';
import { CITIES_DATA } from '../data/mockData';
import { api } from '../services/apiClient';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  onCityChange?: (city: string) => void;
  onLoginSuccess?: (role: UserRole, user?: any) => void;
  initialMode?: 'login' | 'register' | 'welcome';
}

type AuthView =
  | 'welcome'
  | 'login'
  | 'register'
  | 'forgot_password'
  | 'reset_password'
  | 'otp_verify'
  | 'role_selection'
  | 'onboarding'
  | 'session_expired'
  | 'unauthorized';

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  onSelectRole,
  onCityChange,
  onLoginSuccess,
  initialMode = 'login',
}) => {
  if (!isOpen) return null;

  // Primary view state
  const [view, setView] = useState<AuthView>(initialMode);

  // Form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  // OTP State (6 Digits)
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [resendTimer, setResendTimer] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);

  // Onboarding Wizard State (Steps 1 to 7)
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [locationPermissionGranted, setLocationPermissionGranted] = useState<boolean | null>(null);
  const [notificationPermissionGranted, setNotificationPermissionGranted] = useState<boolean | null>(null);
  const [favoriteCity, setFavoriteCity] = useState('Hyderabad');
  const [healthSensitivity, setHealthSensitivity] = useState<string[]>(['Asthma / Respiratory Sensitivity']);

  // Loading & Feedback Status
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Password strength calculation
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { score: 0, label: 'None', color: 'bg-slate-700' };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-rose-500' };
    if (score === 2 || score === 3) return { score: 2, label: 'Medium', color: 'bg-amber-500' };
    return { score: 3, label: 'Strong', color: 'bg-emerald-500' };
  };

  const pwdStrength = getPasswordStrength(password);

  // OTP Timer logic
  useEffect(() => {
    let timer: any;
    if (view === 'otp_verify' && resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setIsResendDisabled(false);
    }
    return () => clearInterval(timer);
  }, [view, resendTimer]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Paste handling
      const pasted = value.slice(0, 6).split('');
      const newOtp = [...otp];
      pasted.forEach((char, i) => {
        if (i < 6) newOtp[i] = char;
      });
      setOtp(newOtp);
      otpInputRefs.current[Math.min(pasted.length - 1, 5)]?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleResendOtp = () => {
    setResendTimer(30);
    setIsResendDisabled(true);
    setSuccessMessage('A new 6-digit verification code was sent to your email.');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Login Form Submission
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!email || !password) {
      setErrorMessage('Please enter both email and passcode.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.login({ email, password });
      setSuccessMessage('Authentication successful! Redirecting to dashboard...');
      const targetRole: UserRole = res?.user?.role as UserRole || currentRole || 'citizen';
      onSelectRole(targetRole);
      
      if (onLoginSuccess) {
        onLoginSuccess(targetRole, res?.user);
      }
      setTimeout(() => {
        setSuccessMessage('');
        onClose();
      }, 500);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Authentication failed. Please check credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  // Register Form Submission
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName || !email || !password || !confirmPassword) {
      setErrorMessage('Please complete all required registration fields.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please verify.');
      return;
    }
    if (!agreeTerms) {
      setErrorMessage('You must accept the Terms of Platform Service to continue.');
      return;
    }

    setIsLoading(true);
    try {
      await api.register({
        name: fullName,
        email,
        password,
        role: currentRole === 'admin' ? 'admin' : currentRole === 'authority' ? 'authority' : 'citizen',
      });
      setView('otp_verify');
      setResendTimer(30);
      setIsResendDisabled(true);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to register account.');
    } finally {
      setIsLoading(false);
    }
  };

  // OTP Verification Submission
  const handleOtpVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.join('').length < 6) {
      setErrorMessage('Please enter the full 6-digit security code.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setView('role_selection');
    }, 1000);
  };

  // Forgot Password Submission
  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMessage('Please provide your registered email address.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage(`Password reset link dispatched to ${email}`);
    }, 1000);
  };

  // Role Selection Handler
  const handleRoleSelect = (role: UserRole) => {
    onSelectRole(role);
    setView('onboarding');
    setOnboardingStep(1);
  };

  // Complete Onboarding Wizard
  const handleCompleteOnboarding = () => {
    if (onCityChange) {
      onCityChange(favoriteCity);
    }
    setSuccessMessage('Profile and preferences initialized successfully!');
    if (onLoginSuccess) {
      onLoginSuccess(currentRole);
    }
    setTimeout(() => {
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans text-slate-100">
      <div className="bg-[#0f172a] border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
        
        {/* Top Header Controls */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-white text-base font-mono">AtmosIQ AI Access</h2>
              <p className="text-[11px] text-slate-400">Urban Air Quality Security & Identity Portal</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick View Switches for Testing Phase 6 requirement */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-1 text-[10px] text-slate-400">
              <button
                onClick={() => setView('session_expired')}
                className="px-2 py-0.5 hover:text-white rounded"
              >
                Expired
              </button>
              <button
                onClick={() => setView('unauthorized')}
                className="px-2 py-0.5 hover:text-white rounded"
              >
                403
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Global Error Banner */}
        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Global Success Banner */}
        {successMessage && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Animated View Container */}
        <AnimatePresence mode="wait">
          
          {/* ==================== 1. WELCOME VIEW ==================== */}
          {view === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6 text-center py-2"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500/20 via-blue-500/20 to-emerald-500/20 border border-cyan-500/30 flex items-center justify-center mx-auto text-cyan-400 shadow-xl">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white font-sans">
                  Welcome to AtmosIQ AI
                </h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Sign in to access personalized atmospheric health guidance, localized air forecasts, and municipal command centers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setView('login')}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" /> Sign In to Account
                </button>
                <button
                  onClick={() => setView('register')}
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs transition-all flex items-center justify-center gap-2"
                >
                  <User className="w-4 h-4 text-cyan-400" /> Create New Profile
                </button>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <button
                  onClick={() => {
                    onSelectRole('citizen');
                    onClose();
                  }}
                  className="text-cyan-400 hover:underline font-semibold flex items-center gap-1"
                >
                  Continue as Guest Citizen →
                </button>
                <span className="text-[11px]">Protected by AtmosIQ Security</span>
              </div>
            </motion.div>
          )}

          {/* ==================== 2. LOGIN VIEW ==================== */}
          {view === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">Sign In</h3>
                  <p className="text-xs text-slate-400">Enter your credentials to manage your air profile.</p>
                </div>
                <button
                  onClick={() => setView('welcome')}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="citizen@muncipal.gov.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-slate-300 font-semibold">Passcode</label>
                    <button
                      type="button"
                      onClick={() => setView('forgot_password')}
                      className="text-cyan-400 hover:underline text-[11px]"
                    >
                      Forgot Passcode?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-slate-400 text-[11px]">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-cyan-500"
                    />
                    Remember session on this device
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Sign In to AtmosIQ <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Social Login UI Placeholder */}
              <div className="pt-3 border-t border-slate-800 space-y-3 text-center">
                <span className="text-[11px] text-slate-500 font-mono">OR CONTINUE WITH</span>
                <button
                  onClick={() => {
                    setEmail('officer.demo@telangana.gov.in');
                    setPassword('demo1234');
                    handleLoginSubmit({ preventDefault: () => {} } as any);
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-semibold text-xs transition-all flex items-center justify-center gap-2"
                >
                  <Globe className="w-4 h-4 text-blue-400" /> One-Click Government SSO Demo
                </button>
                <p className="text-xs text-slate-400">
                  Don't have an account?{' '}
                  <button
                    onClick={() => setView('register')}
                    className="text-cyan-400 hover:underline font-bold"
                  >
                    Register here
                  </button>
                </p>
              </div>
            </motion.div>
          )}

          {/* ==================== 3. REGISTER VIEW ==================== */}
          {view === 'register' && (
            <motion.div
              key="register"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">Create Account</h3>
                  <p className="text-xs text-slate-400">Register for personalized alerts & advisory intelligence.</p>
                </div>
                <button
                  onClick={() => setView('login')}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                >
                  Already registered? <span className="text-cyan-400 underline">Log In</span>
                </button>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-300 font-semibold">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Sunita Rao"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full mt-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-slate-300 font-semibold">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="sunita@muncipal.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full mt-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-300 font-semibold">Passcode</label>
                    <input
                      type="password"
                      required
                      placeholder="At least 8 chars"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-300 font-semibold">Confirm Passcode</label>
                    <input
                      type="password"
                      required
                      placeholder="Repeat passcode"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full mt-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                </div>

                {/* Password Strength Indicator */}
                {password && (
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Passcode Strength:</span>
                      <span className="font-bold text-white">{pwdStrength.label}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden flex gap-1">
                      <div className={`h-full flex-1 ${pwdStrength.score >= 1 ? pwdStrength.color : 'bg-slate-800'}`} />
                      <div className={`h-full flex-1 ${pwdStrength.score >= 2 ? pwdStrength.color : 'bg-slate-800'}`} />
                      <div className={`h-full flex-1 ${pwdStrength.score >= 3 ? pwdStrength.color : 'bg-slate-800'}`} />
                    </div>
                  </div>
                )}

                <label className="flex items-center gap-2 cursor-pointer text-[11px] text-slate-400 pt-1">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="rounded bg-slate-900 border-slate-700 text-cyan-500"
                  />
                  I agree to the Terms of Platform Service & Privacy Policy
                </label>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Register & Verify OTP <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          )}

          {/* ==================== 4. FORGOT PASSWORD VIEW ==================== */}
          {view === 'forgot_password' && (
            <motion.div
              key="forgot_password"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 text-xs"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">Reset Passcode</h3>
                  <p className="text-slate-400">We will dispatch a secure single-use recovery link.</p>
                </div>
                <button
                  onClick={() => setView('login')}
                  className="text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
                </button>
              </div>

              <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
                <div>
                  <label className="text-slate-300 font-semibold">Registered Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="user@muncipal.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
                >
                  {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Send Security Link'}
                </button>
              </form>
            </motion.div>
          )}

          {/* ==================== 5. OTP VERIFICATION VIEW ==================== */}
          {view === 'otp_verify' && (
            <motion.div
              key="otp_verify"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5 text-center text-xs"
            >
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto">
                <Smartphone className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">Security Code Verification</h3>
                <p className="text-slate-400 mt-1">
                  Enter the 6-digit verification code dispatched to <span className="text-white font-mono">{email || 'your email'}</span>
                </p>
              </div>

              <form onSubmit={handleOtpVerifySubmit} className="space-y-5">
                {/* 6 Digit Input Group */}
                <div className="flex justify-center gap-2">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => (otpInputRefs.current[idx] = el)}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-10 h-12 text-center text-lg font-bold font-mono rounded-xl bg-slate-900 border border-slate-800 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 max-w-xs mx-auto">
                  <span>Didn't receive code?</span>
                  <button
                    type="button"
                    disabled={isResendDisabled}
                    onClick={handleResendOtp}
                    className={`font-semibold ${
                      isResendDisabled ? 'text-slate-600 cursor-not-allowed' : 'text-cyan-400 hover:underline'
                    }`}
                  >
                    Resend Code {resendTimer > 0 ? `(${resendTimer}s)` : ''}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                >
                  {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Confirm Security Code'}
                </button>
              </form>
            </motion.div>
          )}

          {/* ==================== 6. ROLE SELECTION VIEW ==================== */}
          {view === 'role_selection' && (
            <motion.div
              key="role_selection"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 text-xs"
            >
              <div>
                <h3 className="text-lg font-bold text-white">Select Account Persona</h3>
                <p className="text-slate-400">Choose your operational scope to configure your workspace.</p>
              </div>

              <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
                {[
                  {
                    id: 'citizen' as UserRole,
                    title: 'Citizen',
                    desc: 'Personalized health advice, localized AQI forecast, and mask recommendations.',
                    icon: UserCheck,
                    color: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400',
                  },
                  {
                    id: 'authority' as UserRole,
                    title: 'Authority',
                    desc: 'Unified operational dashboard for Municipal Corporations, PCBs, and Smart Cities.',
                    icon: Building2,
                    color: 'border-blue-500/30 bg-blue-500/5 text-blue-400',
                  },
                  {
                    id: 'admin' as UserRole,
                    title: 'Admin',
                    desc: 'System infrastructure control, city spatial configs, API health, and audit logs.',
                    icon: Server,
                    color: 'border-purple-500/30 bg-purple-500/5 text-purple-400',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = currentRole === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleRoleSelect(item.id)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${item.color} ${
                        isSelected ? 'ring-2 ring-cyan-500 border-cyan-500 bg-cyan-500/10' : 'hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white text-sm flex items-center gap-2">
                            {item.title}
                            {isSelected && <span className="text-[10px] bg-cyan-500 text-slate-950 px-1.5 py-0.5 rounded font-mono font-bold">ACTIVE</span>}
                          </h4>
                          <p className="text-[11px] text-slate-400 leading-snug">{item.desc}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500" />
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ==================== 7. GUIDED ONBOARDING WIZARD ==================== */}
          {view === 'onboarding' && (
            <motion.div
              key="onboarding"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5 text-xs"
            >
              {/* Progress Indicator */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>STEP {onboardingStep} OF 7</span>
                  <span className="text-cyan-400 font-bold">{Math.round((onboardingStep / 7) * 100)}% COMPLETE</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300"
                    style={{ width: `${(onboardingStep / 7) * 100}%` }}
                  />
                </div>
              </div>

              {/* Step 1: Welcome Overview */}
              {onboardingStep === 1 && (
                <div className="space-y-4 py-2">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="text-center space-y-1">
                    <h3 className="text-lg font-bold text-white">Personalizing AtmosIQ AI</h3>
                    <p className="text-slate-400">
                      Let's set up your language, location, and health sensitivity profile in under 60 seconds.
                    </p>
                  </div>
                  <button
                    onClick={() => setOnboardingStep(2)}
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                  >
                    Start Setup <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Step 2: Language Selection */}
              {onboardingStep === 2 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold">
                    <Globe className="w-4 h-4" /> Choose Preferred Language
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['English', 'Hindi (हिंदी)', 'Telugu (తెలుగు)', 'Tamil (தமிழ்)', 'Marathi (मराठी)', 'Bengali (বাংলা)'].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setSelectedLanguage(lang.split(' ')[0])}
                        className={`p-3 rounded-xl border text-left font-semibold transition-all ${
                          selectedLanguage === lang.split(' ')[0]
                            ? 'bg-blue-600/20 border-blue-500 text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between pt-2">
                    <button onClick={() => setOnboardingStep(1)} className="text-slate-400 hover:text-white">
                      Back
                    </button>
                    <button
                      onClick={() => setOnboardingStep(3)}
                      className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold"
                    >
                      Next Step
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Location Access Permission */}
              {onboardingStep === 3 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold">
                    <MapPin className="w-4 h-4" /> Localized AQI Telemetry
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    AtmosIQ AI uses location permission to serve micro-level PM2.5 readings from your nearest municipal IoT monitoring node.
                  </p>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span>Location Status:</span>
                    <span className="font-bold text-white">
                      {locationPermissionGranted === true
                        ? 'Granted'
                        : locationPermissionGranted === false
                        ? 'Skipped'
                        : 'Not Configured'}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setLocationPermissionGranted(true);
                        setOnboardingStep(4);
                      }}
                      className="flex-1 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold"
                    >
                      Grant Location
                    </button>
                    <button
                      onClick={() => {
                        setLocationPermissionGranted(false);
                        setOnboardingStep(4);
                      }}
                      className="px-4 py-3 rounded-xl bg-slate-900 text-slate-400 border border-slate-800 hover:text-white"
                    >
                      Skip for Now
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Notifications Permission */}
              {onboardingStep === 4 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold">
                    <Bell className="w-4 h-4" /> Severe AQI Alert Dispatch
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    Receive immediate push alerts when PM2.5 or PM10 exceeds emergency safe thresholds in your area.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setNotificationPermissionGranted(true);
                        setOnboardingStep(5);
                      }}
                      className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-bold"
                    >
                      Enable Notifications
                    </button>
                    <button
                      onClick={() => {
                        setNotificationPermissionGranted(false);
                        setOnboardingStep(5);
                      }}
                      className="px-4 py-3 rounded-xl bg-slate-900 text-slate-400 border border-slate-800 hover:text-white"
                    >
                      Skip
                    </button>
                  </div>
                </div>
              )}

              {/* Step 5: Favorite Home City */}
              {onboardingStep === 5 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold">
                    <Building2 className="w-4 h-4" /> Select Primary Metropolitan Area
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {CITIES_DATA.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setFavoriteCity(c.name)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          favoriteCity === c.name
                            ? 'bg-cyan-500/20 border-cyan-500 text-white font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between pt-2">
                    <button onClick={() => setOnboardingStep(4)} className="text-slate-400 hover:text-white">
                      Back
                    </button>
                    <button
                      onClick={() => setOnboardingStep(6)}
                      className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold"
                    >
                      Next Step
                    </button>
                  </div>
                </div>
              )}

              {/* Step 6: Health Sensitivity Preferences */}
              {onboardingStep === 6 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold">
                    <HeartPulse className="w-4 h-4" /> Health & Respiratory Sensitivity Flags
                  </div>
                  <p className="text-slate-400">Select any conditions for customized mask and outdoor advice:</p>
                  <div className="space-y-2">
                    {[
                      'Asthma / Respiratory Sensitivity',
                      'Senior Citizen in Household',
                      'Children / Infants',
                      'Outdoor Athlete / Cyclist',
                      'Daily Highway Commuter',
                    ].map((flag) => {
                      const isChecked = healthSensitivity.includes(flag);
                      return (
                        <label
                          key={flag}
                          onClick={() => {
                            if (isChecked) {
                              setHealthSensitivity(healthSensitivity.filter((f) => f !== flag));
                            } else {
                              setHealthSensitivity([...healthSensitivity, flag]);
                            }
                          }}
                          className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                            isChecked
                              ? 'bg-emerald-500/10 border-emerald-500 text-white'
                              : 'bg-slate-900 border-slate-800 text-slate-400'
                          }`}
                        >
                          <span>{flag}</span>
                          {isChecked && <Check className="w-4 h-4 text-emerald-400" />}
                        </label>
                      );
                    })}
                  </div>
                  <div className="flex justify-between pt-2">
                    <button onClick={() => setOnboardingStep(5)} className="text-slate-400 hover:text-white">
                      Back
                    </button>
                    <button
                      onClick={() => setOnboardingStep(7)}
                      className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold"
                    >
                      Review & Complete
                    </button>
                  </div>
                </div>
              )}

              {/* Step 7: Complete Setup */}
              {onboardingStep === 7 && (
                <div className="space-y-5 text-center py-2">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Profile Ready!</h3>
                    <p className="text-slate-400 mt-1">Your AtmosIQ AI portal is fully configured.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-left text-[11px] space-y-1.5 text-slate-300">
                    <div>• <strong className="text-white">Role Persona:</strong> {currentRole}</div>
                    <div>• <strong className="text-white">Language:</strong> {selectedLanguage}</div>
                    <div>• <strong className="text-white">Home City:</strong> {favoriteCity}</div>
                    <div>• <strong className="text-white">Health Flags:</strong> {healthSensitivity.length} Configured</div>
                  </div>
                  <button
                    onClick={handleCompleteOnboarding}
                    className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-all shadow-lg shadow-emerald-500/20"
                  >
                    Enter Dashboard Now
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* ==================== 8. SESSION EXPIRED VIEW ==================== */}
          {view === 'session_expired' && (
            <motion.div
              key="session_expired"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-4 text-center text-xs py-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Session Timeout</h3>
                <p className="text-slate-400 mt-1">Your security token expired due to inactivity.</p>
              </div>
              <button
                onClick={() => setView('login')}
                className="w-full py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold"
              >
                Re-Authenticate Session
              </button>
            </motion.div>
          )}

          {/* ==================== 9. UNAUTHORIZED 403 VIEW ==================== */}
          {view === 'unauthorized' && (
            <motion.div
              key="unauthorized"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-4 text-center text-xs py-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">403 Access Restricted</h3>
                <p className="text-slate-400 mt-1">
                  Your current account role (<span className="text-rose-400 font-bold">{currentRole}</span>) does not hold authorization for system admin nodes.
                </p>
              </div>
              <button
                onClick={() => setView('role_selection')}
                className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold"
              >
                Switch Role Persona
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};
