import { AuthForm } from "@/components/AuthForm";
import { usePageMeta } from "@/hooks/usePageMeta";

const TITLE = "登入 Sign in | Flight Price Notifier";
const DESCRIPTION = "登入 Flight Price Notifier，設定航線與目標價，機票降價就通知你。";

export function AuthPage() {
  usePageMeta({ title: TITLE, description: DESCRIPTION });

  return <AuthForm key="signin" mode="signin" />;
}
