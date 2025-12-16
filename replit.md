# Family Sync - Task Management Application

## Overview

Family Sync is a collaborative task management application designed for couples (husband and wife) to organize and track shared responsibilities. The application provides an iOS-inspired interface for creating task lists, assigning tasks to specific family members, and tracking completion status. Built as a full-stack TypeScript application, it features a React frontend with Vite, an Express backend, and PostgreSQL database with Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR and optimized production builds
- Wouter for lightweight client-side routing instead of React Router

**UI Framework & Styling**
- Shadcn/ui component library based on Radix UI primitives for accessible, customizable components
- Tailwind CSS v4 for utility-first styling with custom theme configuration
- iOS-inspired design system with custom color palette and typography (Inter font)
- Framer Motion for smooth animations and transitions

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management, caching, and synchronization
- Custom query client configuration with optimized stale times and refetch behavior
- Context API for authentication state (AuthContext)

**Authentication**
- Supabase Auth integration for user authentication
- Protected routes using custom ProtectedRoute and PublicRoute components
- Session-based authentication flow with automatic token management

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- TypeScript for type safety across the backend
- Custom logging middleware for request/response tracking
- HTTP server created with Node's native `http` module to support both Express and potential WebSocket upgrades

**API Design**
- RESTful API endpoints for lists and tasks
- Endpoint structure:
  - `GET /api/lists` - Fetch all lists
  - `POST /api/lists` - Create new list
  - `DELETE /api/lists/:id` - Delete list
  - `GET /api/tasks` - Fetch all tasks
  - `POST /api/tasks` - Create new task
  - `PATCH /api/tasks/:id` - Update task
  - `DELETE /api/tasks/:id` - Delete task
- Zod schema validation for request bodies using Drizzle-generated schemas

**Static File Serving**
- Development: Vite middleware with HMR support
- Production: Express static file serving from built client assets
- SPA fallback routing to index.html for client-side routing support

### Data Storage & ORM

**Database**
- PostgreSQL as the primary database (configured for Neon/Supabase)
- Connection via `postgres-js` client for serverless-friendly connections
- Database URL configuration through environment variables (SUPABASE_DB_URL or DATABASE_URL)

**ORM & Schema**
- Drizzle ORM for type-safe database queries and schema management
- Schema defined in `/shared/schema.ts` with three main tables:
  - `users` - User authentication (id, username, password)
  - `lists` - Task lists (id, title, color, timestamps)
  - `tasks` - Individual tasks (id, title, assignee, listId, isCompleted, timestamps)
- Drizzle-Zod integration for automatic validation schema generation
- Cascade deletion configured on tasks when parent list is deleted

**Database Migrations**
- Drizzle Kit for migration generation and management
- Migration files output to `/migrations` directory
- Push-based deployment with `db:push` script for schema synchronization

### Build & Deployment

**Build Process**
- Custom build script (`script/build.ts`) that:
  1. Builds React frontend with Vite
  2. Bundles Express server with esbuild
  3. Optimizes cold start times by bundling allowed dependencies
  4. Outputs to `/dist` directory with separated public and server bundles

**Development vs Production**
- Development: Vite dev server with HMR, hot reload, and Replit-specific plugins
- Production: Single compiled Express server serving static assets
- Environment-based configuration through NODE_ENV

**Replit Integration**
- Vite plugins for Replit development environment:
  - Runtime error modal overlay
  - Cartographer for code mapping
  - Development banner
- Custom meta images plugin for OpenGraph image URL updates based on Replit deployment domain

## External Dependencies

**Authentication & Database Services**
- Supabase - Backend-as-a-Service for authentication and PostgreSQL database hosting
- Requires environment variables:
  - `VITE_SUPABASE_URL` - Supabase project URL (client-side)
  - `VITE_SUPABASE_ANON_KEY` - Supabase anonymous key (client-side)
  - `SUPABASE_URL` - Supabase project URL (server-side)
  - `SUPABASE_ANON_KEY` - Supabase anonymous key (server-side)
  - `SUPABASE_DB_URL` or `DATABASE_URL` - PostgreSQL connection string

**Third-Party Libraries**
- Radix UI - Unstyled accessible component primitives
- Lucide React - Icon library
- date-fns - Date formatting and manipulation
- nanoid - Unique ID generation
- vaul - Drawer component implementation

**Development Tools**
- TypeScript - Type safety and developer experience
- ESBuild - Fast JavaScript bundler for server code
- Drizzle Kit - Database migration tool
- PostCSS with Autoprefixer - CSS processing

**Storage Interface**
- Abstract IStorage interface defined for potential database swapping
- DatabaseStorage implementation using Drizzle ORM
- Methods for CRUD operations on users, lists, and tasks
- Support for filtered queries (tasks by list, tasks by assignee)