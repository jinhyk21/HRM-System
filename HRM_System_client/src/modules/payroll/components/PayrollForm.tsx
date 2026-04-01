import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useEffect } from 'react';
import type { Payroll, Employee } from '../../../types';
import { employeeApi } from '../../../services/apiClient';

// Define validation schema
const payrollSchema = z.object({
  employeeId: z.string().min(1, 'Employee is required'),
  periodStart: z.string().min(1, 'Period start is required'),
  periodEnd: z.string().min(1, 'Period end is required'),
  basicSalary: z.number().min(0, 'Basic salary must be non-negative'),
  allowances: z.array(z.object({
    id: z.string().optional(),
    name: z.string().min(1, 'Allowance name is required'),
    amount: z.number().min(0, 'Amount must be non-negative'),
    type: z.enum(['fixed', 'percentage']),
    percentage: z.number().optional(),
  })),
  deductions: z.array(z.object({
    id: z.string().optional(),
    name: z.string().min(1, 'Deduction name is required'),
    amount: z.number().min(0, 'Amount must be non-negative'),
    type: z.enum(['fixed', 'percentage']),
    percentage: z.number().optional(),
  })),
  status: z.enum(['draft', 'processing', 'paid', 'cancelled']),
});

type PayrollFormData = z.infer<typeof payrollSchema>;

interface PayrollFormProps {
  payroll?: Payroll;
  onSubmit: (data: PayrollFormData) => void;
  onCancel: () => void;
}

const PayrollForm = ({ payroll, onSubmit, onCancel }: PayrollFormProps) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    getValues,
    watch
  } = useForm<PayrollFormData>({
    resolver: zodResolver(payrollSchema),
    defaultValues: {
      employeeId: '',
      periodStart: new Date().toISOString().split('T')[0],
      periodEnd: new Date().toISOString().split('T')[0],
      basicSalary: 0,
      allowances: [{ name: '', amount: 0, type: 'fixed' }],
      deductions: [{ name: '', amount: 0, type: 'fixed' }],
      status: 'draft'
    }
  });

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const emps = await employeeApi.getAll();
        setEmployees(emps);
      } catch (err) {
        console.error('Failed to load employees', err);
      } finally {
        setLoading(false);
      }
    };

    loadEmployees();

    // Set form values if editing
    if (payroll) {
      reset({
        employeeId: payroll.employeeId,
        periodStart: payroll.periodStart.split('T')[0],
        periodEnd: payroll.periodEnd.split('T')[0],
        basicSalary: payroll.basicSalary,
        allowances: payroll.allowances,
        deductions: payroll.deductions,
        status: payroll.status
      });
    }
  }, [payroll, reset]);

  // Watch for changes to calculate net pay
  const basicSalary = watch('basicSalary');
  const allowances = watch('allowances');
  const deductions = watch('deductions');

  // Calculate totals
  const totalAllowances = allowances?.reduce((sum, allowance) => sum + (allowance.amount || 0), 0) || 0;
  const totalDeductions = deductions?.reduce((sum, deduction) => sum + (deduction.amount || 0), 0) || 0;
  const grossPay = basicSalary + totalAllowances;
  const netPay = grossPay - totalDeductions;

  const addAllowance = () => {
    const current = getValues('allowances');
    setValue('allowances', [...current, { name: '', amount: 0, type: 'fixed' }]);
  };

  const removeAllowance = (index: number) => {
    const current = getValues('allowances');
    setValue('allowances', current.filter((_, i) => i !== index));
  };

  const addDeduction = () => {
    const current = getValues('deductions');
    setValue('deductions', [...current, { name: '', amount: 0, type: 'fixed' }]);
  };

  const removeDeduction = (index: number) => {
    const current = getValues('deductions');
    setValue('deductions', current.filter((_, i) => i !== index));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="employeeId" className="block text-sm font-medium text-gray-700">
            Employee *
          </label>
          <Controller
            name="employeeId"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.employeeId ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              >
                <option value="">Select Employee</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.firstName} {emp.lastName}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.employeeId && (
            <p className="mt-1 text-sm text-red-600">{errors.employeeId.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="periodStart" className="block text-sm font-medium text-gray-700">
              Period Start *
            </label>
            <Controller
              name="periodStart"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="date"
                  className={`mt-1 block w-full px-3 py-2 border ${
                    errors.periodStart ? 'border-red-500' : 'border-gray-300'
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                />
              )}
            />
            {errors.periodStart && (
              <p className="mt-1 text-sm text-red-600">{errors.periodStart.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="periodEnd" className="block text-sm font-medium text-gray-700">
              Period End *
            </label>
            <Controller
              name="periodEnd"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="date"
                  className={`mt-1 block w-full px-3 py-2 border ${
                    errors.periodEnd ? 'border-red-500' : 'border-gray-300'
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                />
              )}
            />
            {errors.periodEnd && (
              <p className="mt-1 text-sm text-red-600">{errors.periodEnd.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="basicSalary" className="block text-sm font-medium text-gray-700">
            Basic Salary *
          </label>
          <Controller
            name="basicSalary"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="number"
                min="0"
                step="0.01"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.basicSalary ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.basicSalary && (
            <p className="mt-1 text-sm text-red-600">{errors.basicSalary.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700">
            Status
          </label>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.status ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              >
                <option value="draft">Draft</option>
                <option value="processing">Processing</option>
                <option value="paid">Paid</option>
                <option value="cancelled">Cancelled</option>
              </select>
            )}
          />
          {errors.status && (
            <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
          )}
        </div>
      </div>

      {/* Allowances Section */}
      <div className="bg-gray-50 p-4 rounded-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Allowances</h3>
          <button
            type="button"
            onClick={addAllowance}
            className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Add Allowance
          </button>
        </div>
        
        {watch('allowances')?.map((_, index) => (
          <div key={index} className="grid grid-cols-12 gap-4 mb-3 items-center">
            <div className="col-span-5">
              <Controller
                name={`allowances.${index}.name` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    placeholder="Allowance name"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            <div className="col-span-3">
              <Controller
                name={`allowances.${index}.amount` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Amount"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            <div className="col-span-3">
              <Controller
                name={`allowances.${index}.type` as const}
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="fixed">Fixed</option>
                    <option value="percentage">Percentage</option>
                  </select>
                )}
              />
            </div>
            <div className="col-span-1">
              <button
                type="button"
                onClick={() => removeAllowance(index)}
                className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Deductions Section */}
      <div className="bg-gray-50 p-4 rounded-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Deductions</h3>
          <button
            type="button"
            onClick={addDeduction}
            className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Add Deduction
          </button>
        </div>
        
        {watch('deductions')?.map((_, index) => (
          <div key={index} className="grid grid-cols-12 gap-4 mb-3 items-center">
            <div className="col-span-5">
              <Controller
                name={`deductions.${index}.name` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    placeholder="Deduction name"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            <div className="col-span-3">
              <Controller
                name={`deductions.${index}.amount` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Amount"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            <div className="col-span-3">
              <Controller
                name={`deductions.${index}.type` as const}
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="fixed">Fixed</option>
                    <option value="percentage">Percentage</option>
                  </select>
                )}
              />
            </div>
            <div className="col-span-1">
              <button
                type="button"
                onClick={() => removeDeduction(index)}
                className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Section */}
      <div className="bg-blue-50 p-4 rounded-md">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Gross Pay</p>
            <p className="text-xl font-bold text-gray-900">${grossPay.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Net Pay</p>
            <p className="text-xl font-bold text-gray-900">${netPay.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          {payroll ? 'Update Payroll' : 'Create Payroll'}
        </button>
      </div>
    </form>
  );
};

export default PayrollForm;