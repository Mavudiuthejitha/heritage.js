// app/layout.jsx
import Link from "next/link";
import "@/styles/globals.css";
import "@/styles/theme.css";
import "@/styles/cards.css";
import ThemeToggle from "@/components/ui/ThemeToggle";

export const metadata = {
  title: "Indian Heritage Explorer",
  description: "Explore heritage sites",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Skip link for keyboard users */}
        <a className="skip-link" href="#main-content">Skip to content</a>

        {/* ---------- HEADER ---------- */}
        <header className="site-header" role="banner">
          <div className="header-inner mainWrapper">

            {/* Brand */}
            <div className="brand">
              <Link href="/" className="brand-link">
                <span className="brand-title">Indian Heritage Explorer</span>
              </Link>
            </div>

            {/* Mobile menu toggle (pure CSS) */}
            <input id="nav-toggle" className="nav-toggle" type="checkbox" aria-hidden />
            <label htmlFor="nav-toggle" className="nav-toggle-label" aria-hidden>
              <span />
            </label>

            {/* Navigation */}
            <nav className="site-nav" role="navigation" aria-label="Main navigation">
              <ul className="nav-list">
                <li><Link href="/explore" className="nav-link">Explore</Link></li>
                <li><Link href="/virtual-tours" className="nav-link">Virtual Tours</Link></li>

                {/* Auth / dashboard links */}
                <li><Link href="/auth/login" className="nav-link">Login</Link></li>
                <li><Link href="/auth/register" className="nav-link">Register</Link></li>
                <li><Link href="/dashboard/user" className="nav-link">Dashboard</Link></li>
                <li><Link href="/dashboard/admin" className="nav-link">Admin</Link></li>
                <li><Link href="/auth/logout" className="nav-link">Logout</Link></li>

                {/* Theme toggle (client component) */}
                <li className="nav-control">
                  <ThemeToggle />
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* ---------- MAIN ---------- */}
        <main id="main-content" className="mainWrapper page-content" role="main">
          {children}
        </main>

        {/* ---------- FOOTER ---------- */}
        <footer className="footer mainWrapper" role="contentinfo">
          <div>
            © {new Date().getFullYear()} Indian Heritage Explorer — Built with ❤️
          </div>
        </footer>
      </body>
    </html>
  );
}
