import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { employeeApi } from '../../../services/apiClient';
import { Employee } from '../../../types';
import EmployeeForm from '../components/EmployeeForm';

const EmployeeEditPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchEmployee = async () => {
      if (id) {
        try {
          const data = await employeeApi.getById(id);
          setEmployee(data || null);
        } catch (error) {
          console.error('Error fetching employee:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchEmployee();
  }, [id]);

  const handleSubmit = async (data: any) => {
    if (!id) return;
    
    setSubmitting(true);
    try {
      await employeeApi.update(id, data);
      navigate(`/employees/${id}`);
    } catch (error) {
      console.error('Error updating employee:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (id) {
      navigate(`/employees/${id}`);
    } else {
      navigate('/employees');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-red-800">Employee Not Found</h3>
            <p className="mt-1 text-sm text-red-600">The requested employee could not be found.</p>
          </div>
          <div className="px-4 py-5 sm:px-6">
            <button
              onClick={() => navigate('/employees')}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back to Employees
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-6">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
              Edit Employee
            </h1>
          </div>
        </div>

        <div className="mt-6 bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Employee Information</h3>
            <p className="mt-1 text-sm text-gray-500">
              Update the employee's personal and professional details.
            </p>
          </div>
          <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
            <EmployeeForm
              employee={employee}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              loading={submitting}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeEditPage;