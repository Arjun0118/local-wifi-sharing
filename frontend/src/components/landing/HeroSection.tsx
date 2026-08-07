import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDisplayName } from '../../hooks/useDisplayName';
import { getTimeGreeting } from '../../lib/format';
import { MAHABHARATA_QUOTES } from '../../content/quotes';

const QUOTE_INTERVAL_MS = 5 * 60 * 1000;

const TRUST_PILLS = ['⚡ Real-time', '🚫 No login', '🔒 Secure', '📶 Local WiFi'];

export default function HeroSection() {
  const { displayName } = useDisplayName();
  const [quoteIndex, setQuoteIndex] = useState(() => Math.floor(Math.random() * MAHABHARATA_QUOTES.length));

  useEffect(() => {
    const id = window.setInterval(() => {
      setQuoteIndex((i) => (i + 1) % MAHABHARATA_QUOTES.length);
    }, QUOTE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  const quote = MAHABHARATA_QUOTES[quoteIndex];

  return (
    <section
      id="home"
      className="anchor-offset relative px-4 sm:px-6 pt-32 sm:pt-40 pb-20 sm:pb-28 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-brand-400/20 dark:bg-brand-500/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-fuchsia-400/20 dark:bg-fuchsia-500/10 blur-3xl"
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div className="animate-slide-up text-center lg:text-left">
          {displayName ? (
            <div className="glass-card inline-block text-left px-5 py-4 sm:px-6 sm:py-5 mb-7 max-w-md">
              <p className="font-accent text-2xl sm:text-3xl leading-tight text-brand-600 dark:text-brand-400">
                {getTimeGreeting()}, {displayName} <span aria-hidden>👋</span>
              </p>
              <div key={quoteIndex} className="animate-fade-in mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60">
                <p className="text-sm italic text-slate-500 dark:text-slate-400 leading-relaxed">
                  📜 “{quote.text}”
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">— {quote.source}</p>
              </div>
            </div>
          ) : (
            <div className="mb-7">
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-4">
                {TRUST_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-white/60 dark:bg-slate-800/60 border border-white/50 dark:border-slate-700/50 backdrop-blur"
                  >
                    {pill}
                  </span>
                ))}
              </div>
              <div key={quoteIndex} className="animate-fade-in max-w-lg mx-auto lg:mx-0">
                <p className="font-accent text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  📜 “{quote.text}”
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">— {quote.source}</p>
              </div>
            </div>
          )}

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mb-5">
            Share files &amp; text,{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-500 to-fuchsia-600">
              instantly
            </span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8">
            Real-time sharing with everyone on your WiFi — zero setup, zero login. Or spin up a
            password-protected Private Room that works from anywhere on the internet.
          </p>

          <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10">
            <Link
              to="/wifi"
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-semibold text-white
                bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800
                shadow-lg shadow-brand-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              📡 Join Local Room
            </Link>
            <Link
              to="/room"
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-semibold
                text-slate-700 dark:text-slate-200 bg-white/70 dark:bg-slate-800/70 border border-slate-200
                dark:border-slate-700 hover:-translate-y-0.5 active:translate-y-0 backdrop-blur transition-all"
            >
              🔒 Create Private Room
            </Link>
          </div>
        </div>

        <div className="relative animate-slide-up" style={{ animationDelay: '120ms' }}>
          <div className="glass-card p-6 sm:p-8 mx-auto max-w-sm">
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Live Room
              </span>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Synced
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2.5 rounded-2xl bg-brand-500/10 px-3.5 py-2.5">
                <span className="w-7 h-7 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  A
                </span>
                <p className="text-xs sm:text-sm">Sharing the deck now 📄</p>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl bg-fuchsia-500/10 px-3.5 py-2.5 ml-6">
                <span className="w-7 h-7 rounded-full bg-fuchsia-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  P
                </span>
                <p className="text-xs sm:text-sm">Got it, downloading ✅</p>
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 px-3.5 py-3 text-xs text-slate-400">
                <span aria-hidden>📎</span> report.pdf — 2.4 MB
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1">📶 Same WiFi</span>
              <span className="flex items-center gap-1">⚡ 0ms delay</span>
            </div>
          </div>

          <div
            className="absolute -top-4 -right-2 sm:-right-6 glass-card px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5 animate-slide-up"
            style={{ animationDelay: '280ms' }}
          >
            🔒 Password protected
          </div>
          <div
            className="absolute -bottom-4 -left-2 sm:-left-6 glass-card px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5 animate-slide-up"
            style={{ animationDelay: '360ms' }}
          >
            🚫 No account needed
          </div>
        </div>
      </div>
    </section>
  );
}
