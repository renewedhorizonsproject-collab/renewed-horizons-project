# Colorado Tiny Homes Initiative

## Overview

The Colorado Tiny Homes Initiative is a full-stack web application built to support a charitable organization creating tiny home communities for individuals experiencing homelessness. The application serves as a public-facing website featuring project information, donation capabilities, progress updates through a blog system, and contact functionality. Built with a modern React frontend and Express backend, the system uses PostgreSQL for data persistence and implements a clean, accessible design focused on the organization's mission of building hope and creating homes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application uses **React 18** with **TypeScript** in a single-page application (SPA) architecture. Key architectural decisions include:

- **Routing**: Uses Wouter for lightweight client-side routing with pages for Home, Mission, Donate, Updates, and Contact
- **State Management**: TanStack React Query for server state management, providing caching, synchronization, and background updates
- **UI Framework**: shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom design tokens for consistent theming, featuring earth-tone color palette (greens, browns) aligned with the organization's environmental mission
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Backend Architecture  
The server uses **Express.js** with **TypeScript** in an ESM (ES Modules) setup. Core architectural patterns:

- **API Design**: RESTful API structure with `/api` prefix for all endpoints
- **Request/Response Flow**: Centralized error handling middleware and request logging for all API routes
- **Data Layer**: Repository pattern through storage interface, currently implemented with in-memory storage but designed for easy database integration
- **Validation**: Zod schemas shared between client and server for consistent data validation

### Data Storage Solutions
**Current Implementation**: In-memory storage using Maps for development and testing
**Planned Architecture**: PostgreSQL database integration with Drizzle ORM
- **Schema Design**: Three main entities - users (authentication), blog posts (progress updates), and contact messages
- **Migration Strategy**: Drizzle Kit configured for PostgreSQL migrations with schema definitions in shared directory
- **Connection**: Neon Database serverless PostgreSQL setup for production deployment

### Development Tooling
- **Build System**: Vite for fast development and optimized production builds
- **Development Server**: Express server with Vite integration for HMR in development
- **Type Safety**: Strict TypeScript configuration with path mapping for clean imports
- **Code Organization**: Monorepo structure with shared types and schemas between client and server

## External Dependencies

### Core Framework Dependencies
- **Frontend**: React 18, Wouter (routing), TanStack React Query (state management)
- **Backend**: Express.js, tsx (TypeScript execution)
- **Database**: Drizzle ORM, @neondatabase/serverless (PostgreSQL driver)
- **Validation**: Zod for schema validation and type inference

### UI and Styling
- **Component Library**: shadcn/ui with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with PostCSS processing
- **Icons**: Lucide React for consistent iconography
- **Forms**: React Hook Form with Hookform Resolvers for Zod integration

### Development and Build Tools  
- **Build Tool**: Vite with React plugin and runtime error overlay
- **Database Tools**: Drizzle Kit for migrations and schema management
- **Development**: Replit-specific plugins for enhanced development experience
- **Type Checking**: TypeScript with strict configuration

### Planned Integrations
- **Payment Processing**: Stripe integration for donation functionality (referenced in donate page)
- **Email Service**: Newsletter subscription capability (referenced but not yet implemented)
- **Session Management**: PostgreSQL session store with connect-pg-simple for user authentication