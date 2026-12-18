import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { portfolioConfig } from '../data/portfolioConfig';
import { useLanguage, type Language } from '../context/LanguageContext';
import { translations } from '../data/translations';

const languageOptions: { id: Language; shortLabel: string; ariaLabel: string }[] = [
  { id: 'en', shortLabel: 'EN', ariaLabel: 'Switch language to English' },
  { id: 'hinglish', shortLabel: 'Hinglish', ariaLabel: 'Switch language to Hinglish' },
  { id: 'hi', shortLabel: 'हिं', ariaLabel: 'Switch language to Hindi' },
];

function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-lg border border-slate-800 bg-[#0B1019] p-0.5"
    >
      {languageOptions.map((opt) => {
        const active = lang === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setLang(opt.id)}
            aria-label={opt.ariaLabel}
            aria-pressed={active}
            className={`rounded-md font-medium transition-colors ${
              compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1 text-xs'
            } ${
              active
                ? 'bg-sky-400/20 text-sky-200 ring-1 ring-sky-400/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {opt.shortLabel}
          </button>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();
  const { lang } = useLanguage();
  const t = translations[lang].nav;

  const navLinks = [
    { label: t.home, to: '/' },
    { label: t.about, to: '/about' },
    { label: t.services, to: '/services' },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#07090E]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-[#07090E]/60 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5 rounded-lg py-1 pr-1 text-left transition-opacity hover:opacity-95 sm:gap-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 font-display text-sm font-bold tracking-tight text-sky-300 transition-colors group-hover:border-sky-400/60 group-hover:bg-sky-400/15">
            {portfolioConfig.personal.initials}
          </span>
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-display text-sm font-semibold tracking-tight text-slate-100 sm:text-base">
              {portfolioConfig.personal.name}
            </span>
            <span className="hidden font-mono text-[11px] text-slate-400 lg:block">
              {t.subtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-sky-300'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'nav-active-pill'}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-sky-400"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right Controls: Language Switcher + Desktop CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <div className="sm:hidden">
            <LanguageSwitcher compact />
          </div>

          <Link
            to="/services#enquiry"
            className="hidden items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-2 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-sky-300 active:scale-[0.98] sm:inline-flex"
          >
            <span>{t.letsTalk}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200 transition-colors hover:border-slate-700 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-800/80 bg-[#0A0E16] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-sky-400/10 text-sky-300'
                        : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/services#enquiry"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
              >
                <span>{t.letsTalk}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
