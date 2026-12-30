# Laravel API

Laravel implementation of the Lab 14 product API. It provides product, category, customer, order, and authentication endpoints backed by MySQL, with Sanctum tokens, OpenAPI documentation, and Prometheus-compatible metrics.

## Requirements

- PHP `^8.3`
- Composer
- Node.js/npm for the frontend asset toolchain when needed
- MySQL

The required PHP packages and project commands are declared in [`composer.json`](composer.json). This README does not execute them.

## Configuration

Copy the project’s `.env.example` to a local `.env` and set values appropriate for the environment. Important settings include:

| Variable | Purpose |
| --- | --- |
| `APP_URL` | Application base URL; local default is `http://127.0.0.1:8000` |
| `APP_KEY` | Laravel encryption key |
| `DB_CONNECTION` | Database driver, normally `mysql` for this stack |
| `DB_HOST`, `DB_PORT` | MySQL connection location |
| `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | MySQL connection credentials |
| `BENCHMARK_MODE` | Enables benchmark product-write behavior |
| `L5_SWAGGER_GENERATE_ALWAYS` | Controls OpenAPI generation behavior |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | OpenTelemetry collector endpoint |

In Docker Compose, the Laravel application is served through `laravel-nginx` and is exposed on port `8000` by default.

## Routes

- `GET /health` — health response.
- `GET /metrics` — Prometheus metrics.
- `GET /docs` — Swagger UI.
- `/api/auth` — register, login, current user, and logout.
- `/api/products` — list, read, create, update, and delete products.
- `/api/categories` — list, read, create, update, and delete categories.
- `/api/customers` — authenticated customer management.
- `/api/orders` — authenticated order listing, creation, and detail access.

Sanctum authentication is required for protected routes. Product writes change behavior when `BENCHMARK_MODE=true`; in normal mode, abilities and policies protect the operations. Orders use `order:view` and `order:create` abilities.

## Database and API specification

- Migrations: [`database/migrations`](database/migrations)
- Seeders: [`database/seeders`](database/seeders)
- OpenAPI JSON: [`../docs/openapi-laravel.json`](../docs/openapi-laravel.json)
- OpenAPI YAML: [`../docs/openapi-laravel.yaml`](../docs/openapi-laravel.yaml)

## Postman

- Collection: [`postman/LAB11 - Laravel API.postman_collection.json`](../postman/LAB11%20-%20Laravel%20API.postman_collection.json)
- Local environment: [`postman/laravel-local.postman_environment.json`](../postman/laravel-local.postman_environment.json)
- Shared benchmark collection: [`postman/LAB12 - Benchmark produits.postman_collection.json`](../postman/LAB12%20-%20Benchmark%20produits.postman_collection.json)

Import the local environment to use `http://localhost:8000` as `baseUrl`. The collection includes requests that create, update, and delete data.

