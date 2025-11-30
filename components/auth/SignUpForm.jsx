// components/auth/SignUpForm.jsx
"use client";
import { useState } from "react";
import axios from "axios";

export default function SignUpForm({ redirectTo = "/login" }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!form.name || !form.email || !form.password) return setError("All fields required");
    if (form.password.length < 6) return setError("Password must be at least 6 chars");
    if (form.password !== form.confirm) return setError("Passwords do not match");

    setLoading(true);
    try {
      const res = await axios.post("/api/auth/register", { name: form.name, email: form.email, password: form.password });
      if (res.status === 201) {
        window.location.href = redirectTo;
      } else {
        setError(res.data?.error || "Registration failed");
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="auth-form card">
      <h3>Sign Up</h3>
      {error && <div className="error">{error}</div>}
      <label>Name<input name="name" value={form.name} onChange={onChange} /></label>
      <label>Email<input name="email" value={form.email} onChange={onChange} /></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={onChange} /></label>
      <label>Confirm<input type="password" name="confirm" value={form.confirm} onChange={onChange} /></label>
      <button type="submit" disabled={loading}>{loading ? "Please wait..." : "Create account"}</button>
    </form>
  );
}
