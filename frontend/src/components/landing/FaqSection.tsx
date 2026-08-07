import { useState } from 'react';
import { FAQ_ITEMS } from '../../lib/routeMeta';
import Reveal from './Reveal';

const TOPICS = [
  { icon: '📡', label: 'Local Rooms' },
  { icon: '🔒', label: 'Private Rooms' },
  { icon: '📁', label: 'File Sharing' },
  { icon: '🛡️', label: 'Security' },
  { icon: '🌐', label: 'Browser Support' },
  { icon: '📱', label: 'Devices' },
];

function AccordionItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="font-semibold text-sm sm:text-base">{question}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={`w-4 h-4 shrink-0 text-brand-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-4 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="anchor-offset px-4 sm:px-6 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center lg:gap-20">
        <div>
          <Reveal className="mb-10">
            <p className="section-eyebrow">FAQ</p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mt-2">
              Frequently asked questions
            </h2>
            <span className="section-underline ml-0" />
            <p className="text-slate-500 dark:text-slate-400">
              Everything about Local Rooms, Private Rooms, security, and device support.
            </p>
          </Reveal>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <Reveal key={item.question} delayMs={i * 50}>
                <AccordionItem
                  question={item.question}
                  answer={item.answer}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex((cur) => (cur === i ? null : i))}
                />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delayMs={100} className="lg:sticky lg:top-28">
          <div className="glass-card p-7 sm:p-10 text-center">
            <div className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-500 to-fuchsia-600 flex items-center justify-center text-4xl shadow-lg shadow-brand-500/30 mb-6">
              ❓
            </div>
            <h3 className="font-display font-bold text-lg mb-2">Still curious?</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-7">
              Everything here is answered in plain terms — no fine print, no jargon.
            </p>
            <div className="grid grid-cols-2 gap-2.5 text-left">
              {TOPICS.map((topic) => (
                <div
                  key={topic.label}
                  className="flex items-center gap-2 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-white/40 dark:border-slate-700/50 px-3 py-2.5"
                >
                  <span className="text-base" aria-hidden>
                    {topic.icon}
                  </span>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {topic.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
