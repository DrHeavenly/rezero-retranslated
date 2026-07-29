import { artCredit, creditLine } from "@/lib/artwork";

/**
 * The credit that sits under a piece of artwork.
 *
 * Deliberately quiet: small, low-contrast, in the page furniture rather than
 * over the image, and it lifts to a readable contrast on hover or focus. The
 * point is that the credit is always *present* and always *findable*, not that
 * it competes with the art.
 */
export default function ArtCredit({
  artKey,
  className = "",
}: {
  artKey: string;
  className?: string;
}) {
  const info = artCredit(artKey);
  if (!info) return null;

  const text = creditLine(info);
  const body = info.href ? (
    <a
      href={info.href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-dotted underline-offset-2 transition hover:text-stone-400"
    >
      {text}
    </a>
  ) : (
    text
  );

  return (
    <p
      className={`font-sans text-[0.6875rem] tracking-wide text-stone-700 transition-colors hover:text-stone-500 ${className}`}
    >
      {body}
    </p>
  );
}
