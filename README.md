# UtilityBill — Utility Meter Reading & Billing System

Full-stack Node.js, Express, EJS, and MongoDB web application for managing electricity meters, role-based meter readings, tiered slab-based billing calculations, and automated late-payment surcharges.

## Implemented Features

- **Role-Based Access Control (RBAC):**
  - **Admin (`/admin/*`):** Dashboard overview with Chart.js visualizations, consumer management, meter reader provisioning, meter inventory assignment, and tiered tariff slab configuration.
  - **Meter Reader (`/meter-reader/*`):** View active meters and record verified monthly kWh readings, triggering automatic bill generation.
  - **Consumer (`/consumer/*`):** View usage dashboard, itemized slab-by-slab electricity bills, due dates, surcharges, and simulated bill payment status updates.
- **Tiered Slab Billing Engine (`utils/billingEngine.js`):** Computes consumption across progressive unit brackets (`minUnit`–`maxUnit`), fixed monthly charges, rounded subtotals, and a 15-day due window.
- **Automated Late Surcharge Job (`utils/surchargeJob.js`):** Daily midnight `node-cron` schedule (`0 0 * * *`) marks unpaid past-due bills as `overdue` and applies the tariff slab surcharge percentage.
- **Session Persistence:** Server-side Express sessions stored in MongoDB via `connect-mongo`, with flash feedback messages.

## Technology Stack

- **Backend:** Node.js (ESM), Express 5, Mongoose 9, express-session, connect-mongo, bcryptjs, express-validator, node-cron
- **Frontend:** EJS templates, Tailwind CSS CDN, Chart.js, custom CSS (`public/css/custom.css`)
- **Database:** MongoDB / MongoDB Atlas

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm
- MongoDB running locally or a MongoDB Atlas connection string (`MONGODB_URI`)

### Installation & Environment Setup

```bash
git clone https://github.com/rishav-raj-genx/Utility-Meter-Reading-Billing-System.git
cd Utility-Meter-Reading-Billing-System
pnpm install
cp .env.example .env
```

Update `.env`:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/utility-billing?retryWrites=true&w=majority
SESSION_SECRET=replace-with-a-long-random-secret
PORT=3000
```

### Seed Local Demo Data

Populate sample domestic/commercial/industrial tariff slabs, demo accounts, meters, and bills into your configured database:

```bash
pnpm seed
```

Default seeded local accounts created by `seed.js`:

| Role | Email | Default Password |
|---|---|---|
| Admin | `admin@utility.com` | `admin123` |
| Meter Reader | `reader@utility.com` | `reader123` |
| Consumer | `amit@example.com` | `consumer123` |

*Public registration (`/auth/register`) only creates `consumer` accounts; admins provision additional `meter_reader` or `admin` users.*

### Run Locally

```bash
pnpm dev      # Development with nodemon
pnpm start    # Standard Node server
```

Then open `http://localhost:3000`.

### Checks & Tests

```bash
pnpm check    # Syntax validation across server, controllers, middleware, and billing utils
pnpm test     # Unit tests for tiered slab billing calculations (node:test)
```

## Project Structure

```text
├── app.js                     # Express entrypoint, session store, route mounting, cron init
├── seed.js                    # Database seeder (tariffs, roles, meters, sample bills)
├── config/
│   └── db.js                  # Mongoose connection helper
├── controllers/               # Auth, admin, meter reader, and consumer route handlers
├── middleware/
│   └── auth.js                # isAuthenticated, authorizeRoles, setLocals
├── models/                    # Mongoose schemas: User, Meter, Bill, TariffSlab
├── public/css/custom.css      # Custom theme styling
├── routes/                    # Express routers per role
├── tests/
│   └── billingEngine.test.js  # Slab billing engine unit tests
├── utils/
│   ├── billingEngine.js       # Pure tiered slab bill calculator
│   └── surchargeJob.js        # Daily overdue surcharge cron scheduler
└── views/                     # EJS pages & partials (auth, admin, meter-reader, consumer)
```

## Deployment & Limitations

- Not hosted publicly because this repository requires an external MongoDB instance (`MONGODB_URI`) for sessions and data persistence plus a persistent Node.js process for the `node-cron` surcharge schedule (incompatible with free serverless static hosts).
- Deployable to a persistent Node host (such as Render) paired with MongoDB Atlas by setting `NODE_ENV=production`, `MONGODB_URI`, and a strong `SESSION_SECRET`.

## License

Licensed under the [MIT License](LICENSE).
