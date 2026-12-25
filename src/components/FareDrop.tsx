import { Mail } from "lucide-react";

import { cn } from "@/lib/utils";

const FARE_PATH =
  "M0 60 H120 V30 H230 V95 H340 V70 H430 V140 H560 V115 H650 V190 H760 V165 H850 V275 H960 V252 H1080 V292 H1200";

/** Illustration only: a fare stepping down until it meets the target line. Carries no real prices. */
export function FareDrop({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="票價逐步下降，低於目標價時寄出 email 通知。 A fare steps down; an email goes out once it is below the target price."
      className={cn("relative h-64 w-full sm:h-80", className)}
    >
      <svg
        viewBox="0 0 1200 360"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <rect x="0" y="230" width="1200" height="130" className="fill-primary/8" />
        <line
          x1="0"
          x2="1200"
          y1="230"
          y2="230"
          className="stroke-primary/60"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={FARE_PATH}
          className="animate-draw-line fill-none stroke-primary"
          strokeWidth="3"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <p className="absolute left-5 top-[66%] text-sm text-muted-foreground sm:left-8">
        目標價 <span lang="en">Target price</span>
      </p>

      <div className="animate-alert-in absolute left-[70.83%] top-[63.9%]">
        <span className="absolute -left-2 -top-2 size-4 rounded-full border-4 border-background bg-foreground" />
        <p className="absolute bottom-5 left-3 flex items-start gap-2 whitespace-nowrap text-sm font-semibold sm:left-4 sm:text-base">
          <Mail className="mt-0.5 size-4 shrink-0 text-primary sm:mt-1" />
          <span>
            寄出通知
            <span lang="en" className="block text-xs font-normal text-muted-foreground sm:text-sm">
              Email sent
            </span>
          </span>
        </p>
      </div>
    </div>
  );
}
