# Agent Instructions

## Technology Stack Overview

This project uses a modern full-stack setup with:

- **Next.js 15** - React framework with App Router
- **PGlite** - In-browser PostgreSQL for development
- **Drizzle ORM** - Type-safe database operations
- **Better Auth** - Modern authentication solution
- **shadcn/ui** - Component library (all components installed)
- **TypeScript** - Type safety throughout the stack
- **Tailwind CSS** - Utility-first styling

## PGlite Configuration for Development

This project uses PGlite and its socket server for development. Follow these configurations:

### Dependencies

Add these specific versions to your project:

```json
"@electric-sql/pglite": "^0.3.2",
"@electric-sql/pglite-socket": "^0.0.7"
```

### Package.json Scripts

Configure your npm scripts to run PGlite in development:

```json
"dev": "USE_PGLITE=true npx pglite-server -u /tmp/.s.PGSQL.5432 -r \"npm run dev:both\"",
"dev:both": "concurrently \"npm run dev:frontend\" \"npm run dev:backend\"",
"dev:frontend": "vite",
"dev:backend": "tsx watch server/index.ts"
```

### Postgres.js Configuration

Configure your database connection to work with both PGlite and regular PostgreSQL:

```javascript
export const sql = process.env.USE_PGLITE
  ? postgres({
    host: '/tmp/',
    username: 'postgres',
    password: 'postgres',
    database: 'postgres',
    max: 1,
    connect_timeout: 0,
  })
  : postgres(connectionString, {
    ssl: process.env.NODE_ENV === 'production',
  });
```

### Usage

- For development with PGlite: `npm run dev`
- The PGlite server will start automatically and run your frontend and backend concurrently
- The socket connection is established at `/tmp/.s.PGSQL.5432`
- The `USE_PGLITE` environment variable controls which database configuration to use

## Drizzle ORM Setup

### Dependencies Installed

```json
{
  "dependencies": {
    "drizzle-orm": "latest",
    "pg": "latest",
    "dotenv": "latest"
  },
  "devDependencies": {
    "drizzle-kit": "latest",
    "tsx": "latest",
    "@types/pg": "latest"
  }
}
```

### Basic File Structure

```text
📦 <project root>
├ 📂 drizzle
├ 📂 src
│   ├ 📂 db
│   │  └ 📜 schema.ts
│   └ 📜 index.ts
├ 📜 .env
├ 📜 drizzle.config.ts
├ 📜 package.json
└ 📜 tsconfig.json
```

### Environment Variables

Create a `.env` file with your database connection:

```bash
DATABASE_URL=postgresql://username:password@localhost:5432/dbname
```

### Database Connection (src/db/index.ts)

```typescript
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';

export const db = drizzle(process.env.DATABASE_URL!);
```

### Schema Definition (src/db/schema.ts)

```typescript
import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  age: integer().notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
});
```

### Drizzle Config (drizzle.config.ts)

```typescript
import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
```

### Common Commands

- Generate migrations: `npx drizzle-kit generate`
- Apply migrations: `npx drizzle-kit migrate`
- Push schema directly: `npx drizzle-kit push`
- Run TypeScript files: `npx tsx src/index.ts`

## Better Auth Setup

### Overview

Better Auth is a framework-agnostic authentication library for TypeScript with comprehensive features and plugin ecosystem.

### Key Features

- Email/password authentication
- Social providers (GitHub, Google, etc.)
- Session management
- Multi-factor authentication
- Plugin ecosystem

### Basic Configuration (lib/auth.ts)

```typescript
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
  database: {
    // Use your Drizzle/PGlite connection here
    provider: "pg",
    url: process.env.DATABASE_URL
  },
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },
  plugins: [
    nextCookies() // Essential for Next.js - must be last plugin
  ]
});
```

### Next.js API Route (app/api/auth/[...all]/route.ts)

```typescript
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { POST, GET } = toNextJsHandler(auth);
```

### Client Setup (lib/auth-client.ts)

```typescript
import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient({
  baseURL: process.env.BETTER_AUTH_URL
});
```

### Middleware Protection (middleware.ts)

```typescript
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function middleware(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  return NextResponse.next();
}

export const config = {
  runtime: "nodejs",
  matcher: ["/dashboard/:path*"]
};
```

### Usage in Components

```typescript
// Client component
"use client";
import { authClient } from "@/lib/auth-client";

const { data: session } = authClient.useSession();

// Server component
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const session = await auth.api.getSession({
  headers: await headers()
});
```

## shadcn/ui Components

### Component Library Details

All shadcn/ui components are pre-installed and ready to use. The component library provides:

- 50+ accessible UI components
- Built with Radix UI primitives
- Styled with Tailwind CSS
- Fully customizable and composable
- TypeScript support

### Available Components

All components have been installed using `npx shadcn@latest add --all`:

**Layout & Navigation:**

- Breadcrumb, Navigation Menu, Pagination, Sidebar

**Forms & Input:**

- Button, Input, Textarea, Select, Checkbox, Radio Group, Switch
- Form, Label, Calendar, Date Picker, Command, Combobox

**Data Display:**

- Table, Badge, Avatar, Card, Separator, Skeleton
- Alert, Progress, Tooltip, Popover, Dialog, Sheet

**Feedback:**

- Toast, Alert Dialog, Sonner (notifications)
- Loading indicators, Error boundaries

### Basic Usage Examples

```tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function LoginForm() {
  return (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />
        <Button className="w-full">Sign In</Button>
      </CardContent>
    </Card>
  );
}
```

### Theme Configuration

Dark mode is configured using `next-themes`:

```tsx
// components/theme-provider.tsx
"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children, ...props }) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}

// app/layout.tsx
import { ThemeProvider } from "@/components/theme-provider";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### Component Customization

Components can be customized by modifying their variant classes or extending base styles:

```tsx
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

<Button
  variant="outline"
  size="lg"
  className={cn("bg-gradient-to-r from-blue-500 to-purple-600")}
>
  Custom Button
</Button>
```

## Integration Guidelines

### Database + Auth Integration

```typescript
// lib/auth.ts - Integration with Drizzle
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/lib/db";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg"
  }),
  // ... rest of config
});
```

### Full Stack Component Pattern

```tsx
// app/dashboard/page.tsx
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default async function Dashboard() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/sign-in");
  }

  const userData = await db.select().from(users).where(eq(users.id, session.user.id));

  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Welcome, {session.user.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Dashboard content here...</p>
        </CardContent>
      </Card>
    </div>
  );
}
```