import { useState } from "react";
import { Menu, Search, Bell } from "lucide-react";
import Sidebar from "./Sidebar";

export default function Layout({ children, title, subtitle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setMenuOpen(true)}><Menu size={21}/></button>
          <div className="breadcrumb">HAMID <span>/</span> ADMINISTRATION</div>
          <div className="topbar-right"><div className="top-search"><Search size={16}/><span>Store workspace</span></div><button className="icon-button notification" title="Notifications"><Bell size={18}/></button><div className="top-avatar">H</div></div>
        </header>
        <section className="page-content">
          <div className="page-heading"><div><div className="eyebrow">OVERVIEW</div><h1>{title}</h1><p>{subtitle}</p></div><div className="date-pill">HAMID · ADMIN</div></div>
          {children}
          <footer className="footer">© {new Date().getFullYear()} HAMID LUXURY STORE <span>CRAFTED FOR EXCELLENCE</span></footer>
        </section>
      </main>
    </div>
  );
}