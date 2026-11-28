import { getIfStories } from "@/lib/ifStories";
import SiteNav from "@/components/SiteNav";

export default function Header() {
  return <SiteNav showIf={getIfStories().length > 0} />;
}
