import { pageClass, pageHtml, type PageKey } from "@/lib/pages";

/**
 * Renders one page of the site. The markup and its small scripts live in content/<page>.html,
 * so they stay easy to edit. Next.js writes it into a plain static HTML file at build time.
 */
export default function StaticPage({ page }: { page: PageKey }) {
  return (
    <div
      className={`page-root ${pageClass(page)}`}
      dangerouslySetInnerHTML={{ __html: pageHtml(page) }}
    />
  );
}
