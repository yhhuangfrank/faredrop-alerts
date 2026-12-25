import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/AuthForm";

const TITLE = "註冊 Sign up | Flight Price Notifier";
const DESCRIPTION = "註冊 Flight Price Notifier，設定航線與目標價，機票降價就通知你。";

export const Route = createFileRoute("/signup")({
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
  component: SignUpPage,
});

function SignUpPage() {
  return <AuthForm key="signup" mode="signup" />;
}
