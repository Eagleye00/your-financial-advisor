# Your Financial Advisor

Production-oriented India-focused financial advisor platform foundation. The monorepo keeps product delivery modular today and supports extracting bounded contexts into microservices later.

## Structure

- `apps/web` — Next.js customer dashboard
- `apps/api` — Spring Boot API using hexagonal/clean architecture
- `packages/ui` — shared shadcn-compatible React primitives
- `packages/shared` — cross-application TypeScript contracts
- `infra` — Docker and Nginx deployment assets

## Quick start

Copy `.env.example` to `.env`, set secure values, then run `docker compose up --build`.

The web app is available on port 3000 and the API health endpoint on port 8080/actuator/health.

## Architecture

The API separates domain, application use cases, inbound adapters, outbound adapters and configuration. Authentication uses short-lived JWT access tokens and persisted, hashed, rotating refresh tokens. PostgreSQL schema evolution is managed with Flyway.
