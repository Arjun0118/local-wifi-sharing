import { Link } from 'react-router-dom';
import ContentPageLayout from './ContentPageLayout';
import { FeatureEntry, FeatureSlug, featureBreadcrumbItems } from '../../content/features';

interface FeaturePageLayoutProps {
  entry: FeatureEntry;
  related: FeatureEntry[];
}

const HOW_IT_WORKS_ANCHOR: Record<FeatureSlug, string> = {
  'local-wifi-sharing': 'local-wifi-mode',
  'private-rooms': 'private-rooms',
  'file-sharing': 'real-time-sync',
  'image-sharing': 'real-time-sync',
  'video-sharing': 'real-time-sync',
  'live-chat': 'real-time-sync',
  'shared-notes': 'real-time-sync',
  'qr-sharing': 'invite-links',
  'invite-links': 'invite-links',
  'real-time-collaboration': 'real-time-sync',
};

export default function FeaturePageLayout({ entry, related }: FeaturePageLayoutProps) {
  return (
    <ContentPageLayout breadcrumbs={featureBreadcrumbItems(entry)} ads activePath="/features">
      <div className="text-4xl mb-3" aria-hidden>{entry.icon}</div>
      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1">{entry.h1}</h1>
      <Link
        to={`/how-it-works#${HOW_IT_WORKS_ANCHOR[entry.slug]}`}
        className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
      >
        See how this works →
      </Link>
      <p className="text-slate-500 dark:text-slate-400 mt-3 mb-8">{entry.heroTagline}</p>

      <section className="mb-8">
        <h2 className="text-lg font-bold mb-3">What it is</h2>
        <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
          {entry.whatItIs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold mb-3">Why it matters</h2>
        <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
          {entry.whyItMatters.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold mb-3">Benefits</h2>
        <ul className="space-y-2">
          {entry.benefits.map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span className="text-brand-500 mt-0.5" aria-hidden>✓</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold mb-3">Questions about {entry.h1.toLowerCase()}</h2>
        <div className="grid gap-3">
          {entry.faq.map((item) => (
            <div key={item.question} className="glass-card p-4">
              <h3 className="font-semibold text-sm mb-1">{item.question}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">Related features</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/features/${r.slug}`}
                className="glass-card p-4 hover:-translate-y-0.5 transition-all"
              >
                <div className="text-xl mb-1" aria-hidden>{r.icon}</div>
                <div className="text-sm font-semibold">{r.h1}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="glass-card p-6 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Ready to try it yourself?</p>
        <Link
          to={entry.ctaHref}
          className="inline-flex items-center rounded-xl px-5 py-2.5 font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800 transition"
        >
          {entry.ctaLabel} →
        </Link>
      </div>
    </ContentPageLayout>
  );
}
