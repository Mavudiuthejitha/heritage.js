// app/auth/login/page.jsx
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="mainWrapper">
      <h1>Sign in</h1>
      <LoginForm redirectTo="/" />
    </main>
  );
}
