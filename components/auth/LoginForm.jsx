// components/auth/LoginForm.jsx
"use client";
import { useState } from "react";
import axios from "axios";

export default function LoginForm({ redirectTo = "/" }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  function onChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    if (!form.email || !form.password) return setError("Enter both fields");
    setLoading(true);
    try {
      const res = await axios.post("/api/auth/login", { email: form.email, password: form.password });
      if (res.status === 200) {
        window.location.href = redirectTo;
      } else setError(res.data?.error || "Login failed");
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally { setLoading(false); }
  }

  return (
    <form onSubmit={onSubmit} className="auth-form card">
      <h3>Login</h3>
      {error && <div className="error">{error}</div>}
      <label>Email<input name="email" value={form.email} onChange={onChange} /></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={onChange} /></label>
      <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
    </form>
  );
}
