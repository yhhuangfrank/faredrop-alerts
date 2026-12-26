import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Link, Outlet, ScrollRestoration, useRevalidator, useRouteError } from "react-router";

import { SleepingCat } from "@/components/SleepingCat";
import { Toaster } from "@/components/ui/sonner";
import { usePageMeta } from "@/hooks/usePageMeta";
import { sessionUserQuery } from "@/hooks/useSessionUser";
import { supabase } from "@/integrations/supabase/client";

import { reportLovableError } from "../lib/lovable-error-reporting";

export function NotFound() {
  usePageMeta({
    title: "Flight Price Notifier 機票降價通知",
    description: "設定航線與目標價，機票降價就通知你。",
    twitterCard: "summary_large_image",
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <SleepingCat className="mx-auto w-44" />
        <h1 className="font-brush text-9xl text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">找不到這個頁面</h2>
        <p className="mt-2 text-muted-foreground">This page doesn't exist or has moved.</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center ink-box rounded-lg px-4 py-2 font-bold text-primary-foreground [--ink-fill:var(--primary)]"
          >
            回首頁 / Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export function RootError() {
  const error = useRouteError();
  useEffect(() => {
    reportLovableError(error, { boundary: "root_error_boundary" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">頁面載入失敗</h1>
        <p className="mt-2 text-muted-foreground">
          Something went wrong. Try again, or go back to the home page.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center ink-box rounded-lg px-4 py-2 font-bold text-primary-foreground [--ink-fill:var(--primary)]"
          >
            重試 / Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center ink-box rounded-lg px-4 py-2 font-bold text-foreground hover:[--ink-fill:var(--accent)]"
          >
            回首頁 / Home
          </a>
        </div>
      </div>
    </div>
  );
}

export function RootLayout() {
  const queryClient = useQueryClient();
  const { revalidate } = useRevalidator();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (event === "SIGNED_OUT") {
        queryClient.setQueryData(sessionUserQuery.queryKey, null);
      } else {
        void queryClient.invalidateQueries();
      }
      // Re-runs the /app gate, so signing out in another tab leaves the page.
      void revalidate();
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient, revalidate]);

  return (
    <>
      <Outlet />
      <ScrollRestoration />
      <Toaster theme="light" position="top-center" />
    </>
  );
}
