// Content for the dedicated service pages (/shopify-development, /mobile-app-development).
// These pages are not in the menus; they are listed in the sitemap and structured data
// so Google can show them as sitelinks under "Perfictus".

export interface ServicePage {
  slug: string;              // URL path without the leading slash
  name: string;              // service name (breadcrumb, schema)
  eyebrow: string;
  title: string;             // H1 first part
  highlight: string;         // H1 gradient part
  lead: string;
  intro: { title: string; highlight: string; paragraphs: string[]; points: string[] };
  offers: { icon: string; title: string; desc: string; link?: string }[];
  process: { title: string; desc: string }[];
  work: 'projects' | 'apps';
  faqs: { q: string; a: string }[];
  // optional "Ways to work with us" packages (timelines, not prices: every quote is fixed and written)
  packages?: { title: string; time: string; desc: string; points: string[]; featured?: boolean }[];
  // optional free-audit call to action shown before the FAQ
  audit?: { title: string; highlight: string; text: string; points: string[]; button: string };
  // Optional section for founders starting a brand-new store
  launch?: { eyebrow: string; title: string; highlight: string; text: string; items: { icon: string; title: string; desc: string }[]; guide: { title: string; link: string }; button: string };
  // optional links to guides on the blog
  guides?: { title: string; link: string }[];
  // countries for the Service schema (defaults to every market we serve)
  areaServed?: string[];
}

// Regional Shopify pages, linked as a small row on /shopify-development and on each other
// (they are not in the menus).
export const SHOPIFY_REGIONS: { label: string; flag: string; link: string }[] = [
  { label: 'United Kingdom', flag: 'assets/img/flags/uk.svg', link: '/shopify-development-uk' },
  { label: 'United States', flag: 'assets/img/flags/usa.svg', link: '/shopify-development-usa' },
  { label: 'Kuwait & GCC', flag: 'assets/img/flags/kuwait.svg', link: '/shopify-development-kuwait' },
];

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'shopify-development',
    name: 'Shopify Development',
    eyebrow: 'Shopify Partner',
    title: 'Shopify',
    highlight: 'Development Agency',
    lead: 'High-converting Shopify and Shopify Plus stores, custom themes, apps and migrations for brands in Kuwait, the GCC, India, the UK and the USA. Fixed written quote within 24 hours.',
    intro: {
      title: 'Shopify Stores Built to',
      highlight: 'Sell More',
      paragraphs: [
        'Perfictus is a Shopify Partner agency. We design, build and grow Shopify stores that load fast, rank in Google and turn visitors into customers.',
        'Whether you are launching your first store, moving from WooCommerce, Magento or another platform, or scaling on Shopify Plus, one team handles design, development, SEO and launch.',
        'Starting a new ecommerce business? We set up your Shopify store from scratch, from the theme and products to payments, shipping and your domain, so you can launch in weeks and focus on selling.',
      ],
      points: [
        'Custom Shopify themes on Online Store 2.0',
        'Shopify Plus, checkout and B2B setup',
        'Migrations without losing SEO',
        'Speed, Core Web Vitals and Shopify SEO',
      ],
    },
    offers: [
      { icon: 'fa-brands fa-shopify', title: 'Shopify Store Setup', desc: 'Complete store setup for new businesses: theme, products, collections, payments, shipping, taxes, domains and apps, ready to sell from day one.', link: '/blog/how-to-start-a-shopify-store' },
      { icon: 'fa-solid fa-palette', title: 'Custom Theme Development', desc: 'Pixel-perfect custom themes in Liquid with Online Store 2.0 sections and blocks, so your team can edit every page without code.' },
      { icon: 'fa-solid fa-crown', title: 'Shopify Plus & Functions', desc: 'Checkout extensibility, Shopify Scripts to Shopify Functions migration, B2B, multiple markets and Shopify Flow automation for high-volume brands.', link: '/shopify-scripts-to-functions-migration' },
      { icon: 'fa-solid fa-right-left', title: 'Shopify Migration', desc: 'Move from WooCommerce, Magento, BigCommerce, Wix or custom platforms with products, customers, orders and 301 redirects intact.', link: '/shopify-migration' },
      { icon: 'fa-solid fa-puzzle-piece', title: 'Custom Shopify Apps', desc: 'Private and public Shopify apps, Admin and Storefront GraphQL API integrations, ERP, 3PL and marketplace connections.', link: '/blog/custom-shopify-app-development' },
      { icon: 'fa-solid fa-gauge-high', title: 'Shopify SEO & Speed', desc: 'Technical Shopify SEO, structured data, Core Web Vitals and conversion rate optimisation to grow organic revenue.', link: '/shopify-seo-services' },
    ],
    process: [
      { title: 'Discover', desc: 'We learn your products, customers and goals, then plan the store structure, features and apps.' },
      { title: 'Design', desc: 'Mobile-first designs focused on trust, product discovery and a smooth path to checkout.' },
      { title: 'Develop', desc: 'Clean Liquid code, fast pages, integrations and full testing across devices and markets.' },
      { title: 'Launch & Grow', desc: 'Go live with SEO and analytics in place, then keep improving with data, CRO and marketing.' },
    ],
    work: 'projects',
    launch: {
      eyebrow: 'Starting a New Business?',
      title: 'Launch Your New',
      highlight: 'Shopify Store',
      text: 'Have a product idea or a new brand but no store yet? We set up everything for you and hand over a store that is ready to take orders, with training so you can run it yourself. Founders in any country are welcome.',
      items: [
        { icon: 'fa-solid fa-lightbulb', title: 'Plan', desc: 'A free call to plan your store: what you sell, where you sell, which Shopify plan, payments and apps you need.' },
        { icon: 'fa-solid fa-palette', title: 'Brand & Design', desc: 'A theme customised to your brand, with a home page, product pages, About and Contact pages that build trust.' },
        { icon: 'fa-solid fa-box-open', title: 'Products & Payments', desc: 'Products, photos, collections, payment gateways, shipping rates, taxes and store policies set up correctly.' },
        { icon: 'fa-solid fa-rocket', title: 'Launch & Training', desc: 'Domain connected, SEO basics, Google Analytics, test orders and a training video before you go live.' },
      ],
      guide: { title: 'Read our guide: how to start a Shopify store', link: '/blog/how-to-start-a-shopify-store' },
      button: 'Get a Free Launch Plan',
    },
    faqs: [
      { q: 'Can you set up a new Shopify store for a new business?', a: 'Yes. We set up new Shopify stores from scratch for founders and new brands in any country: theme, products, payments, shipping, taxes, domain, apps and SEO basics, with training before launch.' },
      { q: 'Do I need a registered business before starting a Shopify store?', a: 'It depends on your country and payment provider. Many payment gateways ask for business or identity details before paying out. We check the requirements for your country during the free planning call.' },
      { q: 'How long does it take to build a Shopify store?', a: 'A store using a customised theme usually takes 2–4 weeks. A fully custom design with integrations or a migration usually takes 4–8 weeks, depending on the number of products and features.' },
      { q: 'Can you migrate my existing store to Shopify without losing SEO?', a: 'Yes. We move products, customers and orders, keep your URL structure where possible, add 301 redirects for every changed URL and check rankings after launch.' },
      { q: 'Can you build a custom Shopify app for my store?', a: 'Yes. We build custom Shopify apps for one store and public apps for the Shopify App Store, including ERP, 3PL and marketplace integrations, admin tools, Shopify Functions and checkout extensions. Our own app, Perfect Currency Converter, is live on the Shopify App Store.' },
      { q: 'Do you work with Shopify Plus?', a: 'Yes. We build and support Shopify Plus stores, including checkout extensibility, Shopify Functions, B2B, Shopify Markets and Shopify Flow automation.' },
      { q: 'Do you build Shopify stores for Kuwait and the GCC?', a: 'Yes. We set up Arabic and English storefronts, local currencies, GCC payment gateways and shipping, as well as stores for India, the UK and the USA.' },
      { q: 'How much does a Shopify store cost?', a: 'It depends on the design, number of products, apps and integrations. After a free 30-minute call we send a fixed, written quote within 24 hours, with no hidden costs and no hourly billing surprises.' },
    ],
    packages: [
      {
        title: 'Launch',
        time: '2–4 weeks',
        desc: 'A new Shopify store, ready to sell.',
        points: ['Premium theme customised to your brand', 'Products, collections, payments and shipping', 'SEO basics, Google Analytics and Search Console', 'Training video for your team'],
      },
      {
        title: 'Migrate',
        time: '3–6 weeks',
        desc: 'Move to Shopify without losing rankings or data.',
        points: ['From WooCommerce, Magento, BigCommerce, Wix or custom', 'Products, customers and order history', '301 redirects for every changed URL', 'Ranking and traffic checks after launch'],
        featured: true,
      },
      {
        title: 'Grow',
        time: 'Monthly',
        desc: 'Ongoing development for stores that are already live.',
        points: ['Speed and Core Web Vitals fixes', 'Shopify Functions, apps and integrations', 'Conversion rate improvements', 'Priority support on WhatsApp'],
      },
    ],
    audit: {
      title: 'Get a Free',
      highlight: 'Shopify Store Audit',
      text: 'Send us your store link. Within 48 hours we reply with a short, honest list of what is slowing your store down, hurting your Google rankings or losing sales, and how to fix it. No obligation.',
      points: ['Speed and Core Web Vitals', 'SEO and indexing issues', 'Checkout, discounts and apps', 'Mobile shopping experience'],
      button: 'Request My Free Audit',
    },
    guides: [
      { title: 'How to start a Shopify store', link: '/blog/how-to-start-a-shopify-store' },
      { title: 'How much does a Shopify store cost?', link: '/blog/shopify-store-development-cost' },
      { title: 'Custom Shopify app development guide', link: '/blog/custom-shopify-app-development' },
      { title: 'Migrate to Shopify without losing SEO', link: '/blog/migrate-to-shopify-without-losing-seo' },
      { title: 'Shopify speed and Core Web Vitals', link: '/blog/shopify-speed-optimization-core-web-vitals' },
      { title: 'Launching a Shopify store in Kuwait and the GCC', link: '/blog/launch-shopify-store-kuwait-gcc' },
    ],
  },
  {
    slug: 'shopify-scripts-to-functions-migration',
    name: 'Shopify Scripts to Functions Migration',
    eyebrow: 'Shopify Plus',
    title: 'Shopify Scripts to',
    highlight: 'Functions Migration',
    lead: 'Shopify Scripts stopped running on June 30, 2026. We rebuild your discounts, shipping rules and payment rules with Shopify Functions, tested before they go live.',
    intro: {
      title: 'Lost Discounts or Shipping Rules',
      highlight: 'Since July?',
      paragraphs: [
        'Shopify Plus stores used Scripts for tiered discounts, buy X get Y deals, wholesale pricing, hiding shipping methods and controlling payment options. When Scripts were switched off on June 30, 2026, any logic that was not rebuilt simply stopped working, often without an error message.',
        'Perfictus audits what your Scripts used to do, replaces what an existing app can handle, and builds custom Shopify Functions for everything unique to your business. Every rule is tested in a development store before it reaches your customers.',
      ],
      points: [
        'Free check of your old Scripts and current checkout',
        'Discount, delivery and payment Functions',
        'Cart validation and bundles (cart transform)',
        'Tested in a development store before launch',
      ],
    },
    offers: [
      { icon: 'fa-solid fa-magnifying-glass', title: 'Scripts Audit', desc: 'We list every Script your store ran, explain in plain words what each one did, and check which rules are now missing at checkout.' },
      { icon: 'fa-solid fa-tags', title: 'Discount Functions', desc: 'Tiered discounts, buy X get Y, bundles, free gifts, customer-tag and VIP pricing rebuilt as fast, reliable Shopify Functions.' },
      { icon: 'fa-solid fa-truck', title: 'Delivery Customisation', desc: 'Hide, rename or reorder shipping methods by product, cart value, customer or address, just like your old shipping Scripts.' },
      { icon: 'fa-solid fa-credit-card', title: 'Payment Customisation', desc: 'Hide cash on delivery for high-value orders, reorder gateways or show payment methods only to certain customers or markets.' },
      { icon: 'fa-solid fa-shield-halved', title: 'Cart & Checkout Validation', desc: 'Order limits, minimum quantities, B2B rules and address checks that stop invalid orders before payment.' },
      { icon: 'fa-solid fa-flask', title: 'Testing & Monitoring', desc: 'Every Function is tested with real products and customer scenarios, then monitored after launch for discount usage and conversion.' },
    ],
    process: [
      { title: 'Audit', desc: 'We review your old Scripts (or describe them with you) and test your current checkout for missing rules.' },
      { title: 'Plan', desc: 'For each rule we choose an existing app or a custom Function, and send a fixed written quote.' },
      { title: 'Build & Test', desc: 'We build the Functions in a custom app and test every scenario in a development store.' },
      { title: 'Launch & Monitor', desc: 'We go live, compare discount usage and conversion with before, and fix anything quickly.' },
    ],
    work: 'projects',
    faqs: [
      { q: 'My Scripts stopped working. Can you restore the same behaviour?', a: 'Almost always, yes. Discounts, shipping rules and payment rules that ran as Scripts can be rebuilt with Shopify Functions or an existing Functions-based app. We first confirm exactly what each Script did, then rebuild it.' },
      { q: 'I no longer have my old Script code. Can you still help?', a: 'Yes. We work from how your checkout used to behave: your discount rules, shipping options and payment options. Old screenshots, emails to customers or your team\'s memory are usually enough.' },
      { q: 'How long does a Scripts to Functions migration take?', a: 'Simple discount rules can often be replaced with an app in a day or two. Custom, business-specific logic usually takes 1–3 weeks to build and test properly.' },
      { q: 'Do I need Shopify Plus for Shopify Functions?', a: 'Any store can use public apps built with Functions. Custom apps containing Functions made just for your store are generally a Shopify Plus feature. We will tell you which route fits your plan.' },
      { q: 'Do Shopify Functions slow down checkout?', a: 'No. Functions run on Shopify\'s own infrastructure with strict performance limits, so they are generally faster and more reliable than Scripts, even during Black Friday traffic.' },
    ],
    audit: {
      title: 'Free',
      highlight: 'Scripts Check',
      text: 'Tell us your store URL and what your Scripts used to do. Within 48 hours we reply with which rules are missing, which can be fixed with an app, and what needs a custom Function, with a fixed price.',
      points: ['Missing discounts and promotions', 'Shipping and payment rules', 'App or custom Function for each rule', 'Fixed written quote'],
      button: 'Request My Free Scripts Check',
    },
    guides: [
      { title: 'Shopify Scripts have ended: how to move to Shopify Functions', link: '/blog/shopify-scripts-to-shopify-functions' },
      { title: 'Shopify vs Shopify Plus in 2026', link: '/blog/shopify-vs-shopify-plus-2026' },
      { title: 'Black Friday & Cyber Monday 2026 Shopify checklist', link: '/blog/black-friday-cyber-monday-2026-shopify-checklist' },
    ],
  },
  {
    slug: 'shopify-migration',
    name: 'Shopify Migration',
    eyebrow: 'Shopify Migration',
    title: 'Migrate to Shopify',
    highlight: 'Without Losing SEO',
    lead: 'Move from WooCommerce, Magento, BigCommerce, Wix or a custom platform to Shopify with your products, customers, orders and Google rankings intact.',
    intro: {
      title: 'Switch Platforms,',
      highlight: 'Keep Your Traffic',
      paragraphs: [
        'A platform move is the riskiest moment for an online store. Lost URLs, missing redirects and broken product data can wipe out years of Google rankings overnight.',
        'Perfictus plans every migration around your traffic: we map every old URL, move your data, set up 301 redirects, and watch your rankings and sales after launch so problems are fixed in days, not months.',
        'Every project is a full Shopify SEO migration, not just a data copy: we benchmark your rankings first, keep your titles, descriptions and content, and check Search Console until traffic has settled.',
      ],
      points: [
        'Products, variants, images and collections',
        'Customers and order history',
        'A 301 redirect for every changed URL',
        'Ranking and traffic checks after launch',
      ],
    },
    offers: [
      { icon: 'fa-brands fa-wordpress', title: 'WooCommerce to Shopify', desc: 'Products, variations, customers, orders, reviews and blog posts moved from WordPress and WooCommerce to Shopify.' },
      { icon: 'fa-solid fa-cubes', title: 'Magento to Shopify', desc: 'Complex catalogues, customer groups and multi-store setups moved from Magento (Adobe Commerce) to Shopify or Shopify Plus.' },
      { icon: 'fa-solid fa-store', title: 'BigCommerce, Wix & Custom', desc: 'Migrations from BigCommerce, Wix, Squarespace, OpenCart, PrestaShop and custom-built stores.' },
      { icon: 'fa-solid fa-route', title: 'SEO-Safe URL Mapping', desc: 'Every old product, category, page and blog URL mapped to its new Shopify address with 301 redirects, titles and meta descriptions kept.' },
      { icon: 'fa-solid fa-palette', title: 'Design & Theme', desc: 'Keep your current look or upgrade to a faster, conversion-focused Shopify theme during the move.' },
      { icon: 'fa-solid fa-chart-line', title: 'Launch Monitoring', desc: 'Search Console, analytics and crawl checks after go-live, so any lost page or ranking drop is found and fixed quickly.' },
    ],
    process: [
      { title: 'Audit', desc: 'We crawl your current store, list every URL that earns traffic and note apps, integrations and custom features.' },
      { title: 'Plan', desc: 'Data mapping, redirect map, theme choice and launch date, with a fixed written quote.' },
      { title: 'Migrate & Test', desc: 'We move your data to a new Shopify store and test products, checkout, emails and redirects before launch.' },
      { title: 'Launch & Monitor', desc: 'We switch your domain with minimal downtime, then watch rankings, traffic and sales for the following weeks.' },
    ],
    work: 'projects',
    faqs: [
      { q: 'Will I lose my Google rankings when I move to Shopify?', a: 'Not if the migration is planned properly. The main causes of ranking drops are missing redirects, changed content and lost meta data. We map every URL, add 301 redirects, keep your titles and descriptions, and monitor Search Console after launch.' },
      { q: 'Can you move my customers and order history?', a: 'Yes. We migrate customers, order history, products, variants, images, collections, reviews and blog posts. Customer passwords cannot be moved on any platform, so we set up a simple account activation email.' },
      { q: 'How long does a Shopify migration take?', a: 'Most migrations take 3–6 weeks, depending on the number of products, custom features and integrations. Your current store keeps running until the switch.' },
      { q: 'Will my store be offline during the move?', a: 'No. We build and test the new Shopify store in the background and switch the domain at a quiet time, usually with no noticeable downtime.' },
      { q: 'Who can migrate my website to Shopify without losing SEO?', a: 'A Shopify Partner with migration and SEO experience. Perfictus is a Shopify Partner that handles the full SEO migration: benchmark, URL mapping, 301 redirects, titles and meta descriptions, launch checks and Search Console monitoring.' },
      { q: 'Do you do a Shopify SEO migration audit before the move?', a: 'Yes. Every migration starts with an audit of the URLs and pages that earn your traffic and links, so nothing important is lost. You can request a free migration plan with your SEO risks, timeline and fixed price.' },
    ],
    audit: {
      title: 'Free',
      highlight: 'Migration Plan',
      text: 'Send us your current store link. Within 48 hours we reply with what needs to move, the main SEO risks for your store, a timeline and a fixed price. No obligation.',
      points: ['Pages and URLs that earn traffic', 'Data and apps to move', 'SEO risks and redirects', 'Timeline and fixed quote'],
      button: 'Request My Free Migration Plan',
    },
    guides: [
      { title: 'How to migrate to Shopify without losing SEO', link: '/blog/migrate-to-shopify-without-losing-seo' },
      { title: 'WooCommerce to Shopify migration: step by step', link: '/blog/woocommerce-to-shopify-migration-guide' },
      { title: 'How much does a Shopify store cost?', link: '/blog/shopify-store-development-cost' },
      { title: 'Shopify vs Shopify Plus in 2026', link: '/blog/shopify-vs-shopify-plus-2026' },
    ],
  },
  {
    slug: 'shopify-seo-services',
    name: 'Shopify SEO Services',
    eyebrow: 'Shopify SEO',
    title: 'Shopify SEO',
    highlight: 'Services',
    lead: 'Technical Shopify SEO, content, structured data and AI search optimisation that help your products rank in Google and get recommended by ChatGPT, Gemini and Perplexity.',
    intro: {
      title: 'Get Found by Customers',
      highlight: 'Ready to Buy',
      paragraphs: [
        'Most Shopify stores leave easy wins on the table: duplicate product URLs, thin collection pages, missing structured data and slow templates that Google struggles to crawl.',
        'Perfictus fixes the technical foundations first, then builds the collection and content pages that match what your customers search for, and reports progress from Google Search Console so you can see what is working.',
      ],
      points: [
        'Technical Shopify SEO audit and fixes',
        'Collection and product page optimisation',
        'Structured data for rich results',
        'AI search optimisation (GEO & AEO)',
        'Monthly Search Console reporting',
      ],
    },
    offers: [
      { icon: 'fa-solid fa-magnifying-glass-chart', title: 'Technical SEO Audit', desc: 'Crawl, indexing, duplicate URLs, canonical tags, sitemaps, redirects and page speed reviewed and fixed.' },
      { icon: 'fa-solid fa-layer-group', title: 'Collection Page SEO', desc: 'Collections structured around real search terms, with helpful copy, internal links and filters that do not create duplicate pages.' },
      { icon: 'fa-solid fa-tag', title: 'Product Page SEO', desc: 'Titles, descriptions, image alt text and product content written for both shoppers and Google.' },
      { icon: 'fa-solid fa-code', title: 'Structured Data', desc: 'Product, review, breadcrumb, FAQ and organisation schema so your listings can show prices, ratings and more in Google.' },
      { icon: 'fa-solid fa-pen-nib', title: 'Content & Blog', desc: 'Buying guides and articles that answer customer questions and link to the products that solve them.' },
      { icon: 'fa-solid fa-earth-asia', title: 'International & Local SEO', desc: 'Shopify Markets, hreflang, Arabic and English content and Google Business Profile for local visibility.' },
      { icon: 'fa-solid fa-robot', title: 'AI Search Optimisation (GEO)', desc: 'Help ChatGPT, Gemini, Perplexity and Google AI Overviews understand and recommend your store: AI crawler access, llms.txt, clear product facts and brand mentions.' },
      { icon: 'fa-solid fa-comment-dots', title: 'Answer Engine Optimisation (AEO)', desc: 'Question-and-answer content and FAQ schema written so your store is the answer in featured snippets, voice search and AI answers.' },
      { icon: 'fa-solid fa-photo-film', title: 'Image & Video SEO', desc: 'Image alt text, file names, image sitemaps and video schema so your products appear in Google Images, Shopping and video results.' },
    ],
    process: [
      { title: 'Audit', desc: 'We review your store in Search Console and with a full crawl, and list the issues holding rankings back.' },
      { title: 'Fix', desc: 'We fix technical issues in your theme and settings, starting with the ones that affect the most pages.' },
      { title: 'Grow', desc: 'We optimise collections and products and publish content around the searches your customers make.' },
      { title: 'Report', desc: 'Monthly reports on clicks, impressions, rankings and revenue from organic search.' },
    ],
    work: 'projects',
    faqs: [
      { q: 'Can you help my Shopify store appear in ChatGPT and Google AI answers?', a: 'Yes. Alongside classic SEO we make sure AI crawlers can read your store, add structured data and an llms.txt file, write clear question-and-answer content and build mentions on trusted sites, which is what AI assistants use when they recommend stores.' },
      { q: 'How long does Shopify SEO take to show results?', a: 'Technical fixes can show results within weeks, once Google recrawls your pages. Content and ranking growth usually builds over 3–6 months. We report progress every month so you can see what is moving.' },
      { q: 'Is Shopify good for SEO?', a: 'Yes. Shopify handles hosting, HTTPS, sitemaps and mobile pages well. Most problems come from theme code, apps, duplicate URLs and thin collection pages, and those can be fixed.' },
      { q: 'Do you guarantee first-page rankings?', a: 'No honest agency can guarantee rankings, because Google decides them. We guarantee clear work, monthly reporting from Search Console, and fixes based on what the data shows.' },
      { q: 'Can you do SEO for Arabic and English stores?', a: 'Yes. We set up Shopify Markets and translations so Arabic and English pages are indexed correctly, which is important for stores in Kuwait and the GCC.' },
    ],
    audit: {
      title: 'Free',
      highlight: 'Shopify SEO Audit',
      text: 'Send us your store link. Within 48 hours we reply with the top SEO issues holding your store back and the quickest fixes. No obligation.',
      points: ['Indexing and duplicate pages', 'Collection and product pages', 'Structured data', 'Speed issues affecting SEO'],
      button: 'Request My Free SEO Audit',
    },
    guides: [
      { title: 'The Shopify SEO guide for 2026', link: '/blog/shopify-seo-guide-2026' },
      { title: 'Shopify speed and Core Web Vitals', link: '/blog/shopify-speed-optimization-core-web-vitals' },
      { title: 'Migrate to Shopify without losing SEO', link: '/blog/migrate-to-shopify-without-losing-seo' },
    ],
  },
  {
    slug: 'shopify-speed-optimization',
    name: 'Shopify Speed Optimization',
    eyebrow: 'Core Web Vitals',
    title: 'Shopify Speed',
    highlight: 'Optimization',
    lead: 'Make your Shopify store load faster on mobile, pass Core Web Vitals and stop losing shoppers who leave before the page appears.',
    intro: {
      title: 'Faster Stores',
      highlight: 'Sell More',
      paragraphs: [
        'Shoppers leave slow stores, and Google uses page experience as a ranking signal. On Shopify, speed problems usually come from heavy themes, too many apps, unoptimised images and third-party scripts.',
        'Perfictus measures your store with real-user data, finds what is actually slowing it down, and fixes it in your theme code, without breaking the features your business depends on.',
      ],
      points: [
        'Core Web Vitals: LCP, INP and CLS',
        'App and script clean-up',
        'Image, font and theme code optimisation',
        'Before and after report',
      ],
    },
    offers: [
      { icon: 'fa-solid fa-gauge-high', title: 'Speed Audit', desc: 'Lab tests and real-user Core Web Vitals data reviewed page by page, with every slow element listed and explained.' },
      { icon: 'fa-solid fa-puzzle-piece', title: 'App Clean-Up', desc: 'Unused app code removed, heavy apps replaced or loaded only where needed, and leftover scripts from uninstalled apps cleaned out.' },
      { icon: 'fa-solid fa-image', title: 'Image & Media', desc: 'Responsive images, modern formats, correct sizing and lazy loading so pages appear quickly on mobile networks.' },
      { icon: 'fa-solid fa-code', title: 'Theme Code', desc: 'Liquid, CSS and JavaScript optimised: render-blocking resources removed and critical content loaded first.' },
      { icon: 'fa-solid fa-arrows-to-dot', title: 'Layout Stability', desc: 'Fixes for content that jumps while loading (CLS), which frustrates shoppers and hurts your Core Web Vitals.' },
      { icon: 'fa-solid fa-chart-simple', title: 'Monitoring', desc: 'Core Web Vitals tracked after the work, so new apps or theme changes do not slow the store down again.' },
    ],
    process: [
      { title: 'Measure', desc: 'We record your current speed on key templates: home, collection, product and cart.' },
      { title: 'Diagnose', desc: 'We find the specific apps, scripts, images and code causing delays.' },
      { title: 'Optimise', desc: 'We fix issues on a copy of your theme and test that every feature still works.' },
      { title: 'Report', desc: 'We publish the faster theme and send a before and after report.' },
    ],
    work: 'projects',
    faqs: [
      { q: 'Why is my Shopify store slow?', a: 'The most common causes are too many apps, large images, heavy theme features such as sliders and videos, and third-party scripts for chat, reviews or tracking. An audit shows which ones affect your store.' },
      { q: 'Will speed optimisation break my apps or design?', a: 'No. We work on a copy of your theme, test every page and feature, and only publish once everything works. Your current theme stays as a backup.' },
      { q: 'Can you guarantee a 100 PageSpeed score?', a: 'We do not promise a specific score, because apps and content you need can limit it. We focus on real-user Core Web Vitals and loading speed, which matter for both shoppers and Google, and show you the before and after results.' },
      { q: 'How long does Shopify speed optimisation take?', a: 'Most stores take 1–2 weeks, depending on the theme, the number of apps and how much custom code there is.' },
    ],
    audit: {
      title: 'Free',
      highlight: 'Speed Audit',
      text: 'Send us your store link. Within 48 hours we reply with what is slowing your store down, which fixes will make the biggest difference, and a fixed price. No obligation.',
      points: ['Core Web Vitals check', 'Slow apps and scripts', 'Image and theme issues', 'Fixed written quote'],
      button: 'Request My Free Speed Audit',
    },
    guides: [
      { title: 'Shopify speed optimization and Core Web Vitals', link: '/blog/shopify-speed-optimization-core-web-vitals' },
      { title: 'The Shopify SEO guide for 2026', link: '/blog/shopify-seo-guide-2026' },
      { title: 'Shopify Horizon theme blocks guide', link: '/blog/shopify-horizon-theme-blocks-guide' },
    ],
  },
  {
    slug: 'shopify-conversion-optimization',
    name: 'Shopify Conversion Rate Optimization',
    eyebrow: 'Shopify CRO',
    title: 'Shopify Conversion',
    highlight: 'Rate Optimization',
    lead: 'Turn more of your existing visitors into customers with data-led improvements to your product pages, cart, checkout and mobile shopping experience.',
    intro: {
      title: 'More Sales From',
      highlight: 'the Traffic You Have',
      paragraphs: [
        'Buying more ads is expensive. Improving how your store converts makes every visitor, from Google, social media or ads, worth more.',
        'Perfictus finds where shoppers drop off using your analytics and real sessions, then improves product pages, navigation, trust, cart and checkout one change at a time, measuring the effect of each.',
      ],
      points: [
        'Analytics and funnel review',
        'Product page and mobile UX improvements',
        'Cart, upsells and checkout optimisation',
        'Measured, step-by-step changes',
      ],
    },
    offers: [
      { icon: 'fa-solid fa-filter', title: 'Funnel Analysis', desc: 'GA4 and Shopify analytics reviewed to find where shoppers leave: collection, product, cart or checkout.' },
      { icon: 'fa-solid fa-shirt', title: 'Product Page Optimisation', desc: 'Clear images, benefits, sizing, delivery information, reviews and calls to action that answer buying questions.' },
      { icon: 'fa-solid fa-mobile-screen', title: 'Mobile Shopping UX', desc: 'Navigation, search, filters and sticky add-to-cart designed for the phones most of your customers use.' },
      { icon: 'fa-solid fa-cart-plus', title: 'Cart & Upsells', desc: 'Cart drawers, free-shipping bars, bundles and relevant upsells that raise average order value without annoying shoppers.' },
      { icon: 'fa-solid fa-credit-card', title: 'Checkout Optimisation', desc: 'Checkout extensibility, payment options, trust signals and post-purchase offers set up for your markets.' },
      { icon: 'fa-solid fa-envelope-open-text', title: 'Retention Flows', desc: 'Abandoned cart, browse abandonment and post-purchase emails that bring customers back.' },
    ],
    process: [
      { title: 'Measure', desc: 'We make sure analytics tracks your funnel correctly, then record your current conversion rate and order value.' },
      { title: 'Find', desc: 'We review data, session recordings and your store on real devices to list the biggest problems.' },
      { title: 'Improve', desc: 'We design and build changes in priority order, starting with the pages that get the most traffic.' },
      { title: 'Learn', desc: 'We measure each change and keep what works, so improvements add up month after month.' },
    ],
    work: 'projects',
    faqs: [
      { q: 'What is a good conversion rate for a Shopify store?', a: 'It varies widely by industry, price and traffic source, so we compare your store with its own past results rather than a single number. The goal is steady, measurable improvement.' },
      { q: 'Do I need a lot of traffic for conversion optimisation?', a: 'Not for the first steps. Fixing clear problems, such as slow pages, missing delivery information or a confusing mobile menu, helps at any traffic level. Formal A/B testing becomes useful once you have more traffic.' },
      { q: 'Will you redesign my whole store?', a: 'Usually not. Targeted changes to key pages often bring results faster and with less risk than a full redesign. If a new theme would help, we will tell you.' },
      { q: 'How do you measure results?', a: 'We track conversion rate, average order value, add-to-cart rate and revenue per visitor in GA4 and Shopify analytics, before and after each change.' },
    ],
    audit: {
      title: 'Free',
      highlight: 'Conversion Audit',
      text: 'Send us your store link. Within 48 hours we reply with the top things stopping visitors from buying, and how to fix them. No obligation.',
      points: ['Product page review', 'Mobile shopping experience', 'Cart and checkout', 'Quick wins list'],
      button: 'Request My Free Conversion Audit',
    },
    guides: [
      { title: 'Shopify conversion rate optimization guide', link: '/blog/shopify-conversion-rate-optimization' },
      { title: 'Black Friday & Cyber Monday 2026 Shopify checklist', link: '/blog/black-friday-cyber-monday-2026-shopify-checklist' },
      { title: 'Shopify speed and Core Web Vitals', link: '/blog/shopify-speed-optimization-core-web-vitals' },
    ],
  },
  {
    slug: 'shopify-development-uk',
    name: 'Shopify Development in the UK',
    eyebrow: 'United Kingdom',
    title: 'Shopify Development',
    highlight: 'for UK Brands',
    lead: 'Shopify and Shopify Plus stores for UK brands: GBP pricing, VAT, UK payment and delivery options, and a team that replies during UK working hours.',
    intro: {
      title: 'A Shopify Partner for',
      highlight: 'UK Retailers',
      paragraphs: [
        'UK shoppers expect fast, mobile-friendly stores, clear delivery prices, familiar ways to pay and prices that include VAT. We build Shopify stores that get those details right from day one.',
        'Perfictus has built Shopify stores for UK brands such as the Boba Tea Company. You work directly with the developers doing the work, receive a fixed written quote, and get replies during UK business hours.',
      ],
      points: [
        'GBP pricing with VAT set up correctly',
        'Shopify Payments, PayPal, Apple Pay, Klarna and Clearpay',
        'Royal Mail, DPD, Evri and click & collect',
        'Selling to the EU and worldwide with Shopify Markets',
      ],
    },
    offers: [
      { icon: 'fa-brands fa-shopify', title: 'New Store Setup', desc: 'A complete Shopify store for the UK market: theme, products, payments, VAT, delivery rates and legal pages, ready to sell.' },
      { icon: 'fa-solid fa-palette', title: 'Custom Theme Design', desc: 'A custom Online Store 2.0 theme built around your brand, fast on mobile and easy for your team to edit.' },
      { icon: 'fa-solid fa-right-left', title: 'Migration to Shopify', desc: 'Move from WooCommerce, Magento, BigCommerce, Wix or Squarespace with products, customers, orders and 301 redirects intact.', link: '/shopify-migration' },
      { icon: 'fa-solid fa-earth-europe', title: 'Selling to the EU & Worldwide', desc: 'Shopify Markets for the EU and other countries with local currencies, duties and shipping rates.' },
      { icon: 'fa-solid fa-magnifying-glass-chart', title: 'Shopify SEO', desc: 'Technical SEO, structured data and content so your store ranks on Google.co.uk.', link: '/shopify-seo-services' },
      { icon: 'fa-solid fa-gauge-high', title: 'Speed & Conversion', desc: 'Core Web Vitals fixes and conversion improvements to turn more UK visitors into customers.', link: '/shopify-conversion-optimization' },
    ],
    process: [
      { title: 'Discover', desc: 'A free 30-minute call at a time that suits you in the UK to understand your products, customers and goals.' },
      { title: 'Design', desc: 'Mobile-first designs focused on trust, clear delivery information and a smooth path to checkout.' },
      { title: 'Build', desc: 'Store setup, payments, VAT, delivery and apps configured and tested end to end.' },
      { title: 'Launch & Grow', desc: 'Go live with SEO and analytics in place, then keep improving with monthly support.' },
    ],
    work: 'projects',
    faqs: [
      { q: 'Do you work with UK businesses?', a: 'Yes. We build and support Shopify stores for UK brands, including the Boba Tea Company. Calls are scheduled during UK working hours and we reply on email and WhatsApp.' },
      { q: 'Can you set up VAT and GBP pricing on Shopify?', a: 'Yes. We set prices in GBP with VAT included, configure Shopify Tax and invoices, and set up other currencies if you sell abroad. Your accountant should confirm your VAT registration and rates.' },
      { q: 'Which payment methods can my UK Shopify store accept?', a: 'Shopify Payments covers cards, Apple Pay, Google Pay and Shop Pay. We can also add PayPal and buy-now-pay-later options such as Klarna and Clearpay.' },
      { q: 'Can I sell to the EU from my UK Shopify store?', a: 'Yes. Shopify Markets lets one store show local currencies, prices and shipping for EU countries. We set up duties and delivery for each market.' },
      { q: 'How much does a Shopify store cost for a UK business?', a: 'It depends on the design, products, apps and integrations. After a free 30-minute call we send a fixed written quote in GBP within 24 hours, with no hourly billing surprises.' },
    ],
    audit: {
      title: 'Get a Free',
      highlight: 'Shopify Store Audit',
      text: 'Send us your store link. Within 48 hours we reply with a short, honest list of what is slowing your store down, hurting your Google rankings or losing sales, and how to fix it. No obligation.',
      points: ['Speed and Core Web Vitals', 'SEO and indexing issues', 'Checkout, payments and delivery', 'Mobile shopping experience'],
      button: 'Request My Free Audit',
    },
    guides: [
      { title: 'Shopify for UK brands: VAT, payments and delivery', link: '/blog/shopify-store-uk-vat-payments-delivery' },
      { title: 'How to choose a Shopify development agency', link: '/blog/how-to-choose-shopify-development-agency' },
      { title: 'How much does a Shopify store cost?', link: '/blog/shopify-store-development-cost' },
      { title: 'Selling internationally with Shopify Markets', link: '/blog/shopify-markets-international-selling' },
      { title: 'How to show prices in local currency on Shopify', link: '/blog/show-local-currency-prices-shopify' },
    ],
    areaServed: ['United Kingdom', 'Ireland'],
  },
  {
    slug: 'shopify-development-usa',
    name: 'Shopify Development in the USA',
    eyebrow: 'United States',
    title: 'Shopify Development',
    highlight: 'for US Brands',
    lead: 'Shopify and Shopify Plus stores for US brands: Shop Pay, sales tax, US shipping, fast mobile pages and a fixed written quote within 24 hours.',
    intro: {
      title: 'A Shopify Partner for',
      highlight: 'US Brands',
      paragraphs: [
        'US shoppers buy mostly on mobile and expect one-tap checkout, clear shipping times and easy returns. We build Shopify stores that load fast, rank on Google and make buying simple.',
        'Perfictus has built Shopify stores for US brands such as The Mom Chic, a fashion store. You work directly with the developers doing the work, get a fixed written quote, and we schedule calls to fit US time zones.',
      ],
      points: [
        'Shop Pay, Apple Pay, PayPal, Afterpay and Klarna',
        'Sales tax set up with Shopify Tax',
        'USPS, UPS and FedEx shipping rates',
        'Shopify Plus, B2B and wholesale',
      ],
    },
    offers: [
      { icon: 'fa-brands fa-shopify', title: 'New Store Setup', desc: 'A complete Shopify store for the US market: theme, products, payments, sales tax, shipping and apps, ready to sell.' },
      { icon: 'fa-solid fa-palette', title: 'Custom Theme Design', desc: 'A custom Online Store 2.0 theme built around your brand, fast on mobile and easy for your team to edit.' },
      { icon: 'fa-solid fa-crown', title: 'Shopify Plus & Functions', desc: 'Checkout extensibility, Shopify Functions, B2B and wholesale for growing brands.', link: '/shopify-scripts-to-functions-migration' },
      { icon: 'fa-solid fa-right-left', title: 'Migration to Shopify', desc: 'Move from WooCommerce, Magento, BigCommerce, Wix or Squarespace with products, customers, orders and 301 redirects intact.', link: '/shopify-migration' },
      { icon: 'fa-solid fa-magnifying-glass-chart', title: 'Shopify SEO', desc: 'Technical SEO, structured data and content so your products and collections rank on Google.', link: '/shopify-seo-services' },
      { icon: 'fa-solid fa-gauge-high', title: 'Speed & Conversion', desc: 'Core Web Vitals fixes and conversion improvements to turn more visitors into customers.', link: '/shopify-conversion-optimization' },
    ],
    process: [
      { title: 'Discover', desc: 'A free 30-minute call scheduled for your US time zone to understand your products, customers and goals.' },
      { title: 'Design', desc: 'Mobile-first designs focused on trust, product discovery and fast checkout.' },
      { title: 'Build', desc: 'Store setup, payments, sales tax, shipping and apps configured and tested end to end.' },
      { title: 'Launch & Grow', desc: 'Go live with SEO and analytics in place, then keep improving with monthly support.' },
    ],
    work: 'projects',
    faqs: [
      { q: 'Do you work with US businesses?', a: 'Yes. We build Shopify stores for US brands, including The Mom Chic. We schedule calls to fit your time zone and reply on email and WhatsApp.' },
      { q: 'Can you set up sales tax on my Shopify store?', a: 'Yes. We configure Shopify Tax for the states where you collect tax and set up tax-inclusive or tax-exclusive pricing. Your accountant should confirm where you need to register.' },
      { q: 'Which payment methods can my US Shopify store accept?', a: 'Shopify Payments covers cards, Shop Pay, Apple Pay and Google Pay. We can also add PayPal and buy-now-pay-later options such as Afterpay and Klarna.' },
      { q: 'Do you build Shopify Plus and B2B stores?', a: 'Yes. We build and support Shopify Plus stores, including checkout extensibility, Shopify Functions, B2B price lists and wholesale ordering.' },
      { q: 'How much does a Shopify store cost for a US business?', a: 'It depends on the design, products, apps and integrations. After a free 30-minute call we send a fixed written quote in USD within 24 hours, with no hourly billing surprises.' },
    ],
    audit: {
      title: 'Get a Free',
      highlight: 'Shopify Store Audit',
      text: 'Send us your store link. Within 48 hours we reply with a short, honest list of what is slowing your store down, hurting your Google rankings or losing sales, and how to fix it. No obligation.',
      points: ['Speed and Core Web Vitals', 'SEO and indexing issues', 'Checkout, discounts and apps', 'Mobile shopping experience'],
      button: 'Request My Free Audit',
    },
    guides: [
      { title: 'Shopify for US brands: sales tax, Shop Pay and shipping', link: '/blog/shopify-store-usa-sales-tax-shipping' },
      { title: 'How to choose a Shopify development agency', link: '/blog/how-to-choose-shopify-development-agency' },
      { title: 'Shopify vs Shopify Plus', link: '/blog/shopify-vs-shopify-plus-2026' },
      { title: 'Shopify B2B and wholesale guide', link: '/blog/shopify-b2b-wholesale-guide' },
      { title: 'How to show prices in local currency on Shopify', link: '/blog/show-local-currency-prices-shopify' },
    ],
    areaServed: ['United States', 'Canada'],
  },
  {
    slug: 'shopify-development-kuwait',
    name: 'Shopify Development in Kuwait & GCC',
    eyebrow: 'Kuwait & GCC',
    title: 'Shopify Development',
    highlight: 'in Kuwait & the GCC',
    lead: 'Shopify stores built for Kuwait, Saudi Arabia, the UAE, Qatar, Bahrain and Oman: Arabic and English, local payments, delivery and currencies.',
    intro: {
      title: 'Sell Online Across',
      highlight: 'the Gulf',
      paragraphs: [
        'Selling in the GCC needs more than a standard Shopify store. Customers expect Arabic and English, familiar payment methods such as KNET and Apple Pay, local delivery options and prices in their own currency.',
        'Perfictus is a Shopify Partner with a contact number in Kuwait. We set up stores for GCC brands with the right language, payment gateway, shipping and markets from day one, and support you after launch.',
      ],
      points: [
        'Arabic and English storefronts (RTL)',
        'KNET, MyFatoorah, Tap, Apple Pay and more',
        'Local delivery, pickup and shipping rates',
        'KWD, SAR, AED and other GCC currencies',
      ],
    },
    offers: [
      { icon: 'fa-brands fa-shopify', title: 'New Store Setup', desc: 'A complete Shopify store for the Kuwaiti and GCC market, ready to sell, with products, payments, delivery and taxes configured.' },
      { icon: 'fa-solid fa-language', title: 'Arabic & English', desc: 'Right-to-left Arabic design, translations and Shopify Markets so each customer sees the right language and currency.' },
      { icon: 'fa-solid fa-credit-card', title: 'Local Payment Gateways', desc: 'KNET, MyFatoorah, Tap Payments, Apple Pay, cards and cash on delivery set up and tested.' },
      { icon: 'fa-solid fa-truck-fast', title: 'Delivery & Fulfilment', desc: 'Area-based delivery rates, delivery slots, store pickup and courier integrations for the GCC.' },
      { icon: 'fa-solid fa-globe', title: 'Selling Across the GCC', desc: 'Shopify Markets for Saudi Arabia, the UAE, Qatar, Bahrain and Oman with local prices, duties and domains.' },
      { icon: 'fa-solid fa-mobile-screen-button', title: 'Mobile Apps', desc: 'iOS and Android shopping apps connected to your Shopify store, as we built for the Yamama Asian Mart app in Kuwait.' },
    ],
    process: [
      { title: 'Discover', desc: 'We learn your products, customers, delivery areas and the GCC markets you want to sell in.' },
      { title: 'Design', desc: 'Mobile-first Arabic and English designs that feel local and build trust.' },
      { title: 'Build', desc: 'Store setup, payments, delivery and markets configured and tested end to end.' },
      { title: 'Launch & Grow', desc: 'Go live with SEO, analytics and marketing tools in place, then keep improving.' },
    ],
    work: 'projects',
    faqs: [
      { q: 'Does Shopify work in Kuwait?', a: 'Yes. Shopify works well in Kuwait and across the GCC. Local payments such as KNET are added through payment providers like MyFatoorah or Tap, and delivery can be set up by area.' },
      { q: 'Can my Shopify store be in Arabic and English?', a: 'Yes. We set up both languages with Shopify Markets and translations, and adjust the theme for right-to-left Arabic so it looks natural on mobile and desktop.' },
      { q: 'Which payment gateways can I use in Kuwait?', a: 'Common choices are MyFatoorah, Tap Payments and other KNET-enabled gateways, plus Apple Pay, credit cards and cash on delivery. We help you choose based on fees and your customers.' },
      { q: 'Can I sell to Saudi Arabia, the UAE and other GCC countries from one store?', a: 'Yes. Shopify Markets lets one store show local currencies, prices and shipping for each GCC country. We set up duties, taxes and delivery for each market.' },
    ],
    audit: {
      title: 'Free',
      highlight: 'GCC Store Consultation',
      text: 'Tell us about your products and where you want to sell. Within 48 hours we reply with the right setup for payments, delivery and languages, a timeline and a fixed price. No obligation.',
      points: ['Payment gateway advice', 'Delivery and markets plan', 'Arabic and English setup', 'Fixed written quote'],
      button: 'Request My Free Consultation',
    },
    guides: [
      { title: 'How to launch a Shopify store in Kuwait and the GCC', link: '/blog/launch-shopify-store-kuwait-gcc' },
      { title: 'Selling internationally with Shopify Markets', link: '/blog/shopify-markets-international-selling' },
      { title: 'How to show prices in local currency on Shopify', link: '/blog/show-local-currency-prices-shopify' },
      { title: 'How much does a Shopify store cost?', link: '/blog/shopify-store-development-cost' },
    ],
    areaServed: ['Kuwait', 'Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Bahrain', 'Oman'],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    eyebrow: 'iOS & Android Apps',
    title: 'Mobile App',
    highlight: 'Development',
    lead: 'Fast, beautiful iOS and Android apps for e-commerce, delivery and service businesses, designed, built and published to the App Store and Google Play.',
    intro: {
      title: 'Apps Your Customers',
      highlight: 'Love to Use',
      paragraphs: [
        'Perfictus builds mobile apps that make ordering, booking and shopping effortless. From the first screen design to App Store and Google Play approval, one team handles everything.',
        'Our apps connect to your store, payment gateway and delivery operations, so customers can browse, pay and track orders in a few taps.',
      ],
      points: [
        'iOS and Android apps from one team',
        'Shopping, grocery and delivery apps',
        'Secure payments and real-time tracking',
        'App Store & Google Play publishing',
      ],
    },
    offers: [
      { icon: 'fa-solid fa-mobile-screen-button', title: 'iOS & Android Apps', desc: 'Native-quality apps for iPhone and Android with smooth animations, offline-friendly screens and fast load times.' },
      { icon: 'fa-solid fa-cart-shopping', title: 'E-commerce Apps', desc: 'Shopping apps connected to your Shopify store or product catalogue, with carts, wishlists, offers and push notifications.' },
      { icon: 'fa-solid fa-truck-fast', title: 'Grocery & Delivery Apps', desc: 'Ordering, delivery slots, live order tracking and driver workflows for grocery, food and retail businesses.' },
      { icon: 'fa-solid fa-credit-card', title: 'Payments Integration', desc: 'Secure checkout with gateways such as MyFatoorah, KNET, Apple Pay, Google Pay, Stripe and Razorpay.' },
      { icon: 'fa-solid fa-pen-ruler', title: 'App UI/UX Design', desc: 'User-friendly app designs and prototypes, tested on real devices before a single line of code is written.' },
      { icon: 'fa-solid fa-rocket', title: 'Launch & Support', desc: 'App Store and Google Play submission, analytics, crash monitoring, updates and new features after launch.' },
    ],
    process: [
      { title: 'Plan', desc: 'We define the app features, user journeys and integrations with your store, payments and delivery.' },
      { title: 'Design', desc: 'Clickable app designs for every screen, refined with your feedback before development starts.' },
      { title: 'Build & Test', desc: 'We develop the app and admin tools, then test on real iOS and Android devices.' },
      { title: 'Publish & Grow', desc: 'We publish to the App Store and Google Play, then keep improving the app with updates.' },
    ],
    work: 'apps',
    faqs: [
      { q: 'Do you build apps for both iOS and Android?', a: 'Yes. We design and build apps for iPhone and Android and publish them to the Apple App Store and Google Play.' },
      { q: 'Can my mobile app connect to my Shopify store?', a: 'Yes. We can connect your app to Shopify so products, prices, stock and orders stay in sync between your website and your app.' },
      { q: 'How long does it take to build a mobile app?', a: 'Most shopping or delivery apps take 8–14 weeks from design to store approval, depending on features and integrations.' },
      { q: 'Do you build apps for businesses in Kuwait?', a: 'Yes. We built the Yamama Asian Mart grocery app for Kuwait with MyFatoorah payments and real-time order tracking, and we work with clients across the GCC and India.' },
    ],
  },
];
