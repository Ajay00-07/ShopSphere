# ShopSphere — Multi-Vendor E-Commerce Platform

ShopSphere is a full-stack multi-vendor e-commerce platform built with a **Node.js + Express + TypeScript + MongoDB** modular monolithic backend and a **React + Vite + TypeScript + Tailwind CSS** frontend. It supports three role-based actors (**Customer**, **Seller**, and **Admin**) and implements real-world marketplace workflows including multi-seller order splitting, ACID inventory transactions, Razorpay payment verification, verified reviews, notifications, and aggregation-based analytics.

---

## Key Features

- **Authentication & RBAC:** Short-lived Access JWTs + `HttpOnly` Refresh Token rotation, `bcrypt` password hashing, and role-based route protection (`CUSTOMER`, `SELLER`, `ADMIN`) across both backend middleware and frontend route guards.
- **Seller Approval Workflow:** Newly registered sellers start with `PENDING` status and require Administrator approval before accessing seller endpoints and the seller dashboard.
- **Catalog & Media Management:** Admin-managed categories, seller-owned product CRUD, Cloudinary image uploads (via Multer), compound text/filter indexing, sorting, and pagination.
- **Cart & Wishlist:** Server-side cart hydration with live price/stock validation and wishlist move-to-cart workflows.
- **Multi-Vendor Order Splitting:** Separates a customer's checkout into a parent `Order` (payment level) and seller-specific `VendorOrder` sub-orders (independent fulfillment, tracking, and cancellation).
- **Transaction-Safe Inventory & Razorpay Payments:** Uses MongoDB ACID transactions (`mongoose.startSession()`) for atomic stock decrements, backend HMAC-SHA256 signature verification, raw-body webhook handling, and refund support.
- **Verified Reviews & Ratings:** Restricts reviews to customers with `DELIVERED` sub-orders and automatically recalculates product averages via MongoDB aggregation hooks.
- **Notifications & Support:** Dual in-app and email notifications (via Nodemailer) for order updates, seller approvals, and low-stock alerts (`stock <= 5`), plus a customer complaint ticketing module.
- **Role-Based Analytics:** MongoDB aggregation pipelines powering Customer, Seller, and Admin dashboards with Recharts visualizations on the frontend.

---

## Tech Stack

### Backend (`backend/`)
| Layer | Technologies |
| :--- | :--- |
| **Runtime & Framework** | Node.js, Express.js (`4.x`), TypeScript (`5.x`) |
| **Database & ODM** | MongoDB (Replica Set `rs0` for ACID transactions), Mongoose (`8.x`) |
| **Security & Validation** | JWT (`jsonwebtoken`), `bcrypt`, Helmet, CORS, `express-rate-limit`, Zod, `cookie-parser` |
| **External Services** | Razorpay (Payments & Webhooks), Cloudinary + Multer (Image Storage), Nodemailer (SMTP Email) |
| **Dev Tools & Logging** | Morgan, `tsx`, `nodemon` |

### Frontend (`frontend/`)
| Layer | Technologies |
| :--- | :--- |
| **Core & Build** | React (`19.x`), TypeScript, Vite (`8.x`) |
| **Styling & Icons** | Tailwind CSS (`4.x` via `@tailwindcss/vite`), `lucide-react`, `clsx`, `tailwind-merge` |
| **Routing & State** | React Router (`7.x`), Zustand (`5.x`), TanStack React Query (`5.x`), Axios |
| **Forms, Validation & Charts** | React Hook Form, `@hookform/resolvers`, Zod (`4.x`), Recharts (`3.x`) |
| **Linting** | `oxlint` |

---

## Project Structure

```text
ShopSphere/
├── backend/
│   ├── src/
│   │   ├── config/             # env.ts, db.ts, cloudinary.ts, razorpay.ts, mailer.ts
│   │   ├── middleware/         # auth, validate, upload, error handlers
│   │   ├── utils/              # AppError, asyncHandler, apiResponse, jwt.utils
│   │   ├── scripts/
│   │   │   └── seed.ts         # Idempotent seed script (3 sellers, 6 categories, 48 products)
│   │   ├── modules/
│   │   │   ├── auth/           # Registration, login, refresh, logout
│   │   │   ├── users/          # User & seller profile schema
│   │   │   ├── admin/          # Seller approval & platform oversight
│   │   │   ├── categories/     # Product categories
│   │   │   ├── products/       # Catalog, search, filtering & uploads
│   │   │   ├── cart/           # Live-synced shopping cart
│   │   │   ├── wishlist/       # Saved products & move-to-cart
│   │   │   ├── orders/         # Parent Order & VendorOrder sub-orders
│   │   │   ├── payments/       # Razorpay order creation, verification & webhooks
│   │   │   ├── reviews/        # Verified buyer reviews & rating hooks
│   │   │   ├── notifications/  # In-app + email notifications
│   │   │   ├── complaints/     # Customer support tickets
│   │   │   └── analytics/      # Role-based MongoDB aggregation dashboards
│   │   ├── app.ts              # Express app setup & global middleware
│   │   └── server.ts           # Server entry point & graceful shutdown
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/         # Layout, RoleGuard, shared UI components
│   │   ├── pages/              # Auth, Customer, CustomerExtras, Seller, Admin
│   │   ├── App.tsx             # Client-side routes
│   │   └── main.tsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

---

## API Route Groups

| Base Route | Description | Access |
| :--- | :--- | :--- |
| `/api/health` | API health check | Public |
| `/api/auth` | Register (customer/seller), login, refresh token, logout, profile | Public / Authenticated |
| `/api/admin` | View pending sellers, approve/reject seller accounts | Admin |
| `/api/categories` | Browse active categories; create, update, delete | Public / Admin |
| `/api/products` | Search, filter, sort, paginate catalog; manage seller listings | Public / Approved Seller / Admin |
| `/api/cart` | Manage shopping cart with live stock validation | Customer |
| `/api/wishlist` | Save products and move items to cart | Customer |
| `/api/orders` | Checkout, order history, sub-order cancellation & fulfillment | Customer / Seller / Admin |
| `/api/payments` | Verify Razorpay signatures and process webhook events | Customer / Razorpay Webhook |
| `/api/reviews` | View product reviews; submit/delete verified buyer reviews | Public / Customer / Admin |
| `/api/notifications` | View notifications, unread count, mark as read | Authenticated |
| `/api/complaints` | Submit support tickets and manage resolutions | Customer / Admin |
| `/api/analytics` | Customer, Seller, and Admin dashboard metrics | Role-specific |

---

## Frontend Routes

| Path | Page | Access |
| :--- | :--- | :--- |
| `/` | Home storefront | Public |
| `/catalog`, `/products/:id` | Product catalog & product detail | Public |
| `/login`, `/register` | Authentication | Public |
| `/cart`, `/wishlist`, `/checkout` | Shopping cart, wishlist & checkout | Customer |
| `/orders`, `/orders/:id`, `/support`, `/notifications` | Orders, support tickets & notifications | Customer |
| `/seller/pending`, `/seller` | Seller approval status & Seller dashboard | Seller |
| `/admin` | Admin dashboard | Admin |

---

## Getting Started

### 1. Prerequisites
- **Node.js** (v18+)
- **MongoDB** running locally on port `27017` as a **Replica Set** (`rs0`) — required for Mongoose multi-document ACID transactions (`session.startTransaction()`).
  - *Windows local setup:* Add `replication: { replSetName: "rs0" }` to `mongod.cfg`, restart the MongoDB service, and run `rs.initiate()` once via `mongosh` or MongoDB Compass.
  - *Cloud alternative:* MongoDB Atlas supports transactions out of the box.

### 2. Installation
```powershell
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ..\frontend
npm install
```

### 3. Environment Variables

Create `backend/.env`:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/shopsphere?replicaSet=rs0
CLIENT_URL=http://localhost:5173

# JWT Secrets
JWT_ACCESS_SECRET=your_access_secret_here
JWT_REFRESH_SECRET=your_refresh_secret_here
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret

# Nodemailer (SMTP)
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_pass
EMAIL_FROM=ShopSphere <noreply@shopsphere.local>
```

Create `frontend/.env` from `frontend/.env.example`:
```powershell
cd frontend
Copy-Item .env.example .env
```
`frontend/.env` contains:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### 4. Seed Sample Data (Optional)
Populate 3 approved sellers, 6 categories, and 48 products (8 per category, including low-stock items):
```powershell
cd backend
npm run seed

# Optional: also upload all 48 verified product images to Cloudinary
npm run seed -- --upload-cloudinary
```

### 5. Run the Application Locally

Run the backend and frontend in two separate terminals:

**Terminal 1 — Backend (`http://localhost:5000`):**
```powershell
cd backend
npm run dev
```

**Terminal 2 — Frontend (`http://localhost:5173`):**
```powershell
cd frontend
npm run dev
```

Verify the API is running at `http://localhost:5000/api/health` and open the app at `http://localhost:5173/`.

### 6. Build & Production Scripts
- **Backend:** `cd backend; npm run build; npm start` (`tsc` then `node dist/server.js`)
- **Frontend:** `cd frontend; npm run build; npm run preview` (`tsc -b && vite build` then `vite preview`)
- **Frontend Lint:** `cd frontend; npm run lint` (`oxlint`)

---

## Order Fulfillment Lifecycle

```text
PLACED → CONFIRMED → PROCESSING → SHIPPED → DELIVERED
```
Additional states: `CANCELLED`, `REFUND_REQUESTED`, `REFUNDED`

---

## Security Highlights

- **Backend Payment Verification:** Frontend payment success callbacks are never trusted blindly; signatures are validated using HMAC-SHA256 on the backend.
- **Webhook Integrity:** Razorpay webhook payloads use `express.raw({ type: 'application/json' })` before JSON parsing for accurate signature checks.
- **Input Hygiene:** All request bodies, queries, and params are validated with Zod before reaching controllers.
- **Centralized Error Handling:** Operational errors (`AppError`), Mongoose `CastError`, and duplicate key errors (`11000`) return sanitized JSON responses without leaking stack traces in production.

---

## Roadmap

- [x] Phase 1: Project setup, TypeScript config, MongoDB replica set & global middleware
- [x] Phase 2: Authentication, JWT rotation, RBAC & Seller approval workflow
- [x] Phase 3: Categories, Products, Cloudinary uploads, search & pagination
- [x] Phase 4: Shopping cart & Wishlist with live stock validation
- [x] Phase 5–6: Multi-vendor order splitting, ACID inventory & Razorpay integration
- [x] Phase 7: Verified reviews, notifications, complaints & aggregation analytics
- [x] Phase 8: React + TypeScript frontend & role-specific dashboards
- [ ] Phase 9: Swagger/OpenAPI documentation & automated tests
- [ ] Phase 10: Dockerization & cloud deployment

---

## License

This project is developed for academic and portfolio demonstration purposes.
