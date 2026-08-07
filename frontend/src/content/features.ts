/**
 * Feature content data — data only, no JSX/React imports. This file is
 * bundled both by the browser (via the <SEO>/FeaturePageLayout pipeline)
 * and by scripts/prerender.mjs's Node/esbuild step (same pattern as
 * routeMeta.ts), so it must stay import-safe for both environments.
 */
import { BreadcrumbItem } from '../lib/structuredData';

export const FEATURE_SLUGS = [
  'local-wifi-sharing',
  'private-rooms',
  'file-sharing',
  'image-sharing',
  'video-sharing',
  'live-chat',
  'shared-notes',
  'qr-sharing',
  'invite-links',
  'real-time-collaboration',
] as const;

export type FeatureSlug = (typeof FEATURE_SLUGS)[number];

export interface FeatureFaqItem {
  question: string;
  answer: string;
}

export interface FeatureEntry {
  slug: FeatureSlug;
  icon: string;
  h1: string;
  heroTagline: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  whatItIs: string[];
  whyItMatters: string[];
  benefits: string[];
  faq: FeatureFaqItem[];
  relatedSlugs: FeatureSlug[];
  ctaHref: '/wifi' | '/room';
  ctaLabel: string;
}

export const FEATURES: FeatureEntry[] = [
  {
    slug: 'local-wifi-sharing',
    icon: '📡',
    h1: 'Local WiFi Sharing',
    heroTagline: 'Everyone on the same WiFi lands in the same shared space automatically — no pairing, no app, no account.',
    metaTitle: 'Local WiFi Sharing — Share Text & Files Instantly, No Login',
    metaDescription:
      'Share text, photos, and files with everyone on your WiFi network instantly. No login, no device pairing, no app install — just open a page and start sharing.',
    metaKeywords: [
      'local wifi sharing', 'wifi sharing', 'share files over wifi', 'share text over wifi',
      'lan file sharing', 'no login file sharing', 'local network sharing',
    ],
    whatItIs: [
      'Local WiFi Sharing is Local WiFi Share’s zero-setup mode: open the app on any device connected to a given WiFi network, and you’re automatically placed in the same shared board as everyone else on that network. There’s no room code to type, no device pairing screen, and no account to create — the network connection itself is what groups people together.',
      'Under the hood, the app groups connecting devices by two signals: the LAN address of the backend they reach (everyone on the same network points at the same address, printed when the server starts) and, as a second safety net, the /24 subnet of each device’s IP address. That means a classroom, office, or house on one WiFi network sees one shared board — a neighboring network on a different router never sees it.',
    ],
    whyItMatters: [
      'Compare this to the usual alternatives. Bluetooth pairing requires each pair of devices to discover and trust each other individually — painful past 2-3 people. AirDrop and Nearby Share are platform-locked (Apple-to-Apple, Android-to-Android) and fail the moment someone in the room has the "wrong" phone. Emailing a file to yourself or a group means waiting on attachment size limits and inbox clutter.',
      'Local WiFi Sharing sidesteps all of that: it works from any modern browser on any operating system, scales to as many people as are on the network, and nobody needs to install anything or exchange contact details. If you can see the WiFi network, you can join the board.',
    ],
    benefits: [
      'No account, no pairing, no app install — works from any browser',
      'Cross-platform by default: phones, laptops, tablets, any OS, all in the same board',
      'Automatically scoped to your physical network — other networks never see your messages',
      'Works for any group size the network can hold, not just one-to-one transfers',
      'Combine with QR Sharing so people can join without typing anything at all',
    ],
    faq: [
      {
        question: 'Do I need to be on the same router, or just the same WiFi name?',
        answer: 'Same router/network — the app groups devices by the actual network they’re connected to (LAN address plus IP subnet), not just by SSID name, so two different networks that happen to share a name stay separate.',
      },
      {
        question: 'Does this work on guest WiFi networks?',
        answer: 'It depends on whether the guest network isolates devices from each other (many offices and public WiFi enable "client isolation" for security). If devices on the guest network can’t normally see each other, Local WiFi Sharing won’t be able to connect them either — try a Private Room instead, since that works over the internet, not just the LAN.',
      },
      {
        question: 'Is there a limit to how many people can join?',
        answer: 'No hard cap in the app itself — as many devices as your WiFi network can support can join the same board.',
      },
      {
        question: 'Can people outside my WiFi see my messages?',
        answer: 'No. The board is scoped to your specific network via the backend address and IP subnet — devices on a different network never receive your messages or files.',
      },
    ],
    relatedSlugs: ['private-rooms', 'file-sharing', 'real-time-collaboration'],
    ctaHref: '/wifi',
    ctaLabel: 'Join your WiFi board',
  },
  {
    slug: 'private-rooms',
    icon: '🔒',
    h1: 'Private Rooms',
    heroTagline: 'Password-protected rooms that work over the internet, not just your local network — share with anyone, anywhere.',
    metaTitle: 'Private Rooms — Password-Protected Text & File Sharing',
    metaDescription:
      'Create a password-protected private room and share text and files with anyone, anywhere — not limited to your local WiFi. No account required.',
    metaKeywords: [
      'private room text sharing', 'private room file sharing', 'password protected room',
      'password protected chat', 'room id join', 'secure file sharing',
    ],
    whatItIs: [
      'A Private Room is the second sharing mode: instead of being scoped to a physical WiFi network, it’s scoped to a Room ID and a password you choose (or the app generates one for you). Creating a room gives you a unique 6-character Room ID, a password, and a shareable invite link. Anyone with both the Room ID and password — or who opens the invite link and enters the password — can join, from anywhere with an internet connection.',
      'Only the room owner can delete the room (which removes everyone and wipes its contents); anyone can leave on their own. Rooms that sit empty are automatically reclaimed after 30 minutes, so nothing lingers indefinitely once everyone’s gone.',
    ],
    whyItMatters: [
      'Local WiFi Sharing is great when everyone’s physically together, but it can’t reach someone on a different network — a remote teammate, a friend in another city, a client who isn’t on-site. Private Rooms remove that constraint entirely: the password is the only thing standing between a stranger and your room, so you can share as freely over the internet as you would on a home network, without setting up accounts for every participant.',
      'It’s also useful even when everyone IS on the same WiFi, if you specifically want a smaller, gated group rather than the open board everyone on the network sees by default.',
    ],
    benefits: [
      'Works over the internet — participants don’t need to share a network',
      'Password-gated: outside users never see room messages or files, even if they guess the Room ID',
      'Auto-generated password option if you don’t want to pick one yourself',
      'Owner-only delete, so a room can’t be wiped by just anyone who joins',
      'Empty rooms are automatically cleaned up after 30 minutes — nothing to manually manage',
    ],
    faq: [
      {
        question: 'How is a Private Room different from Local WiFi Sharing?',
        answer: 'Local WiFi Sharing groups everyone on the same physical network automatically, with no password. Private Rooms use a Room ID + password instead of network location, so they work for anyone with an internet connection, anywhere.',
      },
      {
        question: 'What happens to a room if everyone leaves?',
        answer: 'It sits inactive and is automatically reclaimed — deleted along with its files — after 30 minutes of being empty. You don’t need to manually delete it yourself unless you want it gone immediately.',
      },
      {
        question: 'Can I set my own password instead of using the generated one?',
        answer: 'Yes — when creating a room you can set your own password, or leave it blank and the app will generate one for you.',
      },
      {
        question: 'Who can delete a room?',
        answer: 'Only the room’s owner (the person who created it) can delete it. Anyone else in the room can leave, but can’t remove the room or its contents for everyone else.',
      },
    ],
    relatedSlugs: ['invite-links', 'real-time-collaboration', 'file-sharing'],
    ctaHref: '/room',
    ctaLabel: 'Create or join a room',
  },
  {
    slug: 'file-sharing',
    icon: '📁',
    h1: 'File Sharing',
    heroTagline: 'Drag, drop, and send — documents, spreadsheets, archives, and more, synced instantly to everyone in the room.',
    metaTitle: 'File Sharing — Send Any File Type Instantly',
    metaDescription:
      'Drag-and-drop file sharing for documents, spreadsheets, presentations, PDFs, archives, and more — synced instantly to everyone in your WiFi board or private room.',
    metaKeywords: [
      'file sharing app', 'send files over wifi', 'drag and drop file sharing',
      'document sharing', 'no login file sharing', 'wifi file transfer',
    ],
    whatItIs: [
      'File Sharing covers the general-purpose upload path used by both Local WiFi Sharing and Private Rooms: drag a file onto the page (or use the upload button), and it appears for everyone in the room as soon as the upload finishes, with a live progress indicator while it transfers. Supported types span documents (Word, PDF, RTF, OpenDocument), spreadsheets (Excel, CSV, OpenDocument), presentations (PowerPoint, OpenDocument), archives (ZIP, 7z, RAR, TAR, GZIP), and plain text/code files.',
      'Each upload is capped at 50MB by default (configurable by whoever runs the server), with a limit of 300 files and 1GB of total storage per room, so a board or room can’t be silently filled past what’s reasonable. Potentially dangerous file types — executables, scripts, installers — are blocked outright regardless of what extension or MIME type they claim, so the upload path can’t be used to distribute runnable malware.',
    ],
    whyItMatters: [
      'Most "quick share" tools are built around a single file type — photo apps for photos, chat apps with a 1-2 file attachment limit. File Sharing here is deliberately general: whatever format the document, spreadsheet, or archive is in, it goes through the same drag-and-drop flow and shows up instantly for the whole room, without email attachment size limits or having to zip things up first just to send them somewhere.',
    ],
    benefits: [
      'Drag-and-drop upload with live progress, no separate "attach file" dialog needed',
      'Broad format support: documents, spreadsheets, presentations, archives, text/code',
      'Instant sync — files appear for everyone in the room as soon as they finish uploading',
      'Dangerous executable/script file types are blocked automatically for safety',
      'Generous per-room limits (300 files / 1GB) without needing to manage storage yourself',
    ],
    faq: [
      {
        question: 'What’s the maximum file size I can share?',
        answer: '50MB per file by default. Whoever is running the server can raise or lower this via a configuration setting, so it may differ on some deployments.',
      },
      {
        question: 'Are there file type restrictions?',
        answer: 'Yes — executable and script file types (like .exe, .bat, .msi, .dll) are blocked unconditionally for safety, regardless of what they claim to be. Documents, spreadsheets, presentations, archives, text, and code files are all supported.',
      },
      {
        question: 'What happens to files after a room is deleted or an empty room expires?',
        answer: 'All files belonging to that room are deleted from the server along with it — nothing is kept around after the room is gone.',
      },
      {
        question: 'Can I download a file someone else shared?',
        answer: 'Yes — every uploaded file has a download option available to everyone currently in the room.',
      },
    ],
    relatedSlugs: ['image-sharing', 'video-sharing', 'local-wifi-sharing'],
    ctaHref: '/wifi',
    ctaLabel: 'Try file sharing now',
  },
  {
    slug: 'image-sharing',
    icon: '🖼️',
    h1: 'Image Sharing',
    heroTagline: 'Send photos instantly with inline previews and a full gallery view — no compression, no messaging-app quality loss.',
    metaTitle: 'Image Sharing — Instant Photo Sharing With Previews',
    metaDescription:
      'Share photos instantly over WiFi or in a private room, with inline previews and a full-screen gallery view — no accounts, no quality-crushing compression.',
    metaKeywords: [
      'image sharing', 'photo sharing app', 'share photos over wifi',
      'wifi photo transfer', 'picture sharing no login',
    ],
    whatItIs: [
      'Image Sharing is the photo-specific path through File Sharing: JPEG, PNG, GIF, WebP, SVG, BMP, and ICO files are automatically recognized and rendered as inline thumbnail previews in the room, instead of showing up as a generic file icon. Tap any image to open it full-screen in a gallery view where you can browse through everything that’s been shared in the room.',
    ],
    whyItMatters: [
      'Messaging apps routinely re-compress photos to save bandwidth, which quietly degrades quality — fine for a casual snapshot, frustrating when you actually need the detail (a whiteboard photo, a screenshot with small text, a design mockup). Sharing here goes straight from device to room without a lossy re-encode step, and the gallery view means you’re not scrolling back through a long chat history to find a photo someone shared ten minutes ago.',
    ],
    benefits: [
      'Inline thumbnail previews — no need to download just to see what an image is',
      'Full-screen gallery view to browse everything shared in the room',
      'No forced re-compression, so image quality is preserved',
      'Supports all common formats: JPEG, PNG, GIF, WebP, SVG, BMP, ICO',
      'Works identically in Local WiFi Sharing and Private Rooms',
    ],
    faq: [
      {
        question: 'Will my photos be compressed or lose quality?',
        answer: 'No — images are shared as-is, without a forced re-compression step the way many messaging apps do.',
      },
      {
        question: 'Can I see all the images shared in a room in one place?',
        answer: 'Yes — opening any shared image launches a gallery view you can browse through, rather than only seeing one image at a time.',
      },
      {
        question: 'Is there a size limit for photos?',
        answer: 'Images follow the same per-file size limit as any other file — 50MB by default, which comfortably covers virtually all phone and camera photos.',
      },
    ],
    relatedSlugs: ['file-sharing', 'video-sharing', 'live-chat'],
    ctaHref: '/wifi',
    ctaLabel: 'Share your first photo',
  },
  {
    slug: 'video-sharing',
    icon: '🎬',
    h1: 'Video Sharing',
    heroTagline: 'Share video clips that play right in the room — no re-uploading to a separate platform first.',
    metaTitle: 'Video Sharing — Share Video Clips Instantly Over WiFi',
    metaDescription:
      'Share video files instantly over WiFi or in a private room, with inline preview and playback — no cloud upload, no separate video platform needed.',
    metaKeywords: [
      'video sharing', 'share video files', 'wifi video transfer', 'video file sharing no login',
    ],
    whatItIs: [
      'Video Sharing extends the same drag-and-drop File Sharing flow to video formats — MP4, WebM, OGG, MOV, AVI, and MKV are all recognized automatically, given their own preview treatment, and playable directly in the room rather than only offering a download link.',
    ],
    whyItMatters: [
      'Sharing a video clip usually means uploading it to a cloud drive or video platform first, waiting for processing, then sending a link — extra steps for something as simple as "look at this clip." Because videos share the same instant-sync path as everything else here, a recorded screen capture, a short clip from a phone, or a demo recording shows up for the room the moment the upload finishes, playable in place.',
      'Video files are naturally larger than photos or documents, so it’s worth being mindful of the 50MB default per-file limit (and the 1GB per-room storage cap) when sharing longer or higher-resolution clips — trimming or compressing a long recording before sharing keeps things moving quickly for everyone in the room.',
    ],
    benefits: [
      'Inline preview and playback — no separate download-then-open step required',
      'No cloud upload or processing wait, unlike most video-sharing platforms',
      'Supports common formats: MP4, WebM, OGG, MOV, AVI, MKV',
      'Same instant sync as text, images, and other files in the room',
    ],
    faq: [
      {
        question: 'Can I play a shared video without downloading it first?',
        answer: 'Yes — video files get an inline preview with playback directly in the room.',
      },
      {
        question: 'What video formats are supported?',
        answer: 'MP4, WebM, OGG, MOV, AVI, and MKV are all recognized and given video-specific handling.',
      },
      {
        question: 'What if my video is larger than the file size limit?',
        answer: 'The default per-file limit is 50MB, which covers most short clips but can be tight for longer or high-resolution recordings — consider trimming or compressing the video first, or check with whoever runs your server about raising the limit.',
      },
    ],
    relatedSlugs: ['image-sharing', 'file-sharing', 'real-time-collaboration'],
    ctaHref: '/wifi',
    ctaLabel: 'Share a video clip',
  },
  {
    slug: 'live-chat',
    icon: '💬',
    h1: 'Live Chat',
    heroTagline: 'Real-time messaging with edit, delete, reactions, pinning, and typing indicators — synced the instant you hit send.',
    metaTitle: 'Live Chat — Real-Time Messaging Over WiFi or Private Rooms',
    metaDescription:
      'Real-time chat with message editing, deleting, reactions, pinning, and typing indicators — synced instantly to everyone in your WiFi board or private room.',
    metaKeywords: [
      'live chat', 'real-time messaging', 'lan chat', 'wifi chat app', 'instant messaging without account',
    ],
    whatItIs: [
      'Live Chat is the message board itself — a real-time feed everyone in a room shares, powered by Socket.IO so messages appear for other participants the instant they’re sent, with no refresh needed. You can edit or delete your own messages after sending, react to messages, pin important ones so they stay visible, and see when someone else is typing before their message even arrives.',
      'Messages support lightweight Markdown and emoji, and there’s a built-in search so you can find something said earlier without scrolling back through the whole history. Message history is capped at 500 messages per room to keep things fast, and the identifying information is just whatever display name you typed in — no accounts, no phone numbers.',
    ],
    whyItMatters: [
      'It gives a room the responsiveness of a dedicated chat app without asking anyone to create an account, install anything, or add a contact. For quick coordination — "who has the file," "meet at the front desk," "here’s the updated number" — that removes real friction compared to setting up a group chat in a separate messaging app just for one event or session.',
    ],
    benefits: [
      'True real-time delivery via Socket.IO — no manual refresh needed',
      'Edit and delete your own messages, react, and pin important ones',
      'Typing indicators show when someone’s about to send something',
      'Built-in message search across the room’s history',
      'Lightweight Markdown + emoji support, no account required',
    ],
    faq: [
      {
        question: 'Can I edit or delete a message after sending it?',
        answer: 'Yes — you can edit or delete your own messages at any time; other participants see the update immediately.',
      },
      {
        question: 'Is there a limit to how much chat history is kept?',
        answer: 'Yes, up to 500 messages per room are kept in memory. This keeps the board responsive; it’s not meant as long-term chat archiving.',
      },
      {
        question: 'Do I need an account to chat?',
        answer: 'No — just a display name, which is stored only in your browser’s local storage, not tied to any account.',
      },
      {
        question: 'Can I search old messages in a room?',
        answer: 'Yes, there’s a built-in message search so you don’t have to scroll back manually to find something.',
      },
    ],
    relatedSlugs: ['shared-notes', 'real-time-collaboration', 'local-wifi-sharing'],
    ctaHref: '/wifi',
    ctaLabel: 'Start chatting',
  },
  {
    slug: 'shared-notes',
    icon: '📝',
    h1: 'Shared Notes',
    heroTagline: 'One collaborative text area everyone in the room can edit together, live — separate from the message feed.',
    metaTitle: 'Shared Notes — Collaborative Live Text Editing',
    metaDescription:
      'A shared, collaboratively editable text area synced live to everyone in your room — separate from chat, ideal for notes, lists, or a running draft.',
    metaKeywords: [
      'shared notes', 'collaborative text editor', 'shared text area', 'live collaborative notes',
    ],
    whatItIs: [
      'Shared Notes is a single persistent text area attached to the room, distinct from the Live Chat message feed — think of it as a shared whiteboard rather than a conversation. Anyone in the room can type into it, and their changes sync live to everyone else’s screen as they type, so it works as a running document rather than a stream of individual messages.',
    ],
    whyItMatters: [
      'Chat is great for back-and-forth, but it’s the wrong shape for things like a running agenda, a shared shopping list, meeting notes being taken live, or a scratchpad for a WiFi password or address everyone needs to see without it scrolling away under newer messages. Shared Notes stays put and reflects the current, latest version — nobody has to scroll up through chat history to find "the note" from twenty messages ago.',
    ],
    benefits: [
      'Lives separately from chat — a stable, persistent document instead of a scrolling feed',
      'Edits sync live as people type, visible to everyone in the room',
      'No need to scroll back through message history to find shared information',
      'Works in both Local WiFi Sharing and Private Rooms',
    ],
    faq: [
      {
        question: 'How is Shared Notes different from Live Chat?',
        answer: 'Live Chat is a stream of individual messages from different people over time. Shared Notes is one single text area everyone edits together — it doesn’t scroll away, it just reflects whatever the current content is.',
      },
      {
        question: 'Can multiple people edit the shared notes at the same time?',
        answer: 'Yes — anyone in the room can type into it, and changes sync live to everyone else.',
      },
      {
        question: 'Does the content in Shared Notes get saved permanently?',
        answer: 'No — like the rest of the app, it lives in memory for as long as the room is active, and is cleared if the room is cleared or reclaimed after being empty.',
      },
    ],
    relatedSlugs: ['live-chat', 'real-time-collaboration', 'local-wifi-sharing'],
    ctaHref: '/wifi',
    ctaLabel: 'Try shared notes',
  },
  {
    slug: 'qr-sharing',
    icon: '🔳',
    h1: 'QR Sharing',
    heroTagline: 'Scan a code, land straight in the room — no typing a Room ID or URL on a phone keyboard.',
    metaTitle: 'QR Sharing — Join a Room by Scanning a Code',
    metaDescription:
      'Open a QR code from the room panel and let anyone scan their way in instantly — no typing a Room ID, URL, or password by hand on a phone keyboard.',
    metaKeywords: [
      'qr code sharing', 'scan to join', 'qr code file sharing', 'wifi qr code join',
    ],
    whatItIs: [
      'QR Sharing generates a scannable QR code for the exact page you’re currently on — the WiFi board or a specific private room — so someone else can open their phone’s camera, scan it, and land directly on the same page without typing a URL, Room ID, or IP address by hand.',
    ],
    whyItMatters: [
      'Typing a 6-character Room ID or a LAN IP address on a phone keyboard is exactly the kind of small friction that stops people from bothering — especially in a room full of people trying to join at once. A QR code on a shared screen or printed on a sign turns that into a two-second scan, which matters a lot for things like classroom sessions, event check-ins, or a meeting room where you want a dozen people to join at once with zero explanation needed.',
    ],
    benefits: [
      'Skip typing Room IDs, passwords, or IP addresses on a phone keyboard',
      'Works for both Local WiFi Sharing boards and Private Room invite links',
      'Great for group settings — display once, let everyone scan independently',
      'No extra app needed — any phone camera with QR recognition works',
    ],
    faq: [
      {
        question: 'Do I need a special app to scan the QR code?',
        answer: 'No — any modern phone’s built-in camera app recognizes QR codes automatically; no dedicated scanner app is required.',
      },
      {
        question: 'Does the QR code work for private rooms too, or just WiFi mode?',
        answer: 'Both — the QR code always points to whatever page you’re currently on, whether that’s the local WiFi board or a private room’s invite link.',
      },
      {
        question: 'Does scanning the QR code skip entering the room password?',
        answer: 'No — the QR code takes you to the correct page, but a password-protected private room still asks for the password before letting you in, exactly as if you’d typed the link.',
      },
    ],
    relatedSlugs: ['invite-links', 'local-wifi-sharing', 'private-rooms'],
    ctaHref: '/wifi',
    ctaLabel: 'Open the QR panel',
  },
  {
    slug: 'invite-links',
    icon: '🔗',
    h1: 'Invite Links',
    heroTagline: 'One shareable link that takes anyone straight to your private room — copy, paste, and send it anywhere.',
    metaTitle: 'Invite Links — Share a Room With One Link',
    metaDescription:
      'Share a private room with one copyable invite link. Whoever opens it lands on the join screen for that exact room and just needs the password to get in.',
    metaKeywords: [
      'invite link file sharing', 'room invite link', 'share room link', 'private room invite',
    ],
    whatItIs: [
      'Every private room has a unique invite link (in the form of `/room/<ROOM_ID>`) that you can copy and send however you’d normally share a link — messaging app, email, anywhere. Opening it takes the recipient straight to a join screen pre-filled with the correct Room ID, so all they need to enter is a display name and the room password.',
    ],
    whyItMatters: [
      'Without invite links, joining a private room means manually communicating a 6-character Room ID separately from the password, and hoping it gets typed correctly. A single link collapses that into one paste — nobody has to transcribe a code, and there’s no risk of a typo in the Room ID breaking the join attempt.',
    ],
    benefits: [
      'One link instead of separately communicating a Room ID',
      'Recipient lands on the correct join screen automatically — no typing a code',
      'Works over any channel you’d normally share a link through',
      'Still requires the room password, so the link alone doesn’t grant access',
    ],
    faq: [
      {
        question: 'Is an invite link enough to get into a room by itself?',
        answer: 'No — the link takes you to the join screen for that specific room, but you still need the correct password to actually enter.',
      },
      {
        question: 'Can I share the invite link outside of the app itself?',
        answer: 'Yes — it’s a normal URL, so you can send it through any messaging app, email, or however else you’d share a link.',
      },
      {
        question: 'What happens if I open an invite link for a room that no longer exists?',
        answer: 'You’ll see an error rather than being let into a stale or reclaimed room — rooms that were emptied and auto-deleted after 30 minutes are gone from the server entirely.',
      },
    ],
    relatedSlugs: ['private-rooms', 'qr-sharing', 'real-time-collaboration'],
    ctaHref: '/room',
    ctaLabel: 'Create a room to invite people to',
  },
  {
    slug: 'real-time-collaboration',
    icon: '⚡',
    h1: 'Real-Time Collaboration',
    heroTagline: 'The Socket.IO engine underneath everything — presence, typing indicators, and live sync across chat, notes, and files.',
    metaTitle: 'Real-Time Collaboration — How Everything Stays Live',
    metaDescription:
      'The real-time sync engine behind Local WiFi Share: live presence, typing indicators, and instant updates across chat, shared notes, and file sharing.',
    metaKeywords: [
      'real-time collaboration', 'socket.io collaboration', 'live sync app', 'real-time text share',
    ],
    whatItIs: [
      'Real-Time Collaboration isn’t a single feature you turn on — it’s the Socket.IO-powered layer that every other feature runs on. It’s what makes a message, an edit to the shared notes, a new file upload, or someone joining the room show up for everyone else instantly, without anyone refreshing the page. It also drives the online users list, join/leave notifications, and the typing indicator, so a room feels genuinely live rather than like a page you have to keep checking.',
      'Traffic is scoped per room (each WiFi board or private room is its own Socket.IO room server-side), so activity in one board or room never reaches people in a different one, and reconnection is tuned aggressively (a 5-second ping interval) so a flaky connection is flagged as "Reconnecting" or "Offline" quickly rather than silently going stale.',
    ],
    whyItMatters: [
      'A lot of "sharing" tools are really just file upload with a refresh button — you have to reload to see if anything new showed up. Framing this as its own feature matters because it’s the difference between a shared folder and an actual shared session: you can see who else is present right now, watch someone start typing before their message lands, and trust that what you’re looking at is current, not a stale snapshot from your last page load.',
    ],
    benefits: [
      'Every feature (chat, notes, files, presence) updates live — no manual refresh, ever',
      'Online users list and join/leave notifications show who’s actually there right now',
      'Typing indicators make a room feel like a live conversation, not a static log',
      'Fast reconnect detection (5-second ping) surfaces flaky connections quickly',
      'Room-scoped traffic — activity never leaks between different boards or rooms',
    ],
    faq: [
      {
        question: 'Do I need to refresh the page to see new messages or files?',
        answer: 'No — everything syncs live over a persistent connection; refreshing is never required to see updates.',
      },
      {
        question: 'How does the app know if my connection drops?',
        answer: 'A ping check runs every 5 seconds, so a dropped or flaky connection is detected quickly and shown as "Reconnecting" or "Offline" in the connection status indicator.',
      },
      {
        question: 'Can I see who else is currently in the room?',
        answer: 'Yes — an online users list shows everyone currently present, with notifications when someone joins or leaves.',
      },
    ],
    relatedSlugs: ['live-chat', 'shared-notes', 'local-wifi-sharing'],
    ctaHref: '/wifi',
    ctaLabel: 'See it live',
  },
];

export function featureBreadcrumbItems(entry: FeatureEntry): BreadcrumbItem[] {
  return [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: entry.h1, path: `/features/${entry.slug}` },
  ];
}

export function getFeatureBySlug(slug: string): FeatureEntry | undefined {
  return FEATURES.find((f) => f.slug === slug);
}

export function getRelatedFeatures(entry: FeatureEntry): FeatureEntry[] {
  return entry.relatedSlugs
    .map((slug) => FEATURES.find((f) => f.slug === slug))
    .filter((f): f is FeatureEntry => f !== undefined);
}
