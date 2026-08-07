import { Link } from 'react-router-dom';
import ContentPageLayout from '../components/site/ContentPageLayout';
import SEO from '../components/SEO';
import { CONTENT_ROUTES_META } from '../lib/contentRouteMeta';

export default function AboutPage() {
  const meta = CONTENT_ROUTES_META.about;

  return (
    <>
      <SEO title={meta.title} description={meta.description} keywords={meta.keywords} path={meta.routePath} jsonLd={meta.jsonLd} />
      <ContentPageLayout breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} activePath="/about">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-6">About Local WiFi Share</h1>

        <div className="space-y-5 text-sm text-slate-600 dark:text-slate-300">
          <p>
            Local WiFi Share is an independently operated project built around one simple idea:
            getting a message or a file from your device to someone else’s shouldn’t require an
            account, an app install, or a shared messaging platform. If two or more people can
            reach the same WiFi network — or agree on a Room ID and password — they should be
            able to share text and files with each other in seconds.
          </p>
          <p>
            The app has two modes. <Link to="/features/local-wifi-sharing" className="text-brand-600 dark:text-brand-400 hover:underline">Local WiFi Sharing</Link> automatically
            groups everyone connected to the same physical network into one shared board — no
            setup, built for classrooms, offices, events, or just a group of people in the same
            room. <Link to="/features/private-rooms" className="text-brand-600 dark:text-brand-400 hover:underline">Private Rooms</Link> remove
            the "same network" requirement entirely: create a password-protected room and share
            with anyone, anywhere, over the internet.
          </p>
          <p>
            Everything else — <Link to="/features/live-chat" className="text-brand-600 dark:text-brand-400 hover:underline">live chat</Link>,{' '}
            <Link to="/features/shared-notes" className="text-brand-600 dark:text-brand-400 hover:underline">shared notes</Link>,{' '}
            <Link to="/features/file-sharing" className="text-brand-600 dark:text-brand-400 hover:underline">file sharing</Link>,{' '}
            <Link to="/features/qr-sharing" className="text-brand-600 dark:text-brand-400 hover:underline">QR codes</Link>, and{' '}
            <Link to="/features/invite-links" className="text-brand-600 dark:text-brand-400 hover:underline">invite links</Link> — exists
            to remove friction from that core idea, not to build a social platform. There are no
            accounts, no follower counts, and no permanent profile — just a fast, temporary,
            shared space for as long as you need it.
          </p>
          <p>
            The project is built with React, TypeScript, and Socket.IO on the frontend, and
            Node.js with Express and Socket.IO on the backend. Data is intentionally ephemeral —
            see the <Link to="/privacy" className="text-brand-600 dark:text-brand-400 hover:underline">Privacy Policy</Link> for
            exactly what’s stored and for how long.
          </p>
          <p>
            Questions, feedback, or something not working right? Reach out via the{' '}
            <Link to="/contact" className="text-brand-600 dark:text-brand-400 hover:underline">Contact page</Link>.
          </p>
        </div>
      </ContentPageLayout>
    </>
  );
}
