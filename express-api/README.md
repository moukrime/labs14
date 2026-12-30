# Express API

Node.js/Express implementation of the Lab 14 product API. It uses MySQL for persistence, JWT for authentication, OpenAPI/Swagger for API documentation, and Prometheus-compatible metrics middleware.

## Requirements

- Node.js compatible with the project dependencies
- MySQL

Dependencies and available npm scripts are declared in [`package.json`](package.json). This README does not execute them.

## Quick start

From this directory, install the declared dependencies, provide the database and JWT environment variables, initialize the schema/seed data as appropriate, and start the application with the project’s preferred npm command. The Docker Compose service already supplies the container-specific values. The application performs a database connection check before listening.

## Configuration

The application loads environment variables through `dotenv`.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | HTTP port |
| `DB_HOST` | `localhost` | MySQL host |
| `DB_PORT` | `3306` | MySQL port |
| `DB_USER` | `root` | MySQL user |
| `DB_PASSWORD` | empty | MySQL password |
| `DB_NAME` | `product_db` | MySQL database |
| `JWT_SECRET` | none | Access-token signing secret |
| `JWT_REFRESH_SECRET` | derived from `JWT_SECRET` | Refresh-token signing secret |
| `JWT_EXPIRES_IN` | `1h` | Access-token lifetime |
| `JWT_REFRESH_EXPIRES_IN` | `7d` | Refresh-token lifetime |
| `BENCHMARK_MODE` | `false` | Enables benchmark product-write behavior |

The Docker Compose service supplies the container values and exposes the API on port `3000` by default.

## Routes

- `GET /` — API description.
- `GET /health` — health response.
- `GET /metrics` — Prometheus metrics.
- `GET /api-docs` — Swagger UI.
- `GET /api-docs.json` — OpenAPI document.
- `/api/auth` — register, login, refresh, current user, and account deletion.
- `/api/products` — list, read, create, update, and delete products.
- `/api/categories` — list, read, create, update, and delete categories.

Product and category write routes require authentication and, where applicable, the administrator role. Product creation also supports the benchmark-mode exception implemented by the project.

### Pagination and filters

`GET /api/products` accepts `page`, `per_page`, `limit`, and `size`. The page is one-based, the default page size is 20, and the maximum page size is 100. Product filters include search text, category, price range, stock state, and sorting fields. Invalid numeric pagination values fall back to safe bounds.

### Authentication flow

1. `POST /api/auth/register` creates a regular user.
2. `POST /api/auth/login` returns an access token and refresh token.
3. Send the access token as `Authorization: Bearer <token>`.
4. `POST /api/auth/refresh` accepts the refresh token and returns a new access token.
5. `GET /api/auth/me` verifies the current access token.

Access-token failures return `401` when the token is missing and `403` when it is invalid or expired. Validation failures return `400`; duplicate database values return `409`.

## Database and API specification

- Schema: [`database/schema.sql`](database/schema.sql)
- Seed data: [`database/seed.sql`](database/seed.sql)
- OpenAPI: [`openapi.yaml`](openapi.yaml)

## Postman

- Collection: [`postman/LAB11 - Express API.postman_collection.json`](../postman/LAB11%20-%20Express%20API.postman_collection.json)
- Local environment: [`postman/express-local.postman_environment.json`](../postman/express-local.postman_environment.json)
- Shared benchmark collection: [`postman/LAB12 - Benchmark produits.postman_collection.json`](../postman/LAB12%20-%20Benchmark%20produits.postman_collection.json)

Import the local environment to use `http://localhost:3000` as `baseUrl`. Requests that create or modify data should be used only against an appropriate development database.

## Testing and validation

The Jest suite uses Supertest and mocks the database adapter for HTTP behavior. It covers health and OpenAPI exposure, pagination, validation errors, authentication, authorization, benchmark mode, observability, malformed JSON, and database error mapping.

- `npm test` — run the test suite.
- `npm run test:coverage` — produce coverage reports in `coverage/`.
- `npm run lint` — validate JavaScript style with ESLint.

