import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const categoryColors = {
  "Pain Relief":  { bg: "#e8f5e9", text: "#2e7d32" },
  "Allergy":      { bg: "#e3f2fd", text: "#1565c0" },
  "Digestive":    { bg: "#fff3e0", text: "#e65100" },
  "Cough & Cold": { bg: "#fce4ec", text: "#880e4f" },
  "Antibiotic":   { bg: "#f3e5f5", text: "#6a1b9a" },
  "Skin":         { bg: "#e0f7fa", text: "#006064" },
  "Vitamins":     { bg: "#fffde7", text: "#f57f17" },
};

export default function ProductCard({ product }) {
  const { addItem, cart } = useCart();
  const inCart = cart.find((i) => i.id === product.id);
  const color = categoryColors[product.category] || { bg: "#f0f0f0", text: "#333" };

  return (
    <div style={{
      background: "var(--white)",
      borderRadius: "var(--radius)",
      overflow: "hidden",
      boxShadow: "var(--shadow-sm)",
      border: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      transition: "transform 0.15s, box-shadow 0.15s",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "var(--shadow-md)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "var(--shadow-sm)";
      }}
    >
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image_url}
          alt={product.name}
          style={{ width: "100%", height: "160px", objectFit: "cover" }}
        />
      </Link>

      <div style={{ padding: "1rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <span style={{
          background: color.bg,
          color: color.text,
          fontSize: "0.72rem",
          fontWeight: 600,
          padding: "2px 8px",
          borderRadius: "999px",
          width: "fit-content",
          textTransform: "uppercase",
          letterSpacing: "0.04em",
        }}>
          {product.category}
        </span>

        <Link to={`/products/${product.id}`}>
          <h3 style={{
            fontFamily: "var(--font-display)",
            fontSize: "1rem",
            lineHeight: 1.3,
            color: "var(--green-dark)",
          }}>
            {product.name}
          </h3>
        </Link>

        <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", flex: 1 }}>
          {product.description?.slice(0, 70)}…
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "0.5rem" }}>
          <span style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--green-mid)" }}>
            €{parseFloat(product.price).toFixed(2)}
          </span>

          <button
            onClick={() => addItem(product)}
            style={{
              background: inCart ? "var(--green-light)" : "var(--green-dark)",
              color: "var(--white)",
              border: "none",
              padding: "0.4rem 0.9rem",
              borderRadius: "8px",
              fontSize: "0.82rem",
              fontWeight: 600,
              transition: "background 0.2s",
            }}
          >
            {inCart ? "✓ Added" : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
