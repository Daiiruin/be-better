import { Home, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import "./BottomNav.css";

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/dashboard" className="nav-link">
        {({ isActive }) => (
          <Home size={24} className={isActive ? "active" : ""} />
        )}
      </NavLink>
      <NavLink to="/profile" className="nav-link">
        {({ isActive }) => (
          <User size={24} className={isActive ? "active" : ""} />
        )}
      </NavLink>
    </nav>
  );
}
