# Overview

This is a full-stack personal portfolio website for Alex Johnson, a Senior Product Manager & Digital Strategy Expert. The application is built with a modern React frontend and an Express.js backend, showcasing professional experience, skills, education, and projects. The site features a professional LinkedIn-style design with sections for hero, about, experience, skills, education, portfolio, and contact functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design tokens for LinkedIn-inspired professional aesthetics
- **UI Components**: shadcn/ui component library with Radix UI primitives for accessible, modern components
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack Query (React Query) for server state management and API interactions
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API design with structured error handling
- **Request Processing**: Express middleware for JSON parsing, URL encoding, and request logging
- **Development Integration**: Vite middleware integration for seamless full-stack development

## Data Storage Solutions
- **Primary Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Development Storage**: In-memory storage implementation for contacts (MemStorage class)
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Database Provider**: Neon Database (serverless PostgreSQL)

## Authentication and Authorization
- **Current Implementation**: No authentication system implemented
- **Session Management**: Express session configuration present but not actively used
- **Security**: Basic CORS and request validation through Zod schemas

## Form Handling and Validation
- **Client-side**: React Hook Form with Zod resolvers for type-safe form validation
- **Server-side**: Zod schema validation for API endpoints
- **User Feedback**: Toast notifications for form submission feedback

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Connection**: Direct connection via connection string with Drizzle ORM

## Development Tools
- **Replit Integration**: Development environment with runtime error overlay and cartographer
- **Font Services**: Google Fonts for typography (Inter, DM Sans, Fira Code, Geist Mono)

## UI and Styling Libraries
- **Radix UI**: Comprehensive collection of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: For component variant management

## Build and Development
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **ESBuild**: Fast JavaScript bundler for production builds
- **TSX**: TypeScript execution for development server

## Utilities and Helpers
- **Date-fns**: Date manipulation and formatting
- **CLSX/Tailwind Merge**: Conditional CSS class utilities
- **Embla Carousel**: Touch-friendly carousel component
- **Nanoid**: Unique ID generation

The application follows a modern full-stack architecture with strong type safety, professional UI design, and scalable data management patterns suitable for a professional portfolio website.