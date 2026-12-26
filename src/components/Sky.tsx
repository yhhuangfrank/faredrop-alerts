import { cn } from "@/lib/utils";

function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 110" className={cn("absolute", className)} aria-hidden="true">
      <path
        d="M3 90c36-9 78-14 118-17-14-26 6-56 42-60 22-3 38 5 54 4 28-4 56-15 84-10 24 5 26 36 4 49-24 13-51 11-74 17-20 5-30 18-54 22 4-9 5-14 2-19C126 84 62 97 3 90Z"
        className="fill-sunlit"
      />
      <path
        d="M10 91c40-7 84-10 124-11-16-24 2-50 34-54 20-2 36 5 52 4 28-3 54-13 80-9 18 4 19 26 2 36-22 11-52 11-75 17-20 5-28 16-46 20 3-9 3-14 0-18C130 87 68 95 10 91Z"
        className="fill-coral"
      />
    </svg>
  );
}

/** Decorative backdrop: the evening sky outside the window. Parent must be `relative isolate`. */
export function Sky() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 overflow-hidden bg-linear-to-b from-sky from-40% to-sky-low"
    >
      <Cloud className="-right-[22%] top-[9%] sm:right-[4%] w-[min(42%,34rem)]" />
      <Cloud className="-left-[6%] top-[50%] w-[min(38%,20rem)] -scale-x-100" />
      <Cloud className="right-[20%] top-[43%] w-[min(26%,17rem)]" />
    </div>
  );
}

/** Decorative: the leaning yellow door posts, shown where the page has side margins to spare. */
export function WindowPosts() {
  const post = "absolute inset-y-0 -z-10 hidden h-full w-24 min-[1400px]:block";
  return (
    <>
      <svg
        viewBox="0 0 100 600"
        preserveAspectRatio="none"
        className={cn(post, "left-0")}
        aria-hidden="true"
      >
        <path d="M0 0H44L88 600H0Z" className="fill-post" />
        <path d="M32 0H44L88 600H66Z" className="fill-post-shade" />
        <path
          d="M44 0 88 600M32 0 66 600"
          className="fill-none stroke-foreground"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        viewBox="0 0 100 600"
        preserveAspectRatio="none"
        className={cn(post, "right-0")}
        aria-hidden="true"
      >
        <path d="M12 0H100V600H56Z" className="fill-post-shade" />
        <path d="M12 0H30L72 600H56Z" className="fill-post" />
        <path
          d="M12 0 56 600M30 0 72 600"
          className="fill-none stroke-foreground"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </>
  );
}

/** x, width and height of each building; heights stay low so the fare line reads above them. */
const BUILDINGS = [
  { x: -10, w: 150, h: 92 },
  { x: 132, w: 118, h: 66 },
  { x: 244, w: 170, h: 84 },
  { x: 406, w: 126, h: 58 },
  { x: 524, w: 160, h: 76 },
  { x: 676, w: 132, h: 52 },
  { x: 800, w: 176, h: 62 },
  { x: 968, w: 112, h: 46 },
  { x: 1072, w: 146, h: 70 },
];
const GROUND = 120;

/** Decorative: city rooftops with chimney pots along the bottom edge of the parent. */
export function Rooftops() {
  return (
    <svg
      viewBox="0 0 1200 120"
      className="absolute bottom-0 left-1/2 w-full min-w-[900px] -translate-x-1/2"
      aria-hidden="true"
    >
      <g
        className="stroke-foreground"
        strokeWidth="1.8"
        strokeLinejoin="round"
        filter="url(#ink-rough)"
      >
        {BUILDINGS.map(({ x, w, h }) => {
          const top = GROUND - h;
          const eaves = top + 26;
          return (
            <g key={x}>
              <path d={`M${x + w - 38} ${top + 6}v-18h22v18Z`} className="fill-facade-shade" />
              <path
                d={`M${x + w - 35} ${top - 12}v-8h5v8M${x + w - 27} ${top - 12}v-10h5v10`}
                className="fill-terracotta"
              />
              <path d={`M${x} ${eaves}l12-26h${w - 24}l12 26Z`} className="fill-roof" />
              <path
                d={`M${x} ${eaves}h${w}v${GROUND - eaves + 10}h${-w}Z`}
                className="fill-facade"
              />
              <path
                d={`M${x + w * 0.68} ${eaves}h${w * 0.32}v${GROUND - eaves + 10}h${-w * 0.2}Z`}
                className="fill-facade-shade stroke-none"
              />
              {[0.18, 0.44, 0.7].map((at) => (
                <g key={at}>
                  <path d={`M${x + w * at} ${top + 22}v-13h13v13Z`} className="fill-sunlit" />
                  <path d={`M${x + w * at} ${eaves + 24}v-15h12v15Z`} className="fill-olive" />
                </g>
              ))}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
