import ContentPageLayout from '../components/site/ContentPageLayout';
import SEO from '../components/SEO';
import { CONTENT_ROUTES_META } from '../lib/contentRouteMeta';

const CONTACT_EMAIL = 'localwifishare@gmail.com';

export default function ContactPage() {
  const meta = CONTENT_ROUTES_META.contact;

  return (
    <>
      <SEO title={meta.title} description={meta.description} keywords={meta.keywords} path={meta.routePath} jsonLd={meta.jsonLd} />
      <ContentPageLayout breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]} activePath="/contact">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-6">Contact</h1>

        <div className="space-y-5 text-sm text-slate-600 dark:text-slate-300">
          <p>
            Have a question, found a bug, or want to report a problem with content shared through
            the app? Send an email — every message is read.
          </p>

          <div className="glass-card p-6 text-center">
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Email</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-lg font-semibold text-brand-600 dark:text-brand-400 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <p>
            When reporting a bug, it helps to include which mode you were using (Local WiFi
            Sharing or a Private Room), what device/browser you were on, and what you expected to
            happen versus what actually happened.
          </p>
          <p>
            For anything related to how your data is handled, see the{' '}
            <a href="/privacy" className="text-brand-600 dark:text-brand-400 hover:underline">Privacy Policy</a> first — it
            covers most common questions about data retention and deletion.
          </p>
        </div>
      </ContentPageLayout>
    </>
  );
}
