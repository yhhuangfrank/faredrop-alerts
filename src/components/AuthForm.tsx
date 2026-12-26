import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";

import { FareDrop } from "@/components/FareDrop";
import { Logo } from "@/components/Logo";
import { Sky } from "@/components/Sky";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSessionUser } from "@/hooks/useSessionUser";
import { supabase } from "@/integrations/supabase/client";
import { authErrorMessage } from "@/lib/authErrors";

const COPY = {
  signin: {
    title: "登入",
    titleEn: "Sign in",
    submit: "登入 / Sign in",
    pending: "登入中…",
    switchText: "還沒有帳號？",
    switchLabel: "註冊 / Sign up",
    switchTo: "/signup",
  },
  signup: {
    title: "註冊",
    titleEn: "Sign up",
    submit: "註冊 / Sign up",
    pending: "註冊中…",
    switchText: "已經有帳號？",
    switchLabel: "登入 / Sign in",
    switchTo: "/auth",
  },
} as const;

export function AuthForm({ mode }: { mode: keyof typeof COPY }) {
  const copy = COPY[mode];
  const navigate = useNavigate();
  const user = useSessionUser();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);

  if (user) return <Navigate to="/app" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    setPending(true);
    setError(null);
    try {
      const { data, error: authError } =
        mode === "signup"
          ? await supabase.auth.signUp({
              email,
              password,
              options: { emailRedirectTo: window.location.origin },
            })
          : await supabase.auth.signInWithPassword({ email, password });

      if (authError) {
        setError(authErrorMessage(authError.code));
      } else if (data.session) {
        await navigate("/app", { replace: true });
      } else {
        // Only reached when the auth backend requires email confirmation.
        setAwaitingConfirmation(true);
      }
    } catch {
      setError(authErrorMessage(undefined));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-5 py-4 sm:px-8">
        <header className="flex h-10 items-center">
          <Logo />
        </header>

        <main className="animate-rise-in mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="text-5xl font-bold">
            {copy.title}{" "}
            <span lang="en" className="font-brush text-3xl font-normal text-muted-foreground">
              {copy.titleEn}
            </span>
          </h1>

          {awaitingConfirmation ? (
            <p role="status" className="mt-6 leading-relaxed">
              請到信箱點擊確認連結，再回來登入。
              <span lang="en" className="mt-1 block text-muted-foreground">
                Check your email to confirm your account, then sign in.
              </span>
            </p>
          ) : (
            <form method="post" onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="user@example.com"
                  className="h-12"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">密碼 / Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  className="h-12"
                  required
                  {...(mode === "signup"
                    ? { minLength: 8, "aria-describedby": "password-hint" }
                    : {})}
                />
                {mode === "signup" && (
                  <p id="password-hint" className="text-base text-muted-foreground">
                    至少 8 個字元 / At least 8 characters
                  </p>
                )}
              </div>

              {error && (
                <p role="alert" className="font-bold leading-relaxed text-destructive">
                  {error}
                </p>
              )}

              <Button type="submit" size="lg" className="w-full" disabled={pending}>
                {pending ? copy.pending : copy.submit}
              </Button>
            </form>
          )}

          <p className="mt-6 text-base text-muted-foreground">
            {copy.switchText}{" "}
            <Link
              to={copy.switchTo}
              className="inline-block py-2 font-semibold text-primary underline-offset-4 hover:underline"
            >
              {copy.switchLabel}
            </Link>
          </p>
        </main>
      </div>

      <aside className="hidden flex-col justify-between relative isolate overflow-hidden border-l-3 pt-24 lg:flex">
        <Sky />
        <p className="px-12 text-4xl font-bold leading-snug tracking-tight">
          <span className="block">設定航線與目標價，</span>
          <span className="block">機票降價就通知你</span>
        </p>
        <FareDrop className="h-[45vh] sm:h-[45vh]" />
      </aside>
    </div>
  );
}
