// Simulate API delays
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Generic function to get all items
export const getAll = async <T>(key: string): Promise<T[]> => {
  await delay(300); // Simulate network delay
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

// Generic function to get item by ID
export const getById = async <T>(key: string, id: string): Promise<T | undefined> => {
  await delay(300); // Simulate network delay
  const items: T[] = await getAll(key);
  return items.find(item => 
    typeof item === 'object' && item !== null && (item as any).id === id
  );
};

// Generic function to create an item
export const create = async <T>(key: string, newItem: Omit<T, 'id'> & { id?: string }): Promise<T> => {
  await delay(500); // Simulate network delay
  const items: T[] = await getAll(key);
  
  const itemWithId = {
    ...newItem,
    id: newItem.id || Date.now().toString()
  } as T;
  
  items.push(itemWithId);
  localStorage.setItem(key, JSON.stringify(items));
  
  return itemWithId;
};

// Generic function to update an item
export const update = async <T>(key: string, id: string, updatedItem: Partial<T>): Promise<T | null> => {
  await delay(500); // Simulate network delay
  const items: T[] = await getAll(key);
  
  const index = items.findIndex(item => 
    typeof item === 'object' && item !== null && (item as any).id === id
  );
  
  if (index === -1) return null;
  
  const updatedObject = { ...items[index], ...updatedItem } as T;
  items[index] = updatedObject;
  localStorage.setItem(key, JSON.stringify(items));
  
  return updatedObject;
};

// Generic function to delete an item
export const remove = async <T>(key: string, id: string): Promise<boolean> => {
  await delay(500); // Simulate network delay
  const items: T[] = await getAll(key);
  
  const filteredItems = items.filter(item => 
    typeof item === 'object' && item !== null && (item as any).id !== id
  );
  
  if (items.length === filteredItems.length) return false;
  
  localStorage.setItem(key, JSON.stringify(filteredItems));
  return true;
};

// Specific API functions for different entities

// Users API
export const userApi = {
  getAll: () => getAll('users'),
  getById: (id: string) => getById('users', id),
  create: (user: Omit<User, 'id'>) => create('users', user),
  update: (id: string, updates: Partial<User>) => update('users', id, updates),
  delete: (id: string) => remove('users', id)
};

// Employees API
export const employeeApi = {
  getAll: () => getAll('employees'),
  getById: (id: string) => getById('employees', id),
  create: (employee: Omit<Employee, 'id'>) => create('employees', employee),
  update: (id: string, updates: Partial<Employee>) => update('employees', id, updates),
  delete: (id: string) => remove('employees', id)
};

// Departments API
export const departmentApi = {
  getAll: () => getAll('departments'),
  getById: (id: string) => getById('departments', id),
  create: (department: Omit<Department, 'id'>) => create('departments', department),
  update: (id: string, updates: Partial<Department>) => update('departments', id, updates),
  delete: (id: string) => remove('departments', id)
};

// Attendance logs API
export const attendanceApi = {
  getAll: () => getAll('attendance_logs'),
  getById: (id: string) => getById('attendance_logs', id),
  create: (log: Omit<AttendanceLog, 'id'>) => create('attendance_logs', log),
  update: (id: string, updates: Partial<AttendanceLog>) => update('attendance_logs', id, updates),
  delete: (id: string) => remove('attendance_logs', id)
};

// Leave requests API
export const leaveApi = {
  getAll: () => getAll('leave_requests'),
  getById: (id: string) => getById('leave_requests', id),
  create: (request: Omit<LeaveRequest, 'id'>) => create('leave_requests', request),
  update: (id: string, updates: Partial<LeaveRequest>) => update('leave_requests', id, updates),
  delete: (id: string) => remove('leave_requests', id)
};

// Payroll API
export const payrollApi = {
  getAll: () => getAll('payroll'),
  getById: (id: string) => getById('payroll', id),
  create: (payroll: Omit<Payroll, 'id'>) => create('payroll', payroll),
  update: (id: string, updates: Partial<Payroll>) => update('payroll', id, updates),
  delete: (id: string) => remove('payroll', id)
};

// KPI API
export const kpiApi = {
  getAll: () => getAll('kpi'),
  getById: (id: string) => getById('kpi', id),
  create: (kpi: Omit<Kpi, 'id'>) => create('kpi', kpi),
  update: (id: string, updates: Partial<Kpi>) => update('kpi', id, updates),
  delete: (id: string) => remove('kpi', id)
};

// OKR API
export const okrApi = {
  getAll: () => getAll('okr'),
  getById: (id: string) => getById('okr', id),
  create: (okr: Omit<Okr, 'id'>) => create('okr', okr),
  update: (id: string, updates: Partial<Okr>) => update('okr', id, updates),
  delete: (id: string) => remove('okr', id)
};