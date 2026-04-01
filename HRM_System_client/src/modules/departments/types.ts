// Define the form data type separately from the API response type
export type DepartmentFormData = {
  name: string;
  code: string;
  description?: string;
  managerId?: string;
  parentId?: string;
};