// Generates the SEO files for the built site in dist/browser:
//   sitemap.xml  – every pre-rendered page (scheduled blog posts appear on their publish day)
//   feed.xml     – RSS feed of published blog posts
//   llms.txt     – plain-text summary of the site for AI assistants and AI search
//
// Runs after prepare-gh-pages.mjs (see "build:pages" in package.json).
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = 'https://perfictus.com';
const out = 'dist/browser';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

// ---------- blog posts (read from the TypeScript data file) ----------
const src = readFileSync('src/app/data/blog.ts', 'utf8');
const field = (block, name) =>
  (block.match(new RegExp(`\\n\\s{4}${name}:\\s*'((?:[^'\\\\]|\\\\.)*)'`)) || [])[1]?.replace(/\\'/g, "'");
const posts = src
  .split(/\n  \{\n/)
  .slice(1)
  .map((b) => '\n' + b)
  .map((b) => ({
    slug: field(b, 'slug'),
    title: field(b, 'title'),
    description: field(b, 'description'),
    category: field(b, 'category'),
    date: field(b, 'date'),
    updated: field(b, 'updated'),
  }))
  .filter((p) => p.slug && p.date && p.date <= today)
  .sort((a, b) => b.date.localeCompare(a.date));

// ---------- pages that were pre-rendered ----------
const skip = new Set(['/error', '/home', '/index7']);
const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) {
      if (dir === out && (name === 'assets' || name === 'media')) continue;
      walk(file);
    } else if (name.endsWith('.html') && name !== '404.html' && name !== 'index.csr.html') {
      const rel = relative(out, file).replace(/\\/g, '/');
      const path = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '');
      if (!skip.has(path)) pages.push(path);
    }
  }
})(out);

let siteUpdated = today;
try { siteUpdated = execSync('git log -1 --format=%cs', { encoding: 'utf8' }).trim() || today; } catch {}

const postDate = Object.fromEntries(posts.map((p) => [`/blog/${p.slug}`, p.updated || p.date]));
const rules = [
  [/^\/$/, '1.0', 'weekly'],
  [/^\/(shopify-development|shopify-scripts-to-functions-migration|shopify-migration|shopify-seo-services|shopify-speed-optimization|shopify-conversion-optimization|shopify-development-uk|shopify-development-usa|shopify-development-kuwait|mobile-app-development|shopify-apps|currency-converter-features|currency-converter-pricing|currency-converter-setup-guide|currency-converter-faq|service|portfolio)$/, '0.9', 'monthly'],
  [/^\/(contact|blog\/)$/, '0.8', 'weekly'],
  [/^\/docs\//, '0.8', 'monthly'],
  [/^\/blog\//, '0.7', 'monthly'],
  [/^\/(about|client-reviews|careers)$/, '0.6', 'monthly'],
  [/./, '0.3', 'yearly'],
];
const order = (p) => rules.findIndex(([re]) => re.test(p));
const first = ['/', '/shopify-development', '/shopify-scripts-to-functions-migration', '/shopify-migration', '/shopify-seo-services', '/shopify-speed-optimization', '/shopify-conversion-optimization', '/shopify-development-uk', '/shopify-development-usa', '/shopify-development-kuwait', '/mobile-app-development', '/shopify-apps', '/currency-converter-features', '/currency-converter-pricing', '/currency-converter-setup-guide', '/currency-converter-faq', '/service', '/portfolio'];
const rank = (p) => (first.includes(p) ? first.indexOf(p) : first.length + order(p));
pages.sort((a, b) => rank(a) - rank(b) || (postDate[b] || '').localeCompare(postDate[a] || '') || a.localeCompare(b));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Images on each page (for Google Images): real content images only, not icons, flags or logos.
const pageFile = (path) => {
  const base = path === '/' ? 'index.html' : path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1) + '.html';
  const alt = path.endsWith('/') ? null : path.slice(1) + '/index.html';
  for (const f of [base, alt]) if (f && existsSync(join(out, f))) return join(out, f);
  return null;
};
const SKIP_IMG = /\/(logo|flags|social|icon|icons|shape|shapes|bg)\/|icon\.|\.svg$/i;
const pageImages = (path) => {
  const file = pageFile(path);
  if (!file) return [];
  const html = readFileSync(file, 'utf8');
  const found = new Map();
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const src = m[0].match(/\ssrc="([^"]+)"/)?.[1];
    if (!src || src.startsWith('data:') || /^https?:/.test(src) || SKIP_IMG.test(src)) continue;
    const url = SITE + '/' + src.replace(/^\.?\//, '');
    const alt = m[0].match(/\salt="([^"]*)"/)?.[1] || '';
    if (!found.has(url)) found.set(url, alt);
  }
  return [...found].slice(0, 20);
};

let imageCount = 0;
const urls = pages.map((path) => {
  const [, priority, freq] = rules.find(([re]) => re.test(path));
  const lastmod = postDate[path] || (path === '/blog/' && posts[0]?.date) || siteUpdated;
  const imgs = pageImages(path);
  imageCount += imgs.length;
  const imageXml = imgs.map(([loc]) => `\n    <image:image><image:loc>${esc(loc)}</image:loc></image:image>`).join('');
  return `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>${imageXml}\n  </url>`;
});
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`);

// ---------- RSS feed ----------
const rfc822 = (d) => new Date(d + 'T06:00:00+05:30').toUTCString();
const items = posts.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE}/blog/${p.slug}</link>
      <guid isPermaLink="true">${SITE}/blog/${p.slug}</guid>
      <description>${esc(p.description)}</description>
      <category>${esc(p.category)}</category>
      <pubDate>${rfc822(p.date)}</pubDate>
    </item>`);
writeFileSync(join(out, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Perfictus Blog – Shopify &amp; E-commerce Guides</title>
    <link>${SITE}/blog/</link>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Shopify development, Shopify SEO, e-commerce growth and mobile app guides from the Perfictus team.</description>
    <language>en</language>
    <lastBuildDate>${posts[0] ? rfc822(posts[0].date) : new Date().toUTCString()}</lastBuildDate>
${items.join('\n')}
  </channel>
</rss>
`);

// ---------- llms.txt ----------
writeFileSync(join(out, 'llms.txt'), `# Perfictus

> Perfictus is a Shopify-first e-commerce growth agency and Shopify Partner. We design, build and grow Shopify and Shopify Plus stores for brands in India, Kuwait, the GCC, the United Kingdom and the United States. Around the store we build iOS and Android apps and offer marketplace setup, SEO, digital marketing, graphic design, video editing and remote developers.

Contact: info@perfictus.com · +91-7708621961 (India) · +965-60360675 (Kuwait) · WhatsApp https://wa.me/917708621961 · ${SITE}/contact

Full text of every service page and guide: ${SITE}/llms-full.txt

## Key facts
- Shopify Partner based in Kanniyakumari, Tamil Nadu, India, with a contact number in Kuwait.
- Serves Kuwait, Saudi Arabia, UAE, Qatar, Bahrain, Oman, India, the UK and the USA.
- Specialties: Shopify and Shopify Plus development, SEO-safe migrations, Shopify SEO, speed (Core Web Vitals), conversion optimisation, Shopify Scripts to Functions migration, Arabic/English GCC stores.
- Every project gets a fixed, written quote after a free 30-minute consultation; free store audits are offered on each service page.

## Services
- [Shopify Development](${SITE}/shopify-development): store setup, custom Shopify themes (Liquid, Online Store 2.0), Shopify Plus, checkout extensibility, Shopify Functions, migrations from WooCommerce/Magento/BigCommerce without losing SEO, custom Shopify apps, Shopify SEO and speed optimisation.
- [Shopify Scripts to Functions Migration](${SITE}/shopify-scripts-to-functions-migration): audit of old Shopify Scripts and rebuilds of discount, delivery and payment customisations, cart validation and bundles as Shopify Functions, tested in a development store.
- [Shopify Migration](${SITE}/shopify-migration): SEO-safe migrations to Shopify from WooCommerce, Magento, BigCommerce, Wix and custom platforms, with URL mapping, 301 redirects and post-launch monitoring.
- [Shopify SEO Services](${SITE}/shopify-seo-services): technical Shopify SEO audits, collection and product page optimisation, structured data, content, AI search optimisation (GEO & AEO for ChatGPT, Gemini, Perplexity and Google AI Overviews), image and video SEO, and Search Console reporting.
- [Shopify Speed Optimization](${SITE}/shopify-speed-optimization): Core Web Vitals (LCP, INP, CLS), app and script clean-up, image and theme code optimisation.
- [Shopify Conversion Rate Optimization](${SITE}/shopify-conversion-optimization): funnel analysis, product page and mobile UX improvements, cart, upsells, checkout and retention emails.
- [Shopify Development in the UK](${SITE}/shopify-development-uk): Shopify and Shopify Plus stores for UK brands with GBP and VAT, Shopify Payments, Klarna and Clearpay, UK delivery and selling to the EU.
- [Shopify Development in the USA](${SITE}/shopify-development-usa): Shopify and Shopify Plus stores for US brands with Shop Pay, sales tax, US shipping, B2B and wholesale.
- [Shopify Development in Kuwait & GCC](${SITE}/shopify-development-kuwait): Arabic and English Shopify stores with KNET, MyFatoorah and Tap payments, local delivery and Shopify Markets for the GCC.
- [Mobile App Development](${SITE}/mobile-app-development): cross-platform iOS and Android apps, Shopify-connected shopping apps, grocery and delivery apps, payment gateways (MyFatoorah, KNET, Apple Pay, Google Pay), App Store and Google Play publishing.
- [All services](${SITE}/service): also SEO, digital marketing, marketplace and aggregator setup, remote developers, graphic design and video editing.

## Shopify apps
- [Perfect Currency Converter](${SITE}/shopify-apps): Shopify app that detects each shopper's country and shows prices in their own currency through Shopify Markets, with a flag switcher, custom prices per country and currency analytics. Shopify App Store: https://apps.shopify.com/geo-currency-converter Formerly called Perfect Geo Currency. Free Basic plan (up to 3 currencies); Elite $9.99/month or $95/year with a 7-day free trial.
  - [Features](${SITE}/currency-converter-features): every feature and the plan it needs.
  - [Pricing](${SITE}/currency-converter-pricing): the free Basic plan and Elite.
  - [Setup guide](${SITE}/currency-converter-setup-guide): add a currency switcher to Shopify step by step.
  - [FAQ](${SITE}/currency-converter-faq): paying in local currency, Shopify Payments, Shopify Markets, exchange rates, themes and speed.
  - [Documentation](${SITE}/docs/currency-converter/): step-by-step help for every page and setting in the app, from the quick start guide to troubleshooting.
  - [Changelog](${SITE}/currency-converter-changelog) · [Privacy policy](${SITE}/currency-converter-privacy-policy)
  - Demo video: https://www.youtube.com/watch?v=IzJxiGLEjY4

## Company
- [Portfolio](${SITE}/portfolio): Shopify stores (Tingle Tots – India, Boba Tea – UK, The Mom Chic – USA) and the Yamama Asian Mart app (Kuwait).
- [Client reviews](${SITE}/client-reviews): rated 5.0 on Google.
- [About](${SITE}/about) · [Careers](${SITE}/careers) · [Contact](${SITE}/contact)

## Blog
${posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.description}`).join('\n')}
`);

console.log(`SEO files: sitemap.xml (${pages.length} URLs, ${imageCount} images), feed.xml (${posts.length} posts), llms.txt`);
