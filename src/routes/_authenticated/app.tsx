import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import { Logo } from "@/components/Logo";
import { SleepingCat } from "@/components/SleepingCat";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/usePageMeta";
import { supabase } from "@/integrations/supabase/client";

import { useAuthenticatedUser } from "./route";

const TITLE = "儀表板 Dashboard | Flight Price Notifier";
const DESCRIPTION = "你的航線追蹤儀表板。";

export function AppHome() {
  usePageMeta({ title: TITLE, description: DESCRIPTION, noindex: true });
  const user = useAuthenticatedUser();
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
    await navigate("/auth", { replace: true });
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b-3">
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

        <div className="relative mt-28 ink-box rounded-2xl px-6 [--ink-fill:linear-gradient(112deg,var(--post)_0_34%,var(--secondary)_34.2%)] py-14 sm:px-10 sm:py-20">
          <SleepingCat className="absolute -top-19 right-6 w-40 sm:right-14 sm:-top-23 sm:w-48" />
          <p className="max-w-[36em] text-balance text-lg font-semibold leading-relaxed sm:text-xl">
            你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。
          </p>
          <p lang="en" className="mt-3 max-w-[75ch] leading-relaxed text-foreground/85">
            Your dashboard is coming soon. Route-subscription will be added in the next milestone.
          </p>
        </div>
      </main>
    </div>
  );
}
