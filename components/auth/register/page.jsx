// app/auth/register/page.jsx
import SignUpForm from "@/components/auth/SignUpForm";

export default function RegisterPage() {
  return (
    <main className="mainWrapper">
      <h1>Register</h1>
      <SignUpForm redirectTo="/auth/login" />
    </main>
  );
}
