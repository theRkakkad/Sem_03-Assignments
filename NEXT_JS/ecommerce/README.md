# Next.js E-commerce Web Application

A full-stack Next.js App Router e-commerce storefront paired with an Express API backend serving the product catalog from `products.json`.

## Running Both Servers

### Terminal 1 — Express API Server (`http://localhost:4000`)

```bash
cd server
npm install
npm run dev
```

### Terminal 2 — Next.js Frontend (`http://localhost:3000`)

```bash
npm install
npm run dev
```

## Environment Variables

Configure `.env.local` using `.env.example`:

```env
STORE_NAME=My E-commerce Store
DATABASE_URL=postgresql://username:password@localhost:5432/ecommerce
NEXT_PUBLIC_STORE_NAME=My E-commerce Store
API_BASE_URL=http://localhost:4000
```
