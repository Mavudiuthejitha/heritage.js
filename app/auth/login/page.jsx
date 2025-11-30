import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Login | Indian Heritage Explorer"
};

export default function LoginPage() {
  return (
    <main className="mainWrapper auth-page">
      <h1 className="page-title">Login</h1>
      <LoginForm redirectTo="/" />
    </main>
  );
}
