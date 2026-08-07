/**
 * Dedicated /faq page content — separate dataset from the 4-item FAQ_ITEMS
 * in routeMeta.ts (which stays untouched, still feeding the homepage's
 * shorter FAQ accordion). Data only, no JSX/React imports.
 */
import { FeatureSlug } from './features';

export interface FaqQA {
  question: string;
  answer: string;
  /** Optional cross-link to the relevant feature page, rendered as a "Learn more" link. */
  relatedSlug?: FeatureSlug;
}

export interface FaqCategory {
  id: string;
  title: string;
  questions: FaqQA[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    questions: [
      {
        question: 'What is Local WiFi Share?',
        answer:
          'It’s a web app for sharing text, messages, and files instantly with other people — either everyone on the same WiFi network automatically, or with anyone anywhere via a password-protected private room. There are no accounts and nothing to install.',
      },
      {
        question: 'Is it free to use?',
        answer: 'Yes — there’s no cost, no paid tier, and no account required to use any of the sharing features.',
      },
      {
        question: 'Do I need to create an account?',
        answer:
          'No. You just enter a display name (stored only in your browser) to join a WiFi board, and a Room ID + password to join or create a private room.',
      },
      {
        question: 'Do I need to install an app?',
        answer:
          'No — it runs entirely in your browser. If you want, you can install it as a Progressive Web App (PWA) for a more app-like experience, but that’s optional.',
      },
      {
        question: 'What devices and browsers does it work on?',
        answer:
          'Any modern browser on any device — phones, tablets, laptops, desktops — regardless of operating system. There’s no platform lock-in the way AirDrop or Nearby Share have.',
      },
      {
        question: 'What’s the difference between Local WiFi Sharing and Private Rooms?',
        answer:
          'Local WiFi Sharing automatically groups everyone on the same physical WiFi network with no password. Private Rooms use a Room ID + password instead, so they work over the internet with anyone, anywhere — not just people on your network.',
        relatedSlug: 'private-rooms',
      },
    ],
  },
  {
    id: 'local-wifi-mode',
    title: 'Local WiFi Mode',
    questions: [
      {
        question: 'How does Local WiFi Sharing know who’s on my network?',
        answer:
          'Devices reach the same backend address on your network, and the app also groups connections by the /24 subnet of each device’s IP address as a safety net — so the board is scoped to your actual physical network.',
        relatedSlug: 'local-wifi-sharing',
      },
      {
        question: 'Do I need to be on the same WiFi band (2.4GHz vs 5GHz)?',
        answer:
          'No — as long as your device reaches the same network and backend address, the band doesn’t matter. Many routers put both bands on the same underlying network anyway.',
      },
      {
        question: 'Will it work on a guest network with client isolation?',
        answer:
          'Not reliably. Some guest and public WiFi networks enable "client isolation," which prevents connected devices from seeing each other at the network level — if that’s enabled, devices won’t be able to reach each other regardless of the app. A Private Room works around this since it goes over the internet, not the local network.',
        relatedSlug: 'private-rooms',
      },
      {
        question: 'Is there a limit on how many people can join a WiFi board?',
        answer: 'No hard limit is enforced by the app — as many devices as your network can support can join the same board.',
      },
      {
        question: 'What happens if my WiFi disconnects?',
        answer:
          'The connection status indicator shows "Reconnecting" or "Offline," and the app automatically tries to reconnect. Messages sent while you’re offline won’t reach the room until you’re back online.',
      },
      {
        question: 'Can two different networks with the same WiFi name (SSID) get mixed together?',
        answer:
          'No — grouping is based on the actual network/subnet a device connects through, not the WiFi name, so two separate networks that happen to share an SSID stay separate.',
      },
    ],
  },
  {
    id: 'private-rooms',
    title: 'Private Rooms',
    questions: [
      {
        question: 'How do I create a private room?',
        answer:
          'Go to the Private Room page, choose "Create," set a room name and optional password, and the app gives you a unique 6-character Room ID, a password (auto-generated if you left it blank), and a shareable invite link.',
        relatedSlug: 'private-rooms',
      },
      {
        question: 'How do I join an existing room?',
        answer:
          'Enter the Room ID and password directly, or open an invite link, which takes you straight to the join screen for that room.',
        relatedSlug: 'invite-links',
      },
      {
        question: 'What’s a Room ID and how is it generated?',
        answer:
          'A unique 6-character code (using a character set that avoids easily confused characters like 0/O and 1/I) that identifies a specific private room, generated automatically when the room is created.',
      },
      {
        question: 'Can I choose my own room password?',
        answer: 'Yes — you can set a custom password when creating a room, or leave it blank to get one generated automatically.',
      },
      {
        question: 'Who can delete a room?',
        answer:
          'Only the room’s owner (whoever created it). Anyone else in the room can leave on their own, but can’t delete the room or remove it for other participants.',
      },
      {
        question: 'What happens when everyone leaves a room?',
        answer:
          'It sits inactive and is automatically reclaimed — deleted along with all its files — after 30 minutes of being empty.',
      },
    ],
  },
  {
    id: 'invite-links-qr',
    title: 'Invite Links & QR Sharing',
    questions: [
      {
        question: 'What is an invite link?',
        answer:
          'A shareable URL for a specific private room (in the form `/room/<ROOM_ID>`) that takes whoever opens it straight to that room’s join screen, so they don’t have to type a Room ID by hand.',
        relatedSlug: 'invite-links',
      },
      {
        question: 'Does an invite link bypass the password?',
        answer: 'No — the link only pre-fills the Room ID; the recipient still needs to enter the correct password to actually join.',
        relatedSlug: 'invite-links',
      },
      {
        question: 'How do I generate a QR code for my room?',
        answer:
          'Use the QR button in the room panel — it generates a scannable code for the exact page you’re currently on, whether that’s a WiFi board or a private room.',
        relatedSlug: 'qr-sharing',
      },
      {
        question: 'Do people need a special app to scan the QR code?',
        answer: 'No — any modern phone’s built-in camera recognizes QR codes automatically.',
        relatedSlug: 'qr-sharing',
      },
      {
        question: 'Can I use QR codes for the local WiFi board too, not just private rooms?',
        answer: 'Yes — the QR code always reflects whatever page you’re currently on, including the local WiFi board.',
        relatedSlug: 'qr-sharing',
      },
    ],
  },
  {
    id: 'file-media-sharing',
    title: 'File & Media Sharing',
    questions: [
      {
        question: 'What file types can I share?',
        answer:
          'A broad range: images (JPEG, PNG, GIF, WebP, SVG, BMP, ICO), video (MP4, WebM, OGG, MOV, AVI, MKV), audio, documents (Word, PDF, RTF, OpenDocument), spreadsheets, presentations, archives (ZIP, 7z, RAR, TAR, GZIP), and plain text/code files.',
        relatedSlug: 'file-sharing',
      },
      {
        question: 'What’s the maximum file size?',
        answer: '50MB per file by default — whoever runs the server can adjust this, so it may differ on some deployments.',
        relatedSlug: 'file-sharing',
      },
      {
        question: 'Is there a limit to how many files I can upload to one room?',
        answer: 'Yes, up to 300 files per room.',
      },
      {
        question: 'Is there a total storage limit per room?',
        answer: 'Yes, 1GB of combined file storage per room.',
      },
      {
        question: 'Are executable files (.exe, .bat, etc.) allowed?',
        answer:
          'No — executable, script, and installer file types are blocked unconditionally regardless of their claimed file type, so the upload path can’t be used to distribute runnable programs.',
      },
      {
        question: 'Can I preview images and videos without downloading them?',
        answer: 'Yes — images get inline thumbnails and a gallery view, and videos get inline preview with playback, both without requiring a download first.',
        relatedSlug: 'image-sharing',
      },
      {
        question: 'What happens to files after the room is deleted?',
        answer: 'They’re deleted from the server along with the room — nothing persists after a room is gone, whether deleted manually or auto-reclaimed after 30 minutes empty.',
      },
      {
        question: 'Can I delete a file I uploaded by mistake?',
        answer: 'Yes — you can remove files you’ve uploaded from the room.',
      },
    ],
  },
  {
    id: 'chat-notes',
    title: 'Real-Time Chat & Shared Notes',
    questions: [
      {
        question: 'Is messaging really real-time, or do I need to refresh?',
        answer: 'It’s true real-time — messages, edits, and file uploads sync instantly over a live connection (Socket.IO); refreshing the page is never required.',
        relatedSlug: 'real-time-collaboration',
      },
      {
        question: 'Can I edit or delete a message after sending it?',
        answer: 'Yes — you can edit or delete your own messages at any time, and other participants see the change immediately.',
        relatedSlug: 'live-chat',
      },
      {
        question: 'What’s the difference between chat messages and Shared Notes?',
        answer:
          'Chat is a stream of individual messages over time. Shared Notes is one persistent, collaboratively editable text area that doesn’t scroll away — better suited to a running list, agenda, or note everyone needs to keep seeing.',
        relatedSlug: 'shared-notes',
      },
      {
        question: 'Is there a limit to chat history?',
        answer: 'Yes, up to 500 messages are kept per room to keep things fast — it’s meant for active sessions, not long-term archiving.',
      },
      {
        question: 'Can I search past messages?',
        answer: 'Yes, there’s a built-in message search so you don’t have to scroll back manually.',
        relatedSlug: 'live-chat',
      },
    ],
  },
  {
    id: 'privacy-security',
    title: 'Privacy & Security',
    questions: [
      {
        question: 'Do you store my personal information?',
        answer:
          'No accounts, emails, or passwords are collected for LAN mode — just a display name you choose, stored only in your own browser’s local storage. See the full Privacy Policy for details.',
      },
      {
        question: 'What happens to my display name?',
        answer: 'It’s stored only in your browser’s local storage and shown to others in the same room — it isn’t sent anywhere else or tied to any account.',
      },
      {
        question: 'How long is my data kept?',
        answer:
          'Messages and shared text live in memory only while a room is active. Private rooms (and their files) are automatically deleted 30 minutes after becoming empty. Nothing is kept in a database.',
      },
      {
        question: 'Can people outside my WiFi network see my messages?',
        answer: 'No — a WiFi board is scoped to your specific network via the backend address and IP subnet, so devices on a different network never receive its messages or files.',
      },
      {
        question: 'Are private rooms encrypted?',
        answer:
          'Room access is protected by a password that outside users don’t have, and traffic is scoped per room server-side. See the Privacy Policy for the full technical picture — this isn’t a claim of end-to-end encryption.',
      },
      {
        question: 'Does the app use cookies or tracking?',
        answer:
          'Local storage is used for your display name and theme preference. Google AdSense, which serves ads on the site, uses its own cookies for ad delivery — see the Privacy Policy for details and opt-out information.',
      },
      {
        question: 'Is this compliant with GDPR/HIPAA?',
        answer:
          'No formal compliance certification is claimed for either. The app is built to minimize data collection by design (no accounts, ephemeral in-memory storage), but you should not use it for regulated data like health records without your own compliance review.',
      },
      {
        question: 'What should I avoid sharing through the app?',
        answer:
          'Avoid sharing highly sensitive personal data (government IDs, financial account details, health records) — the app is designed for quick, ephemeral sharing, not as a secure vault for sensitive documents.',
      },
    ],
  },
  {
    id: 'notifications-customization',
    title: 'Notifications & Customization',
    questions: [
      {
        question: 'Can I get notified of new messages?',
        answer: 'Yes — you can enable browser notifications from the notification settings button so you’re alerted to new activity even if the tab isn’t focused.',
      },
      {
        question: 'Does the app support dark mode?',
        answer: 'Yes — use the theme toggle in the header to switch between light and dark mode; your choice is remembered for next time.',
      },
      {
        question: 'Can I install this as an app on my phone?',
        answer: 'Yes — it’s a Progressive Web App (PWA), so most browsers let you "Add to Home Screen" or install it for an app-like icon and window.',
      },
      {
        question: 'Can I change my display name after joining?',
        answer: 'Your display name is tied to your browser’s local storage — clearing it or changing your name field will update how you appear to others going forward.',
      },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    questions: [
      {
        question: 'Why can’t I see other devices on Local WiFi Sharing?',
        answer:
          'Most commonly, devices are on a guest network with client isolation enabled, on different WiFi networks entirely, or not reaching the same backend address. Confirm everyone is pointed at the same server address printed in the setup instructions.',
        relatedSlug: 'local-wifi-sharing',
      },
      {
        question: 'My file upload failed — why?',
        answer:
          'Check the file size (50MB default limit), whether the room has hit its 300-file or 1GB storage cap, and whether the file type is blocked (executables and scripts are never allowed).',
        relatedSlug: 'file-sharing',
      },
      {
        question: 'Why does it say "Reconnecting" or "Offline"?',
        answer:
          'The app pings the server every 5 seconds to detect connection issues quickly — this status means your device has temporarily lost its live connection. It will reconnect automatically once your network is back.',
      },
      {
        question: 'I can’t join a private room — what’s wrong?',
        answer:
          'Double-check the Room ID and password are entered exactly (Room IDs avoid ambiguous characters like 0/O and 1/I specifically to reduce this). If the room was empty for over 30 minutes, it may have been automatically reclaimed and no longer exists.',
        relatedSlug: 'private-rooms',
      },
      {
        question: 'My QR code isn’t scanning — what should I check?',
        answer: 'Make sure your camera app supports QR recognition (most modern phones do by default) and that the screen displaying the code isn’t glared out or too small to focus on.',
        relatedSlug: 'qr-sharing',
      },
      {
        question: 'Why did my room disappear?',
        answer:
          'Private rooms are automatically deleted, along with their files, 30 minutes after becoming empty. If you need a room to persist, keep at least one participant connected.',
        relatedSlug: 'private-rooms',
      },
    ],
  },
  {
    id: 'technical',
    title: 'Technical / Advanced',
    questions: [
      {
        question: 'What technology is this built on?',
        answer: 'React + TypeScript + Vite + Tailwind CSS on the frontend, and Node.js + Express + Socket.IO on the backend, with an in-memory data layer.',
        relatedSlug: 'real-time-collaboration',
      },
      {
        question: 'Is the project open source?',
        answer: 'Check the project’s repository or contact page for current licensing and source availability.',
      },
      {
        question: 'Can I self-host this?',
        answer: 'The app is built with a standard Node.js backend and static frontend build, which is generally straightforward to self-host — see the project documentation for setup steps.',
      },
      {
        question: 'How does the app prevent abuse or spam?',
        answer:
          'Per-connection rate limiting applies to sending messages, creating rooms, and room-join attempts, which guards against chat flooding and password brute-forcing. All user input is trimmed and length-capped server-side.',
      },
    ],
  },
];
