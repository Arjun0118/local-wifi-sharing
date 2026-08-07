import { useState } from 'react';
import { useDisplayName } from '../../hooks/useDisplayName';
import { useScrolled } from '../../hooks/useScrolled';
import { useActiveSection } from '../../hooks/useActiveSection';
import { firstLetter } from '../../lib/format';
import ProfileMenu from './ProfileMenu';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Features', href: '#features', id: 'features' },
  { label: 'Benefits', href: '#benefits', id: 'benefits' },
  { label: 'Working', href: '#working', id: 'working' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];
const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export default function LandingNavbar() {
  const scrolled = useScrolled();
  const { displayName } = useDisplayName();
  const activeSection = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <div className="fixed top-3 sm:top-4 inset-x-0 z-40 px-3 sm:px-4">
        <header
          className={`mx-auto max-w-5xl rounded-2xl transition-all duration-300 ${
            scrolled || mobileOpen
              ? 'bg-white/90 dark:bg-slate-900/80 shadow-lg shadow-slate-900/5 dark:shadow-black/20 border border-slate-200/60 dark:border-slate-700/60 backdrop-blur-xl'
              : 'bg-white/40 dark:bg-slate-900/30 border border-white/30 dark:border-slate-800/40 backdrop-blur-md'
          }`}
        >
          <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5">
            <a href="#home" className="flex items-center gap-2 shrink-0" aria-label="Local WiFi Share home">
              <span
                className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-base shadow-md shadow-brand-500/30"
                aria-hidden
              >
                📶
              </span>
              <span className="font-display font-bold text-sm sm:text-base tracking-tight">
                Local WiFi Share
              </span>
            </a>

            <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={activeSection === link.id ? 'true' : undefined}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'text-brand-600 dark:text-brand-400 bg-brand-500/10'
                      : 'text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-500/10'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setProfileOpen(true)}
                aria-label="Open profile"
                className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-600 flex items-center
                  justify-center text-white font-semibold text-sm shadow-md shadow-brand-500/30 hover:scale-105
                  active:scale-95 transition-transform"
              >
                {displayName ? (
                  firstLetter(displayName)
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden>
                    <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.8" />
                    <path
                      d="M4.5 19.5C5.8 16.2 8.6 14 12 14s6.2 2.2 7.5 5.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </button>

              <button
                onClick={() => setMobileOpen((o) => !o)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                className="lg:hidden w-9 h-9 rounded-full bg-white/50 dark:bg-slate-800/50 border border-white/40
                  dark:border-slate-700/50 flex items-center justify-center hover:bg-white/80 dark:hover:bg-slate-800/80 transition"
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden>
                  {mobileOpen ? (
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  ) : (
                    <path
                      d="M4 7h16M4 12h16M4 17h16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {mobileOpen && (
            <nav
              aria-label="Mobile"
              className="lg:hidden flex flex-col gap-0.5 px-3 pb-3 pt-1 animate-slide-up"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  aria-current={activeSection === link.id ? 'true' : undefined}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'text-brand-600 dark:text-brand-400 bg-brand-500/10'
                      : 'text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-500/10'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </header>
      </div>

      <ProfileMenu open={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  );
}
