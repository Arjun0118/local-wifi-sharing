/**
 * Single source of truth for per-route SEO content (title, description,
 * keywords, JSON-LD). Used by the <SEO> component at runtime (via the page
 * components below) AND by scripts/prerender.mjs at build time to bake the
 * same tags into static HTML — so crawlers that don't execute JavaScript
 * (WhatsApp, Twitter/X, Facebook, LinkedIn, Slack, and Google's first-pass
 * crawl) still see correct, page-specific meta tags.
 */
import { SITE_URL } from './seoConfig';

export { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from './seoConfig';

export const FAQ_ITEMS = [
  {
    question: 'Do I need to create an account to use Local WiFi Share?',
    answer:
      'No. Local WiFi sharing and private rooms both work without any sign-up — just enter a display name.',
  },
  {
    question: 'How does a Local Room work?',
    answer:
      'Every device that opens the app on the same WiFi network is automatically placed in the same shared Local Room, so messages and files sync instantly with no setup and no password.',
  },
  {
    question: 'How does a Private Room work?',
    answer:
      'Create a Private Room to get a unique Room ID and password. Share both with anyone, anywhere, and they can join over the internet — not just your local network.',
  },
  {
    question: 'Can I share files, not just text?',
    answer:
      'Yes. Share images, PDFs, documents, spreadsheets, audio, video, and more — with drag-and-drop upload, previews, and downloads, both in Local Rooms and Private Rooms.',
  },
  {
    question: 'Is Local WiFi Share secure?',
    answer:
      'Local Rooms are scoped to your physical network, so outside devices never see them. Private Rooms are gated by a password only you and people you invite know.',
  },
  {
    question: 'What browsers and devices are supported?',
    answer:
      'Any modern browser on any device — phones, tablets, laptops, desktops, any operating system. There is no app to install and no platform lock-in.',
  },
  {
    question: 'Will it work on any WiFi network, including guest networks?',
    answer:
      'Local Rooms need devices to reach each other on the same network, so networks with "client isolation" (common on guest/public WiFi) may block it — use a Private Room instead, since that works over the internet.',
  },
  {
    question: 'Can I share text and files privately with people not on my WiFi?',
    answer:
      'Yes. Create a password-protected private room and share the Room ID, password, or invite link with anyone, anywhere.',
  },
];

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

const WIFI_BREADCRUMB_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Local WiFi Network', item: `${SITE_URL}/wifi` },
  ],
};

const ROOM_BREADCRUMB_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Private Room', item: `${SITE_URL}/room` },
  ],
};

export interface RouteMeta {
  /** React Router path. */
  routePath: string;
  /** Where the prerendered static HTML file goes, relative to dist/. */
  outFile: string;
  title: string;
  description: string;
  keywords: string[];
  jsonLd: Record<string, unknown>[];
}

export const ROUTES_META: Record<'home' | 'wifi' | 'room', RouteMeta> = {
  home: {
    routePath: '/',
    outFile: 'index.html',
    title: 'Local WiFi Share — Instant WiFi Text & File Share, No Login',
    description:
      'Local WiFi share made simple: share text and files instantly with everyone on your WiFi — no login, no accounts. Send messages, photos, and documents, or create a password-protected private room to share from anywhere.',
    keywords: [
      'local wifi share',
      'local wifi text share',
      'local file share',
      'local text share',
      'wifi share',
      'wifi text share',
      'wifi file share',
      'wifi file sharing',
      'share files over wifi',
      'share files locally',
      'file sharing app',
      'send files over wifi',
      'local network file sharing',
      'local network text sharing',
      'real-time text share',
      'private room file sharing',
      'no login file sharing',
      'LAN chat',
      'LAN file transfer',
      'instant messaging without account',
    ],
    jsonLd: [FAQ_JSON_LD],
  },
  wifi: {
    routePath: '/wifi',
    outFile: 'wifi/index.html',
    title: 'Local WiFi Share — Join the Shared Board on Your Network',
    description:
      'WiFi share made simple: join the shared board for everyone currently on your WiFi network. No login, no room code — real-time text and file sharing that syncs instantly.',
    keywords: [
      'local wifi share',
      'local wifi text share',
      'local file share',
      'local text share',
      'wifi share',
      'wifi sharing',
      'wi-fi share',
      'wi-fi sharing',
      'share wifi',
      'wifi share app',
      'wifi text share',
      'wifi file share',
      'wifi file sharing',
      'share files over wifi',
      'share text over wifi',
      'share files locally',
      'local wifi chat',
      'local wifi sharing',
      'lan text sharing',
      'lan file sharing',
      'lan sharing app',
      'join wifi room',
      'wifi network messaging',
      'wifi file transfer',
      'share files on network',
      'free wifi file sharing',
      'no login file sharing',
    ],
    jsonLd: [WIFI_BREADCRUMB_JSON_LD],
  },
  room: {
    routePath: '/room',
    outFile: 'room/index.html',
    title: 'Private Room — Password-Protected Sharing | Local WiFi Share',
    description:
      'Create a password-protected private room or join an existing one with a Room ID. Share text and files over the internet, not just local WiFi — no account required.',
    keywords: [
      'private room text sharing',
      'private room file sharing',
      'password protected chat',
      'password protected room',
      'room id join',
      'secure text sharing',
      'secure file sharing',
      'share text online privately',
      'create private chat room',
      'invite link file sharing',
      'wifi text share room',
      'share files over the internet',
    ],
    jsonLd: [ROOM_BREADCRUMB_JSON_LD],
  },
};
