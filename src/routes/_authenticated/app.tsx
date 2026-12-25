import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

const TITLE = "儀表板 Dashboard | Flight Price Notifier";
const DESCRIPTION = "你的航線追蹤儀表板。";

export const Route = createFileRoute("/_authenticated/app")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AppHome,
});

function AppHome() {
  const { user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) {
      setSigningOut(false);
      toast.error("登出失敗，請再試一次。 Sign out failed. Please try again.");
      return;
    }
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8">
          <Logo />
          <Button variant="outline" onClick={handleSignOut} disabled={signingOut}>
            Sign out / 登出
          </Button>
        </div>
      </header>

      <main className="animate-rise-in mx-auto w-full max-w-7xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <h1 className="text-3xl font-bold tracking-tight wrap-anywhere sm:text-5xl">
          Hi {user.email}
        </h1>

        <div className="mt-10 rounded-xl border border-dashed border-input px-6 py-14 sm:px-10 sm:py-20">
          <p className="max-w-[36em] text-balance text-lg font-semibold leading-relaxed sm:text-xl">
            你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。
          </p>
          <p lang="en" className="mt-3 max-w-[75ch] leading-relaxed text-muted-foreground">
            Your dashboard is coming soon. Route-subscription will be added in the next milestone.
          </p>
        </div>
      </main>
    </div>
  );
}
