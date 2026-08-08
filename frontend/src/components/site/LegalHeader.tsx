import { Link } from 'react-router-dom';
import ThemeToggle from '../ThemeToggle';
import { useTheme } from '../../hooks/useTheme';

export default function LegalHeader() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="px-4 sm:px-6 py-5 max-w-3xl w-full mx-auto flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2" aria-label="Local WiFi Share home">
        <span
          className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-base shadow-md shadow-brand-500/30"
          aria-hidden
        >
          📶
        </span>
        <span className="font-display font-bold text-sm sm:text-base tracking-tight">Local WiFi Share</span>
      </Link>

      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition"
        >
          <span aria-hidden>←</span> Back to home
        </Link>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>
    </header>
  );
}
