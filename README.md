# Postman Clone - MVP

A lightweight HTTP client built with Electron, React, and TypeScript. This is a minimal viable product (MVP) demonstrating core HTTP client functionality.

## Features

- ✅ Send HTTP requests (GET, POST, PUT, DELETE, PATCH)
- ✅ View response status, headers, and body
- ✅ Save requests to collections
- ✅ Local SQLite database for persistence
- ✅ Clean, modern UI with Tailwind CSS

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Desktop Framework**: Electron 28
- **Build Tool**: electron-vite
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand with Immer
- **Database**: SQLite with Drizzle ORM
- **Testing**: Vitest + React Testing Library

## Development

### Prerequisites

- Node.js 20 LTS
- pnpm (or npm/yarn)

### Setup

```bash
# Install dependencies
pnpm install

# Run in development mode
pnpm dev

# Run tests
pnpm test

# Lint code
pnpm lint

# Format code
pnpm format
```

### Database Migrations

```bash
# Generate migration
pnpm db:generate

# View database in Drizzle Studio
pnpm db:studio
```

## Project Structure

```
postman-clone/
├── src/
│   ├── main/              # Electron main process
│   │   ├── db/            # Database client and schema
│   │   ├── repositories/  # Data access layer
│   │   ├── services/      # Business logic (HTTP client)
│   │   └── ipc/           # IPC handlers
│   ├── preload/           # Electron preload script (IPC bridge)
│   ├── renderer/          # React frontend
│   │   ├── request-builder/   # Request configuration UI
│   │   ├── response-viewer/   # Response display UI
│   │   ├── sidebar/           # Collections navigation
│   │   ├── store/             # Zustand stores
│   │   └── components/ui/     # shadcn/ui components
│   └── shared/            # Shared types
└── resources/             # SQL migrations
```

## Architecture

- **Screaming Architecture**: Feature-based organization in `src/renderer/`
- **Repository Pattern**: Data access abstraction in main process
- **IPC Bridge**: Type-safe communication via preload script
- **Store Pattern**: Zustand for reactive state management

## Roadmap (Post-MVP)

- [ ] Environment variables support
- [ ] Request history
- [ ] Body editor (JSON, form-data, raw)
- [ ] Custom headers management
- [ ] Import/export OpenAPI specs
- [ ] Code generation (curl, fetch, axios)
- [ ] Request authentication (Bearer, Basic)

## License

MIT
