import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

interface Step {
  icon: string;
  title: string;
  body: string;
}

const LOCAL_ROOM_STEPS: Step[] = [
  { icon: '📶', title: 'Connect to the same WiFi', body: 'Every device joins the same physical WiFi network.' },
  { icon: '🌐', title: 'Open Local WiFi Share', body: 'Just load the page in any browser — nothing to install.' },
  { icon: '🤝', title: 'Auto-join the Local Room', body: 'Devices are grouped into the same room automatically.' },
  { icon: '📤', title: 'Share files or messages', body: 'Drag a file or type a message — it sends instantly.' },
  { icon: '⚡', title: 'Everyone gets it live', body: 'Updates sync to the whole room in real time, no refresh.' },
];

const PRIVATE_ROOM_STEPS: Step[] = [
  { icon: '➕', title: 'Create a Private Room', body: 'Start a new room from the Private Room page.' },
  { icon: '🆔', title: 'Set a Room ID', body: 'Get a unique 6-character Room ID, generated for you.' },
  { icon: '🔑', title: 'Set a password', body: 'Choose your own, or let one be generated automatically.' },
  { icon: '📨', title: 'Share the Room ID', body: 'Send the ID and password (or invite link) to anyone.' },
  { icon: '🌍', title: 'Others join from anywhere', body: 'They enter the details from any device, any network.' },
  { icon: '🚀', title: 'Start sharing instantly', body: 'Text and files sync live to everyone in the room.' },
];

function Timeline({ steps, accent }: { steps: Step[]; accent: 'brand' | 'fuchsia' }) {
  const gradient =
    accent === 'brand' ? 'from-brand-500 to-brand-700' : 'from-fuchsia-500 to-purple-700';
  const line = accent === 'brand' ? 'bg-brand-300 dark:bg-brand-800' : 'bg-fuchsia-300 dark:bg-fuchsia-900';

  return (
    <ol className="relative">
      <span className={`absolute left-5 top-9 bottom-9 w-px ${line}`} aria-hidden />
      {steps.map((step, i) => (
        <li key={step.title} className="relative pb-6 last:pb-0">
          <Reveal delayMs={i * 70} className="flex items-center gap-4 min-h-[4.5rem]">
            <span
              className={`relative z-10 shrink-0 w-10 h-10 rounded-full bg-gradient-to-br ${gradient} text-white text-sm font-bold flex items-center justify-center shadow-md`}
            >
              {i + 1}
            </span>
            <div className="glass-card px-4 py-3 flex-1 flex items-center gap-3 min-h-[4.5rem]">
              <span className="text-xl shrink-0" aria-hidden>
                {step.icon}
              </span>
              <div>
                <p className="font-semibold text-sm">{step.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{step.body}</p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export default function WorkingSection() {
  return (
    <section
      id="working"
      className="anchor-offset px-4 sm:px-6 py-20 sm:py-28 bg-fuchsia-500/[0.04] dark:bg-fuchsia-500/[0.035]"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="How it works"
          title="Two workflows, same real-time engine"
          subtitle="Whichever mode you pick, both run on the same live sync engine underneath."
          className="max-w-2xl mb-14"
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 items-start">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-lg shadow-md shadow-brand-500/30">
                📡
              </span>
              <h3 className="font-display font-bold text-lg">Local Room Workflow</h3>
            </div>
            <Timeline steps={LOCAL_ROOM_STEPS} accent="brand" />
          </div>

          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 flex items-center justify-center text-lg shadow-md shadow-fuchsia-500/30">
                🔒
              </span>
              <h3 className="font-display font-bold text-lg">Private Room Workflow</h3>
            </div>
            <Timeline steps={PRIVATE_ROOM_STEPS} accent="fuchsia" />
          </div>
        </div>
      </div>
    </section>
  );
}
