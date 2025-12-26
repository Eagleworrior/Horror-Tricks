# Forest of Echoes

## Overview

A survival horror web game where players navigate a haunted forest, evading supernatural creatures while solving puzzles and managing resources. The application features a marketing landing page with email waitlist capture and a playable text-based horror game demo. Built as a full-stack TypeScript application with React frontend and Express backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack Query (React Query) for server state management
- **Styling**: Tailwind CSS with custom dark horror theme (blood red, deep black, fog gray color palette)
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for scroll reveals and cinematic effects
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: REST endpoints defined in shared/routes.ts with Zod schemas for type-safe request/response validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Development Server**: Vite dev server integrated with Express for HMR support

### Project Structure
```
client/           # React frontend application
  src/
    components/   # Reusable UI components
    pages/        # Route page components (Home, Game, not-found)
    hooks/        # Custom React hooks
    lib/          # Utility functions and query client
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route handlers
  storage.ts      # Database access layer
  db.ts           # Database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schemas
  routes.ts       # API route definitions with Zod schemas
```

### Data Layer
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Tables**:
  - `subscribers`: Email waitlist with id, email, createdAt
  - `game_sessions`: Game state tracking with health, location, inventory, position, and game status
- **Migrations**: Managed via drizzle-kit with `db:push` command

### API Endpoints
- `POST /api/subscribers` - Create email subscriber
- `POST /api/game/start` - Initialize new game session
- `POST /api/game/action` - Process game actions (explore, hide, pick, run, move)

### Build System
- **Development**: `npm run dev` - Runs tsx with Vite HMR
- **Production Build**: Custom build script using esbuild for server and Vite for client
- **Output**: Server bundles to dist/index.cjs, client to dist/public

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via DATABASE_URL environment variable
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI Libraries
- **Radix UI**: Complete set of accessible UI primitives (dialog, dropdown, tabs, etc.)
- **Shadcn/ui**: Pre-built component library built on Radix
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel component
- **Vaul**: Drawer component
- **cmdk**: Command palette component

### Validation & Forms
- **Zod**: Runtime schema validation for API contracts
- **drizzle-zod**: Generate Zod schemas from Drizzle tables

### Fonts
- Google Fonts: Cinzel (display), Inter (body), Share Tech Mono (monospace)