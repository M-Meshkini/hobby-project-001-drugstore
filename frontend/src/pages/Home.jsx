import { useState, useEffect } from "react";
import { getProducts, getCategories } from "../api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    getProducts(activeCategory)
      .then((data) => { setProducts(data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, [activeCategory]);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>

      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, var(--green-dark) 0%, var(--green-mid) 100%)",
        borderRadius: "16px",
        padding: "2.5rem 2rem",
        marginBottom: "2rem",
        color: "var(--white)",
      }}>
        <p style={{ fontSize: "0.85rem", opacity: 0.7, marginBottom: "0.3rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Your trusted pharmacy
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", lineHeight: 1.2, marginBottom: "0.75rem" }}>
          Over-the-counter<br />medicines, delivered.
        </h1>
        <p style={{ opacity: 0.8, maxWidth: "400px", fontSize: "0.95rem" }}>
          Browse 20 essential OTC drugs across pain relief, allergy, digestive health, and more.
        </p>
      </div>

      {/* Category filters */}
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
        <button
          onClick={() => setActiveCategory(null)}
          style={{
            background: !activeCategory ? "var(--green-dark)" : "var(--white)",
            color: !activeCategory ? "var(--white)" : "var(--text)",
            border: "1px solid var(--border)",
            padding: "0.35rem 1rem",
            borderRadius: "999px",
            fontSize: "0.85rem",
            fontWeight: 500,
            transition: "all 0.15s",
          }}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              background: activeCategory === cat ? "var(--green-dark)" : "var(--white)",
              color: activeCategory === cat ? "var(--white)" : "var(--text)",
              border: "1px solid var(--border)",
              padding: "0.35rem 1rem",
              borderRadius: "999px",
              fontSize: "0.85rem",
              fontWeight: 500,
              transition: "all 0.15s",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product grid */}
      {loading && <p style={{ color: "var(--text-muted)" }}>Loading products…</p>}
      {error && <p style={{ color: "var(--red)" }}>Error: {error}</p>}
      {!loading && !error && (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "1.25rem",
        }}>
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
