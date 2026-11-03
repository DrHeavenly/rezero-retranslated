import { getSearchIndex } from "@/lib/chapters";
import { getIfSearchIndex, getIfStories } from "@/lib/ifStories";
import SiteNav from "@/components/SiteNav";

export default function Header() {
  return <SiteNav index={[...getSearchIndex(), ...getIfSearchIndex()]} hasIf={getIfStories().length > 0} />;
}
