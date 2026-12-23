import { BlogBlock } from './blog';

// Pages about the Perfect Currency Converter Shopify app (features, pricing, setup guide, FAQ).
// The app's own repository (geo-currency-converter) owns the facts: keep plans and prices in step
// with its app/lib/plans.ts, and page and setting names with the app. The app's old pages on
// currency.perfictus.com redirect here.

export const CURRENCY_APP = {
  name: 'Perfect Currency Converter',
  formerName: 'Perfect Geo Currency',
  listing: 'https://apps.shopify.com/geo-currency-converter',
  privacy: 'https://currency.perfictus.com/privacy',
  changelog: 'https://currency.perfictus.com/changelog',
  icon: 'assets/img/shopify-apps/perfect-currency-converter.png',
  image: 'assets/img/og/perfect-currency-converter.png',
  freeCurrencies: 3,
  trialDays: 7,
  updated: '2026-12-24',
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
      { p: `Compare plans on the [pricing page](${P(S.pricing)}), follow the [setup guide](${P(S.setup)}) or read [what’s new](${A.changelog}).` },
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
];

// Links shown on every app page and on /shopify-apps.
export const APP_LINKS = [
  { title: 'Overview', link: '/shopify-apps' },
  ...APP_PAGES.map((p) => ({ title: p.name, link: P(p.slug) })),
];

// Guides (blog posts) about the app.
export const APP_GUIDES = [
  { title: 'Show prices in local currency on Shopify', link: '/blog/show-local-currency-prices-shopify' },
  { title: 'Currency converter without Shopify Payments', link: '/blog/shopify-currency-converter-without-shopify-payments' },
  { title: 'Automatic currency by location', link: '/blog/automatic-currency-by-location-shopify' },
];
