import { BLOG_AUTHOR, BlogPost } from './blog';
import { ServicePage } from './service-pages';
import { LegalPage } from './legal';
import { SHOPIFY_APPS } from './shopify-apps';
import { DOCS_BASE, DOCS_UPDATED, DocPage, DocSection } from './currency-converter-docs';
import { APP_PAGES, APP_PAGE_SLUGS, AppPage, CURRENCY_APP, CURRENCY_FAQS, CURRENCY_PLANS, CURRENCY_SETUP_STEPS } from './currency-converter';

// Search-engine text for each page: <title>, meta description and the canonical path.
// Shown in Google results and in link previews (WhatsApp, LinkedIn, Facebook, X).
// Keep titles under ~60 characters and descriptions under ~160.

export const SITE = {
  name: 'Perfictus',
  url: 'https://perfictus.com',
  image: 'https://perfictus.com/assets/img/og/perfictus-og.jpg',
  locale: 'en_US',
};

export interface PageSeo {
  title: string;
  description: string;
  path: string;        // canonical path ('/' for home)
  noindex?: boolean;
  image?: string;      // share image (defaults to SITE.image)
  type?: 'website' | 'article';
  published?: string;  // ISO date for articles
  schema?: object;     // extra structured data (JSON-LD) for this page only
  crumb?: string;      // breadcrumb name (Home › crumb) added to the page's structured data
}

export const SEO = {
  home: {
    title: 'Shopify Development Agency | Shopify Experts – Perfictus',
    description:
      'Perfictus is a Shopify development agency building high-converting Shopify & Shopify Plus stores, custom themes, apps and migrations for brands in Kuwait, GCC, India, UK & USA.',
    path: '/',
  },
  service: {
    crumb: 'Services',
    title: 'Services – Shopify Development, SEO & E-commerce | Perfictus',
    description:
      'Shopify development and Shopify SEO first, plus remote developers, digital marketing, marketplace setup, graphic design and video editing for e-commerce brands.',
    path: '/service',
  },
  shopifyApps: {
    crumb: 'Shopify Apps',
    title: 'Perfect Currency Converter – Shopify App by Perfictus',
    description:
      'Perfect Currency Converter is a Shopify app that detects each shopper’s country and shows prices in their own currency, with a flag switcher and country prices.',
    path: '/shopify-apps',
  },
  portfolio: {
    crumb: 'Portfolio',
    title: 'Portfolio – Shopify Stores & Mobile Apps | Perfictus',
    description:
      'Shopify stores built by Perfictus for brands in India, the UK and the USA, including Tingle Tots, Boba Tea and The Mom Chic, plus the Yamama Asian Mart app in Kuwait.',
    path: '/portfolio',
  },
  about: {
    crumb: 'About Us',
    title: 'About Perfictus | Shopify Partner & E-commerce Agency',
    description:
      'Perfictus is a Shopify Partner and e-commerce agency helping brands in Kuwait, the GCC, India, the UK and the USA grow with Shopify, SEO and performance marketing.',
    path: '/about',
  },
  contact: {
    crumb: 'Contact Us',
    title: 'Contact Us – Free 30-Min Shopify Consultation | Perfictus',
    description:
      'Planning a Shopify store, migration or redesign? Book a free 30-minute consultation, email info@perfictus.com or call +91-7708621961 / +965-60360675.',
    path: '/contact',
  },
  blog: {
    crumb: 'Blog',
    title: 'Blog – Shopify & E-commerce Guides | Perfictus',
    description:
      'Shopify and e-commerce guides from Perfictus: Shopify Editions, agentic commerce, BFCM, Shopify SEO, speed, Functions, Horizon themes and selling in the GCC.',
    path: '/blog/',
  },
  careers: {
    crumb: 'Careers',
    title: 'Careers – Remote Mobile App Developer & Design Jobs | Perfictus',
    description:
      'Join Perfictus. We are hiring a remote Mobile App Developer (iOS & Android, cross-platform) and a Graphic Designer. We see perfection, not just degrees.',
    path: '/careers',
  },
  shopify: {
    title: 'Shopify Development & Store Setup Services | Perfictus',
    description:
      'Shopify development agency: new Shopify store setup, custom themes, Shopify Plus, apps, migrations and SEO for businesses worldwide. Free launch plan.',
    path: '/shopify-development',
  },
  shopifyScripts: {
    title: 'Shopify Scripts to Functions Migration | Perfictus',
    description:
      'Shopify Scripts stopped on June 30, 2026. We rebuild discounts, shipping and payment rules with Shopify Functions, tested before launch. Free Scripts check.',
    path: '/shopify-scripts-to-functions-migration',
  },
  shopifyMigration: {
    title: 'Shopify Migration Services – SEO-Safe Migration | Perfictus',
    description:
      'Shopify migration agency: move from WooCommerce, Magento, BigCommerce or Wix with products, customers and Google rankings intact. Free SEO migration plan.',
    path: '/shopify-migration',
  },
  shopifySeo: {
    title: 'Shopify SEO Services – Google & AI Search | Perfictus',
    description:
      'Technical Shopify SEO, product and collection optimisation, structured data and AI search (GEO & AEO) so you rank on Google and in ChatGPT. Free SEO audit.',
    path: '/shopify-seo-services',
  },
  shopifySpeed: {
    title: 'Shopify Speed Optimization – Core Web Vitals | Perfictus',
    description:
      'Make your Shopify store load faster and pass Core Web Vitals: app clean-up, image and theme code optimisation, before and after report. Free speed audit.',
    path: '/shopify-speed-optimization',
  },
  shopifyCro: {
    title: 'Shopify Conversion Rate Optimization (CRO) | Perfictus',
    description:
      'Turn more visitors into customers: product pages, mobile UX, cart, upsells and checkout improved step by step and measured. Free conversion audit.',
    path: '/shopify-conversion-optimization',
  },
  shopifyUk: {
    title: 'Shopify Development Agency UK – Shopify Partner | Perfictus',
    description:
      'Shopify and Shopify Plus stores for UK brands: GBP and VAT, Shopify Payments, Klarna and Clearpay, UK delivery and Shopify SEO. Fixed quote in 24 hours.',
    path: '/shopify-development-uk',
  },
  shopifyUsa: {
    title: 'Shopify Development Agency USA – Shopify Partner | Perfictus',
    description:
      'Shopify and Shopify Plus stores for US brands: Shop Pay, sales tax, USPS/UPS/FedEx shipping, B2B and Shopify SEO. Fixed written quote within 24 hours.',
    path: '/shopify-development-usa',
  },
  shopifyKuwait: {
    title: 'Shopify Development in Kuwait & GCC | Perfictus',
    description:
      'Shopify stores for Kuwait, Saudi Arabia, the UAE and the GCC: Arabic and English, KNET and MyFatoorah payments, local delivery and currencies.',
    path: '/shopify-development-kuwait',
  },
  mobileApp: {
    title: 'Mobile App Development – iOS & Android Apps | Perfictus',
    description:
      'iOS and Android app development for e-commerce, grocery and delivery businesses. Secure payments, order tracking and App Store & Google Play publishing.',
    path: '/mobile-app-development',
  },
  sitemap: {
    crumb: 'Sitemap',
    title: 'Sitemap – All Pages | Perfictus',
    description: 'All pages on perfictus.com: Shopify and mobile app development services, portfolio, blog articles, careers, contact and legal pages.',
    path: '/sitemap',
  },
  reviews: {
    crumb: 'Client Reviews',
    title: 'Client Reviews – Rated 5.0 on Google | Perfictus',
    description: 'Read what clients say about Perfictus. Rated 5.0 from 16 Google reviews for Shopify store development, e-commerce websites and customer service.',
    path: '/client-reviews',
  },
  notFound: {
    title: 'Page Not Found | Perfictus',
    description: 'The page you are looking for does not exist. Explore Perfictus Shopify services, portfolio and contact details.',
    path: '/',
    noindex: true,
  },
} satisfies Record<string, PageSeo>;


// Plain text for structured data: drop **bold** markers and turn [text](/link) into text.
const plain = (s: string) => s.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

// Questions and answers from a post's "Frequently asked questions" section (an h3 question, then its paragraphs).
// Shared as FAQPage data, which answer engines and AI search use to quote direct answers.
export function blogFaqs(post: BlogPost): { q: string; a: string }[] {
  const start = post.content.findIndex((b) => 'h2' in b && /frequently asked questions/i.test(b.h2));
  if (start < 0) return [];
  const faqs: { q: string; a: string }[] = [];
  for (const block of post.content.slice(start + 1)) {
    if ('h2' in block) break;
    if ('h3' in block) faqs.push({ q: plain(block.h3), a: '' });
    else if ('p' in block && faqs.length) {
      const last = faqs[faqs.length - 1];
      last.a = (last.a ? last.a + ' ' : '') + plain(block.p);
    }
  }
  return faqs.filter((f) => f.a);
}

// SEO + Article structured data for one blog post.
export function blogPostSeo(post: BlogPost): PageSeo {
  const faqs = blogFaqs(post);
  const url = `${SITE.url}/blog/${post.slug}`;
  const image = `${SITE.url}/assets/img/blog/${post.slug}.jpg`;
  return {
    title: `${post.seoTitle} | Perfictus`,
    description: post.description,
    path: `/blog/${post.slug}`,
    image,
    type: 'article',
    published: post.date,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': url + '#article',
        mainEntityOfPage: url,
        headline: post.title,
        description: post.description,
        image: [image],
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        articleSection: post.category,
        ...(post.about
          ? { about: { '@type': 'SoftwareApplication', name: post.about.name, url: post.about.url, ...(post.about.image ? { image: post.about.image } : {}), applicationCategory: 'BusinessApplication', operatingSystem: 'Shopify', publisher: { '@id': SITE.url + '/#organization' } } }
          : {}),
        inLanguage: 'en',
        author: { '@type': 'Organization', name: BLOG_AUTHOR, url: SITE.url + '/' },
        publisher: { '@id': SITE.url + '/#organization' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE.url + '/blog/' },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
      ...(faqs.length
        ? [{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }]
        : []),
    ],
  };
}


// SEO + Service, Breadcrumb and FAQ structured data for a dedicated service page.
export function servicePageSeo(page: ServicePage, seo: PageSeo): PageSeo {
  const url = SITE.url + seo.path;
  return {
    ...seo,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': url + '#service',
        name: page.name,
        serviceType: page.name,
        description: seo.description,
        url,
        provider: { '@id': SITE.url + '/#organization' },
        areaServed: page.areaServed ?? ['Kuwait', 'Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Bahrain', 'Oman', 'India', 'United Kingdom', 'United States'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: page.name,
          itemListElement: page.offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o.title, description: o.desc } })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: SITE.url + '/service' },
          { '@type': 'ListItem', position: 3, name: page.name, item: url },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}


// Perfect Currency Converter as one entity (same @id on every page about it), with its plans as offers.
export const CURRENCY_APP_ID = SITE.url + '/shopify-apps#perfect-currency-converter';
export function currencyAppSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': CURRENCY_APP_ID,
    name: CURRENCY_APP.name,
    alternateName: CURRENCY_APP.formerName,
    description:
      'Shopify app that shows each shopper prices in their local currency, with automatic currency detection by country, a currency switcher with flags and country pricing through Shopify Markets.',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Currency converter',
    operatingSystem: 'Shopify',
    image: `${SITE.url}/${CURRENCY_APP.icon}`,
    screenshot: `${SITE.url}/${CURRENCY_APP.image}`,
    url: SITE.url + '/shopify-apps',
    installUrl: CURRENCY_APP.listing,
    sameAs: [CURRENCY_APP.listing],
    releaseNotes: CURRENCY_APP.changelog,
    featureList: [
      'Automatic currency by location',
      'Currency switcher with flags',
      'Shopify Markets integration',
      'Create markets and catalogs',
      'Country pricing',
      'Price rounding and custom exchange rates',
      'Estimated prices at daily exchange rates',
      'Currency and country analytics',
    ],
    offers: CURRENCY_PLANS.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: p.price,
      priceCurrency: 'USD',
      ...(p.period
        ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: p.price, priceCurrency: 'USD', billingDuration: 1, unitCode: p.period === 'year' ? 'ANN' : 'MON' } }
        : {}),
      url: CURRENCY_APP.listing,
    })),
    publisher: { '@id': SITE.url + '/#organization' },
  };
}

// The app's demo video, for Google video results.
export function currencyVideoSchema(): object {
  const v = CURRENCY_APP.video;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`],
    uploadDate: v.uploadDate,
    duration: v.duration,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    about: { '@id': CURRENCY_APP_ID },
    publisher: { '@id': SITE.url + '/#organization' },
  };
}

// SEO for a Perfect Currency Converter page (features, pricing, setup guide, FAQ).
export function appPageSeo(page: AppPage): PageSeo {
  const url = `${SITE.url}/${page.slug}`;
  const extra =
    page.slug === APP_PAGE_SLUGS.faq
      ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: CURRENCY_FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
      : page.slug === APP_PAGE_SLUGS.setup
        ? [{
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'How to add a currency switcher to a Shopify store',
            description: page.description,
            totalTime: 'PT10M',
            tool: [{ '@type': 'HowToTool', name: CURRENCY_APP.name }],
            step: CURRENCY_SETUP_STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: plain(s.text) })),
          }]
        : page.slug === APP_PAGE_SLUGS.privacy || page.slug === APP_PAGE_SLUGS.changelog
          ? []
          : [currencyAppSchema()];
  const video = page.slug === APP_PAGE_SLUGS.setup || page.slug === APP_PAGE_SLUGS.features ? [currencyVideoSchema()] : [];
  return {
    title: page.seoTitle,
    description: page.description,
    path: '/' + page.slug,
    image: `${SITE.url}/${CURRENCY_APP.image}`,
    schema: [
      ...extra,
      ...video,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: 'Shopify Apps', item: SITE.url + '/shopify-apps' },
          { '@type': 'ListItem', position: 3, name: page.name, item: url },
        ],
      },
    ],
  };
}

// SEO + app and FAQ structured data for the Shopify Apps page.
export function shopifyAppsSeo(): PageSeo {
  return {
    ...SEO.shopifyApps,
    image: `${SITE.url}/${CURRENCY_APP.image}`,
    schema: [
      currencyAppSchema(),
      currencyVideoSchema(),
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: SHOPIFY_APPS.flatMap((a) => a.faqs).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}


// SEO for a legal page (Privacy, Cookies, Terms, Modern Slavery).
export function legalPageSeo(page: LegalPage): PageSeo {
  return { title: page.seoTitle, description: page.description, path: '/' + page.slug, crumb: page.name };
}

// Perfect Currency Converter docs: the docs home, or one page (TechArticle).
export function docsSeo(doc?: { section: DocSection; page: DocPage; path: string }): PageSeo {
  const home = `${DOCS_BASE}/`;
  const crumbs = [
    { name: 'Home', item: SITE.url + '/' },
    { name: 'Shopify Apps', item: SITE.url + '/shopify-apps' },
    { name: `${CURRENCY_APP.name} docs`, item: SITE.url + home },
    ...(doc ? [{ name: doc.page.title, item: SITE.url + doc.path }] : []),
  ];
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })),
  };
  if (!doc) {
    return {
      title: `${CURRENCY_APP.name} Docs and Help Center | Perfictus`,
      description: `Documentation for ${CURRENCY_APP.name}: setup, currencies, Shopify Markets, the currency switcher, geolocation, analytics and plans.`,
      path: home,
      image: `${SITE.url}/${CURRENCY_APP.image}`,
      schema: [breadcrumb],
    };
  }
  return {
    title: doc.page.seoTitle,
    description: doc.page.description,
    path: doc.path,
    image: `${SITE.url}/${CURRENCY_APP.image}`,
    type: 'article',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: doc.page.title,
        description: doc.page.description,
        url: SITE.url + doc.path,
        dateModified: DOCS_UPDATED,
        articleSection: doc.section.title,
        about: { '@id': CURRENCY_APP_ID },
        publisher: { '@type': 'Organization', name: 'Perfictus', url: SITE.url },
      },
      breadcrumb,
    ],
  };
}
