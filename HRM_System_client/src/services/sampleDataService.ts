import { Employee, Department } from '../types';

// Initialize sample data if localStorage is empty
export const initializeSampleData = () => {
  // Check if we already have data
  const employeesExist = localStorage.getItem('employees');
  const departmentsExist = localStorage.getItem('departments');

  if (!employeesExist) {
    const sampleEmployees: Employee[] = [
      {
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@company.com',
        phone: '+1 234 567 8900',
        dateOfBirth: '1985-05-15',
        gender: 'male',
        address: {
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA'
        },
        departmentId: '1',
        position: 'Software Engineer',
        startDate: '2020-06-01',
        salary: 85000,
        status: 'active',
        emergencyContact: {
          name: 'Jane Doe',
          relationship: 'Spouse',
          phone: '+1 234 567 8901',
        },
        bankDetails: {
          accountNumber: '1234567890',
          bankName: 'Example Bank',
          branchCode: '001',
          accountType: 'checking'
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah.johnson@company.com',
        phone: '+1 345 678 9012',
        dateOfBirth: '1990-11-22',
        gender: 'female',
        address: {
          street: '456 Park Ave',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90001',
          country: 'USA'
        },
        departmentId: '2',
        position: 'Marketing Manager',
        startDate: '2019-03-15',
        salary: 95000,
        status: 'active',
        emergencyContact: {
          name: 'Robert Johnson',
          relationship: 'Spouse',
          phone: '+1 345 678 9013',
        },
        bankDetails: {
          accountNumber: '0987654321',
          bankName: 'Example Bank',
          branchCode: '002',
          accountType: 'savings'
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('employees', JSON.stringify(sampleEmployees));
  }

  if (!departmentsExist) {
    const sampleDepartments: Department[] = [
      {
        id: '1',
        name: 'Engineering',
        code: 'ENG',
        description: 'Responsible for product development and technical infrastructure',
        managerId: '1',
        parentId: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Marketing',
        code: 'MKT',
        description: 'Handles marketing campaigns and brand awareness',
        managerId: '2',
        parentId: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Human Resources',
        code: 'HR',
        description: 'Manages employee relations and recruitment',
        managerId: '',
        parentId: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('departments', JSON.stringify(sampleDepartments));
  }
};

// Call this function when the app starts
initializeSampleData();