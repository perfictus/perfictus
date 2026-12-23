import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { APP_GUIDES, APP_LINKS, APP_PAGES, APP_PAGE_SLUGS, AppBlock, AppPage, CURRENCY_APP } from '../../../data/currency-converter';
import { VideoComponent } from '../../../components/video/video.component';
import { TextPart, ViewBlock, parts, toViewBlock } from '../blog/blog-utils';

type AppViewBlock = ViewBlock | { kind: 'table'; head: string[]; rows: TextPart[][][] };

// Perfect Currency Converter pages: features, pricing, setup guide, FAQ (route data.slug picks the page).
@Component({
  selector: 'app-app-page',
  imports: [RouterLink, NgTemplateOutlet, VideoComponent],
  templateUrl: './app-page.component.html',
})
export class AppPageComponent {
  private route = inject(ActivatedRoute);

  app = CURRENCY_APP;
  page: AppPage = APP_PAGES.find((p) => p.slug === this.route.snapshot.data['slug']) ?? APP_PAGES[0];
  blocks: AppViewBlock[] = this.page.content.map((b: AppBlock) =>
    'table' in b ? { kind: 'table', head: b.table.head, rows: b.table.rows.map((r) => r.map(parts)) } : toViewBlock(b),
  );
  links = APP_LINKS;
  guides = APP_GUIDES;
  current = '/' + this.page.slug;
  showVideo = this.page.slug === APP_PAGE_SLUGS.setup || this.page.slug === APP_PAGE_SLUGS.features;
  // the privacy policy is a plain legal page: no sales box or guides
  isLegal = this.page.slug === APP_PAGE_SLUGS.privacy;

  asTable(b: AppViewBlock) {
    return b as Extract<AppViewBlock, { kind: 'table' }>;
  }
  asText(b: AppViewBlock) {
    return b as ViewBlock;
  }
}
