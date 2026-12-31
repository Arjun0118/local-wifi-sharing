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
    title: '1. Overview',
    body: (
      <p>
        Local WiFi Share is an independently operated project — there is no company or formal
        business entity behind it. This policy explains what data the app collects, what it
        doesn’t, how long anything is kept, and how it’s used.
      </p>
    ),
  },
  {
    title: '2. What we collect',
    body: (
      <p>
        For Local WiFi Sharing, the only thing collected is the display name you type in, stored
        in your own browser’s local storage — it’s never sent to any account system because
        there isn’t one. For Private Rooms, creating or joining a room additionally involves a
        Room ID and a password, both used only to control room access.
      </p>
    ),
  },
  {
    title: '3. What we don’t collect',
    body: (
      <p>
        No accounts, no email addresses, no phone numbers, and no persistent user profiles. There
        is no database of registered users — everything the app knows about who’s in a room
        exists only in server memory for as long as that room is active.
      </p>
    ),
  },
  {
    title: '4. Messages & shared text',
    body: (
      <p>
        Chat messages and the shared notes text area are held in server memory only, capped at
        500 messages per room to keep the app responsive. This isn’t long-term storage — it
        exists to sync the current session, not to archive conversations.
      </p>
    ),
  },
  {
    title: '5. Files & media',
    body: (
      <p>
        Uploaded files are stored on the server under a per-room folder, using a randomly
        generated filename — your original filename is never used as the name on disk (only
        shown when downloading). Each file is capped at 50MB by default, with a limit of 300
        files and 1GB total storage per room.
      </p>
    ),
  },
  {
    title: '6. Retention & deletion',
    body: (
      <p>
        Private rooms — and every file in them — are automatically and permanently deleted 30
        minutes after the room becomes empty. Local WiFi boards persist only as long as the
        server process is running and are similarly not archived anywhere. Deleting a room (as
        its owner) or clearing a board removes its contents immediately.
      </p>
    ),
  },
  {
    title: '7. Cookies & local storage',
    body: (
      <p>
        The app uses browser local storage for two things: your display name and your light/dark
        theme preference. Neither is a cookie, and neither is transmitted anywhere except back to
        the room you’re actively in.
      </p>
    ),
  },
  {
    title: '8. Third-party advertising',
    body: (
      <p>
        This site displays ads served by Google AdSense, which may use cookies to personalize ads
        based on your visits to this and other sites. You can review or opt out of personalized
        advertising through{' '}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-600 dark:text-brand-400 hover:underline"
        >
          Google’s Ad Settings
        </a>. We don’t control what data AdSense collects — see Google’s own privacy policy for
        details on their practices.
      </p>
    ),
  },
  {
    title: '9. Children’s privacy',
    body: (
      <p>
        Local WiFi Share is not directed at children, and we do not knowingly collect information
        from anyone under the age required by applicable law in their region.
      </p>
    ),
  },
  {
    title: '10. Data security',
    body: (
      <p>
        The app is built to minimize what there is to lose — no accounts, ephemeral in-memory
        data, and automatic room/file deletion all reduce exposure by design. That said, no
        system can be guaranteed perfectly secure, and this is offered on a best-effort basis
        without warranty.
      </p>
    ),
  },
  {
    title: '11. Your choices',
    body: (
      <p>
        You can clear your display name at any time by clearing your browser’s local storage for
        this site. To remove a private room immediately rather than waiting for automatic
        cleanup, its owner can delete it directly from the room panel. For anything else,{' '}
        <Link to="/contact" className="text-brand-600 dark:text-brand-400 hover:underline">contact us</Link>.
      </p>
    ),
  },
  {
    title: '12. Changes to this policy',
    body: (
      <p>
        This policy may be updated as the app changes. The "last updated" date below reflects the
        most recent revision — check back periodically if you have ongoing concerns.
      </p>
    ),
  },
  {
    title: '13. Contact',
    body: (
      <p>
        Questions about this policy or your data? Email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-600 dark:text-brand-400 hover:underline">
          {CONTACT_EMAIL}
        </a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  const meta = CONTENT_ROUTES_META.privacy;

  return (
    <>
      <SEO title={meta.title} description={meta.description} keywords={meta.keywords} path={meta.routePath} jsonLd={meta.jsonLd} />
      <LegalPageLayout
        eyebrow="Legal"
        title="Privacy Policy"
        description="What Local WiFi Share collects, what it doesn't, and how your data is handled."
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
