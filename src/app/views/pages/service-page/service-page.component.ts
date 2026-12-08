import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BreadcrumbComponent } from '../../../components/breadcrumb/breadcrumb.component';
import { SpotlightDirective } from '../../../directives/spotlight.directive';
import { APPS, CONTACT, PROJECTS } from '../../../data/site-content';
import { SERVICE_PAGES, SHOPIFY_REGIONS, ServicePage } from '../../../data/service-pages';
import { BLOG_POSTS } from '../../../data/blog';

// One template for every dedicated service page; the route's data.slug picks the content.
@Component({
  selector: 'app-service-page',
  imports: [BreadcrumbComponent, RouterLink, SpotlightDirective],
  templateUrl: './service-page.component.html',
})
export class ServicePageComponent {
  private route = inject(ActivatedRoute);

  page: ServicePage = SERVICE_PAGES.find((p) => p.slug === this.route.snapshot.data['slug']) ?? SERVICE_PAGES[0];
  projects = PROJECTS;
  apps = APPS;
  openIndex: number | null = 0;

  // only link guides whose blog post is already published (scheduled posts have no page yet)
  guides = (this.page.guides ?? []).filter((g) => !g.link.startsWith('/blog/') || BLOG_POSTS.some((p) => '/blog/' + p.slug === g.link));

  // "Shopify development for brands in UK · USA · GCC" row: on the main Shopify page and the regional pages
  regions = this.page.slug === 'shopify-development' || SHOPIFY_REGIONS.some((r) => r.link === '/' + this.page.slug)
    ? SHOPIFY_REGIONS.filter((r) => r.link !== '/' + this.page.slug)
    : [];

  // WhatsApp chat with a message already typed for this page's service
  whatsapp = `${CONTACT.whatsapp}?text=${encodeURIComponent(
    this.page.audit
      ? `Hi Perfictus, I'd like a free ${this.page.audit.highlight}. My store: `
      : `Hi Perfictus, I'm interested in ${this.page.name}.`,
  )}`;

  toggle(index: number) {
    this.openIndex = this.openIndex === index ? null : index;
  }
}
