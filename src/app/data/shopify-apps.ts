// Apps by Perfictus on the Shopify App Store (shown on /shopify-apps).
// Facts come from each app's listing. Plans and prices are left out on purpose: the listing is always up to date.

export interface ShopifyApp {
  name: string;
  tagline: string;
  icon: string;
  url: string;         // Shopify App Store listing
  guide?: { title: string; link: string }; // blog post about the app
  category: string;
  desc: string;
  uses: { icon: string; title: string; desc: string }[];
  steps: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export const SHOPIFY_APPS: ShopifyApp[] = [
  {
    name: 'Perfect Currency Converter',
    tagline: 'Auto currency switcher that shows shoppers their local prices',
    icon: 'assets/img/shopify-apps/perfect-currency-converter.png',
    url: 'https://apps.shopify.com/geo-currency-converter',
    guide: { title: 'How to show prices in local currency on Shopify', link: '/blog/show-local-currency-prices-shopify' },
    category: 'Currency and translation',
    desc: 'Perfect Currency Converter detects where each shopper is and shows your prices in their currency through Shopify Markets. Shoppers can also pick a currency themselves from a flag switcher, without leaving the page.',
    uses: [
      { icon: 'fa-solid fa-location-crosshairs', title: 'Detect the Country', desc: 'See which country each shopper is visiting from and show their local currency automatically.' },
      { icon: 'fa-solid fa-flag', title: 'Switch With a Flag', desc: 'Add a flag dropdown to your header or a floating button, so shoppers can change currency on the same page.' },
      { icon: 'fa-solid fa-tags', title: 'Set a Price per Country', desc: 'Create markets and catalogs with your own amounts, so each country can have a different price.' },
      { icon: 'fa-solid fa-arrows-rotate', title: 'Estimate Local Prices', desc: 'Show estimated prices from daily exchange rates, with your own rounding and adjustments.' },
      { icon: 'fa-solid fa-palette', title: 'Match Your Store', desc: 'Style the currency switcher with your own colours so it looks like part of your theme.' },
      { icon: 'fa-solid fa-chart-pie', title: 'Track Every Currency', desc: 'See which countries and currencies bring your sales and how well each one converts.' },
    ],
    steps: [
      { title: 'Add the App', desc: 'Install Perfect Currency Converter on your store from the Shopify App Store.' },
      { title: 'Choose Countries', desc: 'Pick the countries and currencies you sell in, and set custom prices where you want them.' },
      { title: 'Place the Switcher', desc: 'Put the flag switcher in your header or as a floating button, in your own colours.' },
      { title: 'Sell Worldwide', desc: 'Shoppers see prices in their own currency, and you see which countries buy.' },
    ],
    faqs: [
      { q: 'What does Perfect Currency Converter do?', a: 'It is a Shopify app that detects each shopper’s country and shows your store’s prices in their local currency through Shopify Markets. Shoppers can also change currency from a flag switcher without leaving the page.' },
      { q: 'Can I set a different price for each country?', a: 'Yes. You can create markets and catalogs with custom amounts for each country, instead of relying only on a converted price.' },
      { q: 'Will shoppers pay in their own currency at checkout?', a: 'If your store’s checkout supports local currencies through Shopify Markets, yes. If it doesn’t, the app can show estimated local prices with a clear note that checkout stays in your store currency.' },
      { q: 'Can Perfictus help me set it up?', a: 'Yes. Perfictus built the app and is a Shopify Partner, so our team can help you with setup, Shopify Markets and matching the switcher to your theme. Contact us to get started.' },
    ],
  },
];
