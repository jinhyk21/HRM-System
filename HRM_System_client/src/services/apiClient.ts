const getStoredData = (key: string): any[] => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const setStoredData = (key: string, data: any[]) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const getNextId = (collection: string) => {
  const items = getStoredData(collection);
  if (!items || items.length === 0) return 1;
  return Math.max(...items.map((item: any) => parseInt(item.id.split('-')[1] || '0'))) + 1;
};

const getAll = (collection: string) => Promise.resolve(getStoredData(collection));

const getById = (collection: string, id: string) => {
  const items = getStoredData(collection);
  const item = items.find((i: any) => i.id === id);
  return Promise.resolve(item || null);
};

const create = (collection: string, data: any) => {
  const items = getStoredData(collection);
  const newItem = {
    ...data,
    id: collection.slice(0, -1) + '-' + getNextId(collection),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  items.push(newItem);
  setStoredData(collection, items);
  return Promise.resolve(newItem);
};

const update = (collection: string, id: string, data: any) => {
  const items = getStoredData(collection);
  const index = items.findIndex((item: any) => item.id === id);
  if (index === -1) return Promise.resolve(null);
  items[index] = { ...items[index], ...data, updatedAt: new Date().toISOString() };
  setStoredData(collection, items);
  return Promise.resolve(items[index]);
};

const deleteById = (collection: string, id: string) => {
  const items = getStoredData(collection);
  const len = items.length;
  const filtered = items.filter((item: any) => item.id !== id);
  setStoredData(collection, filtered);
  return Promise.resolve(len > filtered.length);
};

export const userApi = {
  getAll: () => getAll('users'),
  getById: (id: string) => getById('users', id),
  create: (data: any) => create('users', data),
  update: (id: string, data: any) => update('users', id, data),
  delete: (id: string) => deleteById('users', id)
};

export const employeeApi = {
  getAll: () => getAll('employees'),
  getById: (id: string) => getById('employees', id),
  create: (data: any) => create('employees', data),
  update: (id: string, data: any) => update('employees', id, data),
  delete: (id: string) => deleteById('employees', id)
};

export const departmentApi = {
  getAll: () => getAll('departments'),
  getById: (id: string) => getById('departments', id),
  create: (data: any) => create('departments', data),
  update: (id: string, data: any) => update('departments', id, data),
  delete: (id: string) => deleteById('departments', id)
};

export const attendanceApi = {
  getAll: () => getAll('attendanceLogs'),
  getById: (id: string) => getById('attendanceLogs', id),
  create: (data: any) => create('attendanceLogs', data),
  update: (id: string, data: any) => update('attendanceLogs', id, data),
  delete: (id: string) => deleteById('attendanceLogs', id)
};

export const leaveApi = {
  getAll: () => getAll('leaveRequests'),
  getById: (id: string) => getById('leaveRequests', id),
  create: (data: any) => create('leaveRequests', data),
  update: (id: string, data: any) => update('leaveRequests', id, data),
  delete: (id: string) => deleteById('leaveRequests', id)
};

export const payrollApi = {
  getAll: () => getAll('payrolls'),
  getById: (id: string) => getById('payrolls', id),
  create: (data: any) => create('payrolls', data),
  update: (id: string, data: any) => update('payrolls', id, data),
  delete: (id: string) => deleteById('payrolls', id)
};

export const kpiApi = {
  getAll: () => getAll('kpis'),
  getById: (id: string) => getById('kpis', id),
  create: (data: any) => create('kpis', data),
  update: (id: string, data: any) => update('kpis', id, data),
  delete: (id: string) => deleteById('kpis', id)
};

export const okrApi = {
  getAll: () => getAll('okrs'),
  getById: (id: string) => getById('okrs', id),
  create: (data: any) => create('okrs', data),
  update: (id: string, data: any) => update('okrs', id, data),
  delete: (id: string) => deleteById('okrs', id)
};

export const leaveTypeApi = {
  getAll: () => getAll('leaveTypes'),
  getById: (id: string) => getById('leaveTypes', id),
  create: (data: any) => create('leaveTypes', data),
  update: (id: string, data: any) => update('leaveTypes', id, data),
  delete: (id: string) => deleteById('leaveTypes', id)
};

export const workflowApi = {
  getAll: () => getAll('workflows'),
  getById: (id: string) => getById('workflows', id),
  create: (data: any) => create('workflows', data),
  update: (id: string, data: any) => update('workflows', id, data),
  delete: (id: string) => deleteById('workflows', id)
};