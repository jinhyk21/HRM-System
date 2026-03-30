// User types
export interface User {
  id: string;
  username: string;
  email: string;
  roleId: string;
  employeeId?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: string[];
  description?: string;
}

// Employee types
export interface Employee {
  id: string;
  userId?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: Address;
  departmentId: string;
  position: string;
  startDate: string;
  endDate?: string;
  salary: number;
  status: 'active' | 'inactive' | 'terminated';
  profilePicture?: string;
  emergencyContact: EmergencyContact;
  bankDetails?: BankDetails;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export interface BankDetails {
  accountNumber: string;
  bankName: string;
  branchCode: string;
  accountType: string;
}

// Department types
export interface Department {
  id: string;
  name: string;
  code: string;
  description?: string;
  managerId?: string;
  parentId?: string;
  createdAt: string;
  updatedAt: string;
}

// Position types
export interface Position {
  id: string;
  title: string;
  departmentId: string;
  description?: string;
  level: number;
  minSalary: number;
  maxSalary: number;
  createdAt: string;
  updatedAt: string;
}

// Contract types
export interface Contract {
  id: string;
  employeeId: string;
  startDate: string;
  endDate: string;
  contractType: 'fulltime' | 'parttime' | 'contractor' | 'intern';
  jobDescription: string;
  terms: string;
  signedAt: string;
  createdAt: string;
  updatedAt: string;
}

// Attendance types
export interface AttendanceLog {
  id: string;
  employeeId: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  status: 'present' | 'absent' | 'late' | 'half_day' | 'on_leave';
  hoursWorked: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Leave types
export interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveTypeId: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  approvedById?: string;
  approvedAt?: string;
  rejectedById?: string;
  rejectedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LeaveType {
  id: string;
  name: string;
  description?: string;
  maxDaysPerYear: number;
  isPaid: boolean;
  carryForward: boolean;
  createdAt: string;
  updatedAt: string;
}

// Payroll types
export interface Payroll {
  id: string;
  employeeId: string;
  periodStart: string;
  periodEnd: string;
  basicSalary: number;
  allowances: Allowance[];
  deductions: Deduction[];
  grossPay: number;
  netPay: number;
  tax: TaxDetail[];
  status: 'draft' | 'processing' | 'paid' | 'cancelled';
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Allowance {
  id: string;
  name: string;
  amount: number;
  type: 'fixed' | 'percentage';
  percentage?: number;
}

export interface Deduction {
  id: string;
  name: string;
  amount: number;
  type: 'fixed' | 'percentage';
  percentage?: number;
}

export interface TaxDetail {
  id: string;
  name: string;
  amount: number;
}

// KPI types
export interface Kpi {
  id: string;
  title: string;
  description: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  weight: number;
  categoryId: string;
  assignedTo: string[]; // Employee IDs
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'archived';
  progress: number;
  createdAt: string;
  updatedAt: string;
}

export interface KpiCategory {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

// OKR types
export interface Okr {
  id: string;
  title: string;
  description?: string;
  objective: string;
  keyResults: KeyResult[];
  ownerId: string; // Employee ID
  assignedTo: string[]; // Employee IDs
  startDate: string;
  endDate: string;
  progress: number;
  status: 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface KeyResult {
  id: string;
  title: string;
  description?: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  weight: number;
  progress: number;
}

// Workflow types
export interface Workflow {
  id: string;
  name: string;
  description?: string;
  triggerEntity: string; // Entity that triggers the workflow
  triggerEvent: string; // Event that triggers the workflow
  steps: WorkflowStep[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowStep {
  id: string;
  name: string;
  description?: string;
  action: string; // Action to perform in this step
  assignee: string; // Who is responsible for this step
  condition?: string; // Condition to move to this step
  inputs: string[]; // Required inputs for this step
  outputs: string[]; // Expected outputs from this step
  dueDate?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
  completedAt?: string;
}

// Tenant types
export interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  logo?: string;
  contactEmail: string;
  contactPhone?: string;
  address: Address;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}