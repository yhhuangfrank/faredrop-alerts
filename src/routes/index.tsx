import { createFileRoute, Link } from "@tanstack/react-router";

import { FareDrop } from "@/components/FareDrop";
import { Features } from "@/components/Features";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { useSessionUser } from "@/hooks/useSessionUser";

const TITLE = "Flight Price Notifier：機票降價通知";
const DESCRIPTION =
  "設定航線與目標價，機票降價就通知你。Set a route and a target price — we email you when the fare drops.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const user = useSessionUser();

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <header className="sticky top-0 z-10 bg-background/85 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8">
          <Logo />
          <Button asChild>
            {user ? (
              <Link to="/app">Dashboard / 儀表板</Link>
            ) : (
              <Link to="/auth">Sign in / 登入</Link>
            )}
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section>
          <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-12">
            <h1
              lang="en"
              className="animate-rise-in text-[clamp(3.25rem,11vw,9rem)] font-extrabold leading-[0.92] tracking-[-0.045em]"
            >
              <span className="block">Flight Price</span>
              <span className="block">Notifier</span>
            </h1>
            <div className="animate-rise-in mt-7 flex flex-col items-start gap-6">
              <div>
                <p className="text-xl font-bold leading-snug sm:text-3xl">
                  <span className="inline-block">設定航線與目標價，</span>
                  <span className="inline-block">機票降價就通知你</span>
                </p>
                <p lang="en" className="mt-2 text-base text-muted-foreground sm:text-lg">
                  Set a route and a target price — we email you when the fare drops.
                </p>
              </div>
              {!user && (
                <Button asChild variant="outline" size="lg">
                  <Link to="/signup">Sign up / 註冊</Link>
                </Button>
              )}
            </div>
          </div>
          <FareDrop className="mt-10" />
        </section>

        <Features />
      </main>

      <SiteFooter />
    </div>
  );
}
