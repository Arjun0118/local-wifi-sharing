import { Link } from 'react-router-dom';
import ThemeToggle from '../ThemeToggle';
import { useTheme } from '../../hooks/useTheme';

interface SiteHeaderProps {
  activePath?: string;
}

const NAV_LINKS: { label: string; href: string }[] = [
  { label: 'Features', href: '/features' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'FAQ', href: '/faq' },
];

export default function SiteHeader({ activePath }: SiteHeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="px-4 sm:px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
      <Link to="/" className="flex items-center gap-2" aria-label="Local WiFi Share home">
        <span className="text-2xl" aria-hidden>📶</span>
        <span className="font-bold text-lg">Local WiFi Share</span>
      </Link>

      <nav aria-label="Main" className="hidden sm:flex items-center gap-6">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            to={link.href}
            aria-current={activePath === link.href ? 'page' : undefined}
            className={`text-sm font-medium transition ${
              activePath === link.href
                ? 'text-brand-600 dark:text-brand-400'
                : 'text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <Link
          to="/wifi"
          className="hidden sm:inline-flex items-center rounded-xl px-3.5 py-1.5 text-sm font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800 transition"
        >
          Open App
        </Link>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>
    </header>
  );
}
