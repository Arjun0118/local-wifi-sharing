import { Link } from 'react-router-dom';
import LegalPageLayout from '../components/site/LegalPageLayout';
import SEO from '../components/SEO';
import { CONTENT_ROUTES_META } from '../lib/contentRouteMeta';

const CONTACT_EMAIL = 'nagendravadladi@gmail.com';

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: '1. General Information',
    body: (
      <p>
        The information and tools provided by Local WiFi Share are offered in good faith for
        general utility purposes — enabling quick, temporary sharing of text, notes, and files
        over a local WiFi network or via password-protected Private Rooms. While we strive to keep
        the service reliable and available, we make no representations or warranties of any kind,
        express or implied, regarding availability, accuracy, or suitability for any specific
        purpose.
      </p>
    ),
  },
  {
    title: '2. User-Shared Content',
    body: (
      <p>
        Local WiFi Share does not pre-screen, moderate, or endorse messages, links, or files
        shared by users inside Local WiFi rooms or Private Rooms. Each user is solely responsible
        for the content they upload or transmit. Never share sensitive personal credentials,
        financial records, or confidential material in an open Local WiFi room.
      </p>
    ),
  },
  {
    title: '3. Ephemeral Storage',
    body: (
      <p>
        Rooms and uploaded files are temporary by design and may be cleared automatically after
        inactivity or server restarts. Do not rely on Local WiFi Share as a permanent backup or
        long-term file archive.
      </p>
    ),
  },
  {
    title: '4. External Links',
    body: (
      <p>
        Messages and link previews shared by users or third-party advertisements may direct you
        to external websites. Local WiFi Share has no control over the content, privacy
        practices, or availability of any external sites and assumes no responsibility for them.
      </p>
    ),
  },
  {
    title: '5. Advertising Disclosure',
    body: (
      <p>
        Local WiFi Share is free to use and is supported by third-party advertising served through
        Google AdSense. Advertisements displayed on this site do not constitute an endorsement by
        Local WiFi Share. For details on how ad partners use cookies, please review our{' '}
        <Link to="/privacy" className="text-brand-600 dark:text-brand-400 hover:underline">
          Privacy Policy
        </Link>.
      </p>
    ),
  },
  {
    title: '6. Contact',
    body: (
      <p>
        If you have any questions about this Disclaimer, please contact us at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-600 dark:text-brand-400 hover:underline">
          {CONTACT_EMAIL}
        </a>{' '}
        or visit our{' '}
        <Link to="/contact" className="text-brand-600 dark:text-brand-400 hover:underline">
          Contact page
        </Link>.
      </p>
    ),
  },
];

export default function DisclaimerPage() {
  const meta = CONTENT_ROUTES_META.disclaimer;

  return (
    <>
      <SEO title={meta.title} description={meta.description} keywords={meta.keywords} path={meta.routePath} jsonLd={meta.jsonLd} />
      <LegalPageLayout
        eyebrow="Legal"
        title="Disclaimer"
        description="Important notices regarding ephemeral sharing, user content, external links, and advertising."
      >
        <div className="space-y-6">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-lg font-bold tracking-tight mb-2">{s.title}</h2>
              <div className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">{s.body}</div>
            </section>
          ))}
        </div>
      </LegalPageLayout>
    </>
  );
}
