import { Link } from 'react-router-dom';
import { useDisplayName } from '../../hooks/useDisplayName';

const QUICK_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Features', href: '/features' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'FAQ', href: '/faq' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Contact Us', href: '/contact' },
];

export default function LandingFooter() {
  const { displayName } = useDisplayName();

  return (
    <footer id="contact" className="anchor-offset px-4 sm:px-6 pb-10 pt-4">
      <div className="max-w-6xl mx-auto glass-card p-8 sm:p-10">
        <div className="grid sm:grid-cols-[1.3fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-base shadow-md shadow-brand-500/30">
                📶
              </span>
              <span className="font-display font-bold">Local WiFi Share</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
              Share text and files instantly — over your local WiFi, or anywhere with a Private
              Room. No accounts, no installs.
            </p>
            {displayName && (
              <p className="font-accent text-sm text-brand-600 dark:text-brand-400 mt-4">
                Good to see you, {displayName} 👋
              </p>
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
              Explore
            </h3>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
              Legal &amp; Contact
            </h3>
            <ul className="space-y-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/60 dark:border-slate-700/60">
          <p className="text-[11px] text-slate-400 dark:text-slate-600">
            © {new Date().getFullYear()} Local WiFi Share. An independently operated project.
          </p>
        </div>
      </div>
    </footer>
  );
}
