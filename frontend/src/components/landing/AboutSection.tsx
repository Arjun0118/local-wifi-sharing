import Reveal from './Reveal';
import { useInView } from '../../hooks/useInView';

const POINTS = [
  {
    icon: '🎯',
    title: 'Why it exists',
    body: 'Bluetooth pairing is slow past two people, AirDrop and Nearby Share are locked to one platform, and emailing files to a group means attachment limits and inbox clutter. Local WiFi Share removes all of that friction.',
  },
  {
    icon: '🧩',
    title: 'The problem it solves',
    body: 'Getting a file or a message from one device to several others, instantly, without accounts, app installs, or platform lock-in — whether everyone is in the same room or scattered anywhere with an internet connection.',
  },
  {
    icon: '🛠️',
    title: 'How it works',
    body: 'Open it on the same WiFi and every device is grouped into one shared Local Room automatically. Or create a Private Room with a Room ID and password to share with anyone, anywhere, over the internet.',
  },
  {
    icon: '🌍',
    title: 'Where it fits',
    body: 'Classrooms, offices, meetups, family homes, or a remote teammate on the other side of the world — any place where people need to move text and files between devices, fast.',
  },
];

const STATS = [
  { value: '0', label: 'Accounts needed' },
  { value: '100%', label: 'Free to use' },
  { value: 'Live', label: 'Real-time sync' },
];

const USE_CASES = ['Classrooms', 'Offices', 'Events', 'Families', 'Remote teams'];

export default function AboutSection() {
  const { ref: typeRef, inView: typeInView } = useInView<HTMLSpanElement>();

  return (
    <section id="about" className="anchor-offset px-4 sm:px-6 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <Reveal>
          <span
            ref={typeRef}
            className={`font-accent text-lg sm:text-xl text-brand-600 dark:text-brand-400 typing-effect ${
              typeInView ? 'typing-play' : ''
            }`}
          >
            Welcome to Local WiFi Share 👋
          </span>

          <p className="section-eyebrow mt-5 mb-3">About</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-1">
            What is{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-500 to-fuchsia-600">
              Local WiFi Share
            </span>
            ?
          </h2>
          <span className="section-underline ml-0" />

          <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed mb-4">
            Local WiFi Share is a browser-based tool for sharing text and files instantly — either
            with everyone on the same WiFi network automatically, or with anyone, anywhere, in a
            password-protected Private Room. No accounts, no installs, nothing to configure.
          </p>
          <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed mb-8">
            It was built as the simplest possible way to move a file or a message from one screen
            to another — as fast as the network connection itself allows, and open to any device
            that can load a webpage.
          </p>

          <div className="grid grid-cols-3 gap-3 mb-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="glass-card px-3 py-4 text-center">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-brand-600 dark:text-brand-400">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">
              Built for
            </p>
            <div className="flex flex-wrap gap-2">
              {USE_CASES.map((useCase) => (
                <span
                  key={useCase}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-500/10 text-brand-700 dark:text-brand-300 border border-brand-500/20"
                >
                  {useCase}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-4">
          {POINTS.map((point, i) => (
            <Reveal key={point.title} delayMs={i * 80}>
              <div className="glass-card p-5 h-full hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-xl shadow-md shadow-brand-500/30 mb-3">
                  {point.icon}
                </div>
                <h3 className="font-display font-bold text-sm mb-1.5">{point.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{point.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
