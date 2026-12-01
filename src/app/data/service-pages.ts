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
  offers: { icon: string; title: string; desc: string }[];
  process: { title: string; desc: string }[];
  work: 'projects' | 'apps';
  faqs: { q: string; a: string }[];
  // optional "Ways to work with us" packages (timelines, not prices: every quote is fixed and written)
  packages?: { title: string; time: string; desc: string; points: string[]; featured?: boolean }[];
  // optional free-audit call to action shown before the FAQ
  audit?: { title: string; highlight: string; text: string; points: string[]; button: string };
  // optional links to guides on the blog
  guides?: { title: string; link: string }[];
}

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
      ],
      points: [
        'Custom Shopify themes on Online Store 2.0',
        'Shopify Plus, checkout and B2B setup',
        'Migrations without losing SEO',
        'Speed, Core Web Vitals and Shopify SEO',
      ],
    },
    offers: [
      { icon: 'fa-brands fa-shopify', title: 'Shopify Store Setup', desc: 'Complete store setup: theme, products, collections, payments, shipping, taxes, domains and apps, ready to sell from day one.' },
      { icon: 'fa-solid fa-palette', title: 'Custom Theme Development', desc: 'Pixel-perfect custom themes in Liquid with Online Store 2.0 sections and blocks, so your team can edit every page without code.' },
      { icon: 'fa-solid fa-crown', title: 'Shopify Plus & Functions', desc: 'Checkout extensibility, Shopify Scripts to Shopify Functions migration, B2B, multiple markets and Shopify Flow automation for high-volume brands.' },
      { icon: 'fa-solid fa-right-left', title: 'Shopify Migration', desc: 'Move from WooCommerce, Magento, BigCommerce, Wix or custom platforms with products, customers, orders and 301 redirects intact.' },
      { icon: 'fa-solid fa-puzzle-piece', title: 'Custom Shopify Apps', desc: 'Private and public Shopify apps, Admin and Storefront GraphQL API integrations, ERP, 3PL and marketplace connections.' },
      { icon: 'fa-solid fa-gauge-high', title: 'Shopify SEO & Speed', desc: 'Technical Shopify SEO, structured data, Core Web Vitals and conversion rate optimisation to grow organic revenue.' },
    ],
    process: [
      { title: 'Discover', desc: 'We learn your products, customers and goals, then plan the store structure, features and apps.' },
      { title: 'Design', desc: 'Mobile-first designs focused on trust, product discovery and a smooth path to checkout.' },
      { title: 'Develop', desc: 'Clean Liquid code, fast pages, integrations and full testing across devices and markets.' },
      { title: 'Launch & Grow', desc: 'Go live with SEO and analytics in place, then keep improving with data, CRO and marketing.' },
    ],
    work: 'projects',
    faqs: [
      { q: 'How long does it take to build a Shopify store?', a: 'A store using a customised theme usually takes 2–4 weeks. A fully custom design with integrations or a migration usually takes 4–8 weeks, depending on the number of products and features.' },
      { q: 'Can you migrate my existing store to Shopify without losing SEO?', a: 'Yes. We move products, customers and orders, keep your URL structure where possible, add 301 redirects for every changed URL and check rankings after launch.' },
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
      { title: 'How much does a Shopify store cost?', link: '/blog/shopify-store-development-cost' },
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
