import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getOrder } from "../api";

export default function OrderConfirm() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getOrder(id)
      .then((data) => { setOrder(data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, [id]);

  if (loading) return <p style={{ padding: "2rem", color: "var(--text-muted)" }}>Loading order…</p>;
  if (error) return <p style={{ padding: "2rem", color: "var(--red)" }}>Error: {error}</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "3rem auto", padding: "2rem 1.5rem" }}>

      {/* Success banner */}
      <div style={{
        background: "linear-gradient(135deg, var(--green-dark), var(--green-mid))",
        color: "var(--white)",
        borderRadius: "var(--radius)",
        padding: "2rem",
        textAlign: "center",
        marginBottom: "1.5rem",
      }}>
        <p style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>✅</p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", marginBottom: "0.4rem" }}>
          Order confirmed!
        </h1>
        <p style={{ opacity: 0.85 }}>
          Thanks, {order.customer_name}. Order #{order.id} has been placed.
        </p>
      </div>

      {/* Order items */}
      <div style={{
        background: "var(--white)",
        borderRadius: "var(--radius)",
        padding: "1.5rem",
        boxShadow: "var(--shadow-sm)",
        border: "1px solid var(--border)",
        marginBottom: "1.5rem",
      }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", marginBottom: "1rem" }}>
          Items ordered
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {order.items.map((item) => (
            <div key={item.id} style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              paddingBottom: "0.75rem",
              borderBottom: "1px solid var(--border)",
            }}>
              <img
                src={item.image_url}
                alt={item.name}
                style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "6px" }}
              />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{item.name}</p>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Qty: {item.quantity}</p>
              </div>
              <span style={{ fontWeight: 700, color: "var(--green-mid)" }}>
                €{(item.unit_price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          fontWeight: 700,
          fontSize: "1.05rem",
          marginTop: "1rem",
          paddingTop: "0.75rem",
          borderTop: "2px solid var(--border)",
        }}>
          <span>Total paid</span>
          <span style={{ color: "var(--green-mid)" }}>€{parseFloat(order.total).toFixed(2)}</span>
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <Link to="/" style={{
          background: "var(--green-dark)",
          color: "var(--white)",
          padding: "0.75rem 2rem",
          borderRadius: "10px",
          fontWeight: 600,
          display: "inline-block",
        }}>
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
