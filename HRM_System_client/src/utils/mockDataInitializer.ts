// Mock data initialization - aligned with database schema
import type { Employee, Department, AttendanceLog, LeaveRequest, LeaveType, Payroll, PayrollCycle, Kpi, Okr, Workflow, Position, Shift } from '../types/index';

export const initializeMockData = () => {
  if (localStorage.getItem('employees')) return;
  const tenantId = 'tenant-1';

  const departmentsData: Department[] = [
    { id: 'dept-1', tenantId, name: 'Engineering', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'dept-2', tenantId, name: 'Marketing', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'dept-3', tenantId, name: 'HR', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'dept-4', tenantId, name: 'Finance', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  const positionsData: Position[] = [
    { id: 'pos-1', tenantId, name: 'Software Engineer', level: 3, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'pos-2', tenantId, name: 'Marketing Manager', level: 4, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'pos-3', tenantId, name: 'HR Specialist', level: 2, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'pos-4', tenantId, name: 'Financial Analyst', level: 3, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  const shiftsData: Shift[] = [
    { id: 'shift-1', tenantId, name: 'Morning', startTime: '08:00', endTime: '17:00', breakMinutes: 60, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'shift-2', tenantId, name: 'Afternoon', startTime: '14:00', endTime: '22:00', breakMinutes: 60, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  const employeesData: Employee[] = [
    { id: 'emp-1', tenantId, employeeCode: 'EMP001', fullName: 'John Doe', dob: '1990-01-15', gender: 'male', phone: '+1234567890', email: 'john@example.com', departmentId: 'dept-1', positionId: 'pos-1', hireDate: '2020-01-15', employmentStatus: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'emp-2', tenantId, employeeCode: 'EMP002', fullName: 'Jane Smith', dob: '1992-05-20', gender: 'female', phone: '+0987654321', email: 'jane@example.com', departmentId: 'dept-2', positionId: 'pos-2', hireDate: '2019-03-10', employmentStatus: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'emp-3', tenantId, employeeCode: 'EMP003', fullName: 'Robert Johnson', dob: '1988-08-15', gender: 'male', phone: '+1555555555', email: 'robert@example.com', departmentId: 'dept-3', positionId: 'pos-3', hireDate: '2021-02-18', employmentStatus: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  const leaveTypesData: LeaveType[] = [
    { id: 'lt-1', tenantId, name: 'Annual Leave', isPaid: true, maxDays: 12, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'lt-2', tenantId, name: 'Sick Leave', isPaid: true, maxDays: 6, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'lt-3', tenantId, name: 'Personal Leave', isPaid: false, maxDays: 3, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  // Get today's date for mock data
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  const twoDaysAgo = new Date(Date.now() - 172800000).toISOString().split('T')[0];

  const attendanceLogsData: AttendanceLog[] = [
    { id: 'att-1', employeeId: 'emp-1', checkIn: `${today}T08:30:00`, checkOut: `${today}T17:30:00`, date: today, status: 'present', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'att-2', employeeId: 'emp-2', checkIn: `${today}T09:00:00`, checkOut: `${today}T18:00:00`, date: today, status: 'present', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'att-3', employeeId: 'emp-3', checkIn: `${today}T09:30:00`, date: today, status: 'late', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'att-4', employeeId: 'emp-1', checkIn: `${yesterday}T08:15:00`, checkOut: `${yesterday}T17:45:00`, date: yesterday, status: 'present', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'att-5', employeeId: 'emp-2', checkIn: `${yesterday}T08:50:00`, checkOut: `${yesterday}T18:10:00`, date: yesterday, status: 'present', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'att-6', employeeId: 'emp-3', checkIn: `${yesterday}T10:00:00`, checkOut: `${yesterday}T17:00:00`, date: yesterday, status: 'late', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'att-7', employeeId: 'emp-1', checkIn: `${twoDaysAgo}T08:00:00`, checkOut: `${twoDaysAgo}T17:30:00`, date: twoDaysAgo, status: 'present', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'att-8', employeeId: 'emp-2', checkIn: `${twoDaysAgo}T09:15:00`, checkOut: `${twoDaysAgo}T18:00:00`, date: twoDaysAgo, status: 'present', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'att-9', employeeId: 'emp-3', checkIn: `${twoDaysAgo}T08:45:00`, checkOut: `${twoDaysAgo}T17:15:00`, date: twoDaysAgo, status: 'present', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  const leaveRequestsData: LeaveRequest[] = [
    { id: 'leave-1', employeeId: 'emp-1', leaveTypeId: 'lt-1', startDate: '2026-04-15', endDate: '2026-04-17', totalDays: 3, status: 'pending', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'leave-2', employeeId: 'emp-2', leaveTypeId: 'lt-2', startDate: '2026-03-25', endDate: '2026-03-26', totalDays: 2, status: 'approved', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  const payrollCyclesData: PayrollCycle[] = [
    { id: 'pc-1', tenantId, month: '2026-03-01', status: 'locked', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'pc-2', tenantId, month: '2026-04-01', status: 'open', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  const payrollsData: Payroll[] = [
    { id: 'pay-1', payrollCycleId: 'pc-1', employeeId: 'emp-1', baseSalary: 75000, allowance: 800, deduction: 1500, tax: 7500, netSalary: 66800, status: 'paid', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'pay-2', payrollCycleId: 'pc-1', employeeId: 'emp-2', baseSalary: 85000, allowance: 1000, deduction: 1700, tax: 8500, netSalary: 75800, status: 'paid', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  const kpisData: Kpi[] = [
    { id: 'kpi-1', employeeId: 'emp-1', title: 'Code Quality', description: 'Maintain code quality', targetValue: 95, currentValue: 89, unit: 'points', weight: 30, period: '2026-04-01', status: 'active', progress: 89, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'kpi-2', employeeId: 'emp-2', title: 'Campaign ROI', description: 'Marketing ROI target', targetValue: 150, currentValue: 120, unit: 'percent', weight: 25, period: '2026-04-01', status: 'active', progress: 80, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  const okrsData: Okr[] = [
    { id: 'okr-1', tenantId, level: 'company', title: 'Improve Product Quality', description: 'Enhance product quality', periodStart: '2026-01-01', periodEnd: '2026-12-31', keyResults: [{ id: 'kr-1', okrId: 'okr-1', title: 'Reduce bugs by 50%', targetValue: 50, currentValue: 35, progress: 70, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }], progress: 70, status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'okr-2', tenantId, level: 'department', title: 'Engineering Velocity', description: 'Improve dev speed', periodStart: '2026-01-01', periodEnd: '2026-06-30', keyResults: [{ id: 'kr-2', okrId: 'okr-2', title: 'Reduce cycle time 20%', targetValue: 20, currentValue: 15, progress: 75, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }], progress: 75, status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  const workflowsData: Workflow[] = [
    { id: 'wf-1', tenantId, name: 'Leave Approval', entityType: 'leave_request', title: 'Leave Approval', description: 'Leave approval workflow', steps: [{ id: 'step-1', name: 'Manager Review', type: 'approval', assignee: 'emp-1', required: true }], status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'wf-2', tenantId, name: 'Onboarding', entityType: 'employee', title: 'Onboarding', description: 'New employee onboarding', steps: [{ id: 'step-1', name: 'IT Setup', type: 'task', required: true }], status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];

  localStorage.setItem('departments', JSON.stringify(departmentsData));
  localStorage.setItem('positions', JSON.stringify(positionsData));
  localStorage.setItem('shifts', JSON.stringify(shiftsData));
  localStorage.setItem('employees', JSON.stringify(employeesData));
  localStorage.setItem('leaveTypes', JSON.stringify(leaveTypesData));
  localStorage.setItem('attendanceLogs', JSON.stringify(attendanceLogsData));
  localStorage.setItem('leaveRequests', JSON.stringify(leaveRequestsData));
  localStorage.setItem('payrollCycles', JSON.stringify(payrollCyclesData));
  localStorage.setItem('payrolls', JSON.stringify(payrollsData));
  localStorage.setItem('kpis', JSON.stringify(kpisData));
  localStorage.setItem('okrs', JSON.stringify(okrsData));
  localStorage.setItem('workflows', JSON.stringify(workflowsData));
  console.log('Mock data initialized!');
};

initializeMockData();