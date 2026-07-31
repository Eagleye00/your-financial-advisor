# Your Financial Advisor

A production-oriented financial advisor platform foundation for India, built as a modular monorepo with a polished Next.js experience and a Spring Boot API.

## Architecture

- Frontend: Next.js App Router with TypeScript, Tailwind CSS, and shared UI primitives.
- Backend: Spring Boot 3 API with JWT-based authentication, Spring Security, JPA repositories, and Flyway migrations.
- Data: PostgreSQL-compatible schema with users and refresh tokens.
- Delivery: Docker Compose support for local orchestration.

## Project structure

- `apps/web` — landing page, auth screens, and protected dashboard experience
- `apps/api` — Spring Boot API using a clean service/controller/repository structure
- `packages/ui` — shared UI primitives
- `packages/shared` — shared TypeScript contracts
- `infra` — Docker and Nginx assets

## Local development

### Backend

1. Set `JAVA_HOME` to a JDK 21 installation.
2. From `apps/api`, run `mvn test`.
3. Run `mvn spring-boot:run` to start the API on port 8080.

### Frontend

1. From the repo root, run `corepack pnpm install`.
2. Run `corepack pnpm --filter @financial-advisor/web dev`.
3. Open `http://localhost:3000`.

### Docker

Run `docker compose up --build` to launch Postgres, the API, the web app, and Nginx.

## Current phase one foundation

Implemented:

- Premium landing page experience
- Auth route shells for login, register, forgot password, and verify email
- Protected dashboard route
- JWT-based auth API endpoints and security configuration
- Flyway schema for users and refresh tokens
- Backend tests and frontend build verification
