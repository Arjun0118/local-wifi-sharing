import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const BENEFITS = [
  {
    icon: '🚫',
    title: 'No Login Required',
    body: 'Just a display name — no sign-up, no password to remember, no account to manage. Open the page and you\'re in.',
  },
  {
    icon: '💸',
    title: 'Completely Free',
    body: 'No paid tier, no feature paywall, no cost to create a room or share a file. It\'s free to use, full stop.',
  },
  {
    icon: '⚡',
    title: 'Real-Time Sharing',
    body: 'Messages, files, and edits sync instantly over a live connection — never a manual refresh to see what\'s new.',
  },
  {
    icon: '🔐',
    title: 'Secure Private Rooms',
    body: 'Password-gated rooms mean outside users never see your messages or files, even if they stumble onto the Room ID.',
  },
  {
    icon: '📶',
    title: 'Fast Local Network Sharing',
    body: 'On the same WiFi, transfers move at local network speed — no cloud round-trip slowing things down.',
  },
  {
    icon: '📱',
    title: 'Works on Every Device',
    body: 'Phones, tablets, laptops, desktops — any operating system, all in the same room at once. Truly cross-platform.',
  },
  {
    icon: '🌐',
    title: 'Browser-Based, No Installs',
    body: 'Runs entirely in your browser — nothing to download, nothing to update, nothing taking up storage.',
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="anchor-offset px-4 sm:px-6 py-20 sm:py-28">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Benefits"
          title="Why people choose it"
          subtitle="Every design decision here is in service of one goal: getting a file or a message across, as fast and painlessly as possible."
          className="max-w-2xl mb-16"
        />

        <div className="flex flex-col gap-10 sm:gap-14">
          {BENEFITS.map((benefit, i) => {
            const reversed = i % 2 === 1;
            return (
              <Reveal key={benefit.title}>
                <div
                  className={`flex flex-col sm:items-center gap-6 sm:gap-10 ${
                    reversed ? 'sm:flex-row-reverse' : 'sm:flex-row'
                  }`}
                >
                  <div className="relative shrink-0 mx-auto sm:mx-0">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-brand-500 to-fuchsia-600 flex items-center justify-center text-5xl shadow-xl shadow-brand-500/20">
                      {benefit.icon}
                    </div>
                    <span className="absolute -top-2.5 -left-2.5 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-brand-500 text-brand-600 dark:text-brand-400 text-xs font-bold flex items-center justify-center shadow-md">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className={`text-center sm:text-left ${reversed ? 'sm:text-right' : ''}`}>
                    <h3 className="font-display text-xl sm:text-2xl font-bold mb-2">{benefit.title}</h3>
                    <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-md leading-relaxed mx-auto sm:mx-0">
                      {benefit.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
