"use client";

import { useEffect } from "react";

export default function LogoutPage() {
  useEffect(() => {
    async function logout() {
      await fetch("/api/auth/logout", { method: "POST" });
      window.location.href = "/";
    }
    logout();
  }, []);

  return (
    <main className="mainWrapper" style={{ paddingTop: "80px" }}>
      <h2>Logging you out...</h2>
    </main>
  );
}
