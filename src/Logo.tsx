import { BRAND } from "./brand";

/** The Curioport mark: an open rounded frame (a doorway, an open C) with an offset edge.
 *  One colour (currentColor), legible at favicon size. public/favicon.svg uses the same paths. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg className="cp-mark" width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
      <path d="M22.5 5.5H11A5.5 5.5 0 0 0 5.5 11v10a5.5 5.5 0 0 0 5.5 5.5h11.5" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M26.5 10.5v14" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ size = 28 }: { size?: number }) {
  return (
    <span className="cp-wordmark">
      <Mark size={size} />
      <span>{BRAND.wordmark}</span>
    </span>
  );
}
