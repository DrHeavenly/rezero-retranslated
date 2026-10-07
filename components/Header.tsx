import { getSearchIndex } from "@/lib/chapters";
import { getIfSearchIndex } from "@/lib/ifStories";
import SiteNav from "@/components/SiteNav";

export default function Header() {
  return <header className="site-header"><SiteNav index={[...getSearchIndex(), ...getIfSearchIndex()]} /></header>;
}
