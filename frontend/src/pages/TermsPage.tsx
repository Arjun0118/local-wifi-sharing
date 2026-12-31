import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import LegalPageLayout from '../components/site/LegalPageLayout';
import SEO from '../components/SEO';
import { CONTENT_ROUTES_META } from '../lib/contentRouteMeta';

const CONTACT_EMAIL = 'nagendravadladi@gmail.com';
const LAST_UPDATED = 'August 7, 2026';

interface Section {
  title: string;
  body: ReactNode;
}

const SECTIONS: Section[] = [
  {
    title: '1. Acceptance of terms',
    body: (
      <p>
        By using Local WiFi Share, you agree to these terms. If you don’t agree, please don’t use
        the app.
      </p>
    ),
  },
  {
    title: '2. Description of service',
    body: (
      <p>
        Local WiFi Share is a free, no-account web app for sharing text and files, either with
        everyone on a WiFi network (Local WiFi Sharing) or in a password-protected room (Private
        Rooms). It’s provided as-is, with no guarantee of uptime or availability.
      </p>
    ),
  },
  {
    title: '3. Acceptable use',
    body: (
      <p>
        Don’t use the app to share illegal content, harass or threaten others, distribute malware
        or executable files (which are blocked at the upload level regardless), infringe on
        others’ intellectual property, or spam a room or network.
      </p>
    ),
  },
  {
    title: '4. User content & responsibility',
    body: (
      <p>
        You’re solely responsible for the messages, files, and other content you share through
        the app. The app is a conduit for sharing between people who already have access to a
        given board or room — it doesn’t moderate content before it’s shared.
      </p>
    ),
  },
  {
    title: '5. Room & data deletion policy',
    body: (
      <p>
        Private rooms, and everything in them, are automatically deleted 30 minutes after
        becoming empty — see the{' '}
        <Link to="/privacy" className="text-brand-600 dark:text-brand-400 hover:underline">Privacy Policy</Link> for
        full retention details. The app is built for ephemeral, in-the-moment sharing, not
        long-term storage — don’t rely on it to keep anything permanently.
      </p>
    ),
  },
  {
    title: '6. Intellectual property',
    body: (
      <p>
        "Local WiFi Share," the project’s name and branding, belongs to the project. You retain
        all rights to the content you share through the app — using the service doesn’t transfer
        any ownership of your content to us.
      </p>
    ),
  },
  {
    title: '7. No warranty',
    body: (
      <p>
        The service is provided "as is" and "as available," without warranties of any kind,
        express or implied, including fitness for a particular purpose or uninterrupted
        availability.
      </p>
    ),
  },
  {
    title: '8. Limitation of liability',
    body: (
      <p>
        To the maximum extent permitted by law, Local WiFi Share isn’t liable for any indirect,
        incidental, or consequential damages arising from your use of the app, including loss of
        shared content due to automatic room/file deletion or service interruption.
      </p>
    ),
  },
  {
    title: '9. Third-party advertising',
    body: (
      <p>
        This site displays ads served by Google AdSense. We don’t control, and aren’t responsible
        for, the content of third-party ads shown through that service.
      </p>
    ),
  },
  {
    title: '10. Termination & abuse prevention',
    body: (
      <p>
        Rate limits apply to message sending, room creation, and room-join attempts to prevent
        flooding and password brute-forcing. Access to the service may be restricted for anyone
        found abusing it.
      </p>
    ),
  },
  {
    title: '11. Governing law',
    body: (
      <p>
        These terms are governed by applicable law in your local jurisdiction. As an
        independently operated project without a specific registered business entity, no single
        country’s jurisdiction is asserted here.
      </p>
    ),
  },
  {
    title: '12. Changes to these terms',
    body: (
      <p>
        These terms may be updated as the app evolves. The "last updated" date below reflects the
        most recent revision.
      </p>
    ),
  },
  {
    title: '13. Contact',
    body: (
      <p>
        Questions about these terms? Email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-600 dark:text-brand-400 hover:underline">
          {CONTACT_EMAIL}
        </a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  const meta = CONTENT_ROUTES_META.terms;

  return (
    <>
      <SEO title={meta.title} description={meta.description} keywords={meta.keywords} path={meta.routePath} jsonLd={meta.jsonLd} />
      <LegalPageLayout
        eyebrow="Legal"
        title="Terms & Conditions"
        description="The rules for using Local WiFi Share, and what to expect from the service."
        lastUpdated={LAST_UPDATED}
      >
        <div className="space-y-8">
          {SECTIONS.map((s) => (
            <section
              key={s.title}
              className="pb-8 border-b border-slate-200/60 dark:border-slate-700/60 last:border-0 last:pb-0"
            >
              <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight mb-2.5">{s.title}</h2>
              <div className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">{s.body}</div>
            </section>
          ))}
        </div>
      </LegalPageLayout>
    </>
  );
}
