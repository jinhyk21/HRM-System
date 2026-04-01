// Define the form data type separately from the API response type
export type EmployeeFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  departmentId: string;
  position: string;
  startDate: string;
  salary: number;
  status: 'active' | 'inactive' | 'terminated';
};