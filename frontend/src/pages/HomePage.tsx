import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../hooks/useTheme';
import AdPageShell from '../components/ads/AdPageShell';
import SEO from '../components/SEO';
import { FAQ_ITEMS, ROUTES_META } from '../lib/routeMeta';
import SiteFooter from '../components/site/SiteFooter';

const FEATURE_TEASERS = [
  { slug: 'local-wifi-sharing', icon: '📡', h1: 'Local WiFi Sharing', tagline: 'Zero-setup sharing with everyone on your network.' },
  { slug: 'private-rooms', icon: '🔒', h1: 'Private Rooms', tagline: 'Password-protected sharing that works over the internet.' },
  { slug: 'live-chat', icon: '💬', h1: 'Live Chat', tagline: 'Real-time messaging with edit, react, and pin.' },
  { slug: 'qr-sharing', icon: '🔳', h1: 'QR Sharing', tagline: 'Scan a code, skip typing a Room ID.' },
];

const BENEFITS = [
  { icon: '🚫', title: 'No accounts, ever', body: 'Just a display name — no sign-up, no password to remember for LAN mode.' },
  { icon: '⚡', title: 'Truly real-time', body: 'Messages, files, and edits sync instantly over a live connection, not a refresh.' },
  { icon: '🌍', title: 'Works anywhere', body: 'Local WiFi for the same room, Private Rooms for anyone, anywhere online.' },
  { icon: '📱', title: 'Any device, any browser', body: 'No app install required — works cross-platform from any modern browser.' },
];

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title={ROUTES_META.home.title}
        description={ROUTES_META.home.description}
        keywords={ROUTES_META.home.keywords}
        path={ROUTES_META.home.routePath}
        jsonLd={ROUTES_META.home.jsonLd}
      />

      <header className="px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden>📶</span>
          <span className="font-bold text-lg">Local WiFi Share</span>
        </div>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      <AdPageShell>
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-10 text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-brand-500 to-brand-700">
            Local WiFi Share — Text & File Share
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mb-10 text-sm sm:text-base">
            Share text and files instantly and in real time over your local WiFi — with everyone
            on the same network, or privately in a password-protected room. No accounts, no
            sign-up.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl">
            <Link
              to="/wifi"
              className="group glass-card p-8 text-left hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 animate-slide-up"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-2xl shadow-lg shadow-brand-500/30 mb-4">
                📡
              </div>
              <h2 className="text-xl font-bold mb-2">Share Text & Files Over Local WiFi</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Send messages, photos, and documents instantly with everyone connected to the same
                WiFi. No login, no room code — just open the page.
              </p>
              <span className="inline-flex items-center gap-1 mt-4 text-brand-600 dark:text-brand-400 text-sm font-semibold group-hover:gap-2 transition-all">
                Join now →
              </span>
            </Link>

            <Link
              to="/room"
              className="group glass-card p-8 text-left hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 animate-slide-up"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center text-2xl shadow-lg shadow-fuchsia-500/30 mb-4">
                🔒
              </div>
              <h2 className="text-xl font-bold mb-2">Private Room for Text & File Sharing</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Create a password-protected room to share messages and files, or join one with a
                Room ID — works over the internet, not just local WiFi.
              </p>
              <span className="inline-flex items-center gap-1 mt-4 text-fuchsia-600 dark:text-fuchsia-400 text-sm font-semibold group-hover:gap-2 transition-all">
                Get started →
              </span>
            </Link>
          </div>

          <section aria-labelledby="faq-heading" className="w-full max-w-3xl mt-16 text-left">
            <h2 id="faq-heading" className="text-xl sm:text-2xl font-bold mb-6 text-center">
              Frequently asked questions
            </h2>
            <div className="grid gap-4">
              {FAQ_ITEMS.map((item) => (
                <div key={item.question} className="glass-card p-5">
                  <h3 className="font-semibold text-sm sm:text-base mb-1.5">{item.question}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="features-heading" className="w-full max-w-3xl mt-16 text-left">
            <h2 id="features-heading" className="text-xl sm:text-2xl font-bold mb-6 text-center">
              Everything you can do
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {FEATURE_TEASERS.map((f) => (
                <Link key={f.slug} to={`/features/${f.slug}`} className="glass-card p-4 hover:-translate-y-1 transition-all duration-300">
                  <div className="text-2xl mb-2" aria-hidden>{f.icon}</div>
                  <div className="text-sm font-bold mb-1">{f.h1}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{f.tagline}</div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link to="/features" className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
                View all features →
              </Link>
            </div>
          </section>

          <section aria-labelledby="benefits-heading" className="w-full max-w-3xl mt-16 text-left">
            <h2 id="benefits-heading" className="text-xl sm:text-2xl font-bold mb-6 text-center">
              Why people use it
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BENEFITS.map((b) => (
                <div key={b.title} className="glass-card p-5 flex items-start gap-3">
                  <div className="text-2xl" aria-hidden>{b.icon}</div>
                  <div>
                    <div className="text-sm font-bold mb-1">{b.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{b.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="how-it-works-heading" className="w-full max-w-3xl mt-16 text-center">
            <h2 id="how-it-works-heading" className="text-xl sm:text-2xl font-bold mb-4">
              How it works
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto mb-4">
              Local WiFi Sharing groups everyone on the same network automatically. Private Rooms
              use a Room ID and password instead, so they work over the internet with anyone,
              anywhere. Both run on the same real-time engine, so messages and files sync
              instantly with no refresh needed.
            </p>
            <Link to="/how-it-works" className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
              See the full breakdown →
            </Link>
          </section>

          <section aria-labelledby="cta-heading" className="w-full max-w-3xl mt-16">
            <div className="glass-card p-8 text-center">
              <h2 id="cta-heading" className="text-xl sm:text-2xl font-bold mb-3">
                Ready to share?
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Jump into your WiFi board, or set up a private room in seconds.
              </p>
              <div className="flex flex-wrap gap-3 justify-center mb-4">
                <Link
                  to="/wifi"
                  className="inline-flex items-center rounded-xl px-5 py-2.5 font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800 transition"
                >
                  Join your WiFi board →
                </Link>
                <Link
                  to="/room"
                  className="inline-flex items-center rounded-xl px-5 py-2.5 font-semibold text-brand-700 dark:text-brand-300 border border-brand-300 dark:border-brand-700 hover:bg-brand-50 dark:hover:bg-brand-900/30 transition"
                >
                  Create a private room →
                </Link>
              </div>
              <Link to="/faq" className="text-xs text-slate-400 hover:text-brand-500 transition">
                Have questions? See the full FAQ →
              </Link>
            </div>
          </section>
        </main>
      </AdPageShell>

      <SiteFooter />
    </div>
  );
}
