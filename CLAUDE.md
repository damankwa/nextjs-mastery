# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Next.js 16 application with Supabase integration, built as a learning project for Next.js, Supabase, and n8n. Uses React 19, TypeScript, and Tailwind CSS 4.

## Development Commands

```bash
npm run dev           # Start development server (http://localhost:3000)
npm run build         # Build for production
npm run start         # Start production server
npm run lint          # Run ESLint with strict settings (--max-warnings 0)
npm run format        # Format all files with Prettier
npm run format:check  # Check formatting without modifying files
```

## Architecture

### Next.js App Router Structure

This project uses the Next.js App Router (`app/` directory) with the following conventions:

- **Server Components by default**: All components in `app/` are Server Components unless marked with `'use client'`
- **File-based routing**: Each `page.tsx` in `app/` creates a route
- **Root Layout**: `app/layout.tsx` contains global navigation and wraps all pages

### Supabase Integration Pattern

**Dual Client Architecture**: The project implements separate Supabase clients for different rendering contexts:

1. **Server Client** (`lib/supabase/server.ts`):
   - Uses `@supabase/ssr` with `createServerClient`
   - Integrates with Next.js `cookies()` for SSR cookie management
   - Must `await createClient()` before use
   - Used in Server Components and Server Actions
   - Handles cookie operations with try-catch for Server Component context

2. **Browser Client** (`lib/supabase/client.ts`):
   - Uses `@supabase/ssr` with `createBrowserClient`
   - For Client Components only (marked with `'use client'`)
   - Synchronous - no await needed

**Usage Pattern**:
```typescript
// In Server Components (app/page.tsx)
import { createClient } from '@/lib/supabase/server'
const supabase = await createClient()

// In Client Components
import { createClient } from '@/lib/supabase/client'
const supabase = createClient()
```

### Environment Configuration

Required environment variables in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key

These are accessed in both client files using non-null assertion (`!`).

### TypeScript Configuration

- Path alias: `@/*` maps to project root (use `@/lib/...`, `@/app/...`)
- Strict mode enabled
- React 19 JSX transform (`react-jsx`)

### Component Organization

- **Client Components**: Located in `app/components/` with `'use client'` directive
- **Pages**: Route-level components in `app/**/page.tsx`
- **Layout**: Global layout with navigation in `app/layout.tsx`

### Code Style

- **Prettier configured**: Single quotes, no semicolons, 2-space indentation, 100 char line width
- **ESLint**: Next.js + TypeScript rules + Prettier integration (no conflicts)
- Always run `npm run format` before committing to ensure consistency
