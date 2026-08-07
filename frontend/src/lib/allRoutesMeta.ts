/**
 * Build-time-only merge of every route's SEO metadata, for
 * scripts/prerender.mjs to bundle and iterate over generically. NOT
 * imported by any browser page component — routeMeta.ts (eager pages) and
 * contentRouteMeta.ts (lazy content pages) are the ones actually shipped
 * to the browser, kept separate so the eager bundle doesn't carry the
 * heavier feature/FAQ content. This file exists purely to give the Node
 * prerender script one complete map to walk.
 */
import { ROUTES_META } from './routeMeta';
import { CONTENT_ROUTES_META } from './contentRouteMeta';

export { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from './seoConfig';

export const ALL_ROUTES_META = { ...ROUTES_META, ...CONTENT_ROUTES_META };
