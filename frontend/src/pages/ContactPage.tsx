import { Link } from 'react-router-dom';
import LegalPageLayout from '../components/site/LegalPageLayout';
import SEO from '../components/SEO';
import { CONTENT_ROUTES_META } from '../lib/contentRouteMeta';

const CONTACT_EMAIL = 'localwifishare@gmail.com';

export default function ContactPage() {
  const meta = CONTENT_ROUTES_META.contact;

  return (
    <>
      <SEO title={meta.title} description={meta.description} keywords={meta.keywords} path={meta.routePath} jsonLd={meta.jsonLd} />
      <LegalPageLayout
        eyebrow="Get in touch"
        title="Contact"
        description="Have a question, found a bug, or want to report an issue? Every message is read."
      >
        <div className="space-y-6">
          <div className="rounded-2xl bg-gradient-to-br from-brand-500/10 to-fuchsia-500/10 border border-brand-500/20 p-6 sm:p-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
              Email us directly
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-xl sm:text-2xl font-display font-bold text-brand-600 dark:text-brand-400 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <section>
            <h2 className="font-display text-lg font-bold tracking-tight mb-2">Reporting a bug</h2>
            <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              It helps to include which mode you were using (Local WiFi Sharing or a Private
              Room), what device/browser you were on, and what you expected to happen versus what
              actually happened.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold tracking-tight mb-2">Data questions</h2>
            <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              For anything related to how your data is handled, see the{' '}
              <Link to="/privacy" className="text-brand-600 dark:text-brand-400 hover:underline">
                Privacy Policy
              </Link>{' '}
              first — it covers most common questions about data retention and deletion.
            </p>
          </section>
        </div>
      </LegalPageLayout>
    </>
  );
}
