const BASE = import.meta.env.VITE_API_URL || "";

export async function getProducts(category) {
  const url = category
    ? `${BASE}/api/products?category=${encodeURIComponent(category)}`
    : `${BASE}/api/products`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${BASE}/api/products/${id}`);
  if (!res.ok) throw new Error("Product not found");
  return res.json();
}

export async function getCategories() {
  const res = await fetch(`${BASE}/api/products/categories`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}

export async function placeOrder(orderData) {
  const res = await fetch(`${BASE}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to place order");
  }
  return res.json();
}

export async function getOrder(id) {
  const res = await fetch(`${BASE}/api/orders/${id}`);
  if (!res.ok) throw new Error("Order not found");
  return res.json();
}
