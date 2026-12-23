import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { APP_GUIDES, APP_LINKS, APP_PAGES, AppBlock, AppPage, CURRENCY_APP } from '../../../data/currency-converter';
import { TextPart, ViewBlock, parts, toViewBlock } from '../blog/blog-utils';

type AppViewBlock = ViewBlock | { kind: 'table'; head: string[]; rows: TextPart[][][] };

// Perfect Currency Converter pages: features, pricing, setup guide, FAQ (route data.slug picks the page).
@Component({
  selector: 'app-app-page',
  imports: [RouterLink, NgTemplateOutlet],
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

  asTable(b: AppViewBlock) {
    return b as Extract<AppViewBlock, { kind: 'table' }>;
  }
  asText(b: AppViewBlock) {
    return b as ViewBlock;
  }
}
