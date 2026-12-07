import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import pages from "@/content/pages.json";
import { site } from "@/site.config";

export type PageKey = keyof typeof pages;

/** Reads a page's markup at build time. It ends up as plain HTML in the exported file. */
export function pageHtml(key: PageKey): string {
  return fs.readFileSync(path.join(process.cwd(), "content", `${key}.html`), "utf8");
}

export function pageClass(key: PageKey): string {
  return pages[key].bodyClass;
}

export function pageMetadata(key: PageKey): Metadata {
  const p = pages[key];
  const description = p.description ?? undefined;
  const ogImages = site.url ? [{ url: `${site.url}/images/og-image.jpg`, width: 1200, height: 630 }] : undefined;
  return {
    title: p.title,
    description,
    robots: p.noindex ? { index: false, follow: false } : undefined,
    openGraph: p.noindex
      ? undefined
      : { type: "website", siteName: site.name, title: p.title, description, images: ogImages },
    twitter: p.noindex ? undefined : { card: "summary_large_image", title: p.title, description },
  };
}
