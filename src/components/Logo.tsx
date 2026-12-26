import { Link } from "react-router";

export function Logo() {
  return (
    <Link
      to="/"
      className="flex min-w-0 items-center gap-2.5 rounded-md font-brush text-xl focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:text-2xl"
    >
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="8"
          className="fill-secondary stroke-foreground"
          strokeWidth="2.5"
        />
        <path
          d="M7 9.5h5.5v6H19v7h6.5"
          className="fill-none stroke-foreground"
          strokeWidth="3.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span className="truncate">Flight Price Notifier</span>
    </Link>
  );
}
