const MESSAGES: Record<string, string> = {
  invalid_credentials: "Email 或密碼不正確。 Incorrect email or password.",
  user_already_exists: "這個 email 已經註冊過，請直接登入。 This email already has an account.",
  email_exists: "這個 email 已經註冊過，請直接登入。 This email already has an account.",
  weak_password: "密碼太容易被猜到，請換一組。 Choose a stronger password.",
  email_address_invalid: "請輸入有效的 email。 Enter a valid email address.",
  email_not_confirmed: "請先到信箱點擊確認連結。 Confirm your email first.",
  over_request_rate_limit: "嘗試次數過多，請稍後再試。 Too many attempts. Try again later.",
};

export function authErrorMessage(code: string | undefined): string {
  return (
    (code ? MESSAGES[code] : undefined) ??
    "目前無法完成，請稍後再試。 Something went wrong. Please try again."
  );
}
