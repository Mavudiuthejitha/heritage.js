import SignUpForm from "@/components/auth/SignUpForm";

export const metadata = {
  title: "Register | Indian Heritage Explorer"
};

export default function RegisterPage() {
  return (
    <main className="mainWrapper auth-page">
      <h1 className="page-title">Create an Account</h1>
      <SignUpForm redirectTo="/auth/login" />
    </main>
  );
}
