import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct } from "../api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addItem, cart } = useCart();
  const inCart = cart.find((i) => i.id === product?.id);

  useEffect(() => {
    getProduct(id)
      .then((data) => { setProduct(data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, [id]);

  if (loading) return <p style={{ padding: "2rem", color: "var(--text-muted)" }}>Loading…</p>;
  if (error) return <p style={{ padding: "2rem", color: "var(--red)" }}>Error: {error}</p>;

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      <Link to="/" style={{ color: "var(--green-mid)", fontSize: "0.9rem", fontWeight: 500 }}>
        ← Back to products
      </Link>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "2.5rem",
        marginTop: "1.5rem",
        background: "var(--white)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
        boxShadow: "var(--shadow-md)",
      }}>
        <img
          src={product.image_url}
          alt={product.name}
          style={{ width: "100%", height: "320px", objectFit: "cover" }}
        />

        <div style={{ padding: "2rem 2rem 2rem 0", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <span style={{
            background: "var(--green-pale)",
            color: "var(--green-mid)",
            fontSize: "0.75rem",
            fontWeight: 600,
            padding: "3px 10px",
            borderRadius: "999px",
            width: "fit-content",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}>
            {product.category}
          </span>

          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", lineHeight: 1.2, color: "var(--green-dark)" }}>
            {product.name}
          </h1>

          <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
            {product.description}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "auto" }}>
            <span style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--green-mid)" }}>
              €{parseFloat(product.price).toFixed(2)}
            </span>
            <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
              {product.stock} in stock
            </span>
          </div>

          <button
            onClick={() => addItem(product)}
            style={{
              background: inCart ? "var(--green-light)" : "var(--green-dark)",
              color: "var(--white)",
              border: "none",
              padding: "0.85rem 1.5rem",
              borderRadius: "10px",
              fontSize: "1rem",
              fontWeight: 600,
              transition: "background 0.2s",
              marginTop: "0.5rem",
            }}
          >
            {inCart ? "✓ Added to cart" : "Add to cart"}
          </button>

          {inCart && (
            <Link to="/cart" style={{
              textAlign: "center",
              color: "var(--green-mid)",
              fontSize: "0.9rem",
              fontWeight: 500,
            }}>
              View cart →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
