import { pgTable, text, varchar, timestamp, uuid } from 'drizzle-orm/pg-core';

export const employees = pgTable('employees', {
  id: uuid('id').primaryKey().defaultRandom(),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 20 }),
  avatar: text('avatar'),
  jobTitle: varchar('job_title', { length: 255 }).notNull(),
  department: varchar('department', { length: 100 }).notNull(),
  location: varchar('location', { length: 100 }),
  managerId: uuid('manager_id').references(() => employees.id),
  bio: text('bio'),
  startDate: timestamp('start_date').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const departments = pgTable('departments', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
