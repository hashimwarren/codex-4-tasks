export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  avatar?: string | null;
  jobTitle: string;
  department: string;
  location?: string | null;
  managerId?: string | null;
  bio?: string | null;
  startDate: Date | string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface EmployeeWithRelations extends Employee {
  manager?: Employee | null;
  directReports?: Employee[];
}

export interface Department {
  id: string;
  name: string;
  description?: string | null;
  createdAt: Date | string;
}
