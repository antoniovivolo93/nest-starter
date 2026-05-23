# NestJS Starter Boilerplate

A production-ready backend starter with NestJS, TypeScript strict mode, PostgreSQL + Drizzle ORM, global validation, Swagger, and a modular architecture.

It is designed to help you start new API projects quickly without rewriting the same base setup, logging, middleware, and repository pattern every time.

## What is included

- NestJS 11 with modular project structure
- Global DTO validation with class-validator and class-transformer
- Swagger already configured at /api/docs
- PostgreSQL integration with Drizzle ORM
- Reusable base repository for common CRUD operations
- Request context with x-request-id and contextual logging
- Ready-to-use scripts for development, build, tests, and migrations

## Stack

- Node.js
- NestJS
- TypeScript
- PostgreSQL
- Drizzle ORM + Drizzle Kit
- Jest
- ESLint + Prettier

## Quick Start

```bash
pnpm install
pnpm start:dev
```

App URLs:

- API: http://localhost:3000/api
- Swagger: http://localhost:3000/api/docs

## Environment Configuration

The project uses these variables:

```env
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USER=root
DB_PASSWORD=root
DB_NAME=nest
```

## Available Scripts

```bash
# Development
pnpm start:dev
pnpm dev
pnpm start:debug

# Build / Run
pnpm build
pnpm start

# Code Quality
pnpm lint
pnpm format

# Tests
pnpm test
pnpm test:watch
pnpm test:cov

# Database (Drizzle)
pnpm db:generate
pnpm db:migrate
pnpm db:studio
```

## Project Structure

```text
src/
  main.ts
  app.module.ts
  common/
    logger.ts
    request-context.service.ts
    middleware/
      request-id.middleware.ts
    repositories/
      base.repository.ts
  database/
    database.module.ts
    db.ts
    schema.ts
  modules/
    test/
      test.controller.ts
      test.dto.ts
      test.module.ts
      test.service.ts
    client/
      client.module.ts
      controllers/
        client.controller.ts
      dto/
        client-response.dto.ts
      repositories/
        client.repository.ts
      services/
        client.service.ts
      types/
        client-entity.type.ts
```

## Included API Endpoints

### GET /api/test

Demo endpoint to verify that the app and validation setup are working.

Response example:

```json
{
  "id": 1,
  "message": "Hello from NestJS Boilerplate!",
  "timestamp": "2026-05-23T12:00:00.000Z",
  "status": "success"
}
```

### GET /api/client/:id

Example endpoint from a real application module.

- Validates id using ParseIntPipe
- Returns 404 when the client does not exist

## Logging and Request Tracking

The middleware reads x-request-id from headers (or generates one) and stores it in request context via AsyncLocalStorage.

The app logger automatically injects requestId into log messages, which is useful for tracing and cross-service debugging.

## Database and Migrations

1. Configure PostgreSQL and environment variables.
2. Define or update schema in src/database/schema.ts.
3. Generate migration:

```bash
pnpm db:generate
```

4. Apply migration:

```bash
pnpm db:migrate
```

5. Inspect database with GUI:

```bash
pnpm db:studio
```

## How to Extend the Starter

Recommended workflow for new modules:

1. Create a folder under src/modules/<module-name>
2. Add module, controller, service, dto, and repository
3. Import the module in AppModule
4. Expose endpoints under /api prefix
5. Document endpoints with Swagger decorators

For database access, use DatabaseService and, when useful, extend BaseRepository to avoid repetitive CRUD boilerplate.

## Production

```bash
pnpm build
pnpm start
```

Make sure production environment variables are set correctly, especially database credentials.

## Notes

This repository is meant to be a reusable foundation: keep modules independent, DTOs clear, validations explicit, and migrations versioned.
