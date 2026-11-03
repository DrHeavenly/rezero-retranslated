import EmptyCollection from "@/components/EmptyCollection";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Comparisons", robots: { index: false, follow: true } };
export default function ComparePage() { return <EmptyCollection mark="compare" title="No comparisons yet." description="This is where passages will sit side by side with other translations. None are up yet." />; }
