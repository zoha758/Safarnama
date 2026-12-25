import SceneHero from "../components/SceneHero";
import ReviewSection from "../components/ReviewSection";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Plane, MapPin, DollarSign, MessageCircle, Sparkles, Users,
  ArrowRight, Star, Menu, X, Sun, Moon, Map, Shield,
  CheckCircle, Calendar, Zap, Globe, ChevronDown
} from "lucide-react";
import { useThemeStore } from "../store/themeStore";

/* ─── Data ─── */
const FEATURES = [
  {
    icon: Sparkles,
    color: "bg-violet-500",
    pill: "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400",
    title: "AI Itinerary Generator",
    desc: "Describe your vibe — adventure, relaxation, luxury — and our AI builds a complete day-by-day plan in seconds.",
  },
  {
    icon: DollarSign,
    color: "bg-emerald-500",
    pill: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
    title: "Smart Expense Splitting",
    desc: "Track every rupee. Auto-calculate who owes whom with equal or custom splits. Zero awkward conversations.",
  },
  {
    icon: MessageCircle,
    color: "bg-blue-500",
    pill: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    title: "Real-time Group Chat",
    desc: "Live typing indicators, instant sync, full message history — all in one place instead of 47 WhatsApp threads.",
  },
  {
    icon: Users,
    color: "bg-orange-500",
    pill: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
    title: "Instant Invites",
    desc: "Share a unique code. Anyone joins in one click — no app download, no friction, no excuses.",
  },
  {
    icon: Map,
    color: "bg-pink-500",
    pill: "bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400",
    title: "Live Itinerary Board",
    desc: "Edit activities, adjust timing, add stops. Changes sync instantly across every device in the group.",
  },
  {
    icon: Shield,
    color: "bg-slate-500",
    pill: "bg-slate-100 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400",
    title: "Secure by Default",
    desc: "JWT auth, OTP email verification, encrypted refresh tokens. Your trip data stays yours.",
  },
];

const STEPS = [
  { step: "01", icon: MapPin,    color: "bg-primary-500",  title: "Create a Trip",       desc: "Set destination, dates, and budget in under a minute." },
  { step: "02", icon: Users,     color: "bg-violet-500",   title: "Invite Your Squad",   desc: "Share the invite code — friends join instantly." },
  { step: "03", icon: Sparkles,  color: "bg-emerald-500",  title: "AI Builds the Plan",  desc: "Generate a full itinerary tailored to your group's vibe." },
  { step: "04", icon: CheckCircle, color: "bg-orange-500", title: "Travel & Track",      desc: "Log expenses, chat live, stay perfectly in sync." },
];

/* ─── Scroll reveal hook ─── */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, className = "", delay = 0, y = 24 }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : `translateY(${y}px)`,
      transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

/* ─── Main Component ─── */
export default function HomePage() {
  const { dark, toggle } = useThemeStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] overflow-x-hidden">

      {/* ══════════════════ NAV ══════════════════ */}
      <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-glass shadow-sm" : "bg-transparent"
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg">
              <img src="/logo.svg" alt="" className="w-full h-full" />
            </div>
            <span className="font-extrabold text-lg text-gray-900 dark:text-white tracking-tight">Safarnama</span>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium">
            {[["#features","Features"],["#how-it-works","How it works"],["#reviews","Reviews"]].map(([href, label]) => (
              <a key={href} href={href}
                className="text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                {label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="theme-toggle" aria-label="Toggle dark mode">
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link to="/login" className="hidden md:block btn-ghost text-sm">Sign in</Link>
            <Link to="/register" className="btn-primary text-sm hidden md:flex">
              Get Started <ArrowRight size={14} />
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden theme-toggle">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white dark:bg-surface-900 border-t border-gray-100 dark:border-surface-850 px-4 py-4 space-y-1 shadow-xl animate-fade-in">
            {[["#features","Features"],["#how-it-works","How it works"],["#reviews","Reviews"]].map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-500">
                {label}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-secondary w-full justify-center text-sm">Sign in</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary w-full justify-center text-sm">Get Started</Link>
            </div>
          </div>
        )}
      </nav>

      {/* ══════════════════ HERO ══════════════════ */}
      <SceneHero />

      {/* ══════════════════ FEATURES ══════════════════ */}
      <section id="features" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              <Zap size={11} /> Everything you need
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
              Built for how groups<br className="hidden sm:block" /> actually travel
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
              No more spreadsheets, no more confusion. One app handles it all.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={i} delay={i * 70}>
                  <div className="group card p-6 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/20 transition-all duration-300 h-full">
                    <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4 ${f.pill}`}>
                      <Icon size={20} />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                      {f.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════ HOW IT WORKS ══════════════════ */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 bg-[var(--bg-2)]">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              <Globe size={11} /> Simple process
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
              Trip planned in<br className="hidden sm:block" /> four steps
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-lg mx-auto">
              From zero to full itinerary in less time than it takes to pick a restaurant.
            </p>
          </Reveal>

          <div className="relative">
            {/* Connector line desktop */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-primary-200 dark:bg-primary-900/60" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <Reveal key={i} delay={i * 100}>
                    <div className="relative text-center group">
                      <div className={`relative w-20 h-20 ${s.color} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg transition-transform duration-300`}>
                        <Icon className="text-white" size={28} />
                        <span className="absolute -top-2.5 -right-2.5 w-7 h-7 bg-white dark:bg-surface-900 border-2 border-gray-100 dark:border-surface-850 rounded-full flex items-center justify-center text-xs font-extrabold text-gray-600 dark:text-gray-400">
                          {s.step}
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-2">{s.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{s.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal className="text-center mt-12" delay={400}>
            <Link to="/register" className="btn-primary px-8 py-3.5 text-base font-bold shadow-lg">
              Try it now — it's free <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      <ReviewSection />

      {/* ══════════════════ FINAL CTA ══════════════════ */}
      <section className="py-24 px-4 sm:px-6 bg-[var(--bg-2)]">
        <Reveal className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-5 leading-tight">
            Your next adventure<br /> starts <span className="gradient-text">right here</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Join thousands of groups who've swapped group-chat chaos for one beautifully organised trip.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register" className="btn-primary px-10 py-4 text-base font-bold shadow-xl">
              Create your free account <ArrowRight size={16} />
            </Link>
            <Link to="/login" className="btn-secondary px-10 py-4 text-base font-semibold">
              Sign in
            </Link>
          </div>
          <p className="mt-6 text-xs text-gray-400 dark:text-gray-600">
            No credit card required · Free forever for small groups
          </p>
        </Reveal>
      </section>

      {/* ══════════════════ FOOTER ══════════════════ */}
      <footer className="border-t border-gray-100 dark:border-surface-850 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary-500 rounded-lg flex items-center justify-center">
              <img src="/logo.svg" alt="" className="w-full h-full" />
            </div>
            <span className="font-bold text-gray-800 dark:text-gray-200">Safarnama</span>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-600">
            © 2025 Safarnama. Built for travellers, by travellers.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-gray-600">
            <a href="#features" className="hover:text-primary-500 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary-500 transition-colors">How it works</a>
            <Link to="/login" className="hover:text-primary-500 transition-colors">Sign in</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
