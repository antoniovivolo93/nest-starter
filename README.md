# NestJS Boilerplate

Boilerplate moderno NestJS v10+ con architettura modulare, validazione DTO globale e API di test.

## 🚀 Quick Start

```bash
# Installare dipendenze
pnpm install

# Avviare in development
pnpm start:dev

# Compilare per produzione
pnpm build

# Eseguire in produzione
pnpm start
```

## 📁 Struttura del Progetto

```
src/
├── main.ts                 # Entry point con Global Validation Pipe
├── app.module.ts          # Modulo root
└── modules/
    └── test/              # Modulo test
        ├── test.module.ts
        ├── test.controller.ts
        ├── test.service.ts
        └── test.dto.ts

dist/                       # Build output (TypeScript compilato)
.env                        # Variabili d'ambiente
tsconfig.json              # Configurazione TypeScript (strict mode)
package.json               # Dipendenze e script
```

## 📝 API Endpoints

### GET `/api/test`

Test endpoint che ritorna dati di esempio.

**Response:**

```json
{
  "id": 1,
  "message": "Hello from NestJS Boilerplate!",
  "timestamp": "2026-05-16T14:19:53.280Z",
  "status": "success"
}
```

## 🛠️ Configurazione

- **Porta:** 3000 (default)
- **Prefisso API:** `/api`
- **Validazione:** Global ValidationPipe su tutti i DTO
- **TypeScript:** Strict mode con decorator support
- **Database:** PostgreSQL con Drizzle ORM

## 🗄️ Database Setup (PostgreSQL + Drizzle)

### Prerequisiti

- PostgreSQL installato e in esecuzione
- Variabili di ambiente configurate nel `.env`

### Configurazione

```bash
# .env
DB_HOST=localhost
DB_PORT=5432
DB_USER=root
DB_PASSWORD=root
DB_NAME=telma
```

### Comandi Drizzle

```bash
# Generare migrazioni dallo schema
pnpm db:generate

# Eseguire migrazioni
pnpm db:migrate

# Aprire Drizzle Studio (interfaccia grafica)
pnpm db:studio
```

### Schema Base

Il file `src/database/schema.ts` contiene la definizione della tabella `users`:

```typescript
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  createdAt: timestamp("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});
```

## 📦 Dipendenze Principali

- `@nestjs/common` v11.1.21
- `@nestjs/core` v11.1.21
- `class-validator` v0.15.1
- `class-transformer` v0.5.1
- `drizzle-orm` v0.45.2 (ORM per database)
- `pg` v8.20.0 (driver PostgreSQL)
- `TypeScript` v6.0.3

## ✅ Features

- ✨ Struttura modulare pronta per l'espansione
- 🔍 Validazione DTO globale con class-validator
- 🚀 Hot-reload in development
- 📦 TypeScript strict mode
- 🎯 API GET di test funzionante
- 🗄️ PostgreSQL + Drizzle ORM integrati
- 📊 Schema database base con tabella users
- 🔄 Migrazioni automatiche con Drizzle Kit

---

**Pronto per lo sviluppo!** Aggiungi nuovi moduli nella cartella `src/modules/` mantenendo la stessa struttura. Per le query al database, usa `getDatabase()` dal modulo `src/database/db.ts`.
