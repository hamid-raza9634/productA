import { NavLink } from "react-router-dom";
import { LayoutDashboard, Package, LogOut, Gem, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ open, onClose }) {
  const { logout } = useAuth();
  return (
    <>
      {open && <button className="mobile-scrim" onClick={onClose} aria-label="Close menu" />}
      <aside className={"sidebar " + (open ? "sidebar-open" : "")}>
        <div className="brand">
          <div className="brand-mark"><Gem size={21} /></div>
          <div><div className="brand-name">HAMID</div><div className="brand-sub">LUXURY STORE</div></div>
          <button className="icon-button sidebar-close" onClick={onClose}><X size={18}/></button>
        </div>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="nav-links">
          <NavLink to="/" end onClick={onClose}><LayoutDashboard size={18}/> Dashboard</NavLink>
          <NavLink to="/products" onClick={onClose}><Package size={18}/> Products</NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="admin-chip"><div className="avatar">H</div><div><strong>Administrator</strong><small>Store manager</small></div></div>
          <button className="logout-button" onClick={logout}><LogOut size={17}/> Sign out</button>
        </div>
      </aside>
    </>
  );
}