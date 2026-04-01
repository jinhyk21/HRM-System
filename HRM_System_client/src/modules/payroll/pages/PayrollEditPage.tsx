import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PayrollForm from '../components/PayrollForm';
import { payrollApi, employeeApi } from '../../../services/apiClient';
import type { Payroll, Employee } from '../../../types';

const PayrollEditPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [payroll, setPayroll] = useState<Payroll | null>(null);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPayroll = async () => {
      try {
        if (id) {
          const data = await payrollApi.getById(id);
          if (data) {
            setPayroll(data);
            
            // Load the employee for this payroll record
            const emp = await employeeApi.getById(data.employeeId);
            setEmployee(emp);
          } else {
            setError('Payroll record not found');
          }
        }
      } catch (err) {
        console.error('Error fetching payroll:', err);
        setError('Failed to load payroll data');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPayroll();
    }
  }, [id]);

  const handleSubmit = async (formData: any) => {
    if (!id) return;
    
    try {
      // Calculate totals
      const totalAllowances = formData.allowances?.reduce((sum: number, allowance: any) => sum + (allowance.amount || 0), 0) || 0;
      const totalDeductions = formData.deductions?.reduce((sum: number, deduction: any) => sum + (deduction.amount || 0), 0) || 0;
      const grossPay = formData.basicSalary + totalAllowances;
      const netPay = grossPay - totalDeductions;
      
      // Transform form data to match API expectations
      const payrollData: Partial<Payroll> = {
        employeeId: formData.employeeId,
        periodStart: formData.periodStart,
        periodEnd: formData.periodEnd,
        basicSalary: formData.basicSalary,
        allowances: formData.allowances,
        deductions: formData.deductions,
        grossPay,
        netPay,
        status: formData.status,
        updatedAt: new Date().toISOString()
      };
      
      await payrollApi.update(id, payrollData);
      navigate(`/payroll`);
    } catch (err) {
      console.error('Error updating payroll:', err);
      setError('Failed to update payroll. Please try again.');
    }
  };

  const handleCancel = () => {
    navigate(`/payroll`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-red-800">Error</h3>
            <p className="mt-1 max-w-2xl text-sm text-red-600">{error}</p>
          </div>
          <div className="px-4 py-5 sm:p-6">
            <button
              onClick={() => navigate('/payroll')}
              className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back to Payroll
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Edit Payroll Entry</h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Update the payroll details for {employee?.firstName} {employee?.lastName}
          </p>
        </div>
        
        <div className="px-4 py-5 sm:p-6">
          {error && (
            <div className="mb-4 bg-red-50 border-l-4 border-red-400 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}
          
          {payroll && (
            <PayrollForm 
              payroll={payroll} 
              onSubmit={handleSubmit} 
              onCancel={handleCancel} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PayrollEditPage;