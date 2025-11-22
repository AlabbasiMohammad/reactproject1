import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";

interface LayoutProps {
  title?: string;
  children?: React.ReactNode;
}

/**
 * Application layout used across pages.
 * - Sets document.title when `title` is provided.
 * - Renders a simple header, navigation, main content area and footer.
 * - Supports nested route rendering via <Outlet /> if `children` is not provided.
 */
export default function Layout({ title, children }: LayoutProps) {
  useEffect(() => {
    const defaultTitle = "reactproject1";
    document.title = title ? `${title} — ${defaultTitle}` : defaultTitle;
  }, [title]);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>
          <a href="/" style={styles.brandLink}>
            reactproject1
          </a>
        </div>
        <nav style={styles.nav}>
          <a href="/" style={styles.navLink}>
            Home
          </a>
          <a href="/about" style={styles.navLink}>
            About
          </a>
          <a href="/contact" style={styles.navLink}>
            Contact
          </a>
        </nav>
      </header>

      <main style={styles.main} role="main">
        {children ?? <Outlet />}
      </main>

      <footer style={styles.footer}>
        <span>© {new Date().getFullYear()} reactproject1</span>
      </footer>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    display: "flex",
    minHeight: "100vh",
    flexDirection: "column",
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    color: "#111",
    background: "#fff",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 20px",
    borderBottom: "1px solid #e6e6e6",
    background: "#fafafa",
  },
  brand: {
    fontWeight: 600,
    fontSize: 18,
  },
  brandLink: {
    textDecoration: "none",
    color: "inherit",
  },
  nav: {
    display: "flex",
    gap: 12,
  },
  navLink: {
    textDecoration: "none",
    color: "#0366d6",
    fontSize: 14,
  },
  main: {
    flex: 1,
    padding: 24,
    maxWidth: 1100,
    margin: "0 auto",
    width: "100%",
  },
  footer: {
    padding: "12px 20px",
    borderTop: "1px solid #e6e6e6",
    textAlign: "center",
    fontSize: 13,
    background: "#fafafa",
  },
};