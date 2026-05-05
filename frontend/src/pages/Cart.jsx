import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../api";

export default function Cart() {
  const { cart, removeItem, updateQty, clearCart, total } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ customer_name: "", customer_email: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCheckout = async () => {
    if (!form.customer_name || !form.customer_email) {
      setError("Please fill in your name and email.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const result = await placeOrder({
        customer_name: form.customer_name,
        customer_email: form.customer_email,
        items: cart.map((i) => ({ product_id: i.id, quantity: i.quantity })),
      });
      clearCart();
      navigate(`/orders/${result.order.id}`);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: "600px", margin: "4rem auto", padding: "2rem", textAlign: "center" }}>
        <p style={{ fontSize: "3rem", marginBottom: "1rem" }}>🛒</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", marginBottom: "0.5rem" }}>
          Your cart is empty
        </h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
          Add some medicines to get started.
        </p>
        <Link to="/" style={{
          background: "var(--green-dark)",
          color: "var(--white)",
          padding: "0.7rem 1.5rem",
          borderRadius: "10px",
          fontWeight: 600,
        }}>
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", marginBottom: "1.5rem", color: "var(--green-dark)" }}>
        Your cart
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "2rem", alignItems: "start" }}>

        {/* Cart items */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {cart.map((item) => (
            <div key={item.id} style={{
              background: "var(--white)",
              borderRadius: "var(--radius)",
              padding: "1rem",
              display: "flex",
              gap: "1rem",
              alignItems: "center",
              boxShadow: "var(--shadow-sm)",
              border: "1px solid var(--border)",
            }}>
              <img
                src={item.image_url}
                alt={item.name}
                style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: "8px" }}
              />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, color: "var(--green-dark)" }}>{item.name}</p>
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{item.category}</p>
              </div>

              {/* Quantity control */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <button
                  onClick={() => item.quantity > 1 ? updateQty(item.id, item.quantity - 1) : removeItem(item.id)}
                  style={{ width: "28px", height: "28px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--cream)", fontWeight: 700, fontSize: "1rem" }}
                >−</button>
                <span style={{ minWidth: "24px", textAlign: "center", fontWeight: 600 }}>{item.quantity}</span>
                <button
                  onClick={() => updateQty(item.id, item.quantity + 1)}
                  style={{ width: "28px", height: "28px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--cream)", fontWeight: 700, fontSize: "1rem" }}
                >+</button>
              </div>

              <span style={{ fontWeight: 700, color: "var(--green-mid)", minWidth: "60px", textAlign: "right" }}>
                €{(item.price * item.quantity).toFixed(2)}
              </span>

              <button
                onClick={() => removeItem(item.id)}
                style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: "1.1rem", padding: "0.25rem" }}
              >✕</button>
            </div>
          ))}
        </div>

        {/* Order summary + checkout form */}
        <div style={{
          background: "var(--white)",
          borderRadius: "var(--radius)",
          padding: "1.5rem",
          boxShadow: "var(--shadow-sm)",
          border: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem" }}>Order summary</h2>

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1.1rem" }}>
              <span>Total</span>
              <span style={{ color: "var(--green-mid)" }}>€{total.toFixed(2)}</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <input
              name="customer_name"
              placeholder="Your full name"
              value={form.customer_name}
              onChange={handleChange}
              style={{
                padding: "0.6rem 0.9rem",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontFamily: "var(--font-body)",
                outline: "none",
              }}
            />
            <input
              name="customer_email"
              type="email"
              placeholder="Email address"
              value={form.customer_email}
              onChange={handleChange}
              style={{
                padding: "0.6rem 0.9rem",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontFamily: "var(--font-body)",
                outline: "none",
              }}
            />
          </div>

          {error && <p style={{ color: "var(--red)", fontSize: "0.85rem" }}>{error}</p>}

          <button
            onClick={handleCheckout}
            disabled={submitting}
            style={{
              background: submitting ? "var(--green-light)" : "var(--green-dark)",
              color: "var(--white)",
              border: "none",
              padding: "0.85rem",
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "1rem",
              transition: "background 0.2s",
            }}
          >
            {submitting ? "Placing order…" : "Place order"}
          </button>
        </div>
      </div>
    </div>
  );
}
