import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CURRENCY_APP } from '../../../data/currency-converter';
import { DOCS_BASE, DOCS_UPDATED, DOC_PAGES, DOC_SECTIONS, DocBlock, DocImage } from '../../../data/currency-converter-docs';
import { TextPart, ViewBlock, parts, toViewBlock } from '../blog/blog-utils';

type DocViewBlock =
  | (ViewBlock & { id?: string })
  | { kind: 'table'; head: string[]; rows: TextPart[][][] }
  | { kind: 'note' | 'elite'; parts: TextPart[] }
  | ({ kind: 'img' } & DocImage);

// "How to activate it" -> "how-to-activate-it"
export const anchor = (text: string) =>
  text.toLowerCase().replace(/\*\*/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Perfect Currency Converter docs: the home page (no data.doc) or one page
// (route data.doc = "section/page").
@Component({
  selector: 'app-docs-page',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './docs-page.component.html',
})
export class DocsPageComponent {
  private route = inject(ActivatedRoute);

  app = CURRENCY_APP;
  base = DOCS_BASE;
  sections = DOC_SECTIONS;
  updated = DOCS_UPDATED;
  path = this.route.snapshot.data['doc'] ? `${DOCS_BASE}/${this.route.snapshot.data['doc']}` : null;
  index = DOC_PAGES.findIndex((p) => p.path === this.path);
  current = this.index >= 0 ? DOC_PAGES[this.index] : null;
  prev = this.index > 0 ? DOC_PAGES[this.index - 1] : null;
  next = this.current ? DOC_PAGES[this.index + 1] ?? null : DOC_PAGES[0];

  blocks: DocViewBlock[] = (this.current?.page.content ?? []).map((b: DocBlock): DocViewBlock => {
    if ('table' in b) return { kind: 'table', head: b.table.head, rows: b.table.rows.map((r) => r.map(parts)) };
    if ('img' in b) return { kind: 'img', ...b.img };
    if ('note' in b) return { kind: 'note', parts: parts(b.note) };
    if ('elite' in b) return { kind: 'elite', parts: parts(b.elite) };
    const view = toViewBlock(b);
    return 'h2' in b ? { ...view, id: anchor(b.h2) } : view;
  });
  toc = this.blocks.filter((b): b is ViewBlock & { id: string } => b.kind === 'h2' && 'id' in b && !!b.id);

  asTable(b: DocViewBlock) {
    return b as Extract<DocViewBlock, { kind: 'table' }>;
  }
  asImg(b: DocViewBlock) {
    return b as Extract<DocViewBlock, { kind: 'img' }>;
  }
  asText(b: DocViewBlock) {
    return b as ViewBlock & { id?: string };
  }
  tocText(b: ViewBlock) {
    return (b.parts ?? []).map((p) => p.text).join('');
  }
  pagePath(section: string, page: string) {
    return `${DOCS_BASE}/${section}/${page}`;
  }
}
