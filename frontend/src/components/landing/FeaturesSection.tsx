import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const LOCAL_ROOM_POINTS = [
  'Automatic discovery — no pairing screen',
  'Everyone on the same WiFi connection',
  'Real-time communication, no refresh',
  'Instant text & file sharing',
  'No login, ever',
  'Zero configuration — just open the page',
];

const PRIVATE_ROOM_POINTS = [
  'Works over the internet, not just WiFi',
  'Unique 6-character Room ID',
  'Password protection built in',
  'Secure, gated sharing',
  'Invite anyone, anywhere',
  'Owner-only delete, auto-cleanup when empty',
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="anchor-offset px-4 sm:px-6 py-20 sm:py-28 bg-brand-500/[0.04] dark:bg-brand-500/[0.035]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Features"
          title="Two ways to share"
          subtitle="Pick the mode that fits the moment — automatic sharing with the room you're in, or a secure room that reaches anyone online."
          className="max-w-2xl mb-12"
        />

        <div className="grid lg:grid-cols-2 gap-6">
          <Reveal>
            <div className="group relative overflow-hidden glass-card p-8 sm:p-9 h-full hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300">
              <div
                className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-brand-400/20 blur-3xl group-hover:bg-brand-400/30 transition-colors"
                aria-hidden
              />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-3xl shadow-lg shadow-brand-500/30 mb-6">
                  📡
                </div>
                <h3 className="font-display text-2xl font-bold mb-2">Local Room</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                  Everyone on the same WiFi network lands in the same shared board automatically —
                  the fastest way to share in person.
                </p>
                <ul className="space-y-2.5 mb-7">
                  {LOCAL_ROOM_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-0.5 text-brand-500" aria-hidden>✓</span>
                      <span className="text-slate-600 dark:text-slate-300">{point}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/wifi"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-2xl px-6 py-3 font-semibold text-white
                    bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800
                    shadow-lg shadow-brand-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                >
                  Join your WiFi board →
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="group relative overflow-hidden glass-card p-8 sm:p-9 h-full hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300">
              <div
                className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-fuchsia-400/20 blur-3xl group-hover:bg-fuchsia-400/30 transition-colors"
                aria-hidden
              />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center text-3xl shadow-lg shadow-fuchsia-500/30 mb-6">
                  🔒
                </div>
                <h3 className="font-display text-2xl font-bold mb-2">Private Room</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                  A password-protected room that works over the internet — share with anyone,
                  wherever they are.
                </p>
                <ul className="space-y-2.5 mb-7">
                  {PRIVATE_ROOM_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-0.5 text-fuchsia-500" aria-hidden>✓</span>
                      <span className="text-slate-600 dark:text-slate-300">{point}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/room"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-2xl px-6 py-3 font-semibold text-white
                    bg-gradient-to-r from-fuchsia-500 to-purple-700 hover:from-fuchsia-600 hover:to-purple-800
                    shadow-lg shadow-fuchsia-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                >
                  Create or join a room →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
