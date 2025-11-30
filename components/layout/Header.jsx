"use client";

import Link from "next/link";
import ThemeToggle from "../ui/ThemeToggle";

export default function Header() {
  return (
    <header className="header">
      <div className="navWrapper">
        <Link className="logo" href="/">Indian Heritage Explorer</Link>

        <nav className="navLinks">
          <Link href="/explore">Explore</Link>
          <Link href="/virtual-tours">Virtual Tours</Link>
          <Link href="/dashboard">Dashboard</Link>
        </nav>

        <ThemeToggle />
      </div>

      <style jsx>{`
        .header {
          background: var(--card);
          border-bottom: 1px solid rgba(0,0,0,0.08);
          padding: 18px 0;
          position: sticky;
          top: 0;
          z-index: 20;
        }
        .navWrapper {
          max-width: 1200px;
          margin: auto;
          padding: 0 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .logo {
          font-weight: 700;
          font-size: 20px;
        }
        .navLinks a {
          margin-left: 24px;
          font-size: 16px;
          opacity: 0.85;
          transition: opacity var(--transition);
        }
        .navLinks a:hover {
          opacity: 1;
        }
      `}</style>
    </header>
  );
}
