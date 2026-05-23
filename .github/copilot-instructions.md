# NestJS Boilerplate - Development Guide

## Project Overview

Modern NestJS v10+ boilerplate with modular architecture, global DTO validation, and test API endpoint.

## Structure

```
src/
├── main.ts                 # Entry point with global validation pipe
├── app.module.ts          # Root module
├── modules/
│   └── test/              # Test module with GET API
│       ├── test.module.ts
│       ├── test.controller.ts
│       ├── test.service.ts
│       └── test.dto.ts
└── common/                # Shared utilities (future)

.env                       # Environment variables
tsconfig.json             # TypeScript configuration (strict mode)
package.json              # Dependencies and scripts
```

## Setup Instructions

### Development

```bash
npm install                # Install dependencies
npm run start:dev         # Start development server with hot-reload
```

### Production

```bash
npm run build             # Compile TypeScript
npm run start             # Run compiled application
```

### Testing

```bash
npm run test              # Run unit tests
npm run test:watch       # Watch mode for tests
```

## API Endpoints

- `GET /api/test` - Test endpoint returning mock data

## Technologies

- NestJS v10+
- TypeScript with strict mode
- class-validator & class-transformer (DTO validation)
- Node.js runtime

## Configuration

- Port: 3000 (default)
- API Prefix: `/api`
- Validation: Global pipe on all requests

---

**Status**: Ready for development  
**Last Updated**: May 16, 2026
