import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/AuthForm";

const TITLE = "登入 Sign in | Flight Price Notifier";
const DESCRIPTION = "登入 Flight Price Notifier，設定航線與目標價，機票降價就通知你。";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  return <AuthForm key="signin" mode="signin" />;
}
