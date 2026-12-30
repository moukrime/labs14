# Lab 14 — Product APIs

This repository contains three implementations of the same product-oriented REST API, together with a shared MySQL database setup, observability configuration, load-test assets, OpenAPI specifications, and Postman collections.

## Projects

| Project | Stack | Local URL | Project documentation |
| --- | --- | --- | --- |
| `express-api` | Node.js, Express, MySQL, JWT | `http://localhost:3000` | [express-api/README.md](express-api/README.md) |
| `laravel-api` | PHP, Laravel, Sanctum, MySQL | `http://localhost:8000` | [laravel-api/README.md](laravel-api/README.md) |
| `spring-api` | Java, Spring Boot, JPA, MySQL, JWT | `http://localhost:8080` | [spring-api/README.md](spring-api/README.md) |

## Repository layout

- `express-api/`, `laravel-api/`, `spring-api/`: application projects.
- `database/`: shared database initialization and benchmark SQL.
- `docs/`: OpenAPI documents for the three APIs.
- `postman/`: Postman collections and local environments.
- `monitoring/`: Prometheus, Grafana, Loki, Promtail, and Tempo configuration.
- `jmeter/`: product read, write, and mixed workload plans.
- `scripts/`: benchmark, monitoring, dataset, and rollback helpers.
- `docker-compose.yml`: container orchestration for the application and observability stack.

## Postman collections

Import the collection and its matching environment into Postman:

| API | Collection | Environment |
| --- | --- | --- |
| Express | [LAB11 - Express API](postman/LAB11%20-%20Express%20API.postman_collection.json) | [express-local](postman/express-local.postman_environment.json) |
| Laravel | [LAB11 - Laravel API](postman/LAB11%20-%20Laravel%20API.postman_collection.json) | [laravel-local](postman/laravel-local.postman_environment.json) |
| Spring | [LAB11 - Spring API](postman/LAB11%20-%20Spring%20API.postman_collection.json) | [spring-local](postman/spring-local.postman_environment.json) |
| All APIs / benchmark smoke tests | [LAB12 - Benchmark produits](postman/LAB12%20-%20Benchmark%20produits.postman_collection.json) | Uses `springUrl`, `expressUrl`, and `laravelUrl` variables defined in the collection |

The LAB11 collections cover health/documentation, authentication, products, categories, and API-specific resources. Their request scripts populate variables such as `token`, `productId`, `categoryId`, and `customerId` as requests are run. The LAB12 collection includes health, product listing, detail, create, update, and delete requests for all three APIs.

## API documentation

- Express: `GET /api-docs.json` and the Swagger UI at `/api-docs`.
- Laravel: Swagger UI at `/docs`.
- Spring: OpenAPI JSON at `/v3/api-docs` and Swagger UI at `/swagger-ui.html`.

## First-use workflow

1. Choose one API and prepare its database credentials.
2. Set secrets and environment-specific values; do not reuse the development credentials in a shared environment.
3. Start the selected service, then call its health endpoint.
4. Import the matching Postman collection and environment.
5. Run registration or the documented development login, then use the returned token for protected requests.
6. Check the OpenAPI endpoint before integrating a client so request and response shapes match the selected implementation.

The three APIs intentionally share the same high-level resources, but they do not have identical response envelopes or pagination conventions. Use the README inside the selected project as the source of truth.

## Authentication and benchmark mode

The APIs use JWT-based authentication in Express and Spring, and Sanctum tokens in Laravel. Administrative operations require the appropriate role or ability unless benchmark mode is enabled. Benchmark mode is controlled by `BENCHMARK_MODE` and is intended for controlled performance measurements; it changes protection for product write endpoints.

The Postman collections contain example development credentials. Replace them before using any shared or production environment.

## Running the stack

The repository includes Docker Compose definitions for the three APIs, MySQL, and observability services. Review the environment variables in `docker-compose.yml` and each project’s configuration before starting anything. No runtime or verification commands are part of this documentation change.

## Quality checks

Each project keeps its validation tooling close to its source:

- Express: `npm test`, `npm run lint`, and `npm run test:coverage`.
- Laravel: `composer test` and Laravel Pint through the Composer development dependencies.
- Spring: Maven tests through `./mvnw test` or `mvn test`.

Run checks from the relevant project directory and review the project README first. Tests use isolated test databases or mocked persistence where configured; they should not be pointed at a shared or production database.

