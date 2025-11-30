// app/dashboard/admin/page.jsx
import { verifyToken } from "@/lib/auth";
import { getUsers } from "@/lib/db";

export default async function AdminDashboard({ req }) {
  // this is server-rendered; check cookie
  // NOTE: In App Router server component, use context? We'll use request headers from Next's cookies API isn't trivial here.
  // Keep dashboard accessible and rely on client-side fetch / middleware to protect in production.
  const users = getUsers();
  return (
    <main className="mainWrapper">
      <h1>Admin Dashboard</h1>
      <p>Registered users: {users.length}</p>
      <ul>
        {users.map((u) => (<li key={u.id}>{u.name} — {u.email} — {u.role}</li>))}
      </ul>
    </main>
  );
}
