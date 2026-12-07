import StaticPage from "@/components/StaticPage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("admin");

export default function Page() {
  return <StaticPage page="admin" />;
}
