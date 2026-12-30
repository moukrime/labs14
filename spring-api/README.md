# Spring API

Spring Boot implementation of the Lab 14 product API. It uses Spring Web, Spring Data JPA, MySQL, JWT authentication, SpringDoc OpenAPI, and Actuator metrics.

## Requirements

- Java version supported by the project’s Maven configuration
- Maven, or the included Maven Wrapper
- MySQL

Build and test plugins are declared in [`pom.xml`](pom.xml). This README does not execute Maven or the application.

## Quick start

Provide a MySQL JDBC URL and JWT secret, review the seed settings, then run the service with Maven or the included wrapper. Docker Compose supplies the container JDBC URL and exposes the service on port `8080`. Use a different secret and administrator password outside local development.

## Configuration

The main configuration is in [`src/main/resources/application.properties`](src/main/resources/application.properties).

| Variable | Default | Purpose |
| --- | --- | --- |
| `SERVER_PORT` | `8080` | HTTP port |
| `SPRING_DATASOURCE_URL` | local `spring_db` URL | JDBC connection URL |
| `SPRING_DATASOURCE_USERNAME` | `root` | MySQL user |
| `SPRING_DATASOURCE_PASSWORD` | empty | MySQL password |
| `SPRING_JPA_DDL_AUTO` | `update` | Hibernate schema behavior |
| `JWT_SECRET` | empty | JWT signing secret |
| `APP_ADMIN_USERNAME` | `admin` | Seeded admin username |
| `APP_ADMIN_EMAIL` | `admin@example.com` | Seeded admin email |
| `APP_ADMIN_PASSWORD` | `Admin123!` | Seeded admin password |
| `APP_SEED_ENABLED` | `true` | Enables application seed data |
| `BENCHMARK_MODE` | `false` | Enables benchmark endpoint behavior |

Docker Compose exposes the service on port `8080` by default.

## Routes

- `GET /health` and `GET /api/health` — health response.
- `GET /actuator/health` — Actuator health endpoint.
- `GET /actuator/prometheus` — Prometheus metrics.
- `GET /v3/api-docs` — OpenAPI JSON.
- `GET /swagger-ui.html` — Swagger UI.
- `/api/auth` — register, login, and refresh JWT tokens.
- `/api/products` — list, search, read, create, update, and delete products.
- `/api/categories` — category management and category products.
- `/api/orders` — authenticated order listing, creation, detail, and administrator deletion.

Normal product and category writes are role-protected. Benchmark mode is implemented by the application’s security rules and is intended for controlled performance tests.

### Pagination, roles, and errors

Product listing accepts `page`, `per_page`, `size`, `limit`, and `sort`; page numbers are one-based, with page `0` accepted as an alias for the first page. Product search uses `GET /api/products/search?keyword=...`.

JWT roles are `USER`, `MANAGER`, and `ADMIN`. Reading products and categories requires an authenticated role, product creation requires `MANAGER` or `ADMIN`, product updates/deletes and category writes require `ADMIN`, and regular users create orders.

Validation and malformed JSON requests return `400`; missing or invalid credentials are rejected with `401`; an authenticated user without the required role receives `403`; missing resources return `404`.

## Database and API specification

- Schema: [`src/main/resources/db/schema.sql`](src/main/resources/db/schema.sql)
- Seed data: [`src/main/resources/db/data.sql`](src/main/resources/db/data.sql)
- OpenAPI YAML: [`../docs/openapi-spring.yaml`](../docs/openapi-spring.yaml)
- OpenAPI JSON: [`../docs/openapi-spring.json`](../docs/openapi-spring.json)

## Postman

- Collection: [`postman/LAB11 - Spring API.postman_collection.json`](../postman/LAB11%20-%20Spring%20API.postman_collection.json)
- Local environment: [`postman/spring-local.postman_environment.json`](../postman/spring-local.postman_environment.json)
- Shared benchmark collection: [`postman/LAB12 - Benchmark produits.postman_collection.json`](../postman/LAB12%20-%20Benchmark%20produits.postman_collection.json)

Import the local environment to use `http://localhost:8080` as `baseUrl`. The collection includes state-changing product and category requests.

## Testing and validation

The JUnit 5 suite uses Spring Boot integration tests, MockMvc, an H2 test database, Spring Security, and Actuator observability assertions. It covers OpenAPI and health endpoints, JWT registration/login, role authorization, CRUD workflows, pagination aliases, benchmark mode, metrics, request IDs, invalid credentials, invalid payloads, malformed JSON, and unknown routes.

- `./mvnw test` or `mvn test` — run the test suite.
- `./mvnw verify` or `mvn verify` — run the Maven verification lifecycle.
- Keep the H2 test configuration separate from the MySQL configuration used by the running service.

