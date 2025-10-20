# Employee Directory Application

A modern, full-featured employee directory application built with Next.js 15, shadcn/ui, and PGLite (in-browser Postgres database).

## Features

### For Employees
- **Browse Employee Directory**: View all employees in a beautiful, grid-based layout
- **Search & Filter**: Quickly find coworkers by name, email, job title, or department
- **Employee Profiles**: View detailed information including:
  - Contact information (email, phone, location)
  - Job title and department
  - Manager and reporting structure
  - Direct reports
  - Bio and start date
- **Organizational Hierarchy**: See who reports to whom and navigate the org chart

### For HR Managers
- **Employee Management Dashboard**: Dedicated admin interface for HR
- **CRUD Operations**:
  - Add new employees
  - Edit existing employee information
  - Delete employees
- **Quick Search**: Find employees quickly in the admin table view
- **Form Validation**: Comprehensive form with all employee fields

### For Developers
- **Next.js 15**: Latest version with App Router and Server Components
- **shadcn/ui**: Beautiful, accessible component library built on Radix UI
- **PGLite**: In-browser Postgres database for demo purposes
- **Drizzle ORM**: Type-safe database operations
- **TypeScript**: Full type safety throughout the application
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Snappy Performance**: Optimized with debounced search and efficient queries

## Tech Stack

- **Framework**: Next.js 15.5.6 with Turbopack
- **UI Library**: shadcn/ui components
- **Styling**: Tailwind CSS 4
- **Database**: PGLite (in-browser Postgres) with Drizzle ORM
- **Type Safety**: TypeScript
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Notifications**: Sonner (toast notifications)

## Getting Started

### Prerequisites
- Node.js 20+
- npm or pnpm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Initial Setup

The application will automatically:
- Initialize the PGLite database
- Create the necessary tables
- Seed sample data (12 employees across 8 departments)

## Application Structure

```
src/
├── app/
│   ├── page.tsx                    # Main employee directory
│   ├── employees/[id]/page.tsx     # Employee detail view
│   ├── admin/page.tsx              # HR admin dashboard
│   └── api/
│       ├── employees/              # Employee CRUD endpoints
│       └── departments/            # Department endpoints
├── components/
│   ├── employee-card.tsx           # Employee card component
│   ├── employee-form.tsx           # Add/Edit employee form
│   └── ui/                         # shadcn/ui components
├── lib/
│   ├── db/
│   │   ├── schema.ts               # Database schema
│   │   ├── index.ts                # Database connection
│   │   └── seed.ts                 # Seed data
│   ├── types.ts                    # TypeScript types
│   └── utils.ts                    # Utility functions
```

## Database Schema

### Employees Table
- `id`: UUID (primary key)
- `firstName`: varchar(100)
- `lastName`: varchar(100)
- `email`: varchar(255) (unique)
- `phone`: varchar(20)
- `avatar`: text (URL)
- `jobTitle`: varchar(255)
- `department`: varchar(100)
- `location`: varchar(100)
- `managerId`: UUID (foreign key to employees)
- `bio`: text
- `startDate`: timestamp
- `createdAt`: timestamp
- `updatedAt`: timestamp

### Departments Table
- `id`: UUID (primary key)
- `name`: varchar(100) (unique)
- `description`: text
- `createdAt`: timestamp

## API Endpoints

### Employees
- `GET /api/employees` - List all employees (with search and filter)
  - Query params: `search`, `department`, `limit`, `offset`
- `POST /api/employees` - Create new employee
- `GET /api/employees/[id]` - Get employee details with relations
- `PUT /api/employees/[id]` - Update employee
- `DELETE /api/employees/[id]` - Delete employee

### Departments
- `GET /api/departments` - List all departments

## Key Features Implementation

### Search & Filtering
- Real-time search with 300ms debounce
- Search across name, email, and job title
- Filter by department
- Efficient database queries

### Performance Optimizations
- Debounced search to reduce API calls
- Optimized database queries with proper indexes
- Server-side filtering and pagination support
- Skeleton loaders for better perceived performance

### UI/UX Excellence
- Clean, modern design with consistent spacing
- Hover states and smooth transitions
- Responsive grid layouts
- Toast notifications for user actions
- Loading states throughout
- Empty states with helpful messages

## Production Deployment

For production use, you should:

1. Replace PGLite with a real Postgres database:
   ```typescript
   // Update src/lib/db/index.ts
   import { drizzle } from 'drizzle-orm/node-postgres';
   import { Pool } from 'pg';

   const pool = new Pool({
     connectionString: process.env.DATABASE_URL,
   });

   export const db = drizzle(pool, { schema });
   ```

2. Set up environment variables:
   ```bash
   DATABASE_URL=postgresql://user:password@host:port/database
   ```

3. Run migrations:
   ```bash
   npx drizzle-kit generate:pg
   npx drizzle-kit migrate
   ```

4. Add authentication (consider using Better Auth which is already installed)

## Sample Data

The application comes with 12 sample employees across 8 departments:
- Engineering (4 employees)
- Product (2 employees)
- Design (2 employees)
- Marketing (2 employees)
- Sales (1 employee)
- Human Resources (1 employee)

## Development

### Building for Production
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## Future Enhancements

Potential features to add:
- Authentication and authorization
- Employee photo uploads
- Advanced org chart visualization
- Employee self-service portal
- Bulk import/export
- Activity audit log
- Advanced search with multiple filters
- Department management interface
- Skills and expertise tracking
- Performance reviews

## License

MIT
