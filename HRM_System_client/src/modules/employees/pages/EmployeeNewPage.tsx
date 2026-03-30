import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeApi } from '../../../services/apiClient';
import EmployeeForm from '../components/EmployeeForm';

const EmployeeNewPage = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (data: any) => {
    setSubmitting(true);
    try {
      await employeeApi.create(data);
      navigate('/employees');
    } catch (error) {
      console.error('Error creating employee:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/employees');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-6">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
              Create New Employee
            </h1>
          </div>
        </div>

        <div className="mt-6 bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Employee Information</h3>
            <p className="mt-1 text-sm text-gray-500">
              Add the new employee's personal and professional details.
            </p>
          </div>
          <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
            <EmployeeForm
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

export default EmployeeNewPage;