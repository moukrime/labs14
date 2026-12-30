# Laravel API

Laravel implementation of the Lab 14 product API. It provides product, category, customer, order, and authentication endpoints backed by MySQL, with Sanctum tokens, OpenAPI documentation, and Prometheus-compatible metrics.

## Requirements

- PHP `^8.3`
- Composer
- Node.js/npm for the frontend asset toolchain when needed
- MySQL

The required PHP packages and project commands are declared in [`composer.json`](composer.json). This README does not execute them.

## Quick start

Prepare `.env`, generate a valid `APP_KEY`, configure MySQL, apply the migrations, and seed only the data required by the selected environment. The Docker Compose deployment uses the internal MySQL service and serves Laravel through Nginx on port `8000`. Keep `APP_DEBUG=false` and use strong credentials outside local development.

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

### Response and validation conventions

Successful API responses generally contain `success`, `message`, and/or `data`; paginated resources also contain `meta` and `links`. Validation errors return `422` with field-specific messages. Missing resources return `404`, unauthenticated requests return `401`, and authenticated users without the required policy permission receive `403`.

### Typical client flow

1. Register a user or log in with an existing account.
2. Store the Sanctum token returned in `data.token`.
3. Send it as `Authorization: Bearer <token>` on protected requests.
4. Create or select a category before creating a product when `category_id` is required.
5. Create orders with a customer and one or more product items; stock and order totals are calculated by the API.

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

## Testing and validation

The Laravel feature suite uses PHPUnit, Laravel’s HTTP test helpers, model factories, Sanctum test authentication, and `RefreshDatabase`. It covers authentication, role and ability checks, product/category/customer/order workflows, pagination and filters, benchmark mode, validation, stock rollback, observability, and edge cases.

- `composer test` — run the Laravel test suite.
- `vendor/bin/pint --test` — check PHP formatting without changing files.
- `vendor/bin/phpunit` — run PHPUnit directly when a narrower test selection is needed.

