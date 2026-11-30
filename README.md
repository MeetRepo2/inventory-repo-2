# Inventory API

A RESTful Inventory Management System API built with **NestJS**, **TypeScript (ESM)**, **Prisma**, and **PostgreSQL**, featuring JWT authentication and Swagger/OpenAPI documentation.

## Tech Stack

- **Framework:** [NestJS](https://nestjs.com/) v12 (`@nestjs/platform-express`)
- **Language:** TypeScript (ESM)
- **Database & ORM:** PostgreSQL with [Prisma](https://www.prisma.io/)
- **Authentication:** JWT (`@nestjs/jwt`) and `bcrypt` password hashing
- **API Docs:** Swagger / OpenAPI (`@nestjs/swagger`)
- **Validation:** `class-validator` & `class-transformer`
- **Testing & Tooling:** [Vitest](https://vitest.dev/), Supertest, `oxlint`, Prettier

## Project Structure

```text
inventory-repo-2/
├── prisma/
│   ├── migrations/          # Database migrations
│   └── schema.prisma        # Prisma schema (User & Product models)
├── src/
│   ├── auth/                # Authentication module, controller, service, JWT guard, DTOs
│   ├── prisma/              # Global PrismaModule & PrismaService
│   ├── products/            # Products CRUD module, controller, service, DTOs
│   ├── app.controller.ts    # Root controller
│   ├── app.module.ts        # Root application module
│   ├── app.service.ts       # Root service
│   └── main.ts              # Application entry point, /api prefix, Swagger setup
├── test/
│   └── app.e2e-spec.ts      # End-to-end tests
├── prisma.config.ts         # Prisma configuration
├── vitest.config.ts         # Vitest unit test configuration
├── vitest.config.e2e.ts     # Vitest e2e test configuration
└── package.json
```

## Prerequisites

- **Node.js** (v20+ recommended) & **npm**
- **PostgreSQL**

## Environment Variables

Create a `.env` file in the root of `inventory-repo-2/` with the following variables:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/inventory_db?schema=inventory"
JWT_SECRET="your-jwt-secret"
JWT_EXPIRES_IN="1d"
PORT=3000
```

- `DATABASE_URL` — PostgreSQL connection string used by Prisma.
- `JWT_SECRET` — Secret key used to sign and verify JWT tokens.
- `JWT_EXPIRES_IN` — JWT expiration time (optional, defaults to `1d`).
- `PORT` — Port for the HTTP server (optional, defaults to `3000`).

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run database migrations & generate Prisma client:**

   ```bash
   npx prisma migrate deploy
   npx prisma generate
   ```

   *(For local development where you want to create/apply migrations interactively, use `npx prisma migrate dev`.)*

3. **Start the application:**

   ```bash
   # Development (watch mode)
   npm run start:dev

   # Standard start
   npm run start

   # Production build & start
   npm run build
   npm run start:prod
   ```

## API Documentation

Once the server is running, interactive Swagger UI documentation is available at:

- `http://localhost:3000/docs`

All API endpoints are served under the `/api` global prefix.

## API Endpoints

### Health / Root

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api` | No | Returns `"Hello World!"` |

### Authentication (`/api/auth`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | No | Register a new user |
| `POST` | `/api/auth/login` | No | Log in and receive a JWT `access_token` |

**Request Body (`register` & `login`):**

```json
{
  "email": "user@example.com",
  "passWord": "password123"
}
```

> **Note:** `passWord` must be a valid string with at least 6 characters, and `email` must be a valid email address.

### Products (`/api/products`)

All `/api/products` endpoints require a valid JWT bearer token in the `Authorization` header:

```text
Authorization: Bearer <access_token>
```

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/products` | Create a new product |
| `GET` | `/api/products` | List products (supports pagination & name search) |
| `GET` | `/api/products/:id` | Get a single product by ID |
| `PATCH` | `/api/products/:id` | Update a product by ID |
| `DELETE` | `/api/products/:id` | Delete a product by ID |

**Query Parameters for `GET /api/products`:**

- `offset` (optional, default `0`) — Number of records to skip.
- `count` (optional, default `10`) — Number of records to return.
- `name` (optional) — Case-insensitive substring filter on product name.

**Request Body for `POST /api/products`:**

```json
{
  "name": "Widget",
  "quantity": 100,
  "price": 19.99
}
```

## Database Schema

Defined in `prisma/schema.prisma`:

- **User**: `id` (Int, PK), `email` (String, unique), `password` (String, bcrypt hash)
- **Product**: `id` (Int, PK), `name` (String, unique), `quantity` (Int, default `0`), `price` (Float)

## Scripts

| Script | Description |
| :--- | :--- |
| `npm run build` | Build the NestJS application |
| `npm run start` | Start the application |
| `npm run start:dev` | Start in watch mode |
| `npm run start:debug` | Start in debug watch mode |
| `npm run start:prod` | Run the compiled app from `dist/main` |
| `npm run lint` | Run type-aware linting with `oxlint` |
| `npm run format` | Format `src/` and `test/` with Prettier |
| `npm test` | Run unit tests with Vitest |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:cov` | Run unit tests with coverage |
| `npm run test:debug` | Run Vitest with Node inspector |
| `npm run test:e2e` | Run end-to-end tests |
