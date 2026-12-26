import { AuthForm } from "@/components/AuthForm";
import { usePageMeta } from "@/hooks/usePageMeta";

const TITLE = "註冊 Sign up | Flight Price Notifier";
const DESCRIPTION = "註冊 Flight Price Notifier，設定航線與目標價，機票降價就通知你。";

export function SignUpPage() {
  usePageMeta({ title: TITLE, description: DESCRIPTION });

  return <AuthForm key="signup" mode="signup" />;
}
