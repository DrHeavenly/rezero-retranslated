"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

/**
 * A link that loads its page at the first sign of interest (a pointer over it, a
 * finger down, keyboard focus) instead of as soon as it is on screen. For long
 * lists, where Next's default would fetch every chapter the reader scrolls past.
 */
export default function IntentLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  const load = () => router.prefetch(href);
  return <Link {...props} href={href} prefetch={false} onPointerEnter={load} onTouchStart={load} onFocus={load} />;
}
