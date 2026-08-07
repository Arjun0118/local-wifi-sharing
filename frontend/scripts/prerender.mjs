#!/usr/bin/env node
/**
 * Post-build step: bakes per-route title/description/OG/Twitter/JSON-LD tags
 * into real static HTML files for the public routes (/, /wifi, /room).
 *
 * Why: react-helmet-async only sets these tags after React mounts and runs
 * in the browser. Google's first-pass crawl and every link-preview bot that
 * matters for a sharing app (WhatsApp, Twitter/X, Facebook, LinkedIn, Slack,
 * Discord) fetch raw HTML and never execute JavaScript — so without this
 * step they only ever see the generic fallback tags in index.html.
 *
 * Netlify serves "pretty URLs" (a request to /wifi resolves to
 * dist/wifi/index.html if present) before falling back to the SPA rewrite
 * in public/_redirects, so dropping real files at these paths works without
 * any server config changes. The client-side app still boots identically
 * from each of these files (same hashed asset tags as the root build), so
 * React Router takes over exactly as before once JS loads.
 *
 * Route content lives in src/lib/routeMeta.ts (eager pages) and
 * src/lib/contentRouteMeta.ts (lazy content pages), merged at build time
 * by src/lib/allRoutesMeta.ts — the same data the <SEO> component reads
 * at runtime, so this script can't drift from what's actually rendered
 * client-side. allRoutesMeta.ts is never imported by any browser page; it
 * exists solely so this script has one complete map to walk.
 */
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(__dirname, '..');
const distDir = path.join(frontendRoot, 'dist');

async function loadRouteMeta() {
  const result = await build({
    entryPoints: [path.join(frontendRoot, 'src/lib/allRoutesMeta.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    absWorkingDir: frontendRoot,
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
  return import(dataUrl);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHeadExtras({ siteName, title, description, keywords, url, image }) {
  const tags = [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    keywords.length ? `<meta name="keywords" content="${escapeHtml(keywords.join(', '))}" />` : '',
    `<meta name="author" content="${escapeHtml(siteName)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(siteName)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].filter(Boolean);
  return tags.join('\n    ');
}

async function main() {
  const { ALL_ROUTES_META, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } = await loadRouteMeta();
  const template = await readFile(path.join(distDir, 'index.html'), 'utf8');

  for (const route of Object.values(ALL_ROUTES_META)) {
    const fullTitle = route.title.includes(SITE_NAME) ? route.title : `${route.title} — ${SITE_NAME}`;
    const url = `${SITE_URL}${route.routePath}`;

    let html = template.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`);

    const extras = buildHeadExtras({
      siteName: SITE_NAME,
      title: fullTitle,
      description: route.description,
      keywords: route.keywords,
      url,
      image: DEFAULT_OG_IMAGE,
    });

    const jsonLdBlocks = route.jsonLd
      .map((block) => `<script type="application/ld+json">${JSON.stringify(block)}</script>`)
      .join('\n    ');

    html = html.replace('</head>', `\n    ${extras}\n    ${jsonLdBlocks}\n  </head>`);

    const outPath = path.join(distDir, route.outFile);
    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, html, 'utf8');
    console.log(`Prerendered ${route.routePath} -> dist/${route.outFile}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
