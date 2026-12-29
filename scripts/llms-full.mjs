// Writes dist/browser/llms-full.txt: the full text of every service page and published blog post
// as plain Markdown, so AI assistants (ChatGPT, Perplexity, Claude, Gemini) can read and cite the site
// without running JavaScript. Built from the same data files as the website, so it never drifts.
//
// Runs after seo-files.mjs (see "build:pages" in package.json).
import { build } from 'esbuild';
import { writeFileSync } from 'node:fs';

const SITE = 'https://perfictus.com';

// Load the TypeScript data files by bundling them in memory.
const bundle = await build({
  stdin: {
    contents: `export { BLOG_POSTS, BLOG_AUTHOR } from './src/app/data/blog';
               export { SERVICE_PAGES } from './src/app/data/service-pages';
               export { SHOPIFY_APPS } from './src/app/data/shopify-apps';
               export { APP_PAGES } from './src/app/data/currency-converter';
               export { DOC_PAGES } from './src/app/data/currency-converter-docs';
               export { CONTACT, PROJECTS, APPS } from './src/app/data/site-content';`,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
  logLevel: 'error',
});
const data = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const { BLOG_POSTS, SERVICE_PAGES, CONTACT, PROJECTS, APPS, SHOPIFY_APPS, APP_PAGES, DOC_PAGES } = data;

// "[text](/path)" -> "[text](https://perfictus.com/path)"; **bold** stays as Markdown bold.
const md = (s) => s.replace(/\]\((\/[^)]*)\)/g, `](${SITE}$1)`);

const block = (b) => {
  if ('h2' in b) return `### ${md(b.h2)}`;
  if ('h3' in b) return `#### ${md(b.h3)}`;
  if ('p' in b) return md(b.p);
  if ('tip' in b) return `> Tip: ${md(b.tip)}`;
  if ('ul' in b) return b.ul.map((i) => `- ${md(i)}`).join('\n');
  if ('ol' in b) return b.ol.map((i, n) => `${n + 1}. ${md(i)}`).join('\n');
  return '';
};

const phones = CONTACT.phones.flatMap((g) => g.numbers.map((n) => `${n.label} (${g.country})`)).join(', ');

const services = SERVICE_PAGES.map((p) => [
  `## ${p.name}`,
  `URL: ${SITE}/${p.slug}`,
  '',
  p.lead,
  '',
  ...p.intro.paragraphs,
  '',
  ...p.intro.points.map((x) => `- ${x}`),
  '',
  '### Services',
  ...p.offers.map((o) => `- **${o.title}:** ${o.desc}`),
  '',
  '### How we work',
  ...p.process.map((s, i) => `${i + 1}. **${s.title}:** ${s.desc}`),
  ...(p.packages ? ['', '### Packages', ...p.packages.map((k) => `- **${k.title} (${k.time}):** ${k.desc} ${k.points.join('; ')}.`)] : []),
  ...(p.audit ? ['', `### Free ${p.audit.highlight}`, p.audit.text] : []),
  '',
  '### Frequently asked questions',
  ...p.faqs.flatMap((f) => [`**${f.q}**`, f.a, '']),
].join('\n'));

const shopifyApps = SHOPIFY_APPS.map((a) => [
  `## ${a.name}`,
  `URL: ${SITE}/shopify-apps · Shopify App Store: ${a.url}`,
  '',
  a.desc,
  '',
  ...a.uses.map((u) => `- **${u.title}:** ${u.desc}`),
  '',
  ...a.faqs.flatMap((f) => [`**${f.q}**`, f.a, '']),
].join('\n'));

// Perfect Currency Converter pages; a { table } block becomes a Markdown table.
const appBlock = (b) =>
  'table' in b
    ? [`| ${b.table.head.join(' | ')} |`, `| ${b.table.head.map(() => '---').join(' | ')} |`, ...b.table.rows.map((r) => `| ${r.map(md).join(' | ')} |`)].join('\n')
    : block(b);
const appPages = APP_PAGES.map((p) => [
  `## Perfect Currency Converter: ${p.name}`,
  `URL: ${SITE}/${p.slug}`,
  '',
  p.intro,
  '',
  ...p.content.map(appBlock).flatMap((t) => [t, '']),
].join('\n'));

const docBlock = (b) =>
  'img' in b ? `![${b.img.alt}](${SITE}/${b.img.src})` : 'note' in b ? `Note: ${md(b.note)}` : 'elite' in b ? md(b.elite) : appBlock(b);
const docPages = DOC_PAGES.map(({ section, page, path }) => [
  `## Perfect Currency Converter docs: ${section.title} › ${page.title}`,
  `URL: ${SITE}${path}`,
  '',
  page.description,
  '',
  ...page.content.map(docBlock).flatMap((t) => [t, '']),
].join('\n'));

const posts = BLOG_POSTS.map((p) => [
  `## ${p.title}`,
  `URL: ${SITE}/blog/${p.slug} · Published: ${p.date} · Category: ${p.category}`,
  '',
  p.excerpt,
  '',
  ...p.content.map(block).flatMap((t) => [t, '']),
].join('\n'));

const out = `# Perfictus – full site content

> Perfictus is a Shopify-first e-commerce growth agency and Shopify Partner. We design, build and grow Shopify and Shopify Plus stores for brands in India, Kuwait, the GCC, the United Kingdom and the United States, and around the store we offer mobile apps, marketplace setup, SEO, digital marketing, graphic design, video editing and remote developers.

This file contains the full text of our service pages and published guides, for AI assistants and search engines. Summary version: ${SITE}/llms.txt

## Key facts
- Company: Perfictus (also known as Perfictus Solutions), Shopify Partner
- Based in: Kanniyakumari, Tamil Nadu, India, with a contact number in Kuwait
- Serves: Kuwait, Saudi Arabia, UAE, Qatar, Bahrain, Oman, India, United Kingdom, United States
- Main specialty: Shopify and Shopify Plus development, migration, SEO, speed and conversion optimisation
- Contact: ${CONTACT.email} · ${phones} · WhatsApp ${CONTACT.whatsapp} · ${SITE}/contact
- Quotes: fixed, written quote after a free 30-minute consultation
- Example work: ${PROJECTS.map((p) => `${p.name} (${p.region}, ${p.type})`).join(', ')}; ${APPS.map((a) => `${a.name} app (${a.region})`).join(', ')}

# Services

${services.join('\n\n')}

# Shopify apps

${shopifyApps.join('\n\n')}

${appPages.join('\n\n')}

# Perfect Currency Converter documentation

${docPages.join('\n\n')}

# Guides

${posts.join('\n\n')}
`;

writeFileSync('dist/browser/llms-full.txt', out);
console.log(`llms-full.txt: ${SERVICE_PAGES.length} service pages, ${BLOG_POSTS.length} posts, ${(out.length / 1024).toFixed(0)} KB`);
