/**
 * Neutral JSON-LD helpers, shaped identically to the hand-written
 * BreadcrumbList/FAQPage objects already in routeMeta.ts. Kept in its own
 * file (not routeMeta.ts) because content/features.ts needs BreadcrumbItem
 * and routeMeta.ts needs FEATURES from content/features.ts — putting these
 * helpers in routeMeta.ts would create a circular import.
 */

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[], siteUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(items: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
