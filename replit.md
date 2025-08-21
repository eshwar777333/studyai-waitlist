# SmartStudy AI - AI-Powered Learning Platform

## Overview

SmartStudy AI is a modern web application that serves as a waitlist landing page for an AI-powered learning platform. The application showcases features like AI-generated flashcards, smart quizzes, summaries, and mind maps that help users learn more efficiently. Built as a full-stack TypeScript application, it combines a React frontend with an Express.js backend and PostgreSQL database integration with Neon Database for persistent waitlist data storage.

## User Preferences

Preferred communication style: Simple, everyday language.
UI/UX preferences: Best UI/UX with mobile-first responsive design, touch-friendly interface elements, and premium modern theme suitable for students.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: Framer Motion for smooth animations and transitions

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error handling middleware
- **Logging**: Custom request logging with response time tracking

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database queries
- **Schema Management**: Drizzle migrations with schema definitions in TypeScript
- **Production Database**: Neon Database serverless PostgreSQL for waitlist data storage
- **Waitlist Storage**: Full database integration replacing in-memory storage

### Component Structure
The frontend follows a modular component architecture:
- **UI Components**: Reusable components in `components/ui/` following shadcn/ui patterns
- **Feature Components**: Specialized components like `WaitlistForm`, `HeroSection`, `FeaturesSection`
- **Pages**: Route-level components with full page layouts
- **Shared Types**: Common TypeScript types and Zod schemas in `shared/` directory

### Styling System
- **Design System**: Custom CSS variables for colors, spacing, and typography
- **Theme Support**: Light/dark mode toggle with system preference detection
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Variants**: Class Variance Authority for consistent component styling

### Development Workflow
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation
- **Type Safety**: Strict TypeScript configuration with path aliases
- **Development Server**: Hot module replacement with Vite middleware integration
- **Database Operations**: Drizzle Kit for schema management and migrations

## External Dependencies

### Core Frontend Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack React Query
- **UI Framework**: Radix UI primitives, shadcn/ui components, Tailwind CSS
- **Animation**: Framer Motion, Embla Carousel for interactive elements
- **Icons**: Lucide React, React Icons for consistent iconography
- **Utilities**: clsx, class-variance-authority, date-fns for common operations

### Backend Dependencies  
- **Server Framework**: Express.js with TypeScript execution via tsx
- **Database**: Drizzle ORM, Neon Database serverless driver, PostgreSQL
- **Validation**: Zod for schema validation and type inference
- **Session Management**: connect-pg-simple for PostgreSQL session storage

### Development Tools
- **Build Tools**: Vite, esbuild, PostCSS, Autoprefixer
- **TypeScript**: Strict type checking with custom path mapping
- **Replit Integration**: Runtime error overlay, cartographer for development
- **Database Tools**: Drizzle Kit for migrations and schema management

### Production Considerations
- **Database**: Configured for PostgreSQL with environment-based connection strings
- **Static Assets**: Vite build output served by Express in production
- **Error Handling**: Comprehensive error boundaries and API error responses
- **Performance**: Optimized bundle splitting and lazy loading where applicable