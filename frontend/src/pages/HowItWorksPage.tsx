import { Link } from 'react-router-dom';
import ContentPageLayout from '../components/site/ContentPageLayout';
import SEO from '../components/SEO';
import { CONTENT_ROUTES_META } from '../lib/contentRouteMeta';

interface Section {
  id: string;
  title: string;
  paragraphs: string[];
  linkHref: string;
  linkLabel: string;
}

const SECTIONS: Section[] = [
  {
    id: 'local-wifi-mode',
    title: 'Local WiFi Mode',
    paragraphs: [
      'When you open the app on the WiFi board, you’re grouped with everyone else automatically — no room code, no login. This works because every device on the same network reaches the app’s backend at the same address (printed when the server starts), and as a second safety net, the backend also buckets each connecting device by the /24 subnet of its IP address.',
      'In practice, that means a home, classroom, or office WiFi network sees one shared board, and a different network — even one with the same WiFi name — never sees it. There’s nothing to configure: connect to the network, open the page, and you’re in the same live session as everyone else who did the same.',
    ],
    linkHref: '/features/local-wifi-sharing',
    linkLabel: 'More on Local WiFi Sharing',
  },
  {
    id: 'private-rooms',
    title: 'Private Rooms',
    paragraphs: [
      'Private Rooms work differently: instead of grouping by network, a room is identified by a unique 6-character Room ID and gated by a password. Creating a room gives you that Room ID plus a password (auto-generated if you leave it blank) and a shareable invite link. Because rooms aren’t tied to a physical network, they work over the internet — a remote teammate or a friend in another city can join just as easily as someone in the same building.',
      'The room owner (whoever created it) is the only one who can delete it outright; anyone can leave on their own. If a room sits empty, it’s automatically reclaimed — deleted along with its files — after 30 minutes, so nothing lingers indefinitely once a session is over.',
    ],
    linkHref: '/features/private-rooms',
    linkLabel: 'More on Private Rooms',
  },
  {
    id: 'invite-links',
    title: 'Invite Links',
    paragraphs: [
      'Every private room has a shareable invite link in the form `/room/<ROOM_ID>`. Opening it takes you straight to that room’s join screen with the Room ID already filled in — you only need to type a display name and the password. It removes the step of separately communicating a Room ID and reduces the chance of a typo breaking the join attempt.',
      'You can also generate a QR code for whatever page you’re currently on — the WiFi board or a specific room — so someone can scan their way in from a phone camera instead of typing anything at all.',
    ],
    linkHref: '/features/invite-links',
    linkLabel: 'More on Invite Links',
  },
  {
    id: 'password-protection',
    title: 'Password Protection',
    paragraphs: [
      'Local WiFi Sharing has no password by design — access is scoped by network, not by credential. Private Rooms are the opposite: access is entirely gated by the Room ID plus password combination. Outside users who don’t have both never receive room messages or files, even if they somehow guess the Room ID on its own.',
      'This is access control, not a claim of end-to-end encryption — see the Privacy Policy for the full technical picture on how data is handled and retained.',
    ],
    linkHref: '/privacy',
    linkLabel: 'Read the Privacy Policy',
  },
  {
    id: 'real-time-sync',
    title: 'Real-Time Synchronization',
    paragraphs: [
      'Everything — chat messages, shared notes, file uploads, online presence, typing indicators — runs over a persistent Socket.IO connection, not a polling refresh. When someone sends a message or uploads a file, it appears for everyone else in the room instantly. Traffic is scoped per room server-side, so activity in one WiFi board or private room never reaches a different one.',
      'The app also pings the connection every 5 seconds, so a dropped or flaky connection is flagged as "Reconnecting" or "Offline" quickly rather than silently going stale.',
    ],
    linkHref: '/features/real-time-collaboration',
    linkLabel: 'More on Real-Time Collaboration',
  },
];

export default function HowItWorksPage() {
  const meta = CONTENT_ROUTES_META.howItWorks;

  return (
    <>
      <SEO title={meta.title} description={meta.description} keywords={meta.keywords} path={meta.routePath} jsonLd={meta.jsonLd} />
      <ContentPageLayout
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'How It Works', path: '/how-it-works' }]}
        ads
        activePath="/how-it-works"
      >
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">How It Works</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-xl">
          Local WiFi Share has two sharing modes, both built on the same real-time engine. Here’s
          exactly how each piece works.
        </p>

        <div className="space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="text-xl font-bold mb-3">{s.title}</h2>
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 mb-3">
                {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <Link to={s.linkHref} className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
                {s.linkLabel} →
              </Link>
            </section>
          ))}
        </div>

        <div className="glass-card p-6 text-center mt-10">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Ready to try it?</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/wifi"
              className="inline-flex items-center rounded-xl px-5 py-2.5 font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800 transition"
            >
              Join your WiFi board →
            </Link>
            <Link
              to="/room"
              className="inline-flex items-center rounded-xl px-5 py-2.5 font-semibold text-brand-700 dark:text-brand-300 border border-brand-300 dark:border-brand-700 hover:bg-brand-50 dark:hover:bg-brand-900/30 transition"
            >
              Create a private room →
            </Link>
          </div>
        </div>
      </ContentPageLayout>
    </>
  );
}
