// Perfect Currency Converter documentation, at /docs/currency-converter/...
// Every page name, setting and plan rule here must match the app (repo
// geo-currency-converter: app/routes/app.*.tsx and app/lib/plans.ts).
import { AppBlock, CURRENCY_APP } from './currency-converter';

export interface DocImage { src: string; width: number; height: number; alt: string }
export type DocBlock = AppBlock | { note: string } | { elite: string } | { img: DocImage };

export interface DocPage {
  slug: string;          // last part of the URL
  title: string;         // page heading and sidebar name
  seoTitle: string;      // <title>, under ~60 characters
  description: string;   // meta description and the line under the heading
  content: DocBlock[];
}

export interface DocSection {
  slug: string;
  title: string;
  pages: DocPage[];
}

export const DOCS_BASE = '/docs/currency-converter';
export const DOCS_UPDATED = '2026-12-30';

const A = CURRENCY_APP;
const D = DOCS_BASE;
const ELITE = 'This feature is on the **Elite** plan. Development stores get every Elite feature free. See [Plans and billing](' + D + '/plans/plans-and-billing).';

export const DOC_SECTIONS: DocSection[] = [
  {
    slug: 'getting-started',
    title: 'Getting started',
    pages: [
      {
        slug: 'quick-start',
        title: 'Quick start guide',
        seoTitle: 'Quick Start: Perfect Currency Converter | Perfictus',
        description: 'Set up Perfect Currency Converter in a few minutes: choose currencies, turn on the app embed and place the currency switcher.',
        content: [
          { h2: 'Before you start' },
          { p: `Install [${A.name}](${A.listing}) from the Shopify App Store. It is free on every Shopify plan. Then open it from **Apps** in your Shopify admin.` },
          { p: 'You need three things for the best result:' },
          { ul: [
            'At least one market in **Settings → Markets** in Shopify for the countries you sell to. The app can create markets for you.',
            '**Local currencies** turned on for those markets, so shoppers pay in their own currency. This needs Shopify Payments.',
            'The countries added to a shipping zone in **Settings → Shipping and delivery**, or shoppers there can\'t buy.',
          ] },
          { note: `No Shopify Payments? You can still show approximate prices in other currencies with exchange rates. Shoppers then pay in your store currency. See [Pricing modes](${D}/getting-started/pricing-modes).` },
          { h2: 'Step 1: Choose your currencies' },
          { ol: [
            'In the app, open **Currency Management → Currency settings**.',
            'Click **Add a currency** and choose one.',
            'Leave **Create a Shopify market for this currency\'s countries** on if you want shoppers in those countries to pay in that currency.',
            'Save. Repeat for each currency you want to offer.',
          ] },
          { p: 'The free Basic plan includes up to 3 currencies in total, your store currency included. Elite has no limit.' },
          { h2: 'Step 2: Turn on the app embed' },
          { p: 'The app embed runs the currency switcher and detection on your storefront. Nothing shows on your store until it is on.' },
          { ol: [
            'In Shopify, go to **Online Store → Themes** and click **Customize** on your live theme.',
            'Open **App embeds** (the puzzle icon in the left bar).',
            'Turn on **Currency converter** and click **Save**.',
          ] },
          { tip: 'The app\'s **Dashboard** shows whether the embed is on, and has a button that opens the theme editor in the right place.' },
          { h2: 'Step 3: Place your switcher and go live' },
          { ol: [
            'In the app, open **Storefront → Currency switcher**.',
            'Under **Placement**, choose where shoppers find it: in the header (Elite), or floating in the bottom-left or bottom-right corner.',
            'Save, then visit your store and try switching currency.',
          ] },
          { h2: 'Next steps' },
          { ul: [
            `[Switch currency automatically by location](${D}/storefront/geolocation) (Elite)`,
            `[Match the switcher to your store design](${D}/storefront/design-and-appearance) (Elite)`,
            `[Set your own prices per country](${D}/currency-management/country-pricing) (Elite)`,
            `[Troubleshooting](${D}/troubleshooting/switcher-not-showing) if something doesn't show`,
          ] },
        ],
      },
      {
        slug: 'app-embed',
        title: 'Turn on the app embed',
        seoTitle: 'Turn On the App Embed | Perfect Currency Converter',
        description: 'How to turn on the Perfect Currency Converter app embed in your Shopify theme, and add the Currency selector block anywhere.',
        content: [
          { h2: 'What the app embed does' },
          { p: 'The **Currency converter** app embed loads the app on your storefront. It shows the currency switcher, runs automatic detection and the welcome popup, and converts display prices when you use exchange rates. It works with any Online Store 2.0 theme and needs no code.' },
          { h2: 'Turn it on' },
          { ol: [
            'In Shopify, go to **Online Store → Themes**.',
            'Click **Customize** on your live (published) theme.',
            'In the left bar, open **App embeds**.',
            'Turn on **Currency converter**.',
            'Click **Save** at the top right.',
          ] },
          { note: 'App embeds are set per theme. If you publish a new theme, turn the embed on there too.' },
          { h2: 'Add the switcher anywhere with the Currency selector block' },
          { p: 'Besides the header or floating switcher, you can place a switcher inside any section, for example on product pages:' },
          { ol: [
            'In the theme editor, open the page and section where you want it.',
            'Click **Add block** and choose **Currency selector** under Apps.',
            'Drag it into place and click **Save**.',
          ] },
          { h2: 'Pause the app without uninstalling' },
          { p: `In the app, open **Settings** and turn off **Turn on Perfect Currency Converter on my storefront**. Detection, the switcher and the popup stop, and your settings are kept. See [Settings](${D}/settings/general-settings).` },
        ],
      },
      {
        slug: 'pricing-modes',
        title: 'Pricing modes: Shopify Markets or exchange rates',
        seoTitle: 'Pricing Modes: Markets vs Exchange Rates | Perfictus',
        description: 'Choose how Perfect Currency Converter shows prices: Shopify Markets local currencies, display-only exchange rates, or both.',
        content: [
          { p: 'In **Settings → Pricing mode** you choose how prices in other currencies work. The right choice depends on whether your store uses Shopify Payments.' },
          { table: {
            head: ['Mode', 'What shoppers see', 'What shoppers pay in', 'Needs'],
            rows: [
              ['**Shopify Markets**', 'Prices converted by Shopify, in their market\'s currency', 'Their own currency', 'Shopify Payments, local currencies on'],
              ['**Exchange rates (display only)**', 'Approximate prices, like ≈ $16.82 (₹1,599.00)', 'Your store currency', 'Elite plan'],
              ['**Shopify Markets + exchange rates**', 'Markets currencies where available, approximate prices for the rest', 'Their currency in markets, otherwise your store currency', 'Shopify Payments for markets, Elite for exchange rates'],
            ],
          } },
          { h2: 'Shopify Markets (recommended)' },
          { p: 'Shopify converts your prices, keeps them the same through checkout and charges the shopper in their currency. The app adds the switcher and detection on top. Prices, formats and rounding for these currencies come from Shopify, so the app shows them as **Set by Shopify**.' },
          { h2: 'Exchange rates (display only)' },
          { p: 'For currencies Shopify can\'t charge in, or stores without Shopify Payments. The app rewrites prices on your store using daily exchange rates and shows them as an approximation next to your store price. Before checkout, it adds a short note that the shopper will pay in your store currency, so nobody is surprised.' },
          { note: `Exchange-rate currencies are an Elite feature. You can change rates, add a margin and choose rounding in [Exchange rates](${D}/currency-management/exchange-rates).` },
        ],
      },
    ],
  },
  {
    slug: 'dashboard',
    title: 'Dashboard',
    pages: [
      {
        slug: 'overview',
        title: 'Dashboard overview',
        seoTitle: 'Dashboard Overview | Perfect Currency Converter Docs',
        description: 'What the Perfect Currency Converter Dashboard shows: app status, store overview, currency switches and setup progress.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/dashboard.jpg', width: 997, height: 460, alt: 'The Dashboard: your plan and whether the app, geolocation, switcher and app embed are on.' } },
          { p: 'The **Dashboard** is the first page you see when you open the app. It tells you what is running and what still needs setting up.' },
          { h2: 'Status' },
          { table: {
            head: ['Tile', 'What it tells you'],
            rows: [
              ['**App**', 'Whether the app is running on your storefront.'],
              ['**Geolocation**', 'Whether currency is set from each shopper\'s location (Elite), or shoppers choose it themselves.'],
              ['**Currency switcher**', 'Whether shoppers can see the switcher, or why not (for example, the embed is off or it\'s hidden).'],
              ['**Theme app embed**', 'Whether the embed is on in your live theme. It\'s required for detection and the switcher.'],
            ],
          } },
          { h2: 'Store overview' },
          { ul: [
            '**Store currency**: the currency your store sells in.',
            '**Checkout currencies**: currencies shoppers can actually pay in, through Shopify Markets.',
            '**Active markets**: markets that are live in Shopify.',
            '**Pricing mode**: Shopify Markets, exchange rates or both.',
          ] },
          { h2: 'Currency switches' },
          { p: 'How often shoppers changed currency, split into **Automatic** (by location), **Manual (switcher)** and **From the popup**.' },
          { h2: 'Setup progress and quick actions' },
          { p: 'A checklist of the setup steps with buttons that take you straight to each one, such as turning on the app embed or local currencies.' },
        ],
      },
    ],
  },
  {
    slug: 'currency-management',
    title: 'Currency Management',
    pages: [
      {
        slug: 'currency-settings',
        title: 'Currency settings',
        seoTitle: 'Currency Settings | Perfect Currency Converter Docs',
        description: 'Add, show, hide and delete currencies in Perfect Currency Converter, create Shopify markets for them and set display formats.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/currency-settings.jpg', width: 992, height: 580, alt: 'Currency settings: your store currency and the currencies shoppers can choose.' } },
          { p: 'Open **Currency Management → Currency settings**. The table lists every currency in your switcher. Your store currency is pinned first and can\'t be removed.' },
          { h2: 'Add a currency' },
          { ol: [
            'Click **Add a currency** and choose one from the list.',
            'Keep **Create a Shopify market for this currency\'s countries** on to create a market in Shopify with local currency on, so shoppers there pay in that currency (needs Shopify Payments).',
            'Save.',
          ] },
          { note: 'Shoppers can only buy where you ship. After creating a market, check that **Settings → Shipping and delivery** covers its countries.' },
          { p: 'Creating markets and catalogs works on every plan. The Basic plan allows up to 3 currencies in total.' },
          { h2: 'Show or hide a currency' },
          { p: 'Turn **Shown** off to keep a currency but leave it out of the switcher.' },
          { h2: 'Display format (exchange-rate currencies)' },
          { p: 'For currencies shown with exchange rates you can set the **Symbol position**, **Decimal places**, **Decimal separator**, **Thousands separator**, and whether to show the symbol and the code. You can also set the **Countries** (2-letter codes) whose shoppers get this currency when no market covers them.' },
          { p: 'For Shopify Markets currencies these come from Shopify and show as **Set by Shopify**.' },
          { h2: 'Delete a currency' },
          { p: 'Deleting a currency also deletes the Shopify markets for its countries. Worldwide markets, like International, are never deleted.' },
        ],
      },
      {
        slug: 'shopify-markets',
        title: 'Shopify Markets',
        seoTitle: 'Shopify Markets in the App | Perfect Currency Converter',
        description: 'Create Shopify markets and catalogs, turn markets on and off, and use price rounding from Perfect Currency Converter.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/shopify-markets.jpg', width: 992, height: 550, alt: 'The Shopify Markets tab: your markets, their currencies and catalogs.' } },
          { p: 'Open **Currency Management → Shopify Markets** to see your markets and manage them without leaving the app. Changes are saved in Shopify straight away.' },
          { h2: 'What you see for each market' },
          { ul: [
            '**Active / Draft** switch: turn a market on or off.',
            '**Countries and regions** it covers. A worldwide market shows "Every country that isn\'t in another market".',
            '**Currency**, and whether shoppers see their local currency.',
            '**Price rounding** on or off (Elite).',
            '**Domains and subfolders** used by the market.',
          ] },
          { h2: 'Create a market' },
          { ol: [
            'Click **Create a market**.',
            'Enter a **Market name**, like Europe, and the **Countries** as 2-letter codes, like DE, FR, IT, ES.',
            'Choose the **Base currency**.',
            'Turn on **Show prices in each customer\'s local currency** (needs Shopify Payments).',
            'Optionally turn on **Create a catalog with market-specific pricing**.',
            'Save.',
          ] },
          { h2: 'Add a catalog to a market' },
          { p: 'A catalog lets a market have its own prices. Click **Add a catalog to a market**, choose the **Market**, enter a **Catalog name** and the **Price list currency**, and optionally a **Price adjustment (%)**, such as -10 for 10% off your store prices.' },
          { note: 'Changing a catalog\'s currency removes the fixed prices set for it in Country pricing.' },
          { h2: 'Plan limits' },
          { p: 'Basic includes up to 3 markets. Elite has no limit and adds price rounding and custom exchange rates.' },
        ],
      },
      {
        slug: 'country-pricing',
        title: 'Country pricing',
        seoTitle: 'Country Pricing per Product | Perfect Currency Converter',
        description: 'Set your own product prices for each country or market with catalogs in Perfect Currency Converter.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/country-pricing.jpg', width: 992, height: 580, alt: 'Country pricing: set your own price for each product in a market.' } },
          { elite: ELITE },
          { p: 'Country pricing lets you set a fixed price per product for a market, instead of a converted price. For example, sell a product for €25.00 in Europe whatever the exchange rate.' },
          { h2: 'Set prices' },
          { ol: [
            'Open **Currency Management → Country pricing**.',
            'Choose a **Catalog**. Each market\'s catalog appears here.',
            'Search for a product and type its price in the catalog\'s currency.',
            'Or fill **Store price ×** to price products from your store price with a multiplier, like 3.2.',
            'Save.',
          ] },
          { p: `A market needs a catalog first. Add one in [Shopify Markets](${D}/currency-management/shopify-markets).` },
          { note: 'The app warns you when a catalog uses a different currency from its market, because shoppers would then see unexpected prices.' },
        ],
      },
      {
        slug: 'exchange-rates',
        title: 'Exchange rates',
        seoTitle: 'Exchange Rates and Rounding | Perfect Currency Converter',
        description: 'Exchange-rate updates, margins, rounding and custom Shopify Markets rates in Perfect Currency Converter.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/exchange-rates.jpg', width: 992, height: 585, alt: 'Exchange rates: the rate provider, update interval, adjustment and rounding.' } },
          { elite: ELITE },
          { h2: 'Display-only exchange rates' },
          { p: 'For currencies shown with exchange rates, the app gets rates from ExchangeRate-API. On **Currency Management → Exchange rates** you can set:' },
          { ul: [
            '**Update rates every**: hour, 6 hours, 12 hours or day.',
            '**Rate adjustment (%)**: positive to add a margin, negative for a discount.',
            '**Rounding**: no rounding, nearest whole number (24), end in .99 (23.99), .95, .90, or nearest .50.',
          ] },
          { p: '**Rates and preview** shows each rate and an example price, so you see the result before saving. If the provider is unavailable, the app keeps using the last rates and tells you.' },
          { h2: 'Custom rates for Shopify Markets' },
          { p: 'Under **Shopify Markets exchange rates** you can fix the rate Shopify uses for a market. Leave it empty to go back to Shopify\'s automatic rate.' },
          { note: 'Shopify only allows a custom rate while local currencies are off for that market, so the option is hidden for local-currency markets.' },
        ],
      },
    ],
  },
  {
    slug: 'storefront',
    title: 'Storefront',
    pages: [
      {
        slug: 'geolocation',
        title: 'Automatic currency by location',
        seoTitle: 'Automatic Currency by Location | Perfect Currency Converter',
        description: 'Switch each shopper to their local currency automatically by location, and show a welcome popup, with Perfect Currency Converter.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/geolocation.jpg', width: 997, height: 560, alt: 'Geolocation: automatic currency by location and the welcome popup.' } },
          { elite: ELITE },
          { h2: 'Turn on automatic currency' },
          { ol: [
            'Open **Storefront → Geolocation**.',
            'Turn on **Switch each shopper to their local currency automatically**.',
            'Keep **Remember the shopper\'s own choice** on, so a currency they pick in the switcher isn\'t changed on later visits.',
            'Save.',
          ] },
          { h2: 'How detection works' },
          { p: 'The app asks Shopify which country the shopper\'s IP address is in, then switches the store to that country\'s currency and shows the same page in it. It runs once per browser session and never overrides a currency the shopper picked themselves. The app doesn\'t store IP addresses.' },
          { p: 'It works for every country in one of your markets. If the page says **Some countries can\'t be switched**, add those countries to a market, or turn on local currencies for your International market.' },
          { h2: 'Welcome popup' },
          { p: 'Turn on **Show the welcome popup** to tell international shoppers their currency, such as "Prices are shown in CAD for Canada". With automatic switching off, the popup offers to switch instead.' },
        ],
      },
      {
        slug: 'currency-switcher',
        title: 'Currency switcher',
        seoTitle: 'Currency Switcher Placement | Perfect Currency Converter',
        description: 'Choose where the Perfect Currency Converter switcher appears on your Shopify store, and what it shows.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/currency-switcher.jpg', width: 992, height: 505, alt: 'Currency switcher: app embed status and where the switcher appears.' } },
          { p: 'Open **Storefront → Currency switcher**.' },
          { h2: 'Placement' },
          { table: {
            head: ['Option', 'Where it appears', 'Plan'],
            rows: [
              ['**In the header**', 'Next to the search icon, like the theme\'s own menus', 'Elite'],
              ['**Floating, bottom left**', 'A floating button in the bottom-left corner', 'All plans'],
              ['**Floating, bottom right**', 'A floating button in the bottom-right corner', 'All plans'],
              ['**Hidden**', 'No switcher; automatic detection still works', 'All plans'],
            ],
          } },
          { p: `You can also add the **Currency selector** block anywhere in your theme. See [Turn on the app embed](${D}/getting-started/app-embed).` },
          { h2: 'Content' },
          { ul: [
            '**Show flags**: each currency\'s flag (the EU flag for EUR), or the country\'s flag when the switcher shows country names.',
            '**Hide the theme\'s own currency selector in the header**: avoids two currency menus when the switcher is in the header.',
          ] },
          { h2: 'When a shopper switches currency' },
          { p: `Shoppers always stay on the page they are viewing. In [Settings](${D}/settings/general-settings) you choose whether the page reloads (recommended) or prices update in place.` },
        ],
      },
      {
        slug: 'design-and-appearance',
        title: 'Design and appearance',
        seoTitle: 'Switcher Design and Colors | Perfect Currency Converter',
        description: 'Change the Perfect Currency Converter switcher labels, shape, colors and font to match your Shopify theme.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/design.jpg', width: 992, height: 435, alt: 'Design & appearance: switcher labels, shape and colors, with a live preview.' } },
          { elite: ELITE },
          { p: 'Open **Storefront → Design & appearance**. The **Preview** shows your changes as you make them.' },
          { h2: 'Switcher labels' },
          { p: 'Choose what each currency shows: a short label such as 🇨🇦 CAD $, or with the country name, such as 🇨🇦 Canada – CAD $.' },
          { h2: 'Shape' },
          { p: 'Choose the **Switcher button style**: Pill, Rounded or Square.' },
          { h2: 'Colors and font' },
          { p: 'Set the **Button background**, **Button text**, **Dropdown background** and **Dropdown text** colors, and the font, so the switcher matches your theme.' },
        ],
      },
    ],
  },
  {
    slug: 'analytics',
    title: 'Analytics',
    pages: [
      {
        slug: 'overview',
        title: 'Analytics overview',
        seoTitle: 'Currency Analytics | Perfect Currency Converter Docs',
        description: 'Conversion rate by currency and country, currency switches and a revenue snapshot in Perfect Currency Converter Analytics.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/analytics.jpg', width: 665, height: 280, alt: 'Analytics: how often shoppers switched currency, and how.' } },
          { elite: ELITE },
          { p: '**Analytics** shows how international shoppers use your store and the switcher.' },
          { h2: 'Conversion overview' },
          { p: '**Sessions**, **Sessions that bought** and **Conversion rate**, then the conversion rate by currency and by country. These come from your store\'s Shopify reports.' },
          { h2: 'Currency switches' },
          { p: 'How often shoppers changed currency: **All switches**, **Automatic, by location**, **Chosen in the switcher** and **From the welcome popup**.' },
          { h2: 'Revenue snapshot' },
          { p: 'Sales by billing country. Shopify reports sales in your store currency, so amounts in other currencies are estimates at today\'s rate and marked with ≈.' },
          { note: `Switch counts never include personal data about shoppers. You can delete them any time in [Settings](${D}/settings/general-settings).` },
        ],
      },
    ],
  },
  {
    slug: 'settings',
    title: 'Settings',
    pages: [
      {
        slug: 'general-settings',
        title: 'General settings',
        seoTitle: 'General Settings | Perfect Currency Converter Docs',
        description: 'Turn Perfect Currency Converter on or off, choose the pricing mode and how currency switching refreshes the page.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/settings.jpg', width: 997, height: 580, alt: 'Settings: turn the app on or off, pricing mode and what happens on a switch.' } },
          { p: 'Open **Settings** in the app menu.' },
          { h2: 'General settings' },
          { ul: [
            '**Turn on Perfect Currency Converter on my storefront**: turn this off to pause detection, the switcher and the popup without uninstalling. Your settings are kept.',
            `**Pricing mode**: Shopify Markets, exchange rates (display only), or both. See [Pricing modes](${D}/getting-started/pricing-modes).`,
            '**When a shopper switches currency**: **Reload the same page** (recommended) or **Update prices in place, without reloading**. Updating in place is faster, but some themes\' scripts expect a fresh page.',
          ] },
          { h2: 'Analytics data' },
          { p: 'Delete all of your store\'s currency switch data at any time. Records are also deleted automatically after 12 months.' },
        ],
      },
    ],
  },
  {
    slug: 'plans',
    title: 'Plans and billing',
    pages: [
      {
        slug: 'plans-and-billing',
        title: 'Plans and billing',
        seoTitle: 'Plans and Billing | Perfect Currency Converter Docs',
        description: 'Basic and Elite plans in Perfect Currency Converter, the free trial, development stores and how to change plan.',
        content: [
          { img: { src: 'assets/img/docs/currency-converter/plans-and-billing.jpg', width: 997, height: 460, alt: 'Plan & Billing: the Basic and Elite plans.' } },
          { table: {
            head: ['', 'Basic', 'Elite'],
            rows: [
              ['**Price**', 'Free', '$9.99/month or $95/year'],
              ['**Currencies**', `Up to ${A.freeCurrencies}, store currency included`, 'Unlimited'],
              ['**Markets created in the app**', 'Up to 3', 'Unlimited'],
              ['**Switcher placement**', 'Floating', 'Header or floating'],
              ['**Automatic currency by location and popup**', '—', '✓'],
              ['**Exchange-rate currencies, rounding, custom rates**', '—', '✓'],
              ['**Country pricing**', '—', '✓'],
              ['**Design and appearance**', '—', '✓'],
              ['**Analytics**', '—', '✓'],
            ],
          } },
          { h2: 'Free trial' },
          { p: `Elite starts with a ${A.trialDays}-day free trial. You aren't charged until it ends, and you can cancel any time. Shopify bills the plan with your Shopify invoice.` },
          { h2: 'Upgrade or change billing' },
          { p: 'Open **Plan & Billing** in the app and choose a plan. Shopify shows the plan page, where you approve the charge. You can move between monthly and yearly there too.' },
          { h2: 'Switch to Basic' },
          { p: 'On **Plan & Billing**, click **Switch to Basic**. Your Elite subscription is cancelled and unused time is credited to your Shopify bill. Your settings are kept, so you can upgrade again any time.' },
          { h2: 'Development stores' },
          { p: 'Shopify Partner development stores get every Elite feature free, without a plan. When the store goes live, it moves to Basic unless you choose Elite.' },
          { p: `More detail: [Pricing](/currency-converter-pricing).` },
        ],
      },
    ],
  },
  {
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    pages: [
      {
        slug: 'switcher-not-showing',
        title: 'The switcher isn\'t showing',
        seoTitle: 'Currency Switcher Not Showing | Perfect Currency Converter',
        description: 'Fix a Perfect Currency Converter switcher that does not show on your Shopify store, step by step.',
        content: [
          { p: 'Check these in order. The app\'s **Dashboard** also shows what is missing.' },
          { ol: [
            '**The app embed is on** in your live theme: Online Store → Themes → Customize → App embeds → Currency converter, then Save.',
            '**The app is turned on** in **Settings**.',
            '**Placement isn\'t Hidden** in **Storefront → Currency switcher**.',
            '**You have more than one currency.** With only your store currency, there is nothing to switch to.',
            '**You\'re looking at the published theme**, not a draft copy, and you\'ve refreshed the page.',
          ] },
          { p: 'Still not showing? [Contact us](/contact) or use the chat in the app. We\'ll check your theme for you.' },
        ],
      },
      {
        slug: 'prices-and-checkout',
        title: 'Prices or checkout in the wrong currency',
        seoTitle: 'Checkout in the Wrong Currency | Perfect Currency Converter',
        description: 'Why shoppers see or pay in the store currency with Perfect Currency Converter, and how to fix it with Shopify Markets.',
        content: [
          { h2: 'Shoppers pay in your store currency' },
          { ul: [
            'Shopify only charges in other currencies with **Shopify Payments** and **local currencies** on for the market.',
            'With exchange rates (display only), shoppers always pay in your store currency. That is expected, and the app says so before checkout.',
            'Check the market is **Active**, not Draft, in **Currency Management → Shopify Markets**.',
          ] },
          { h2: 'Some countries can\'t buy' },
          { p: 'Shoppers can only buy where you ship. Add the market\'s countries to a shipping zone in **Settings → Shipping and delivery**.' },
          { h2: 'Prices look wrong after switching' },
          { p: 'Some themes format prices with their own scripts. In **Settings**, set **When a shopper switches currency** to **Reload the same page**.' },
          { h2: 'Two currency menus in the header' },
          { p: 'Turn on **Hide the theme\'s own currency selector in the header** in **Storefront → Currency switcher**.' },
        ],
      },
      {
        slug: 'automatic-detection',
        title: 'Automatic currency isn\'t switching',
        seoTitle: 'Automatic Currency Not Working | Perfect Currency Converter',
        description: 'Why automatic currency by location might not switch a shopper in Perfect Currency Converter, and how to fix it.',
        content: [
          { ul: [
            'Automatic currency is an **Elite** feature. On Basic, shoppers choose their currency in the switcher.',
            'It runs **once per browser session**. Open a new private window to test again.',
            'It never overrides a currency the shopper **picked themselves** while **Remember the shopper\'s own choice** is on.',
            'The shopper\'s country must be in one of your **markets**. Storefront → Geolocation lists countries that can\'t be switched.',
            'To test another country, use a VPN, then open your store in a new private window.',
          ] },
        ],
      },
    ],
  },
];

// Sidebar order, flattened, for previous/next links.
export const DOC_PAGES = DOC_SECTIONS.flatMap((section) =>
  section.pages.map((page) => ({ section, page, path: `${D}/${section.slug}/${page.slug}` })),
);
