import { drizzle } from 'drizzle-orm/pglite';
import { PGlite } from '@electric-sql/pglite';
import * as schema from './schema';

// Use PGLite for development - an in-browser/in-process Postgres database
// For production, you would use a real Postgres connection
const client = new PGlite();

export const db = drizzle({ client, schema });

// Initialize database with schema
export async function initDatabase() {
  await client.exec(`
    CREATE TABLE IF NOT EXISTS departments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(100) NOT NULL UNIQUE,
      description TEXT,
      created_at TIMESTAMP DEFAULT NOW() NOT NULL
    );

    CREATE TABLE IF NOT EXISTS employees (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      phone VARCHAR(20),
      avatar TEXT,
      job_title VARCHAR(255) NOT NULL,
      department VARCHAR(100) NOT NULL,
      location VARCHAR(100),
      manager_id UUID REFERENCES employees(id),
      bio TEXT,
      start_date TIMESTAMP NOT NULL,
      created_at TIMESTAMP DEFAULT NOW() NOT NULL,
      updated_at TIMESTAMP DEFAULT NOW() NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_employees_department ON employees(department);
    CREATE INDEX IF NOT EXISTS idx_employees_manager ON employees(manager_id);
  `);
}
