import { FeatureCard } from "@/components/FeatureCard";
import { MessageBubble } from "@/components/MessageBubble";
import { SleepingCat } from "@/components/SleepingCat";

function RouteLine({ to, toEn, stop }: { to: string; toEn: string; stop: string }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 text-2xl font-bold sm:gap-6 sm:text-4xl">
      <span>台北</span>
      <span className="relative h-1 rounded-full bg-foreground">
        <span
          className="absolute -top-2 size-5 -translate-x-1/2 rounded-full border-3 border-foreground bg-coral"
          style={{ left: stop }}
        />
      </span>
      <span>
        {to}
        <span lang="en" className="ml-2 text-sm font-bold text-foreground/80">
          {toEn}
        </span>
      </span>
    </div>
  );
}

export function Features() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <h2 className="reveal-on-scroll text-3xl font-bold leading-tight sm:text-5xl">
        <span className="inline-block">哪天飛都可以，</span>
        <span className="inline-block">票價在預算內就好。</span>
        <span lang="en" className="mt-3 block text-lg font-normal text-muted-foreground">
          Fly any day, as long as the fare fits your budget.
        </span>
      </h2>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <FeatureCard
          className="[--ink-fill:linear-gradient(112deg,var(--sky-low)_0_38%,var(--sky)_38.2%)] lg:col-span-7"
          title="盯緊熱門航線"
          titleEn="Always-on route watching"
          description="持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。"
        >
          <div className="space-y-7">
            <RouteLine to="東京" toEn="Tokyo" stop="68%" />
            <RouteLine to="首爾" toEn="Seoul" stop="34%" />
          </div>
        </FeatureCard>

        <FeatureCard
          className="[--ink-fill:linear-gradient(112deg,var(--sunlit)_0_46%,var(--coral)_46.2%)] lg:col-span-5"
          title="達標自動通知"
          titleEn="Target-price email alerts"
          description="低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。"
        >
          <div className="ink-box rounded-xl p-5 [--ink-fill:var(--card)]">
            <div className="flex items-center gap-3">
              <MessageBubble className="w-11 shrink-0" />
              <span className="font-semibold">票價低於你的目標價了</span>
            </div>
            <span className="mt-4 inline-block font-semibold text-primary underline underline-offset-4">
              立即訂購
            </span>
          </div>
        </FeatureCard>

        <FeatureCard
          className="mt-24 [--ink-fill:linear-gradient(112deg,var(--post)_0_30%,var(--secondary)_30.2%)] lg:col-span-12 lg:flex-row-reverse lg:items-center"
          title="隨時取消"
          titleEn="Cancel anytime"
          description="月訂閱制，不想用隨時停，沒有綁約。"
        >
          <SleepingCat className="absolute -top-20 right-8 w-40 sm:-top-27 sm:right-16 sm:w-56" />
          <div className="flex items-center gap-5 text-2xl font-bold sm:text-4xl lg:justify-end">
            <span className="text-foreground/75 line-through decoration-2">每月訂閱</span>
            <span className="flex h-9 w-16 items-center rounded-full border-3 border-foreground bg-card p-1">
              <span className="size-5 rounded-full bg-primary" />
            </span>
            <span>已停止</span>
          </div>
        </FeatureCard>
      </div>
    </section>
  );
}
