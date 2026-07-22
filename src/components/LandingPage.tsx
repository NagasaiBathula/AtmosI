import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wind,
  Sparkles,
  Building2,
  Users,
  ArrowRight,
  Brain,
  CheckCircle2,
  Send,
  Lock,
  Cpu,
  Activity,
  Heart,
  Code,
  Github,
  Layers,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Database,
  Cloud,
} from 'lucide-react';

interface LandingPageProps {
  onOpenAuthModal: (mode?: 'login' | 'register') => void;
  activeSubSection?: string;
  onSelectSubSection?: (sec: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onOpenAuthModal,
  activeSubSection = 'home',
  onSelectSubSection,
}) => {
  const [currentSection, setCurrentSection] = useState<string>(activeSubSection);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });

  const activeTab = onSelectSubSection ? activeSubSection : currentSection;
  const setTab = (tab: string) => {
    setCurrentSection(tab);
    if (onSelectSubSection) onSelectSubSection(tab);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  return (
    <div className="space-y-16 pb-16 font-sans text-slate-100 max-w-6xl mx-auto pt-4">
      <AnimatePresence mode="wait">
        
        {/* ==================== HOME VIEW ==================== */}
        {activeTab === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-16"
          >
            {/* 1. Sleek Hero Section (Linear / Vercel Aesthetic) */}
            <section className="text-center space-y-6 pt-6 pb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-medium">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>AI-Powered Urban Air Quality Intelligence Platform</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight font-sans text-white max-w-4xl mx-auto leading-tight">
                Predictive Air Intelligence for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400">
                  Citizens & Smart Cities
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
                AtmosIQ AI processes continuous environmental IoT streams with Google Gemini AI to deliver 24h forecasts, personalized health advice, and municipal decision support.
              </p>

              {/* Primary Call to Action */}
              <div className="pt-2 flex justify-center gap-3">
                <button
                  onClick={() => onOpenAuthModal('register')}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onOpenAuthModal('login')}
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-bold text-xs sm:text-sm transition-all flex items-center gap-2"
                >
                  <Lock className="w-4 h-4 text-cyan-400" /> Sign In
                </button>
              </div>
            </section>

            {/* 2. Who It Helps (Solutions & Target Stakeholders) */}
            <section className="space-y-6">
              <div className="text-center space-y-1">
                <h2 className="text-2xl font-bold text-white">Who AtmosIQ AI Helps</h2>
                <p className="text-xs text-slate-400">Targeted decision support for citizens and public authorities</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#0f172a] border border-slate-800/80 space-y-3 text-left">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">For Citizens</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Provides simple AQI indicators, personalized N95 mask recommendations, outdoor exercise safety tips, and clean-air refuge directions for families.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#0f172a] border border-slate-800/80 space-y-3 text-left">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">For Authorities</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Unified command dashboard for Municipal Corporations, PCBs, and Smart Cities to track sensor telemetry, pinpoint hotspots, and simulate intervention ROI.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. Key Benefits */}
            <section className="space-y-6">
              <div className="text-center space-y-1">
                <h2 className="text-2xl font-bold text-white">Key Benefits</h2>
                <p className="text-xs text-slate-400">Why cities and citizens trust AtmosIQ AI</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                <div className="p-5 rounded-2xl bg-[#0f172a] border border-slate-800/80 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs">
                    <Activity className="w-4 h-4" /> 24/7 Telemetry Stream
                  </div>
                  <p className="text-xs text-slate-400">Continuous monitoring of PM2.5, PM10, NO2, and SO2 pollutants in real time.</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0f172a] border border-slate-800/80 space-y-2">
                  <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
                    <Brain className="w-4 h-4" /> Gemini AI Predictions
                  </div>
                  <p className="text-xs text-slate-400">Neural 24-hour and 7-day AQI forecasts with 92%+ evaluated accuracy.</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0f172a] border border-slate-800/80 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                    <ShieldCheck className="w-4 h-4" /> Role-Gated Security
                  </div>
                  <p className="text-xs text-slate-400">Clean 3-role RBAC isolating citizen health advice, authority tools, and admin logs.</p>
                </div>
              </div>
            </section>

            {/* 4. Single Clean Architecture / Workflow Graphic */}
            <section className="p-8 rounded-3xl bg-[#0f172a] border border-slate-800 space-y-6 text-center">
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase tracking-wider">
                  Platform Architecture
                </span>
                <h2 className="text-xl font-bold text-white">End-to-End System Workflow</h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
                {[
                  { step: '01', title: 'IoT Sensors', icon: Cpu },
                  { step: '02', title: 'Open-Meteo', icon: Cloud },
                  { step: '03', title: 'Express API', icon: Database },
                  { step: '04', title: 'Gemini AI', icon: Brain },
                  { step: '05', title: '3-Role RBAC', icon: ShieldCheck },
                  { step: '06', title: 'Action Output', icon: Activity },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800/90 text-center space-y-1.5">
                      <span className="text-[10px] font-mono text-cyan-400 font-bold">{item.step}</span>
                      <Icon className="w-5 h-5 text-slate-300 mx-auto" />
                      <p className="text-xs font-bold text-white truncate">{item.title}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          </motion.div>
        )}

        {/* ==================== FEATURES VIEW ==================== */}
        {activeTab === 'features' && (
          <motion.div
            key="features"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-8 max-w-4xl mx-auto text-left"
          >
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-white">Platform Features</h1>
              <p className="text-xs text-slate-400">Modular capability matrix for citizens and smart city authorities</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Real-Time Air Quality Monitoring', desc: 'Continuous sensor tracking across PM2.5, PM10, NO2, and SO2 pollutants.' },
                { title: 'AI Health Recommendations', desc: 'Personalized N95 mask and outdoor guidance based on health sensitivity.' },
                { title: 'AQI Forecast Engine', desc: '24-hour and 7-day predictive trajectory modeling powered by Gemini AI.' },
                { title: 'Interactive Spatial Maps', desc: 'Multi-layer spatial maps with hotspot telemetry overlays.' },
                { title: 'Incident & Inspection Management', desc: 'Crowdsourced citizen reporting linked directly to field enforcement.' },
                { title: 'Intervention Simulator', desc: 'Scenario testing calculating projected AQI reduction % and cost.' },
              ].map((f, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#0f172a] border border-slate-800/80 space-y-2">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" /> {f.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed pl-6">{f.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ==================== ABOUT VIEW ==================== */}
        {activeTab === 'about' && (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6 max-w-3xl mx-auto text-left"
          >
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-white">About AtmosIQ AI</h1>
              <p className="text-xs text-slate-400">Bridging the gap between raw data and real-world action</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0f172a] border border-slate-800/80 space-y-4 text-xs text-slate-300">
              <h3 className="text-sm font-bold text-cyan-400 font-mono">Mission Statement</h3>
              <p className="leading-relaxed">
                AtmosIQ AI was engineered to eliminate cognitive overload in environmental monitoring. By converting complex multi-modal sensor streams into clean, actionable intelligence, citizens stay protected and authorities act decisively before air quality crises occur.
              </p>
            </div>
          </motion.div>
        )}

        {/* ==================== CONTACT VIEW ==================== */}
        {activeTab === 'contact' && (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6 max-w-xl mx-auto"
          >
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-white">Contact Us</h1>
              <p className="text-xs text-slate-400">Municipal partnerships & platform support</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0f172a] border border-slate-800/80">
              {contactSubmitted ? (
                <div className="py-6 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <h3 className="font-bold text-white text-sm">Message Received</h3>
                  <p className="text-xs text-slate-400">Our liaison officer will reply within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3 text-xs text-left">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Dr. Sunita Rao"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="sunita@cpcb.gov.in"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Message</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Inquiry details..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white outline-none resize-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-md shadow-blue-600/30 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Shared Public Footer */}
      <footer className="pt-8 border-t border-slate-800/80 text-xs text-slate-500 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <p className="font-bold text-slate-300 font-mono text-xs">
            AtmosIQ AI Platform — Minimal Smart City Architecture
          </p>

          <div className="flex items-center gap-4">
            <button onClick={() => setTab('home')} className="hover:text-slate-300">Home</button>
            <button onClick={() => setTab('features')} className="hover:text-slate-300">Features</button>
            <button onClick={() => setTab('about')} className="hover:text-slate-300">About</button>
            <button onClick={() => setTab('contact')} className="hover:text-slate-300">Contact</button>
            <button onClick={() => onOpenAuthModal('login')} className="hover:text-slate-300 font-semibold text-cyan-400">Login</button>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800/40 flex justify-between items-center text-[11px] text-slate-600">
          <span>© 2026 AtmosIQ AI. All rights reserved.</span>
          <span>Hackathon Focused UI</span>
        </div>
      </footer>
    </div>
  );
};
