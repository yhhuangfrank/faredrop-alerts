import { MessageBubble, SignalArcs } from "@/components/MessageBubble";
import { Rooftops } from "@/components/Sky";
import { cn } from "@/lib/utils";

const FARE_PATH =
  "M0 60 H120 V30 H230 V95 H340 V70 H430 V140 H560 V115 H650 V190 H760 V165 H850 V275 H960 V252 H1080 V292 H1200";

/** Illustration only: a fare stepping down until it meets the target line. Carries no real prices. */
export function FareDrop({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="票價逐步下降，低於目標價時寄出 email 通知。 A fare steps down; an email goes out once it is below the target price."
      className={cn("relative h-64 w-full overflow-hidden sm:h-80", className)}
    >
      <Rooftops />
      <svg
        viewBox="0 0 1200 360"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <line
          x1="0"
          x2="1200"
          y1="230"
          y2="230"
          className="stroke-card"
          strokeWidth="4"
          strokeDasharray="14 10"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={FARE_PATH}
          className="animate-draw-line fill-none stroke-card"
          strokeWidth="13"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={FARE_PATH}
          className="animate-draw-line fill-none stroke-foreground"
          strokeWidth="6"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <p className="absolute left-5 top-[69%] rounded-md border-2 border-foreground bg-card px-2 py-0.5 text-sm font-bold sm:left-8 xl:left-36">
        目標價 <span lang="en">Target price</span>
      </p>

      <div className="animate-alert-in absolute left-[70.83%] top-[63.9%]">
        <span className="absolute -left-3 -top-3 size-6 rounded-full border-3 border-foreground bg-coral" />
        <SignalArcs className="absolute bottom-3 left-0 w-14 -translate-x-1/2" />
        <p className="absolute bottom-13 left-0 flex -translate-x-1/3 items-center gap-2 whitespace-nowrap text-base font-bold sm:text-lg">
          <MessageBubble className="w-12 shrink-0 sm:w-16" />
          <span>
            寄出通知
            <span lang="en" className="block text-sm font-normal sm:text-base">
              Email sent
            </span>
          </span>
        </p>
      </div>
    </div>
  );
}
