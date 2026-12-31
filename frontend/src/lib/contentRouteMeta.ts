/**
 * SEO metadata for the new content pages (/features, /how-it-works, /faq,
 * /about, /contact, /privacy, /terms, and each /features/:slug).
 *
 * Deliberately kept OUT of routeMeta.ts: routeMeta.ts is imported eagerly
 * by HomePage/LanRoomPage/PrivateRoomLanding, and this module pulls in the
 * full FEATURES + FAQ_CATEGORIES content text (content/features.ts,
 * content/faq.ts). Keeping it separate means only the lazy-loaded content
 * pages that import this module carry that weight in their chunk — the
 * eager main bundle (which the real-time /wifi and /room pages need to
 * load fast) stays untouched.
 *
 * scripts/prerender.mjs needs a single map covering ALL routes; see
 * src/lib/allRoutesMeta.ts, a Node-only module (never imported by any
 * browser page) that merges this with routeMeta.ts's ROUTES_META.
 */
import type { RouteMeta } from './routeMeta';
import { SITE_URL } from './seoConfig';
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from './structuredData';
import { FEATURES, FeatureSlug, featureBreadcrumbItems } from '../content/features';
import { FAQ_CATEGORIES } from '../content/faq';

type StaticContentRouteKey = 'featuresHub' | 'howItWorks' | 'faq' | 'about' | 'contact' | 'privacy' | 'terms' | 'disclaimer';
type FeatureRouteKey = `feature-${FeatureSlug}`;
export type ContentRouteKey = StaticContentRouteKey | FeatureRouteKey;

export const CONTENT_ROUTES_META: Record<ContentRouteKey, RouteMeta> = {
  featuresHub: {
    routePath: '/features',
    outFile: 'features/index.html',
    title: 'Features — Everything Local WiFi Share Can Do',
    description:
      'Explore every Local WiFi Share feature: local WiFi sharing, private rooms, file/image/video sharing, live chat, shared notes, QR sharing, invite links, and real-time collaboration.',
    keywords: [
      'local wifi share features', 'wifi sharing features', 'file sharing features',
      'private room features', 'real-time collaboration features',
    ],
    jsonLd: [buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Features', path: '/features' }], SITE_URL)],
  },
  howItWorks: {
    routePath: '/how-it-works',
    outFile: 'how-it-works/index.html',
    title: 'How It Works — Local WiFi Share',
    description:
      'How Local WiFi Share works: local WiFi/LAN mode, private rooms, invite links, password protection, and the real-time sync engine behind it all.',
    keywords: [
      'how local wifi share works', 'how wifi sharing works', 'how private rooms work',
      'lan collaboration explained', 'real-time sync explained',
    ],
    jsonLd: [buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'How It Works', path: '/how-it-works' }], SITE_URL)],
  },
  faq: {
    routePath: '/faq',
    outFile: 'faq/index.html',
    title: 'Frequently Asked Questions — Local WiFi Share',
    description:
      'Answers to common questions about Local WiFi Share: getting started, local WiFi mode, private rooms, file sharing, privacy & security, troubleshooting, and more.',
    keywords: [
      'local wifi share faq', 'wifi sharing questions', 'private room faq',
      'file sharing faq', 'wifi share help',
    ],
    jsonLd: [
      buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }], SITE_URL),
      buildFaqJsonLd(FAQ_CATEGORIES.flatMap((c) => c.questions)),
    ],
  },
  about: {
    routePath: '/about',
    outFile: 'about/index.html',
    title: 'About — Local WiFi Share',
    description: 'About Local WiFi Share: an independently operated, no-login app for sharing text and files instantly over WiFi or in private rooms.',
    keywords: ['about local wifi share', 'what is local wifi share'],
    jsonLd: [buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }], SITE_URL)],
  },
  contact: {
    routePath: '/contact',
    outFile: 'contact/index.html',
    title: 'Contact — Local WiFi Share',
    description: 'Get in touch with Local WiFi Share for support, feedback, or questions.',
    keywords: ['contact local wifi share', 'local wifi share support'],
    jsonLd: [buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }], SITE_URL)],
  },
  privacy: {
    routePath: '/privacy',
    outFile: 'privacy/index.html',
    title: 'Privacy Policy — Local WiFi Share',
    description: 'How Local WiFi Share handles data: what’s collected, how long it’s kept, file/room retention, cookies, and third-party advertising.',
    keywords: ['local wifi share privacy policy', 'wifi share data privacy'],
    jsonLd: [buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy' }], SITE_URL)],
  },
  terms: {
    routePath: '/terms',
    outFile: 'terms/index.html',
    title: 'Terms & Conditions — Local WiFi Share',
    description: 'Terms and conditions for using Local WiFi Share, including acceptable use, content responsibility, and room/data deletion policy.',
    keywords: ['local wifi share terms', 'wifi share terms of use'],
    jsonLd: [buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Terms & Conditions', path: '/terms' }], SITE_URL)],
  },
  disclaimer: {
    routePath: '/disclaimer',
    outFile: 'disclaimer/index.html',
    title: 'Disclaimer — Local WiFi Share',
    description: 'Disclaimer for Local WiFi Share covering ephemeral sharing, user-generated content, external links, and Google AdSense advertising.',
    keywords: ['local wifi share disclaimer', 'wifi share legal disclaimer'],
    jsonLd: [buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Disclaimer', path: '/disclaimer' }], SITE_URL)],
  },

  ...(Object.fromEntries(
    FEATURES.map((f) => [
      `feature-${f.slug}`,
      {
        routePath: `/features/${f.slug}`,
        outFile: `features/${f.slug}/index.html`,
        title: f.metaTitle,
        description: f.metaDescription,
        keywords: f.metaKeywords,
        jsonLd: [buildBreadcrumbJsonLd(featureBreadcrumbItems(f), SITE_URL), buildFaqJsonLd(f.faq)],
      },
    ])
  ) as Record<FeatureRouteKey, RouteMeta>),
};
