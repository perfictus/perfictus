import { BlogBlock } from './blog';

// Pages about the Perfect Currency Converter Shopify app (features, pricing, setup guide, FAQ).
// The app's own repository (geo-currency-converter) owns the facts: keep plans and prices in step
// with its app/lib/plans.ts, and page and setting names with the app. The app's old pages on
// currency.perfictus.com redirect here.

export const CURRENCY_APP = {
  name: 'Perfect Currency Converter',
  formerName: 'Perfect Geo Currency',
  listing: 'https://apps.shopify.com/geo-currency-converter',
  privacy: '/currency-converter-privacy-policy',
  changelog: '/currency-converter-changelog',
  contactEmail: 'perfictus@gmail.com',
  icon: 'assets/img/shopify-apps/perfect-currency-converter.png',
  image: 'assets/img/og/perfect-currency-converter.png',
  freeCurrencies: 3,
  trialDays: 7,
  updated: '2026-12-24',
  privacyUpdated: '2026-12-29',
  // Demo video on YouTube (recorded under the app's earlier name).
  video: {
    id: 'IzJxiGLEjY4',
    title: 'Perfictus Geo Currency for Shopify: Show Every Shopper Their Local Currency',
    description: 'A short demo of Perfect Currency Converter (then called Perfictus Geo Currency): automatic currency by location and a flag currency switcher on a Shopify store.',
    uploadDate: '2026-11-09T01:54:30-08:00',
    duration: 'PT3M31S',
  },
};

const A = CURRENCY_APP;

// Same plans as the app's Pricing page (app/lib/plans.ts).
export const CURRENCY_PLANS = [
  {
    name: 'Basic',
    price: '0',
    label: 'Free forever, on every Shopify plan',
    features: [
      'Currency switcher with flags',
      `Up to ${A.freeCurrencies} currencies, including your store currency`,
      'Floating button or Currency selector theme block',
      'Works with Shopify Markets: create markets and catalogs in the app',
    ],
  },
  {
    name: 'Elite',
    price: '9.99',
    period: 'month',
    label: '$9.99 per month',
    features: [
      'Everything in Basic, with unlimited currencies',
      'Automatic currency by location and a welcome popup',
      'Switcher in the header and your own switcher design',
      'Country pricing, price rounding and custom exchange rates',
      'Estimated prices at daily exchange rates',
      'Analytics: currency switches, countries, conversion and sales',
    ],
  },
  {
    name: 'Elite Yearly',
    price: '95',
    period: 'year',
    label: '$95 per year',
    features: ['Everything in Elite, billed once a year: save 20% compared with paying monthly'],
  },
];

// Plain-text answers: shown on the FAQ page, shared as FAQPage data and in llms-full.txt.
export const CURRENCY_FAQS: { q: string; a: string }[] = [
  { q: 'Can shoppers pay in their own currency?', a: 'Yes, when your store uses Shopify Payments and the currency is turned on in Shopify Markets. Without Shopify Payments, the app can show estimated prices, and shoppers pay in your store currency. The app tells them this before checkout.' },
  { q: 'Is there a free plan?', a: `Yes. The Basic plan is free on every Shopify plan and shows up to ${A.freeCurrencies} currencies, including your store currency. Elite costs $9.99 per month or $95 per year, with a ${A.trialDays}-day free trial. Every feature is free on Shopify development stores.` },
  { q: 'How does the app know a shopper’s country?', a: 'Shopify detects it from the shopper’s connection, and the app uses that country. The app doesn’t look up or store IP addresses. Automatic detection is part of the Elite plan.' },
  { q: 'Does it work with Shopify Markets?', a: 'Yes. The app is built on Shopify Markets: it reads your markets, can create markets and catalogs for new currencies, and switches shoppers between them. Shopify sets the prices, format and rounding for Shopify Markets currencies, so what shoppers see matches checkout.' },
  { q: 'Which currencies are supported?', a: 'Every currency Shopify supports. For checkout in a currency, that currency must be available in Shopify Markets for your store.' },
  { q: 'Why can’t I see the switcher on my store?', a: 'Check that the app embed is on in your live theme, that the app is turned on in Settings, and that the placement isn’t set to Hidden. The setup guide shows where to find each one.' },
  { q: 'Where do the exchange rates come from?', a: 'For Shopify Markets currencies, Shopify sets the rate unless you set your own. Estimated prices use daily rates from ExchangeRate-API.' },
  { q: 'Can I set my own price for a country?', a: 'Yes, on the Elite plan. Open Currency Management → Country pricing and enter a price for each product in that country’s catalog.' },
  { q: 'Does it work with my theme?', a: 'The app uses Shopify’s app embeds and app blocks, so you don’t edit theme code. The header switcher looks for your theme’s search icon. If it doesn’t fit your theme, use the floating button or the Currency selector block.' },
  { q: 'Will it slow down my store?', a: 'The storefront script is small (under 10 KB), loads from Shopify’s CDN through the app embed, and only contacts your own store. It doesn’t load other scripts or tracking.' },
  { q: 'Does switching currency take shoppers to another page?', a: 'No. Shoppers stay on the page they’re viewing, and it shows the new currency.' },
  { q: 'Does the app translate my store?', a: 'No. The app changes currency only, not language.' },
  { q: 'How do I cancel or change my plan?', a: 'Open Plan & Billing in the app. You can switch to Basic there at any time, and your settings are kept.' },
  { q: 'Can Perfictus help me set it up?', a: 'Yes. Perfictus built the app and is a Shopify Partner, so our team can help with Shopify Markets, country prices and matching the switcher to your theme.' },
];

// Setup steps: shown on the setup guide and shared as HowTo data.
export const CURRENCY_SETUP_STEPS: { name: string; text: string }[] = [
  { name: 'Install the app', text: `Install Perfect Currency Converter from the [Shopify App Store](${A.listing}) and open it from Apps in your Shopify admin.` },
  { name: 'Turn on the app embed', text: 'In the app, open **Storefront → Currency switcher** and choose **Enable app embed**. The theme editor opens. Check that **Currency converter** (by Perfect Currency Converter) is on, then choose **Save**. The switcher only appears while the embed is on in your live theme.' },
  { name: 'Choose how shoppers pay', text: 'Open **Settings** and choose the **Pricing mode**. **Shopify Markets** charges shoppers in their own currency (this needs Shopify Payments). **Exchange rates** show estimated prices only: shoppers pay in your store currency, and the app tells them so before checkout.' },
  { name: 'Add your currencies', text: `Open **Currency Management** and add the currencies you want. The app can create a Shopify market for a currency’s countries at the same time. The free Basic plan shows up to ${A.freeCurrencies} currencies, including your store currency. A new market also needs a shipping zone in Shopify, or shoppers there can’t check out.` },
  { name: 'Place the switcher', text: 'In **Storefront → Currency switcher**, choose a floating button in the bottom-left or bottom-right corner, or the header on the Elite plan. You can also add the **Currency selector** block in the theme editor.' },
  { name: 'Turn on automatic currency (Elite)', text: 'In **Storefront → Geolocation**, turn on automatic switching so each shopper sees their local currency on their first visit. You can also show a welcome popup that tells them their currency.' },
  { name: 'Test your store', text: 'Open your store in a private browser window, choose another currency in the switcher and check the price on a product page, in the cart and at checkout.' },
];

export type AppBlock = BlogBlock | { table: { head: string[]; rows: string[][] } };

export interface AppPage {
  slug: string;
  title: string;      // H1 first part
  highlight: string;  // H1 gradient part
  name: string;       // breadcrumb and link name
  seoTitle: string;
  description: string;
  intro: string;
  content: AppBlock[];
}

const P = (slug: string) => `/${slug}`;
export const APP_PAGE_SLUGS = {
  features: 'currency-converter-features',
  pricing: 'currency-converter-pricing',
  setup: 'currency-converter-setup-guide',
  faq: 'currency-converter-faq',
  changelog: 'currency-converter-changelog',
  privacy: 'currency-converter-privacy-policy',
};
const S = APP_PAGE_SLUGS;

export const APP_PAGES: AppPage[] = [
  {
    slug: S.features,
    title: 'Currency Converter',
    highlight: 'Features',
    name: 'Features',
    seoTitle: 'Shopify Currency Converter Features | Perfictus',
    description:
      'Perfect Currency Converter features: automatic currency by country, a flag currency switcher, Shopify Markets, country prices, exchange rates and analytics.',
    intro: 'Everything Perfect Currency Converter does on your Shopify store, and the plan each feature needs.',
    content: [
      { table: {
        head: ['Feature', 'What it does', 'Plan'],
        rows: [
          ['Currency switcher with flags', 'A dropdown with each currency’s flag, so shoppers can change currency themselves. They stay on the page they’re viewing.', 'Basic and Elite'],
          ['Floating switcher or theme block', 'Show the switcher as a floating button in a corner, or add the Currency selector block anywhere in your theme.', 'Basic and Elite'],
          ['Shopify Markets integration', 'Works with your Shopify markets, so prices, rounding and checkout currency come from Shopify.', 'Basic and Elite'],
          ['Create markets and catalogs', 'Add a currency and create the Shopify market for its countries in one step, and switch markets between active and draft.', 'Basic and Elite'],
          ['Currencies', `Up to ${A.freeCurrencies} currencies on Basic, including your store currency. Unlimited currencies on Elite.`, `Basic: ${A.freeCurrencies}, Elite: unlimited`],
          ['Automatic currency by location', 'Shoppers see their local currency on their first visit, based on the country Shopify detects. A currency they pick themselves is kept.', 'Elite'],
          ['Switcher in the header', 'Place the switcher next to your theme’s search icon, where shoppers expect it.', 'Elite'],
          ['Welcome popup', 'Tell international shoppers which currency they’re seeing, or offer to switch when automatic switching is off.', 'Elite'],
          ['Country pricing', 'Set your own price for each product in a country’s catalog, instead of a converted price.', 'Elite'],
          ['Price rounding and custom exchange rates', 'Use Shopify Markets rounding and your own rate for a market, so the prices apply through checkout.', 'Elite'],
          ['Estimated prices at exchange rates', 'When checkout can’t charge a currency, show estimated prices at daily rates, with a clear note about the currency shoppers pay in.', 'Elite'],
          ['Switcher design', 'Match the switcher’s colours, shape and labels to your store.', 'Elite'],
          ['Analytics', 'See currency switches, countries, conversion and sales by country.', 'Elite'],
        ],
      } },
      { h2: 'Built for Shopify' },
      { ul: [
        '**No theme code to edit:** the app uses Shopify app embeds and blocks.',
        '**Fast:** a small storefront script (under 10 KB) that loads from Shopify’s CDN and only contacts your own store.',
        `**Private:** the app doesn’t look up or store shoppers’ IP addresses. See the [privacy policy](${A.privacy}).`,
        '**Free to try:** every feature is free on Shopify development stores.',
      ] },
      { p: `Compare plans on the [pricing page](${P(S.pricing)}), follow the [setup guide](${P(S.setup)}) or read [what’s new](${P(S.changelog)}).` },
    ],
  },
  {
    slug: S.pricing,
    title: 'Currency Converter',
    highlight: 'Pricing',
    name: 'Pricing',
    seoTitle: 'Free Shopify Currency Converter – Pricing | Perfictus',
    description: `Perfect Currency Converter has a free Basic plan on every Shopify plan. Elite adds automatic currency by location and country pricing, with a ${A.trialDays}-day free trial.`,
    intro: `Start free. Upgrade to Elite when you want automatic currency by location, with a ${A.trialDays}-day free trial.`,
    content: [
      ...CURRENCY_PLANS.flatMap((plan): AppBlock[] => [{ h2: `${plan.name}: ${plan.label}` }, { ul: plan.features }]),
      { h2: 'Good to know' },
      { ul: [
        'Prices are in US dollars and billed by Shopify, on your Shopify invoice.',
        `Both Elite plans include a ${A.trialDays}-day free trial. You can switch to Basic at any time in Plan & Billing, and your settings are kept.`,
        'Every feature is free on Shopify development stores.',
        'Charging shoppers in their currency at checkout needs Shopify Payments. See [currency converter without Shopify Payments](/blog/shopify-currency-converter-without-shopify-payments).',
      ] },
      { p: `See every feature on the [features page](${P(S.features)}). The [Shopify App Store listing](${A.listing}) always shows the current prices.` },
    ],
  },
  {
    slug: S.setup,
    title: 'Add a Currency Switcher',
    highlight: 'to Shopify',
    name: 'Setup guide',
    seoTitle: 'How to Add a Currency Switcher to Shopify | Perfictus',
    description:
      'Add a currency switcher to your Shopify store in minutes: turn on the app embed, add currencies, choose where the switcher goes and test it. No code needed.',
    intro: 'Install Perfect Currency Converter, turn on the app embed, then choose your currencies. No code is needed, and it takes about 10 minutes.',
    content: [
      ...CURRENCY_SETUP_STEPS.flatMap((step, i): AppBlock[] => [{ h2: `${i + 1}. ${step.name}` }, { p: step.text }]),
      { tip: `Something not right? See the [FAQ](${P(S.faq)}), or [contact us](/contact) and we’ll help you set it up.` },
    ],
  },
  {
    slug: S.faq,
    title: 'Currency Converter',
    highlight: 'FAQ',
    name: 'FAQ',
    seoTitle: 'Shopify Currency Converter FAQ | Perfictus',
    description:
      'Answers about Perfect Currency Converter: paying in local currency, Shopify Payments, Shopify Markets, the free plan, exchange rates, themes and store speed.',
    intro: 'Short answers about currencies, checkout and plans in Perfect Currency Converter.',
    content: CURRENCY_FAQS.flatMap((f): AppBlock[] => [{ h3: f.q }, { p: f.a }]),
  },
  {
    slug: S.changelog,
    title: 'Currency Converter',
    highlight: 'Changelog',
    name: 'Changelog',
    seoTitle: 'Perfect Currency Converter Changelog | Perfictus',
    description: 'What’s new in Perfect Currency Converter, the currency converter and currency switcher app for Shopify.',
    intro: 'What’s new in Perfect Currency Converter, newest first.',
    content: [
      { h2: 'December 2026' },
      { ul: [
        'New stores get a few emails after installing: setup help, tips and the Elite free trial. Every email has an unsubscribe link.',
        'The app’s features, pricing, setup guide, FAQ, changelog and privacy policy moved to perfictus.com.',
        'The app moved to faster, dedicated hosting.',
        'The app has a new name: Perfect Currency Converter. It was called Perfect Geo Currency, and before that Perfictus Geo Currency.',
        `The Basic plan is now free for every store, with up to ${A.freeCurrencies} currencies.`,
        'Development stores can use every Elite feature for free.',
        'You can switch from Elite to Basic in Plan & Billing.',
        'The switcher lists your store currency first and shows each currency’s own flag.',
        'Country pricing warns you when a catalog and its market use different currencies.',
        `Perfect Currency Converter is available on the [Shopify App Store](${A.listing}).`,
      ] },
    ],
  },
  {
    slug: S.privacy,
    title: 'Currency Converter',
    highlight: 'Privacy Policy',
    name: 'Privacy policy',
    seoTitle: 'Perfect Currency Converter Privacy Policy | Perfictus',
    description: 'How the Perfect Currency Converter Shopify app handles data: what it stores, what it never collects, and who processes it.',
    intro: 'Privacy policy of the Perfect Currency Converter Shopify app. Updated 29 December 2026.',
    content: [
      { p: 'Perfect Currency Converter (“the app”) is a Shopify app made by Perfictus that shows shoppers prices in their local currency. This policy explains what the app collects when a merchant installs it, how it is used, and how it is deleted. It covers the app only; the [Perfictus website privacy policy](/privacy-policy) covers perfictus.com.' },
      { h2: 'Data from merchants' },
      { ul: [
        'Your store’s Shopify domain and the access token Shopify issues when you install the app, so the app can work with your store.',
        'Your app settings, currencies and switcher design. These are stored in your Shopify store as app data, not on our servers.',
        'Your plan and billing status, which Shopify provides. Shopify handles all payments; we never see card details.',
        'Your store’s name and the store owner email address Shopify provides, so we can send you emails about the app: setup help after you install it, tips, and information about the Elite plan. Every email has an unsubscribe link.',
      ] },
      { h2: 'Data about your shoppers' },
      { p: 'The app doesn’t store shoppers’ names, email addresses, phone numbers, postal addresses, IP addresses or order details.' },
      { ul: [
        '**Anonymous currency events.** When shoppers use the currency switcher, the app records the event type (such as “switched currency”), the country and currency involved, how the switch happened (automatic, switcher or popup) and the time. These records can’t identify a person and are used only for your Analytics page.',
        '**Country detection.** A shopper’s country comes from Shopify’s own storefront localization. The app doesn’t look up or store IP addresses.',
        '**Browser storage.** The storefront script saves the shopper’s currency choice in the browser’s local storage so it’s remembered on their next visit. It sets no tracking cookies.',
        '**Shopify analytics.** On the Elite plan, the Analytics page reads totals of sessions, orders and sales by country from Shopify’s reports when you open it. These totals aren’t stored, and the app never reads individual customer records.',
      ] },
      { h2: 'How data is used' },
      { p: 'Data is used only to provide the app’s features to the merchant who installed it. We don’t sell or rent data, use it for advertising, or share it with other merchants.' },
      { h2: 'Service providers' },
      { ul: [
        '**Hostinger** hosts the app and its database on a server in the United States. Data is sent over encrypted connections.',
        '**Resend** sends the app’s emails to store owners from onboarding@perfictus.com. Only the store owner’s email address, the store name and the email itself are shared with Resend.',
        '**ExchangeRate-API** provides daily exchange rates. Only a currency code is sent; no store or shopper data.',
        '**tawk.to** powers the support chat inside the app. If you use it, your store name and domain and the messages you send are shared with tawk.to so we can help you.',
      ] },
      { h2: 'Retention and deletion' },
      { ul: [
        'Currency events are deleted automatically after 12 months.',
        'Emails about plans stop when you upgrade to Elite. All app emails stop when you unsubscribe or uninstall the app, and you can also reply to any email to stop them.',
        'You can delete all of your store’s currency events at any time from the app’s Settings page.',
        'When you uninstall the app, your access token is deleted. Shopify then asks us to delete the rest of your store’s data, which we do automatically.',
        'Because the app holds no personal data about individual shoppers, customer data and deletion requests sent through Shopify have nothing to return or remove.',
      ] },
      { h2: 'Your rights' },
      { p: 'You can ask us what data we hold about your store, or ask us to correct or delete it. Shoppers with questions about a store’s data should contact that store, which can reach us on their behalf.' },
      { h2: 'Changes' },
      { p: 'If this policy changes, we’ll update this page and the date above.' },
      { h2: 'Contact' },
      { p: `Questions about privacy: **${A.contactEmail}**` },
    ],
  },
];

// Links shown on every app page and on /shopify-apps.
const pageLinks = APP_PAGES.map((p) => ({ title: p.name, link: P(p.slug) }));
const setupIndex = APP_PAGES.findIndex((p) => p.slug === S.setup) + 1;
export const APP_LINKS = [
  { title: 'Overview', link: '/shopify-apps' },
  ...pageLinks.slice(0, setupIndex),
  // the documentation (data in currency-converter-docs.ts)
  { title: 'Docs', link: '/docs/currency-converter' },
  ...pageLinks.slice(setupIndex),
];

// Guides (blog posts) about the app.
export const APP_GUIDES = [
  { title: 'Show prices in local currency on Shopify', link: '/blog/show-local-currency-prices-shopify' },
  { title: 'Currency converter without Shopify Payments', link: '/blog/shopify-currency-converter-without-shopify-payments' },
  { title: 'Automatic currency by location', link: '/blog/automatic-currency-by-location-shopify' },
];
