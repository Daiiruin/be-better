import { NavLink } from "react-router-dom";

export default function BottomNav() {
  const navStyle: React.CSSProperties = {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: "60px",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    background: "#ffffff",
    borderTop: "1px solid #ddd",
  };

  const linkStyle: React.CSSProperties = {
    textDecoration: "none",
    color: "#555",
    fontSize: "14px",
  };

  const activeStyle: React.CSSProperties = {
    color: "#317EFB",
    fontWeight: "bold",
  };

  return (
    <nav style={navStyle}>
      <NavLink
        to="/dashboard"
        style={({ isActive }) => (isActive ? activeStyle : linkStyle)}
      >
        Dashboard
      </NavLink>
      <NavLink
        to="/profile"
        style={({ isActive }) => (isActive ? activeStyle : linkStyle)}
      >
        Profil
      </NavLink>
    </nav>
  );
}
