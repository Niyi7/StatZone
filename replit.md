# StatZone - Football Statistics Dashboard

## Overview

StatZone is a modern, data-driven football statistics web application that provides live match updates, player statistics, league standings, and AI-powered insights. The application combines a sports analytics feel with an interactive user interface, inspired by platforms like SofaScore and Transfermarkt. It features a dark theme with football-green accents, delivering real-time football data through an engaging dashboard experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing (Dashboard and Account pages)

**UI Component System**
- **Radix UI** primitives for accessible, unstyled component foundations
- **shadcn/ui** component library following the "new-york" style preset
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Framer Motion** for smooth animations and transitions

**State Management & Data Fetching**
- **TanStack Query (React Query)** for server state management, caching, and data synchronization
- Custom hooks for live data updates (`useLiveUpdates`) that simulate real-time match updates
- Query client configured with infinite stale time to minimize unnecessary refetches

**Design System**
- Dark-first theme with Material Design principles
- Custom color palette centered around football green (`142 76% 36%`) as primary accent
- Typography using Inter for body text and Poppins for display/headings
- Responsive design with mobile-first breakpoints

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for RESTful API endpoints
- Custom middleware for request logging and error handling
- Vite integration in development mode for seamless full-stack development

**API Structure**
- `/api/competitions` - Featured football competitions (PL, PD, SA, BL1, FL1)
- `/api/matches` - Match data by date or competition code
- `/api/standings/:code` - League standings for specific competitions
- `/api/scorers/:code` - Top scorers for specific competitions

**Data Storage Strategy**
- In-memory storage implementation (`MemStorage`) for user data
- Drizzle ORM configured for PostgreSQL with schema defined in `shared/schema.ts`
- Database credentials loaded from `DATABASE_URL` environment variable
- User authentication schema includes username/password fields with unique constraints

**Code Organization**
- Monorepo structure with shared types between client and server (`/shared` directory)
- Path aliases configured (`@/`, `@shared/`, `@assets/`) for clean imports
- Separate client and server build outputs

### External Dependencies

**Third-Party APIs**
- **Football-Data.org API** - Primary data source for live matches, standings, and player statistics
  - API key required via `FOOTBALL_DATA_API_KEY` environment variable
  - Endpoints: matches, competitions, standings, scorers
  - Error handling with fallback to empty arrays on API failures

**Database**
- **PostgreSQL** (via Neon serverless driver `@neondatabase/serverless`)
- Drizzle ORM for type-safe database queries and migrations
- Schema migrations stored in `/migrations` directory
- Connection pooling handled by Neon's serverless architecture

**UI Libraries & Tools**
- **Recharts** for data visualizations (line charts, radar charts)
- **Lucide Icons** for consistent iconography
- **date-fns** for date formatting and manipulation
- **Zod** with Drizzle integration for runtime schema validation

**Development Tools**
- **Replit-specific plugins** for runtime error overlays, cartographer, and dev banners
- **PostCSS** with Autoprefixer for CSS processing
- **esbuild** for server-side bundling in production

**Session Management**
- **connect-pg-simple** for PostgreSQL-backed session storage (configured but not actively used in current implementation)