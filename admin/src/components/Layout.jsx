import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV = [
  { to: "/", label: "Dashboard", icon: "⊞" },
  { to: "/clientes", label: "Clientes", icon: "👥" },
  { to: "/cotizaciones", label: "Cotizaciones", icon: "📋" },
  { to: "/pedidos", label: "Pedidos", icon: "📦" },
];

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-brand">
          <span className="brand-mark">R</span>
          <span className="brand-name">Reyna<b>Admin</b></span>
        </div>
        <nav className="sidebar-nav">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`nav-item ${pathname === n.to || (n.to !== "/" && pathname.startsWith(n.to)) ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </Link>
          ))}
        </nav>
        <a
          href="../index.html"
          className="nav-item"
          style={{ marginTop: "auto", opacity: 0.6, fontSize: ".8rem" }}
        >
          <span className="nav-icon">🌐</span>
          Ver sitio web
        </a>
      </aside>
      {open && <div className="sidebar-backdrop" onClick={() => setOpen(false)} />}
      <div className="main-area">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setOpen((v) => !v)}>☰</button>
          <span className="topbar-title">
            {NAV.find((n) => pathname === n.to || (n.to !== "/" && pathname.startsWith(n.to)))?.label ?? "Panel"}
          </span>
        </header>
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
