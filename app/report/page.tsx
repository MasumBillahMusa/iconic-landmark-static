import StaticPage from "@/components/StaticPage";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("report");

export default function Page() {
  return <StaticPage page="report" />;
}
