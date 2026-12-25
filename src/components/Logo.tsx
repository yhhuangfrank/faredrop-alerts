import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link
      to="/"
      className="flex min-w-0 items-center gap-2.5 rounded-md text-sm font-semibold tracking-tight focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:text-base"
    >
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="7" className="fill-primary" />
        <path
          d="M6 9h6v6h7v8h7"
          className="fill-none stroke-primary-foreground"
          strokeWidth="3.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span className="truncate">Flight Price Notifier</span>
    </Link>
  );
}
