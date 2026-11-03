import EmptyCollection from "@/components/EmptyCollection";
export const metadata = { robots: { index: false, follow: false } };
export default function TestRendersPage() { return <EmptyCollection mark="missing" title="No test renders." description="Earlier test translations are archived, and there aren’t any public ones right now." />; }
