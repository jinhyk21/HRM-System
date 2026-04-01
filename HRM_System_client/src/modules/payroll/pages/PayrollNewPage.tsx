import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PayrollForm from '../components/PayrollForm';
import { payrollApi } from '../../../services/apiClient';
import type { Payroll } from '../../../types';

const PayrollNewPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: any) => {
    try {
      // Transform form data to match API expectations
      const payrollData: Omit<Payroll, 'id'> = {
        employeeId: data.employeeId,
        periodStart: data.periodStart,
        periodEnd: data.periodEnd,
        basicSalary: parseFloat(data.basicSalary),
        allowances: Array.isArray(data.allowances) ? data.allowances.map((a: any) => ({
          id: a.id || crypto.randomUUID(),
          name: a.name,
          amount: parseFloat(a.amount || 0),
          type: a.type || 'fixed',
          percentage: parseFloat(a.percentage || 0),
        })) : [],
        deductions: Array.isArray(data.deductions) ? data.deductions.map((d: any) => ({
          id: d.id || crypto.randomUUID(),
          name: d.name,
          amount: parseFloat(d.amount || 0),
          type: d.type || 'fixed',
          percentage: parseFloat(d.percentage || 0),
        })) : [],
        grossPay: parseFloat(data.grossPay),
        netPay: parseFloat(data.netPay),
        tax: Array.isArray(data.tax) ? data.tax.map((t: any) => ({
          id: t.id || crypto.randomUUID(),
          name: t.name,
          amount: parseFloat(t.amount || 0),
        })) : [], // Fixed: Added missing tax property
        status: data.status,
        paidAt: data.paidAt,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      await payrollApi.create(payrollData);
      navigate('/payroll');
    } catch (err) {
      console.error('Error creating payroll:', err);
      setError('Failed to create payroll. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/payroll');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Add New Payroll Entry</h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Create a new payroll record for an employee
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
          
          <PayrollForm 
            onSubmit={handleSubmit} 
            onCancel={handleCancel} 
          />
        </div>
      </div>
    </div>
  );
};

export default PayrollNewPage;