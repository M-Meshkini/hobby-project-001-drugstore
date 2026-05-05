const pool = require("./connection");

async function seed() {
  const client = await pool.connect();

  try {
    console.log("⏳ Creating tables...");

    await client.query(`
      CREATE TABLE IF NOT EXISTS products (
        id          SERIAL PRIMARY KEY,
        name        VARCHAR(100) NOT NULL,
        category    VARCHAR(50),
        price       NUMERIC(10,2),
        stock       INTEGER DEFAULT 100,
        image_url   TEXT,
        description TEXT
      );

      CREATE TABLE IF NOT EXISTS orders (
        id              SERIAL PRIMARY KEY,
        customer_name   VARCHAR(100),
        customer_email  VARCHAR(100),
        total           NUMERIC(10,2),
        status          VARCHAR(20) DEFAULT 'pending',
        created_at      TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS order_items (
        id          SERIAL PRIMARY KEY,
        order_id    INTEGER REFERENCES orders(id) ON DELETE CASCADE,
        product_id  INTEGER REFERENCES products(id),
        quantity    INTEGER,
        unit_price  NUMERIC(10,2)
      );
    `);

    console.log("✅ Tables created.");

    // Clear existing products before re-seeding
    await client.query("DELETE FROM order_items");
    await client.query("DELETE FROM orders");
    await client.query("DELETE FROM products");
    await client.query("ALTER SEQUENCE products_id_seq RESTART WITH 1");

    const products = [
      // Pain Relief
      {
        name: "Paracetamol 500mg",
        category: "Pain Relief",
        price: 3.99,
        description: "Effective relief for mild to moderate pain and fever. Suitable for adults and children over 12.",
        image_url: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Paracetamol",
      },
      {
        name: "Ibuprofen 400mg",
        category: "Pain Relief",
        price: 5.49,
        description: "Anti-inflammatory pain reliever for headaches, muscle pain, and fever reduction.",
        image_url: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Ibuprofen",
      },
      {
        name: "Aspirin 300mg",
        category: "Pain Relief",
        price: 4.29,
        description: "Classic pain relief and fever reducer. Also used in low doses for heart health.",
        image_url: "https://placehold.co/300x300/e8f5e9/2e7d32?text=Aspirin",
      },

      // Allergy
      {
        name: "Loratadine 10mg",
        category: "Allergy",
        price: 6.99,
        description: "Non-drowsy antihistamine for hay fever, hives, and other allergic reactions.",
        image_url: "https://placehold.co/300x300/e3f2fd/1565c0?text=Loratadine",
      },
      {
        name: "Cetirizine 10mg",
        category: "Allergy",
        price: 7.49,
        description: "24-hour allergy relief for sneezing, runny nose, and itchy eyes.",
        image_url: "https://placehold.co/300x300/e3f2fd/1565c0?text=Cetirizine",
      },
      {
        name: "Diphenhydramine 25mg",
        category: "Allergy",
        price: 5.99,
        description: "Antihistamine for allergy symptoms and occasional sleeplessness.",
        image_url: "https://placehold.co/300x300/e3f2fd/1565c0?text=Diphenhydramine",
      },

      // Digestive
      {
        name: "Omeprazole 20mg",
        category: "Digestive",
        price: 9.99,
        description: "Proton pump inhibitor for heartburn and acid reflux. Take once daily.",
        image_url: "https://placehold.co/300x300/fff3e0/e65100?text=Omeprazole",
      },
      {
        name: "Ranitidine 150mg",
        category: "Digestive",
        price: 7.99,
        description: "Reduces stomach acid for relief of heartburn and indigestion.",
        image_url: "https://placehold.co/300x300/fff3e0/e65100?text=Ranitidine",
      },
      {
        name: "Loperamide 2mg",
        category: "Digestive",
        price: 5.49,
        description: "Fast-acting relief for diarrhea. Slows intestinal movement.",
        image_url: "https://placehold.co/300x300/fff3e0/e65100?text=Loperamide",
      },
      {
        name: "Simethicone 80mg",
        category: "Digestive",
        price: 4.99,
        description: "Relieves bloating, gas, and stomach discomfort quickly and effectively.",
        image_url: "https://placehold.co/300x300/fff3e0/e65100?text=Simethicone",
      },

      // Cough & Cold
      {
        name: "Dextromethorphan Syrup",
        category: "Cough & Cold",
        price: 8.99,
        description: "Cough suppressant syrup for dry, irritating coughs. Non-drowsy formula.",
        image_url: "https://placehold.co/300x300/fce4ec/880e4f?text=Dextro+Syrup",
      },
      {
        name: "Pseudoephedrine 60mg",
        category: "Cough & Cold",
        price: 6.49,
        description: "Nasal decongestant that relieves stuffiness from colds and sinus congestion.",
        image_url: "https://placehold.co/300x300/fce4ec/880e4f?text=Pseudoephedrine",
      },
      {
        name: "Guaifenesin 400mg",
        category: "Cough & Cold",
        price: 5.99,
        description: "Expectorant that loosens and thins mucus to make coughs more productive.",
        image_url: "https://placehold.co/300x300/fce4ec/880e4f?text=Guaifenesin",
      },

      // Antibiotics (OTC in some regions)
      {
        name: "Amoxicillin 500mg",
        category: "Antibiotic",
        price: 12.99,
        description: "Broad-spectrum antibiotic for bacterial infections. Consult a pharmacist before use.",
        image_url: "https://placehold.co/300x300/f3e5f5/6a1b9a?text=Amoxicillin",
      },

      // Skin
      {
        name: "Hydrocortisone Cream 1%",
        category: "Skin",
        price: 6.99,
        description: "Topical steroid cream for rashes, eczema, and insect bite irritation.",
        image_url: "https://placehold.co/300x300/e0f7fa/006064?text=Hydrocortisone",
      },
      {
        name: "Clotrimazole Cream 1%",
        category: "Skin",
        price: 7.49,
        description: "Antifungal cream for athlete's foot, ringworm, and fungal skin infections.",
        image_url: "https://placehold.co/300x300/e0f7fa/006064?text=Clotrimazole",
      },
      {
        name: "Zinc Oxide Ointment",
        category: "Skin",
        price: 4.49,
        description: "Protective barrier ointment for nappy rash, minor burns, and skin irritation.",
        image_url: "https://placehold.co/300x300/e0f7fa/006064?text=Zinc+Oxide",
      },

      // Vitamins
      {
        name: "Vitamin C 1000mg",
        category: "Vitamins",
        price: 8.49,
        description: "High-dose Vitamin C to support immune function and antioxidant protection.",
        image_url: "https://placehold.co/300x300/fffde7/f57f17?text=Vitamin+C",
      },
      {
        name: "Vitamin D3 1000IU",
        category: "Vitamins",
        price: 7.99,
        description: "Supports bone health, immune function, and mood. Especially useful in low-sunlight months.",
        image_url: "https://placehold.co/300x300/fffde7/f57f17?text=Vitamin+D3",
      },
      {
        name: "Multivitamin Tablet",
        category: "Vitamins",
        price: 10.99,
        description: "Complete daily multivitamin with essential vitamins and minerals for overall health.",
        image_url: "https://placehold.co/300x300/fffde7/f57f17?text=Multivitamin",
      },
    ];

    for (const p of products) {
      await client.query(
        `INSERT INTO products (name, category, price, stock, image_url, description)
         VALUES ($1, $2, $3, 100, $4, $5)`,
        [p.name, p.category, p.price, p.image_url, p.description]
      );
    }

    console.log(`✅ Seeded ${products.length} products.`);
    console.log("🎉 Database ready.");
  } catch (err) {
    console.error("❌ Seed failed:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
