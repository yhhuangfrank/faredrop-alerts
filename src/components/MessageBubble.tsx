/** Decorative: the green message bubble with two dots for eyes. */
export function MessageBubble({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 54" className={className} aria-hidden="true">
      <path
        d="M31 4C47 3 60 10 60 22c0 11-10 18-23 19l-6 9-5-9C13 40 4 33 4 22 4 11 16 5 31 4Z"
        className="fill-sage stroke-foreground"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M24 21v3M40 19v3"
        className="stroke-foreground"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Decorative: brushed signal arcs rising from a phone. */
export function SignalArcs({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 62" className={className} aria-hidden="true">
      <g className="fill-none stroke-foreground" strokeLinecap="round">
        <path d="M7 27C28 3 68 2 93 24" strokeWidth="6" />
        <path d="M22 42C36 25 63 24 79 39" strokeWidth="7" />
        <path d="M36 56c8-10 20-11 28-2" strokeWidth="8" />
      </g>
    </svg>
  );
}
