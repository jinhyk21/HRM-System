// User types
export interface User {
  id: string;
  tenantId: string;
  email: string;
  passwordHash?: string;
  isSuperAdmin: boolean;
  lastLogin?: string;
  status: 'active' | 'inactive' | 'locked';
  createdAt: string;
  updatedAt: string;
}

export interface Role {
  id: string;
  tenantId: string;
  code: string;
  name: string;
  permissions: Permission[];
}

export interface Permission {
  id: string;
  code: string;
  module: string;
  action: string;
}

// Employee types - matching database schema
export interface Employee {
  id: string;
  tenantId: string;
  userId?: string;
  employeeCode: string;
  fullName: string;
  dob?: string;
  gender?: string;
  phone?: string;
  email?: string;
  departmentId?: string;
  positionId?: string;
  hireDate: string;
  employmentStatus: 'probation' | 'active' | 'suspended' | 'terminated';
  profilePicture?: string;
  address?: string;
  emergencyContact?: EmergencyContact;
  bankDetails?: BankDetails;
  contracts?: Contract[];
  createdAt: string;
  updatedAt: string;
}

// Attendance check-in/out type with GPS location
export interface AttendanceCheckInRecord {
  id: string;
  employeeId: string;
  type: 'check_in' | 'check_out';
  timestamp: string;
  date: string;
  latitude?: number;
  longitude?: number;
  distanceKm?: number;
  notes?: string;
  isValid: boolean;
  createdAt: string;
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

// Department types - matching database schema
export interface Department {
  id: string;
  tenantId: string;
  name: string;
  parentId?: string;
  createdAt: string;
  updatedAt: string;
}

// Position types - matching database schema
export interface Position {
  id: string;
  tenantId: string;
  name: string;
  level: number;
  createdAt: string;
  updatedAt: string;
}

// Contract types - matching database schema
export interface Contract {
  id: string;
  employeeId: string;
  contractType: 'fixed_term' | 'indefinite' | 'internship';
  startDate: string;
  endDate?: string;
  salaryBase?: number;
  createdAt: string;
  updatedAt: string;
}

// Shift types - matching database schema
export interface Shift {
  id: string;
  tenantId: string;
  name: string;
  startTime: string;
  endTime: string;
  breakMinutes: number;
  createdAt: string;
  updatedAt: string;
}

// Employee shift types
export interface EmployeeShift {
  employeeId: string;
  shiftId: string;
  workDate: string;
}

// Attendance types - matching database schema
export interface AttendanceLog {
  id: string;
  employeeId: string;
  checkIn?: string;
  checkOut?: string;
  date?: string;
  status: 'present' | 'absent' | 'late' | 'half_day' | 'on_leave';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Leave types - matching database schema
export interface LeaveType {
  id: string;
  tenantId: string;
  name: string;
  isPaid: boolean;
  maxDays?: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveTypeId: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason?: string;
  status: 'draft' | 'pending' | 'approved' | 'rejected' | 'cancelled';
  approvedById?: string;
  createdAt: string;
  updatedAt: string;
}

// Payroll types - matching database schema
export interface PayrollCycle {
  id: string;
  tenantId: string;
  month: string;
  status: 'open' | 'locked';
  createdAt: string;
  updatedAt: string;
}

export interface Payroll {
  id: string;
  payrollCycleId: string;
  employeeId: string;
  baseSalary: number;
  allowance: number;
  deduction: number;
  tax: number;
  netSalary: number;
  status: 'draft' | 'processing' | 'paid' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface Allowance {
  id: string;
  name: string;
  amount: number;
  type: 'fixed' | 'percentage';
}

export interface Deduction {
  id: string;
  name: string;
  amount: number;
  type: 'fixed' | 'percentage';
}

// KPI types - matching database schema
export interface KpiTemplate {
  id: string;
  tenantId: string;
  name: string;
  items?: KpiTemplateItem[];
  createdAt: string;
  updatedAt: string;
}

export interface KpiTemplateItem {
  id: string;
  templateId: string;
  name: string;
  weight: number;
  targetValue?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Kpi {
  id: string;
  employeeId: string;
  templateId?: string;
  title: string;
  description?: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  weight: number;
  period: string;
  totalScore?: number;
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

// OKR types - matching database schema
export interface Okr {
  id: string;
  tenantId: string;
  parentId?: string;
  level: 'company' | 'department' | 'individual';
  title: string;
  description?: string;
  objective?: string;
  periodStart?: string;
  periodEnd?: string;
  keyResults?: KeyResult[];
  ownerId?: string;
  assignedTo?: string[];
  progress: number;
  status: 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface KeyResult {
  id: string;
  okrId: string;
  title: string;
  targetValue?: number;
  currentValue?: number;
  progress: number;
  createdAt: string;
  updatedAt: string;
}

// Workflow types - matching database schema
export interface Workflow {
  id: string;
  tenantId: string;
  name: string;
  entityType: string;
  title?: string;
  description?: string;
  steps?: WorkflowStep[];
  triggers?: WorkflowTrigger[];
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowInstance {
  id: string;
  workflowId: string;
  entityId: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowStep {
  id: string;
  name: string;
  type: 'approval' | 'notification' | 'task' | 'decision';
  assignee?: string;
  dueDate?: string;
  required: boolean;
}

export interface WorkflowTrigger {
  id: string;
  name: string;
  condition?: string;
}

// Tenant types - matching database schema
export interface Tenant {
  id: string;
  code: string;
  name: string;
  domain?: string;
  subscriptionPlanId?: string;
  subscriptionStatus: 'trial' | 'active' | 'expired' | 'cancelled';
  expiredAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  maxUsers: number;
  maxStorageMb: number;
  price: number;
  billingCycle: string;
  createdAt: string;
}

// Media types - matching database schema
export interface MediaFile {
  id: string;
  tenantId: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  storagePath: string;
  checksum?: string;
  createdAt: string;
}

// Audit log type - matching database schema
export interface AuditLog {
  id: string;
  tenantId: string;
  userId?: string;
  action: string;
  entityType: string;
  entityId: string;
  oldData?: Record<string, any>;
  newData?: Record<string, any>;
  createdAt: string;
}