import { sql, eq } from 'drizzle-orm';
import { db, initDatabase } from './index';
import { employees, departments } from './schema';

const sampleDepartments = [
  { name: 'Engineering', description: 'Software development and technical infrastructure' },
  { name: 'Product', description: 'Product management and strategy' },
  { name: 'Design', description: 'User experience and visual design' },
  { name: 'Marketing', description: 'Marketing, communications, and brand' },
  { name: 'Sales', description: 'Revenue generation and customer acquisition' },
  { name: 'Human Resources', description: 'People operations and talent' },
  { name: 'Finance', description: 'Financial planning and accounting' },
  { name: 'Operations', description: 'Business operations and logistics' },
];

const sampleEmployees = [
  {
    firstName: 'Sarah',
    lastName: 'Chen',
    email: 'sarah.chen@company.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    jobTitle: 'Chief Technology Officer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    managerId: null,
    bio: 'Leading our engineering organization with 15+ years of experience in building scalable systems.',
    startDate: new Date('2020-01-15'),
  },
  {
    firstName: 'Marcus',
    lastName: 'Johnson',
    email: 'marcus.johnson@company.com',
    phone: '+1 (555) 234-5678',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
    jobTitle: 'VP of Product',
    department: 'Product',
    location: 'New York, NY',
    managerId: null,
    bio: 'Passionate about building products that users love. Former PM at leading tech companies.',
    startDate: new Date('2020-03-01'),
  },
  {
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@company.com',
    phone: '+1 (555) 345-6789',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    jobTitle: 'Senior Software Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    managerId: null, // Will be set after Sarah is inserted
    bio: 'Full-stack engineer specializing in React and Node.js. Love solving complex problems.',
    startDate: new Date('2021-06-15'),
  },
  {
    firstName: 'David',
    lastName: 'Kim',
    email: 'david.kim@company.com',
    phone: '+1 (555) 456-7890',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    jobTitle: 'Product Designer',
    department: 'Design',
    location: 'Los Angeles, CA',
    managerId: null,
    bio: 'Creating delightful user experiences with a focus on accessibility and usability.',
    startDate: new Date('2021-09-01'),
  },
  {
    firstName: 'Jennifer',
    lastName: 'Martinez',
    email: 'jennifer.martinez@company.com',
    phone: '+1 (555) 567-8901',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer',
    jobTitle: 'Product Manager',
    department: 'Product',
    location: 'Austin, TX',
    managerId: null, // Will be set after Marcus is inserted
    bio: 'Driving product strategy and execution. Focused on delivering value to customers.',
    startDate: new Date('2021-11-01'),
  },
  {
    firstName: 'Alex',
    lastName: 'Thompson',
    email: 'alex.thompson@company.com',
    phone: '+1 (555) 678-9012',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    jobTitle: 'Software Engineer',
    department: 'Engineering',
    location: 'Seattle, WA',
    managerId: null, // Will be set after Sarah is inserted
    bio: 'Backend engineer with expertise in distributed systems and databases.',
    startDate: new Date('2022-02-01'),
  },
  {
    firstName: 'Lisa',
    lastName: 'Patel',
    email: 'lisa.patel@company.com',
    phone: '+1 (555) 789-0123',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    jobTitle: 'Head of Marketing',
    department: 'Marketing',
    location: 'Boston, MA',
    managerId: null,
    bio: 'Building our brand and driving customer engagement through innovative campaigns.',
    startDate: new Date('2020-07-15'),
  },
  {
    firstName: 'James',
    lastName: 'Wilson',
    email: 'james.wilson@company.com',
    phone: '+1 (555) 890-1234',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    jobTitle: 'Sales Director',
    department: 'Sales',
    location: 'Chicago, IL',
    managerId: null,
    bio: 'Leading our sales team to help customers succeed with our products.',
    startDate: new Date('2020-09-01'),
  },
  {
    firstName: 'Olivia',
    lastName: 'Brown',
    email: 'olivia.brown@company.com',
    phone: '+1 (555) 901-2345',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia',
    jobTitle: 'HR Manager',
    department: 'Human Resources',
    location: 'San Francisco, CA',
    managerId: null,
    bio: 'Building a great workplace culture and supporting our team members.',
    startDate: new Date('2021-03-15'),
  },
  {
    firstName: 'Michael',
    lastName: 'Lee',
    email: 'michael.lee@company.com',
    phone: '+1 (555) 012-3456',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    jobTitle: 'Senior Designer',
    department: 'Design',
    location: 'Portland, OR',
    managerId: null,
    bio: 'Crafting beautiful interfaces with attention to detail and user needs.',
    startDate: new Date('2021-08-01'),
  },
  {
    firstName: 'Rachel',
    lastName: 'Taylor',
    email: 'rachel.taylor@company.com',
    phone: '+1 (555) 123-4568',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel',
    jobTitle: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Denver, CO',
    managerId: null, // Will be set after Sarah is inserted
    bio: 'Ensuring our infrastructure is reliable, scalable, and secure.',
    startDate: new Date('2022-01-10'),
  },
  {
    firstName: 'Daniel',
    lastName: 'Anderson',
    email: 'daniel.anderson@company.com',
    phone: '+1 (555) 234-5679',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel',
    jobTitle: 'Marketing Manager',
    department: 'Marketing',
    location: 'Miami, FL',
    managerId: null, // Will be set after Lisa is inserted
    bio: 'Creating compelling content and managing marketing campaigns.',
    startDate: new Date('2022-04-01'),
  },
];

export async function seedDatabase() {
  console.log('Initializing database...');
  await initDatabase();

  console.log('Seeding departments...');
  await db.insert(departments).values(sampleDepartments);

  console.log('Seeding employees...');

  // Insert employees and track their IDs
  const insertedEmployees: Record<string, string> = {};

  // First pass: insert all employees without manager relationships
  for (const employee of sampleEmployees) {
    const [inserted] = await db.insert(employees).values({
      ...employee,
      managerId: null,
    }).returning();
    insertedEmployees[employee.email] = inserted.id;
  }

  // Second pass: update manager relationships
  const sarahId = insertedEmployees['sarah.chen@company.com'];
  const marcusId = insertedEmployees['marcus.johnson@company.com'];
  const lisaId = insertedEmployees['lisa.patel@company.com'];

  // Update managers for Sarah's direct reports
  for (const email of [
    'emily.rodriguez@company.com',
    'alex.thompson@company.com',
    'rachel.taylor@company.com',
  ]) {
    await db
      .update(employees)
      .set({ managerId: sarahId })
      .where(eq(employees.email, email));
  }

  // Update manager for Marcus's direct report
  await db
    .update(employees)
    .set({ managerId: marcusId })
    .where(eq(employees.email, 'jennifer.martinez@company.com'));

  // Update manager for Lisa's direct report
  await db
    .update(employees)
    .set({ managerId: lisaId })
    .where(eq(employees.email, 'daniel.anderson@company.com'));

  console.log('Database seeded successfully!');
}
