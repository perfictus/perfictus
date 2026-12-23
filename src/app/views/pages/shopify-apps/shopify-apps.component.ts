import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SpotlightDirective } from '../../../directives/spotlight.directive';
import { SHOPIFY_APPS } from '../../../data/shopify-apps';
import { APP_LINKS, CURRENCY_APP } from '../../../data/currency-converter';
import { VideoComponent } from '../../../components/video/video.component';

interface Shopper { country: string; flag: string; price: string; skin: string; hair: string; shirt: string; style: 'short' | 'long' | 'bun'; }

@Component({
  selector: 'app-shopify-apps',
  imports: [RouterLink, SpotlightDirective, VideoComponent],
  templateUrl: './shopify-apps.component.html',
})
export class ShopifyAppsComponent {
  apps = SHOPIFY_APPS;
  geo = SHOPIFY_APPS[0];
  // features, pricing, setup guide and FAQ pages (the overview is this page)
  appLinks = APP_LINKS.slice(1);
  video = CURRENCY_APP.video;
  openFaq: string | null = this.geo.faqs[0].q;

  // Animation: one store price, shown to six shoppers in their own currency (example prices).
  storePrice = '$25.00';
  shoppers: Shopper[] = [
    { country: 'United Kingdom', flag: 'uk', price: '£19.00', skin: '#f0c3a0', hair: '#8a4b23', shirt: '#4f7cff', style: 'short' },
    { country: 'India', flag: 'india', price: '₹2,350', skin: '#c58a5c', hair: '#1d1512', shirt: '#ff9f43', style: 'long' },
    { country: 'UAE', flag: 'uae', price: 'AED 92', skin: '#d9a377', hair: '#231a15', shirt: '#e8eef0', style: 'short' },
    { country: 'Germany', flag: 'germany', price: '€22.00', skin: '#f3cdb0', hair: '#d8a94e', shirt: '#c4ff61', style: 'bun' },
    { country: 'Kuwait', flag: 'kuwait', price: 'KD 7.700', skin: '#cf9a6c', hair: '#2a1d17', shirt: '#b388ff', style: 'short' },
    { country: 'Japan', flag: 'japan', price: '¥3,900', skin: '#f1c9a5', hair: '#15141a', shirt: '#ff6b81', style: 'long' },
  ];

  // Curve from the app (top centre) to the middle of each of the six columns, in a 1080 x 130 drawing.
  paths = this.shoppers.map((_, i) => {
    const x = 90 + i * 180;
    return `M540 0 C540 80 ${x} 40 ${x} 130`;
  });

  toggle(q: string) {
    this.openFaq = this.openFaq === q ? null : q;
  }
}
