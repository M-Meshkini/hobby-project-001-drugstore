const express = require("express");
const router = express.Router();
const pool = require("../db/connection");

// POST /api/orders — place a new order
// Body: { customer_name, customer_email, items: [{ product_id, quantity }] }
router.post("/", async (req, res) => {
  const { customer_name, customer_email, items } = req.body;

  if (!customer_name || !customer_email || !items || items.length === 0) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Fetch prices for all ordered products
    const productIds = items.map((i) => i.product_id);
    const productResult = await client.query(
      "SELECT id, price, stock FROM products WHERE id = ANY($1::int[])",
      [productIds]
    );

    const productMap = {};
    for (const row of productResult.rows) {
      productMap[row.id] = row;
    }

    // Validate stock and calculate total
    let total = 0;
    for (const item of items) {
      const product = productMap[item.product_id];
      if (!product) {
        await client.query("ROLLBACK");
        return res.status(400).json({ error: `Product ${item.product_id} not found` });
      }
      if (product.stock < item.quantity) {
        await client.query("ROLLBACK");
        return res.status(400).json({ error: `Insufficient stock for ${product.id}` });
      }
      total += parseFloat(product.price) * item.quantity;
    }

    // Create the order
    const orderResult = await client.query(
      `INSERT INTO orders (customer_name, customer_email, total)
       VALUES ($1, $2, $3) RETURNING *`,
      [customer_name, customer_email, total.toFixed(2)]
    );
    const order = orderResult.rows[0];

    // Insert order items and decrement stock
    for (const item of items) {
      const product = productMap[item.product_id];

      await client.query(
        `INSERT INTO order_items (order_id, product_id, quantity, unit_price)
         VALUES ($1, $2, $3, $4)`,
        [order.id, item.product_id, item.quantity, product.price]
      );

      await client.query(
        "UPDATE products SET stock = stock - $1 WHERE id = $2",
        [item.quantity, item.product_id]
      );
    }

    await client.query("COMMIT");

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ error: "Failed to place order" });
  } finally {
    client.release();
  }
});

// GET /api/orders/:id — fetch order with its items
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const orderResult = await pool.query("SELECT * FROM orders WHERE id = $1", [id]);
    if (orderResult.rows.length === 0) {
      return res.status(404).json({ error: "Order not found" });
    }

    const itemsResult = await pool.query(
      `SELECT oi.*, p.name, p.image_url
       FROM order_items oi
       JOIN products p ON p.id = oi.product_id
       WHERE oi.order_id = $1`,
      [id]
    );

    res.json({
      ...orderResult.rows[0],
      items: itemsResult.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch order" });
  }
});

module.exports = router;
