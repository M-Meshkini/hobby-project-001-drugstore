# MediCart — OTC Drugstore MVP

A full-stack mini e-commerce app with a Node.js/Express backend, PostgreSQL database, and React frontend.

---

## Project structure

```
drugstore/
├── backend/       ← Express API
└── frontend/      ← React (Vite) app
```

---

## Local development

### 1. Backend

```bash
cd backend
npm install

# Copy the env example and fill in your local Postgres credentials
cp .env.example .env

# Create tables and seed the 20 OTC products
npm run seed

# Start the dev server (with auto-reload)
npm run dev
```

API will be running at `http://localhost:4000`

### 2. Frontend

```bash
cd frontend
npm install

# Start the dev server
npm run dev
```

Frontend will be running at `http://localhost:5173`

> During local dev, Vite proxies `/api` calls to `localhost:4000` automatically — no CORS issues.

---

## Deploying to Render

### Step 1 — Push to GitHub

Put the whole `drugstore/` folder in a GitHub repo.

### Step 2 — Create a Postgres database on Render

1. Render dashboard → **New → PostgreSQL**
2. Name it `drugstore-db`, pick the free plan
3. After it's created, copy the **Internal Database URL**

### Step 3 — Deploy the backend

1. Render dashboard → **New → Web Service**
2. Connect your GitHub repo
3. Settings:
   - **Root directory**: `backend`
   - **Build command**: `npm install`
   - **Start command**: `node src/index.js`
   - **Environment**: Node
4. Add environment variable:
   - `DATABASE_URL` → paste the Internal Database URL from Step 2
   - `NODE_ENV` → `production`
5. Click **Create Web Service**
6. Once deployed, run the seed once via Render Shell:
   ```bash
   npm run seed
   ```
   Or add `npm run seed && node src/index.js` as the start command temporarily.

### Step 4 — Deploy the frontend

1. Render dashboard → **New → Static Site**
2. Connect the same GitHub repo
3. Settings:
   - **Root directory**: `frontend`
   - **Build command**: `npm install && npm run build`
   - **Publish directory**: `dist`
4. Add environment variable:
   - `VITE_API_URL` → your backend's Render URL (e.g. `https://drugstore-api.onrender.com`)
5. Click **Create Static Site**

---

## API reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List all products (optional `?category=`) |
| GET | `/api/products/categories` | List unique categories |
| GET | `/api/products/:id` | Single product |
| POST | `/api/orders` | Place an order |
| GET | `/api/orders/:id` | Get order + items |

### POST /api/orders — request body

```json
{
  "customer_name": "Jane Doe",
  "customer_email": "jane@example.com",
  "items": [
    { "product_id": 1, "quantity": 2 },
    { "product_id": 5, "quantity": 1 }
  ]
}
```

---

## What to add next (post-MVP)

- User authentication (JWT)
- Payment integration (Stripe)
- Admin panel for stock management
- Order history per user
- Search / filter by price
