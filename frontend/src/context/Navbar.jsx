import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();

  return (
    <nav style={{
      background: "var(--green-dark)",
      color: "var(--white)",
      padding: "0 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "64px",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
    }}>
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <span style={{ fontSize: "1.5rem" }}>💊</span>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", letterSpacing: "-0.02em" }}>
          MediCart
        </span>
      </Link>

      <Link to="/cart" style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        background: count > 0 ? "var(--green-light)" : "rgba(255,255,255,0.12)",
        padding: "0.4rem 1rem",
        borderRadius: "999px",
        fontWeight: 500,
        fontSize: "0.95rem",
        transition: "background 0.2s",
      }}>
        🛒 Cart
        {count > 0 && (
          <span style={{
            background: "var(--white)",
            color: "var(--green-dark)",
            borderRadius: "999px",
            padding: "0 0.45rem",
            fontSize: "0.78rem",
            fontWeight: 700,
            minWidth: "20px",
            textAlign: "center",
          }}>
            {count}
          </span>
        )}
      </Link>
    </nav>
  );
}
