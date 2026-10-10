import { getSearchIndex } from "@/lib/chapters";
import { getIfSearchIndex } from "@/lib/ifStories";
import SiteNav from "@/components/SiteNav";

export default function Header() {
  return <SiteNav index={[...getSearchIndex(), ...getIfSearchIndex()]} />;
}
