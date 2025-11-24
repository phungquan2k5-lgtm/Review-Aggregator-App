# Review Aggregator Project

Full‑stack demo that aggregates marketplace reviews, manages a small product catalog, and exposes an admin control room for moderation. The repository bundles a Vite/React frontend, an Express 5 backend, a MySQL schema, and a lightweight scraper service.

---

## Features

- **Backend (Express 5 + mysql2)**
  - REST API for products, categories, analytics, reviews, and admin moderation.
  - Automatic database bootstrap (creates database, tables, sample products, and review indexes).
  - Product CRUD with pagination, category filtering, and review statistics.
  - Review ingestion helpers, moderation queue, and health check.
  - Supports HTTP URLs, relative asset paths, and base64 images for product thumbnails.

- **Frontend (React + Vite)**
  - Product catalog with search, filter, pagination, and review summaries.
  - Product detail page showing aggregated reviews, charts, and fetch buttons.
  - Admin panel for product management and review moderation (light theme redesign).
  - Analytics dashboard components ready for demo data.

- **Optional scraper service** to simulate external review fetchers or hook up to a real scraper API later.

---

## Project Structure

```
backend/
  src/
    database/        # bootstrap + query helpers
    middleware/      # validation, error handling
    routes/          # products, categories, analytics, admin, reviews
    server.js        # boots DB + HTTP server
frontend/
  src/
    components/      # catalog, reviews, admin panel, analytics widgets
    hooks/, services/
scraper-service/     # mock scraper microservice
db/                  # SQL seeds (referenced by bootstrap)
```

---

## Requirements

- Node.js 22+
- npm 10+
- MySQL 8.x (local install or Docker)
- (Optional) Docker Desktop if you prefer containers

---

## Getting Started

### 1. Copy environment files

```
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Adjust DB credentials, ports, and scraper hosts if they differ from defaults.

### 2. Install dependencies

Run once at the repo root (installs backend + frontend workspaces):

```
npm install
```

### 3. Start MySQL

- Local MySQL: ensure the user/password matches `backend/.env`.
- Docker example:
  ```
  docker run --name mysql \
    -e MYSQL_ROOT_PASSWORD=root \
    -e MYSQL_DATABASE=review_aggregator_yen \
    -p 3306:3306 \
    mysql:8
  ```

### 4. Run the app

```
# In one terminal
npm run dev:backend

# In another terminal
npm run dev:frontend
```

- Backend API: `http://localhost:4000/api`
- Frontend SPA: `http://localhost:5173`
- Health check: `http://localhost:4000/health`

The backend bootstraps the database automatically: it creates categories/products tables, seeds demo data, and ensures the reviews table has the latest schema.

---

## Top-Level Scripts

| Command               | Description                                      |
| --------------------- | ------------------------------------------------ |
| `npm run dev`         | Starts backend + frontend concurrently           |
| `npm run dev:backend` | Nodemon server with auto DB bootstrap            |
| `npm run dev:frontend`| Vite dev server                                  |
| `npm run lint`        | Runs configured linters                          |
| `npm run build`       | Builds frontend bundle                           |

---

## API Overview (selected)

| Method | Path                              | Notes                                     |
| ------ | --------------------------------- | ----------------------------------------- |
| GET    | `/api/products`                   | Pagination, optional `category_id`        |
| GET    | `/api/products/:id`               | Product with category & review stats      |
| POST   | `/api/products`                   | Create product (validates image URL/base64/path) |
| PUT    | `/api/products/:id`               | Update product                            |
| DELETE | `/api/products/:id`               | Delete product                            |
| GET    | `/api/categories`                 | List categories                           |
| GET    | `/api/analytics/overview`         | Summary stats                             |
| GET    | `/api/admin/reviews`              | Moderation queue                          |
| PATCH  | `/api/admin/reviews/:id`          | Update moderation status / flag           |
| DELETE | `/api/admin/reviews/:id`          | Remove review                             |

See `backend/src/routes` for complete handlers and parameters.

---

## Frontend Highlights

- **ProductList**: server-backed pagination, live search, category filter, and inline review badges.
- **ProductDetail & reviews/**: filtering by source/rating/verified, timeline + histogram charts, and fetch controls for scraper integrations.
- **AdminPanel**: CRUD form with base64 preview uploads, review moderation queue with actions, and improved light theme styling.
- **AnalyticsDashboard**: reusable cards and charts wired to `/api/analytics`.

---

## Troubleshooting

- **`ECONNREFUSED` to MySQL**: confirm MySQL is running and credentials match `backend/.env`.
- **`Check constraint 'chk_image_url_format'`**: drop old constraint or let the latest backend bootstrap run to remove it. Application-side validation now accepts URLs, relative paths, and base64.
- **413 Payload Too Large** when uploading images: backend uses a 5 MB JSON limit; reduce file size if you still hit this ceiling.
- **Frontend cannot reach API**: ensure `frontend/.env` `VITE_API_BASE` equals the backend origin (`http://localhost:4000/api` by default).

---

## License

MIT – feel free to use this project for learning, demos, or prototypes. PRs and improvements are welcome!
