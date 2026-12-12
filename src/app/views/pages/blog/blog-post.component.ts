import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BLOG_AUTHOR, BLOG_POSTS, BlogPost } from '../../../data/blog';
import { BlogCardComponent } from './blog-card.component';
import { SERVICE_PAGES, ServicePage } from '../../../data/service-pages';

// blog post slug -> service page slug (posts not listed lead to /shopify-development)
const POST_SERVICE: Record<string, string> = {
  'shopify-scripts-to-shopify-functions': 'shopify-scripts-to-functions-migration',
  'shopify-vs-shopify-plus-2026': 'shopify-scripts-to-functions-migration',
  'shopify-b2b-wholesale-guide': 'shopify-scripts-to-functions-migration',
  'migrate-to-shopify-without-losing-seo': 'shopify-migration',
  'shopify-seo-guide-2026': 'shopify-seo-services',
  'shopify-speed-optimization-core-web-vitals': 'shopify-speed-optimization',
  'shopify-horizon-theme-blocks-guide': 'shopify-speed-optimization',
  'shopify-conversion-rate-optimization': 'shopify-conversion-optimization',
  'black-friday-cyber-monday-2026-shopify-checklist': 'shopify-conversion-optimization',
  'shopify-thank-you-order-status-page-upgrade-2026': 'shopify-conversion-optimization',
  'launch-shopify-store-kuwait-gcc': 'shopify-development-kuwait',
  'shopify-markets-international-selling': 'shopify-development-kuwait',
  'shopify-store-uk-vat-payments-delivery': 'shopify-development-uk',
  'shopify-store-usa-sales-tax-shipping': 'shopify-development-usa',
  'woocommerce-to-shopify-migration-guide': 'shopify-migration',
  'shopify-plus-checkout-extensibility-2027': 'shopify-scripts-to-functions-migration',
};
import { ViewBlock, blogImage, readMinutes, toViewBlock } from './blog-utils';

@Component({
  selector: 'app-blog-post',
  imports: [RouterLink, DatePipe, BlogCardComponent],
  templateUrl: './blog-post.component.html',
})
export class BlogPostComponent {
  private route = inject(ActivatedRoute);

  post: BlogPost = BLOG_POSTS.find((p) => p.slug === this.route.snapshot.data['slug']) ?? BLOG_POSTS[0];
  blocks: ViewBlock[] = this.post.content.map(toViewBlock);
  image = blogImage(this.post.slug);
  minutes = readMinutes(this.post);
  author = BLOG_AUTHOR;

  // the service page this post leads to (its free audit is offered at the end of the post)
  service: ServicePage = SERVICE_PAGES.find((p) => p.slug === (POST_SERVICE[this.post.slug] ?? 'shopify-development'))!;

  // three other posts: the next ones in the list, wrapping around
  related: BlogPost[] = (() => {
    const i = BLOG_POSTS.indexOf(this.post);
    return [1, 2, 3].map((n) => BLOG_POSTS[(i + n) % BLOG_POSTS.length]);
  })();
}
