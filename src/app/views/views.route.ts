import { Route } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { PortfolioComponent } from "./portfolio/portfolio/portfolio.component";
import { Service1Component } from "./service/services/service1/service1.component";
import { AboutUSComponent } from "./pages/about-us/about-us.component";
import { ContactUsComponent } from "./pages/contact-us/contact-us.component";
import { Error404Component } from "./pages/error404/error404.component";
import { CareersComponent } from "./pages/careers/careers.component";
import { BlogComponent } from "./pages/blog/blog.component";
import { BlogPostComponent } from "./pages/blog/blog-post.component";
import { BLOG_POSTS } from "../data/blog";
import { PageSeo, SEO, appPageSeo, blogPostSeo, docsSeo, legalPageSeo, servicePageSeo, shopifyAppsSeo } from "../data/seo";
import { LEGAL_PAGES } from "../data/legal";
import { LegalPageComponent } from "./pages/legal/legal-page.component";
import { SitemapPageComponent } from "./pages/sitemap/sitemap-page.component";
import { ClientReviewsComponent } from "./pages/client-reviews/client-reviews.component";
import { SERVICE_PAGES } from "../data/service-pages";
import { ShopifyAppsComponent } from "./pages/shopify-apps/shopify-apps.component";
import { ServicePageComponent } from "./pages/service-page/service-page.component";
import { AppPageComponent } from "./pages/app-page/app-page.component";
import { APP_PAGES } from "../data/currency-converter";
import { DOCS_BASE, DOC_PAGES } from "../data/currency-converter-docs";
import { DocsPageComponent } from "./pages/docs-page/docs-page.component";

function servicePageRoute(slug: string, seo: PageSeo): Route {
    const page = SERVICE_PAGES.find((p) => p.slug === slug)!;
    return { path: slug, component: ServicePageComponent, data: { ...servicePageSeo(page, seo), slug } };
}

export const VIEWS_ROUTE: Route[] = [
    // "/" is the home page; "/home" shows the same page and points Google to "/"
    { path: '', pathMatch: 'full', component: HomeComponent, data: SEO.home },
    { path: 'home', component: HomeComponent, data: SEO.home },
    { path: 'index7', redirectTo: '', pathMatch: 'full' },
    { path: 'portfolio', component: PortfolioComponent, data: SEO.portfolio },
    { path: 'service', component: Service1Component, data: SEO.service },
    { path: 'shopify-apps', component: ShopifyAppsComponent, data: shopifyAppsSeo() },
    // Perfect Currency Converter: features, pricing, setup guide, FAQ
    ...APP_PAGES.map((page): Route => ({
        path: page.slug,
        component: AppPageComponent,
        data: { ...appPageSeo(page), slug: page.slug },
    })),
    // Perfect Currency Converter docs
    { path: DOCS_BASE.slice(1), component: DocsPageComponent, data: docsSeo() },
    ...DOC_PAGES.map((doc): Route => ({
        path: doc.path.slice(1),
        component: DocsPageComponent,
        data: { ...docsSeo(doc), doc: `${doc.section.slug}/${doc.page.slug}` },
    })),
    { path: 'about', component: AboutUSComponent, data: SEO.about },
    // dedicated service pages (not in the menus; listed in the sitemap for Google sitelinks)
    servicePageRoute('shopify-development', SEO.shopify),
    servicePageRoute('shopify-scripts-to-functions-migration', SEO.shopifyScripts),
    servicePageRoute('shopify-migration', SEO.shopifyMigration),
    servicePageRoute('shopify-seo-services', SEO.shopifySeo),
    servicePageRoute('shopify-speed-optimization', SEO.shopifySpeed),
    servicePageRoute('shopify-conversion-optimization', SEO.shopifyCro),
    servicePageRoute('shopify-development-uk', SEO.shopifyUk),
    servicePageRoute('shopify-development-usa', SEO.shopifyUsa),
    servicePageRoute('shopify-development-kuwait', SEO.shopifyKuwait),
    servicePageRoute('mobile-app-development', SEO.mobileApp),
    { path: 'blog', component: BlogComponent, data: SEO.blog },
    // one static route per post, so every article is pre-rendered as its own page
    ...BLOG_POSTS.map((post): Route => ({
        path: `blog/${post.slug}`,
        component: BlogPostComponent,
        data: { ...blogPostSeo(post), slug: post.slug },
    })),
    { path: 'contact', component: ContactUsComponent, data: SEO.contact },
    { path: 'careers', component: CareersComponent, data: SEO.careers },
    { path: 'client-reviews', component: ClientReviewsComponent, data: SEO.reviews },
    { path: 'sitemap', component: SitemapPageComponent, data: SEO.sitemap },
    // footer legal pages
    ...LEGAL_PAGES.map((page): Route => ({
        path: page.slug,
        component: LegalPageComponent,
        data: { ...legalPageSeo(page), slug: page.slug },
    })),
    { path: 'error', component: Error404Component, data: SEO.notFound },
];
