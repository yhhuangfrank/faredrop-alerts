/** Decorative: a black and white cat asleep on whatever edge it is placed on. */
export function SleepingCat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 112" className={className} aria-hidden="true">
      <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="3.5">
        {/* Body and haunch */}
        <path
          d="M66 104C64 62 92 27 137 25c43-2 70 27 69 62 0 11-4 17-12 18Z"
          className="fill-card stroke-foreground"
        />
        {/* Patches */}
        <path d="M113 32c10-7 31-9 40-5-3 14-32 20-40 5Z" className="fill-foreground" />
        <path d="M205 72c-15-6-21 7-15 17 5 8 11 6 16 2Z" className="fill-foreground" />
        <path d="M118 104c3-13 27-14 33 0Z" className="fill-foreground" />
        {/* Tail curled along the edge */}
        <path
          d="M203 88c9 13-4 20-30 18"
          className="fill-none stroke-foreground"
          strokeWidth="13"
        />
        {/* Head */}
        <path
          d="M15 78c-2-15 8-27 27-30 20-2 37 9 38 28 1 18-15 28-34 28-18 0-30-10-31-26Z"
          className="fill-card stroke-foreground"
        />
        <path
          d="M15 72 9 36l22 15c8-3 16-4 23-2l17-22 5 34c5 7 5 13 3 17-13 1-24-6-31-16-6 11-18 17-33 10Z"
          className="fill-foreground stroke-foreground"
        />
        {/* Closed eyes, nose and paws */}
        <path
          d="M26 82c4 4 8 4 11 1M54 82c4 3 8 3 11-1M43 89l4 1"
          className="fill-none stroke-foreground"
          strokeWidth="2.5"
        />
        <path d="M66 104c0-11 17-13 21-3 7-6 17-3 17 4Z" className="fill-card stroke-foreground" />
      </g>
    </svg>
  );
}
