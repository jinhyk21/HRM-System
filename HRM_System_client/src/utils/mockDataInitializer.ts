// Mock data initialization - comprehensive data for all pages
import type { Employee, Department, AttendanceLog, LeaveRequest, LeaveType, Payroll, PayrollCycle, Kpi, Okr, Workflow, Position, Shift, Contract, Tenant, User, Role } from '../types/index';

const getToday = () => new Date().toISOString().split('T')[0];
const addDays = (dateStr: string, days: number) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};
const now = () => new Date().toISOString();

export const initializeMockData = () => {
  if (localStorage.getItem('hrm_initialized') === 'true') return;

  const tenantId = 'tenant-1';

  // ===== TENANTS =====
  const tenants: Tenant[] = [{
    id: tenantId, code: 'COMP', name: 'Công ty TNHH Công nghệ ABC',
    subscriptionStatus: 'active', createdAt: '2024-01-01T00:00:00Z', updatedAt: now()
  }];

  // ===== DEPARTMENTS =====
  const departments: Department[] = [
    { id: 'dept-1', tenantId, name: 'Khối Giám đốc', parentId: undefined, createdAt: now(), updatedAt: now() },
    { id: 'dept-2', tenantId, name: 'Phòng Kỹ thuật', parentId: 'dept-1', createdAt: now(), updatedAt: now() },
    { id: 'dept-3', tenantId, name: 'Phòng Kinh doanh', parentId: 'dept-1', createdAt: now(), updatedAt: now() },
    { id: 'dept-4', tenantId, name: 'Phòng Nhân sự', parentId: 'dept-1', createdAt: now(), updatedAt: now() },
    { id: 'dept-5', tenantId, name: 'Phòng Tài chính - Kế toán', parentId: 'dept-1', createdAt: now(), updatedAt: now() },
    { id: 'dept-6', tenantId, name: 'Phòng Marketing', parentId: 'dept-1', createdAt: now(), updatedAt: now() },
  ];

  // ===== POSITIONS =====
  const positions: Position[] = [
    { id: 'pos-1', tenantId, name: 'Giám đốc điều hành (CEO)', level: 7, createdAt: now(), updatedAt: now() },
    { id: 'pos-2', tenantId, name: 'Trưởng phòng Kỹ thuật', level: 6, createdAt: now(), updatedAt: now() },
    { id: 'pos-3', tenantId, name: 'Senior Developer', level: 5, createdAt: now(), updatedAt: now() },
    { id: 'pos-4', tenantId, name: 'Junior Developer', level: 3, createdAt: now(), updatedAt: now() },
    { id: 'pos-5', tenantId, name: 'Trưởng phòng Kinh doanh', level: 6, createdAt: now(), updatedAt: now() },
    { id: 'pos-6', tenantId, name: 'Nhân viên Kinh doanh', level: 3, createdAt: now(), updatedAt: now() },
    { id: 'pos-7', tenantId, name: 'Trưởng phòng Nhân sự', level: 6, createdAt: now(), updatedAt: now() },
    { id: 'pos-8', tenantId, name: 'Chuyên viên Nhân sự', level: 4, createdAt: now(), updatedAt: now() },
    { id: 'pos-9', tenantId, name: 'Kế toán trưởng', level: 6, createdAt: now(), updatedAt: now() },
    { id: 'pos-10', tenantId, name: 'Kế toán viên', level: 3, createdAt: now(), updatedAt: now() },
    { id: 'pos-11', tenantId, name: 'Trưởng phòng Marketing', level: 6, createdAt: now(), updatedAt: now() },
    { id: 'pos-12', tenantId, name: 'Content Creator', level: 3, createdAt: now(), updatedAt: now() },
  ];

  // ===== EMPLOYEES =====
  const employees: Employee[] = [
    { id: 'emp-1', tenantId, employeeCode: 'EMP001', fullName: 'Nguyễn Văn An', dob: '1985-03-15', gender: 'male', phone: '0912345678', email: 'an.nguyen@company.vn', departmentId: 'dept-1', positionId: 'pos-1', hireDate: '2020-01-10', employmentStatus: 'active', address: 'Hà Nội, Việt Nam', createdAt: now(), updatedAt: now() },
    { id: 'emp-2', tenantId, employeeCode: 'EMP002', fullName: 'Trần Thị Bình', dob: '1990-07-22', gender: 'female', phone: '0987654321', email: 'binh.tran@company.vn', departmentId: 'dept-2', positionId: 'pos-2', hireDate: '2020-03-15', employmentStatus: 'active', address: 'Cầu Giấy, Hà Nội', createdAt: now(), updatedAt: now() },
    { id: 'emp-3', tenantId, employeeCode: 'EMP003', fullName: 'Lê Hoàng Cường', dob: '1993-11-08', gender: 'male', phone: '0934567890', email: 'cuong.le@company.vn', departmentId: 'dept-2', positionId: 'pos-3', hireDate: '2021-02-01', employmentStatus: 'active', address: 'Ba Đình, Hà Nội', createdAt: now(), updatedAt: now() },
    { id: 'emp-4', tenantId, employeeCode: 'EMP004', fullName: 'Phạm Thị Dung', dob: '1995-01-20', gender: 'female', phone: '0923456789', email: 'dung.pham@company.vn', departmentId: 'dept-2', positionId: 'pos-4', hireDate: '2023-06-01', employmentStatus: 'active', address: 'Hoàn Kiếm, Hà Nội', createdAt: now(), updatedAt: now() },
    { id: 'emp-5', tenantId, employeeCode: 'EMP005', fullName: 'Hoàng Văn Dũng', dob: '1992-05-30', gender: 'male', phone: '0956789012', email: 'dung.hoang@company.vn', departmentId: 'dept-3', positionId: 'pos-5', hireDate: '2020-05-20', employmentStatus: 'active', address: 'Đống Đa, Hà Nội', createdAt: now(), updatedAt: now() },
    { id: 'emp-6', tenantId, employeeCode: 'EMP006', fullName: 'Vũ Thị Hương', dob: '1996-09-14', gender: 'female', phone: '0967890123', email: 'huong.vu@company.vn', departmentId: 'dept-3', positionId: 'pos-6', hireDate: '2022-09-01', employmentStatus: 'active', address: 'Hai Bà Trưng, Hà Nội', createdAt: now(), updatedAt: now() },
    { id: 'emp-7', tenantId, employeeCode: 'EMP007', fullName: 'Đặng Minh Tuấn', dob: '1988-12-05', gender: 'male', phone: '0978901234', email: 'tuan.dang@company.vn', departmentId: 'dept-4', positionId: 'pos-7', hireDate: '2020-08-10', employmentStatus: 'active', address: 'Thanh Xuân, Hà Nội', createdAt: now(), updatedAt: now() },
    { id: 'emp-8', tenantId, employeeCode: 'EMP008', fullName: 'Bùi Thị Lan', dob: '1994-04-18', gender: 'female', phone: '0989012345', email: 'lan.bui@company.vn', departmentId: 'dept-4', positionId: 'pos-8', hireDate: '2022-03-15', employmentStatus: 'active', address: 'Nam Từ Liêm, Hà Nội', createdAt: now(), updatedAt: now() },
    { id: 'emp-9', tenantId, employeeCode: 'EMP009', fullName: 'Đỗ Văn Hùng', dob: '1991-08-25', gender: 'male', phone: '0990123456', email: 'hung.do@company.vn', departmentId: 'dept-5', positionId: 'pos-9', hireDate: '2020-10-01', employmentStatus: 'active', address: 'Hà Đông, Hà Nội', createdAt: now(), updatedAt: now() },
    { id: 'emp-10', tenantId, employeeCode: 'EMP010', fullName: 'Ngô Thị Mai', dob: '1997-02-10', gender: 'female', phone: '0901234567', email: 'mai.ngo@company.vn', departmentId: 'dept-5', positionId: 'pos-10', hireDate: '2023-01-10', employmentStatus: 'active', address: 'Long Biên, Hà Nội', createdAt: now(), updatedAt: now() },
    { id: 'emp-11', tenantId, employeeCode: 'EMP011', fullName: 'Hồ Thị Thanh', dob: '1993-06-12', gender: 'female', phone: '0912340000', email: 'thanh.ho@company.vn', departmentId: 'dept-6', positionId: 'pos-11', hireDate: '2021-07-01', employmentStatus: 'active', address: 'Cầu Giấy, Hà Nội', createdAt: now(), updatedAt: now() },
    { id: 'emp-12', tenantId, employeeCode: 'EMP012', fullName: 'Trịnh Văn Đức', dob: '1998-10-30', gender: 'male', phone: '0912340001', email: 'duc.trinh@company.vn', departmentId: 'dept-6', positionId: 'pos-12', hireDate: '2024-01-15', employmentStatus: 'probation', address: 'Hoàng Mai, Hà Nội', createdAt: now(), updatedAt: now() },
  ];

  // ===== USERS/ROLES =====
  const users: User[] = [
    { id: 'user-1', tenantId, email: 'admin@company.vn', isSuperAdmin: true, status: 'active', createdAt: now(), updatedAt: now() },
    { id: 'user-2', tenantId, email: 'manager@company.vn', isSuperAdmin: false, status: 'active', createdAt: now(), updatedAt: now() },
    { id: 'user-3', tenantId, email: 'employee@company.vn', isSuperAdmin: false, status: 'active', createdAt: now(), updatedAt: now() },
  ];

  const roles: Role[] = [
    { id: 'role-1', tenantId, code: 'admin', name: 'Quản trị viên', permissions: [{ id: 'p1', code: 'all', module: 'all', action: 'all' }], },
    { id: 'role-2', tenantId, code: 'manager', name: 'Quản lý', permissions: [{ id: 'p2', code: 'view_reports', module: 'reports', action: 'view' }, { id: 'p3', code: 'manage_team', module: 'employees', action: 'manage' }], },
    { id: 'role-3', tenantId, code: 'employee', name: 'Nhân viên', permissions: [{ id: 'p4', code: 'view_profile', module: 'employees', action: 'view' }], },
  ];

  // ===== SHIFTS =====
  const shifts: Shift[] = [
    { id: 'shift-1', tenantId, name: 'Ca Sáng', startTime: '08:00', endTime: '17:00', breakMinutes: 60, createdAt: now(), updatedAt: now() },
    { id: 'shift-2', tenantId, name: 'Ca Chiều', startTime: '14:00', endTime: '22:00', breakMinutes: 60, createdAt: now(), updatedAt: now() },
    { id: 'shift-3', tenantId, name: 'Ca Hành chính', startTime: '08:30', endTime: '17:30', breakMinutes: 90, createdAt: now(), updatedAt: now() },
  ];

  // ===== LEAVE TYPES =====
  const leaveTypes: LeaveType[] = [
    { id: 'lt-1', tenantId, name: 'Nghỉ phép năm', isPaid: true, maxDays: 12, description: 'Nghỉ phép có lương hàng năm', createdAt: now(), updatedAt: now() },
    { id: 'lt-2', tenantId, name: 'Nghỉ ốm', isPaid: true, maxDays: 30, description: 'Nghỉ ốm có hưởng BHXH', createdAt: now(), updatedAt: now() },
    { id: 'lt-3', tenantId, name: 'Nghỉ việc riêng', isPaid: true, maxDays: 3, description: 'Cưới, tang chế', createdAt: now(), updatedAt: now() },
    { id: 'lt-4', tenantId, name: 'Nghỉ không lương', isPaid: false, maxDays: 30, description: 'Nghỉ không hưởng lương', createdAt: now(), updatedAt: now() },
    { id: 'lt-5', tenantId, name: 'Nghỉ thai sản', isPaid: true, maxDays: 180, description: 'Nghỉ thai sản theo BHXH', createdAt: now(), updatedAt: now() },
  ];

  // ===== CONTRACTS =====
  const contracts: Contract[] = [
    { id: 'ctr-1', employeeId: 'emp-1', contractType: 'indefinite', startDate: '2020-01-10', salaryBase: 35000000, createdAt: now(), updatedAt: now() },
    { id: 'ctr-2', employeeId: 'emp-2', contractType: 'indefinite', startDate: '2020-03-15', salaryBase: 28000000, createdAt: now(), updatedAt: now() },
    { id: 'ctr-3', employeeId: 'emp-3', contractType: 'fixed_term', startDate: '2023-01-01', endDate: '2026-01-01', salaryBase: 22000000, createdAt: now(), updatedAt: now() },
    { id: 'ctr-4', employeeId: 'emp-4', contractType: 'internship', startDate: '2024-06-01', endDate: '2024-09-01', salaryBase: 5000000, createdAt: now(), updatedAt: now() },
    { id: 'ctr-5', employeeId: 'emp-5', contractType: 'indefinite', startDate: '2020-05-20', salaryBase: 30000000, createdAt: now(), updatedAt: now() },
  ];

  // ===== ATTENDANCE (last 7 days) =====
  const today = getToday();
  const attendanceLogs: AttendanceLog[] = [];
  let attId = 1;
  for (let d = 6; d >= 0; d--) {
    const date = addDays(today, -d);
    const isWeekend = new Date(date).getDay() === 0 || new Date(date).getDay() === 6;
    if (isWeekend) continue;

    attendanceLogs.push(
      { id: `att-${attId++}`, employeeId: 'emp-1', checkIn: `${date}T07:55:00`, checkOut: `${date}T17:05:00`, date, status: 'present', createdAt: now(), updatedAt: now() },
      { id: `att-${attId++}`, employeeId: 'emp-2', checkIn: `${date}T08:10:00`, checkOut: `${date}T17:30:00`, date, status: 'present', createdAt: now(), updatedAt: now() },
      { id: `att-${attId++}`, employeeId: 'emp-3', checkIn: `${date}T08:05:00`, checkOut: `${date}T17:00:00`, date, status: 'present', createdAt: now(), updatedAt: now() },
      { id: `att-${attId++}`, employeeId: 'emp-5', checkIn: `${date}T08:30:00`, checkOut: `${date}T17:30:00`, date, status: 'late', createdAt: now(), updatedAt: now() },
      { id: `att-${attId++}`, employeeId: 'emp-7', checkIn: `${date}T07:50:00`, checkOut: `${date}T17:10:00`, date, status: 'present', createdAt: now(), updatedAt: now() },
    );
  }

  // ===== LEAVE REQUESTS =====
  const leaveRequests: LeaveRequest[] = [
    { id: 'leave-1', employeeId: 'emp-3', leaveTypeId: 'lt-1', startDate: addDays(today, 5), endDate: addDays(today, 7), totalDays: 3, reason: 'Việc gia đình', status: 'pending', createdAt: now(), updatedAt: now() },
    { id: 'leave-2', employeeId: 'emp-6', leaveTypeId: 'lt-2', startDate: addDays(today, -10), endDate: addDays(today, -8), totalDays: 3, reason: 'Ốm', status: 'approved', createdAt: now(), updatedAt: now() },
    { id: 'leave-3', employeeId: 'emp-4', leaveTypeId: 'lt-1', startDate: addDays(today, -20), endDate: addDays(today, -18), totalDays: 3, reason: 'Nghỉ phép', status: 'approved', createdAt: now(), updatedAt: now() },
    { id: 'leave-4', employeeId: 'emp-8', leaveTypeId: 'lt-4', startDate: addDays(today, 10), endDate: addDays(today, 12), totalDays: 3, reason: 'Việc cá nhân', status: 'rejected', createdAt: now(), updatedAt: now() },
    { id: 'leave-5', employeeId: 'emp-10', leaveTypeId: 'lt-1', startDate: addDays(today, 15), endDate: addDays(today, 19), totalDays: 5, reason: 'Du lịch', status: 'pending', createdAt: now(), updatedAt: now() },
  ];

  // ===== PAYROLL CYCLES =====
  const payrollCycles: PayrollCycle[] = [
    { id: 'pc-1', tenantId, month: '2026-01-01', status: 'locked', createdAt: now(), updatedAt: now() },
    { id: 'pc-2', tenantId, month: '2026-02-01', status: 'locked', createdAt: now(), updatedAt: now() },
    { id: 'pc-3', tenantId, month: '2026-03-01', status: 'open', createdAt: now(), updatedAt: now() },
  ];

  // ===== PAYROLLS =====
  const payrolls: Payroll[] = [];
  let payId = 1;
  ['pc-1', 'pc-2', 'pc-3'].forEach(pc => {
    const baseSalaries = [35000000, 28000000, 22000000, 15000000, 30000000, 18000000, 25000000, 16000000, 27000000, 14000000, 24000000, 12000000];
    employees.forEach((emp, i) => {
      const base = baseSalaries[i] || 15000000;
      const allowance = base * 0.2;
      const deduction = base * 0.1;
      const tax = Math.floor(base * 0.1);
      const net = base + allowance - deduction - tax;
      payrolls.push({
        id: `pay-${payId++}`, payrollCycleId: pc, employeeId: emp.id,
        baseSalary: base, allowance, deduction, tax, netSalary: net,
        status: pc === 'pc-3' ? 'draft' : 'paid', createdAt: now(), updatedAt: now()
      });
    });
  });

  // ===== KPIs =====
  const kpis: Kpi[] = [
    { id: 'kpi-1', employeeId: 'emp-1', title: 'Doanh thu quý 1', description: 'Đạt doanh số 5 tỷ VNĐ', targetValue: 5000000000, currentValue: 4200000000, unit: 'VNĐ', weight: 40, period: '2026-Q1', status: 'active', progress: 84, createdAt: now(), updatedAt: now() },
    { id: 'kpi-2', employeeId: 'emp-3', title: 'Hoàn thành module thanh toán', description: 'Xây dựng hệ thống thanh toán online', targetValue: 1, currentValue: 1, unit: 'module', weight: 25, period: '2026-Q1', status: 'active', progress: 100, createdAt: now(), updatedAt: now() },
    { id: 'kpi-3', employeeId: 'emp-5', title: 'KPI kinh doanh', description: 'Ký 20 hợp đồng mới', targetValue: 20, currentValue: 15, unit: 'contracts', weight: 35, period: '2026-Q1', status: 'active', progress: 75, createdAt: now(), updatedAt: now() },
    { id: 'kpi-4', employeeId: 'emp-7', title: 'Tuyển dụng Q1', description: 'Tuyển 10 nhân viên mới', targetValue: 10, currentValue: 6, unit: 'employees', weight: 30, period: '2026-Q1', status: 'active', progress: 60, createdAt: now(), updatedAt: now() },
    { id: 'kpi-5', employeeId: 'emp-2', title: 'Nâng cao code quality', description: 'Đạt 90% code coverage', targetValue: 90, currentValue: 85, unit: 'percent', weight: 20, period: '2026-Q1', status: 'active', progress: 94, createdAt: now(), updatedAt: now() },
    { id: 'kpi-6', employeeId: 'emp-11', title: 'Content KPI', description: 'Xuất bản 30 bài viết/tháng', targetValue: 30, currentValue: 25, unit: 'articles', weight: 30, period: '2026-Q1', status: 'active', progress: 83, createdAt: now(), updatedAt: now() },
  ];

  // ===== OKRs =====
  const okrs: Okr[] = [
    {
      id: 'okr-1', tenantId, level: 'company', title: 'Tăng trưởng doanh thu 50%', description: 'Đạt 10 tỷ VNĐ doanh thu Q1/2026',
      periodStart: '2026-01-01', periodEnd: '2026-03-31', progress: 72, status: 'active',
      keyResults: [
        { id: 'kr-1', okrId: 'okr-1', title: 'Ký 30 hợp đồng mới', targetValue: 30, currentValue: 22, progress: 73, createdAt: now(), updatedAt: now() },
        { id: 'kr-2', okrId: 'okr-1', title: 'Mở rộng 2 chi nhánh', targetValue: 2, currentValue: 1, progress: 50, createdAt: now(), updatedAt: now() },
        { id: 'kr-3', okrId: 'okr-1', title: 'Đạt NPS > 70', targetValue: 70, currentValue: 68, progress: 97, createdAt: now(), updatedAt: now() },
      ], createdAt: now(), updatedAt: now()
    },
    {
      id: 'okr-2', tenantId, level: 'department', title: 'Nâng cao chất lượng sản phẩm', description: 'Giảm 50% bug production',
      periodStart: '2026-01-01', periodEnd: '2026-06-30', progress: 65, status: 'active',
      keyResults: [
        { id: 'kr-4', okrId: 'okr-2', title: 'Giảm bug production xuống < 5/tháng', targetValue: 5, currentValue: 8, progress: 60, createdAt: now(), updatedAt: now() },
        { id: 'kr-5', okrId: 'okr-2', title: 'Đạt 90% test coverage', targetValue: 90, currentValue: 82, progress: 91, createdAt: now(), updatedAt: now() },
      ], createdAt: now(), updatedAt: now()
    },
    {
      id: 'okr-3', tenantId, level: 'department', title: 'Xây dựng văn hóa học tập', description: '100% nhân viên hoàn thành training',
      periodStart: '2026-01-01', periodEnd: '2026-12-31', progress: 40, status: 'active',
      keyResults: [
        { id: 'kr-6', okrId: 'okr-3', title: 'Tổ chức 12 buổi training', targetValue: 12, currentValue: 3, progress: 25, createdAt: now(), updatedAt: now() },
        { id: 'kr-7', okrId: 'okr-3', title: 'Đạt 90% nhân viên tham gia', targetValue: 90, currentValue: 65, progress: 72, createdAt: now(), updatedAt: now() },
      ], createdAt: now(), updatedAt: now()
    },
  ];

  // ===== WORKFLOWS =====
  const workflows: Workflow[] = [
    { id: 'wf-1', tenantId, name: 'Phê duyệt nghỉ phép', entityType: 'leave_request', title: 'Phê duyệt nghỉ phép', description: 'Quy trình phê duyệt yêu cầu nghỉ phép', status: 'active', steps: [{ id: 'step-1', name: 'Quản lý duyệt', type: 'approval', assignee: 'emp-7', required: true }], triggers: [], createdAt: now(), updatedAt: now() },
    { id: 'wf-2', tenantId, name: 'Onboarding nhân viên mới', entityType: 'employee', title: 'Onboarding', description: 'Quy trình tiếp nhận nhân viên mới', status: 'active', steps: [{ id: 'step-1', name: 'Cấp trang thiết bị', type: 'task', required: true }, { id: 'step-2', name: 'Tạo tài khoản', type: 'task', required: true }, { id: 'step-3', name: 'Hướng dẫn công ty', type: 'task', required: true }], triggers: [], createdAt: now(), updatedAt: now() },
    { id: 'wf-3', tenantId, name: 'Phê duyệt thanh toán', entityType: 'payroll', title: 'Phê duyệt thanh toán', description: 'Quy trình phê duyệt bảng lương', status: 'active', steps: [{ id: 'step-1', name: 'Kế toán lập phiếu', type: 'task', required: true }, { id: 'step-2', name: 'Kế toán trưởng duyệt', type: 'approval', required: true }, { id: 'step-3', name: 'Giám đốc phê duyệt', type: 'approval', required: true }], triggers: [], createdAt: now(), updatedAt: now() },
  ];

  // ===== SAVE ALL DATA =====
  localStorage.setItem('hrm_initialized', 'true');
  localStorage.setItem('tenants', JSON.stringify(tenants));
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('roles', JSON.stringify(roles));
  localStorage.setItem('departments', JSON.stringify(departments));
  localStorage.setItem('positions', JSON.stringify(positions));
  localStorage.setItem('shifts', JSON.stringify(shifts));
  localStorage.setItem('employees', JSON.stringify(employees));
  localStorage.setItem('contracts', JSON.stringify(contracts));
  localStorage.setItem('leaveTypes', JSON.stringify(leaveTypes));
  localStorage.setItem('attendanceLogs', JSON.stringify(attendanceLogs));
  localStorage.setItem('leaveRequests', JSON.stringify(leaveRequests));
  localStorage.setItem('payrollCycles', JSON.stringify(payrollCycles));
  localStorage.setItem('payrolls', JSON.stringify(payrolls));
  localStorage.setItem('kpis', JSON.stringify(kpis));
  localStorage.setItem('okrs', JSON.stringify(okrs));
  localStorage.setItem('workflows', JSON.stringify(workflows));
  console.log('✅ HRM Mock data initialized successfully!');
};

// Run automatically
initializeMockData();