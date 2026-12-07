import StaticPage from "@/components/StaticPage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("404");

export default function NotFound() {
  return <StaticPage page="404" />;
}
