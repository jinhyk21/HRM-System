import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useEffect } from 'react';
import type { LeaveRequest, Employee, LeaveType } from '../../../types';
import { employeeApi, leaveApi } from '../../../services/apiClient';

// Define validation schema
const leaveSchema = z.object({
  employeeId: z.string().min(1, 'Employee is required'),
  leaveTypeId: z.string().min(1, 'Leave type is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  reason: z.string().min(1, 'Reason is required'),
  status: z.enum(['pending', 'approved', 'rejected', 'cancelled']),
});

type LeaveFormData = z.infer<typeof leaveSchema>;

interface LeaveFormProps {
  leaveRequest?: LeaveRequest;
  onSubmit: (data: LeaveFormData) => void;
  onCancel: () => void;
}

const LeaveForm = ({ leaveRequest, onSubmit, onCancel }: LeaveFormProps) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>([]);
  const [loading, setLoading] = useState(true);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm<LeaveFormData>({
    resolver: zodResolver(leaveSchema),
    defaultValues: {
      employeeId: '',
      leaveTypeId: '1', // Default to first leave type
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0],
      reason: '',
      status: 'pending'
    }
  });

  // Watch start and end dates to calculate days
  const startDate = watch('startDate');
  const endDate = watch('endDate');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [emps, types] = await Promise.all([
          employeeApi.getAll(),
          leaveApi.getAll() // We'll use a separate endpoint for leave types in the future
        ]);
        
        // For now, create default leave types
        const defaultTypes: LeaveType[] = [
          { id: '1', name: 'Annual Leave', description: 'Annual vacation days', maxDaysPerYear: 20, isPaid: true, carryForward: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
          { id: '2', name: 'Sick Leave', description: 'Medical leave', maxDaysPerYear: 10, isPaid: true, carryForward: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
          { id: '3', name: 'Casual Leave', description: 'Unpaid leave', maxDaysPerYear: 5, isPaid: false, carryForward: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        ];
        
        setEmployees(emps);
        setLeaveTypes(defaultTypes);
      } catch (err) {
        console.error('Failed to load data', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();

    // Set form values if editing
    if (leaveRequest) {
      reset({
        employeeId: leaveRequest.employeeId,
        leaveTypeId: leaveRequest.leaveTypeId,
        startDate: leaveRequest.startDate.split('T')[0],
        endDate: leaveRequest.endDate.split('T')[0],
        reason: leaveRequest.reason,
        status: leaveRequest.status
      });
    }
  }, [leaveRequest, reset]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // Calculate total days
  let totalDays = 0;
  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end date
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

        <div>
          <label htmlFor="leaveTypeId" className="block text-sm font-medium text-gray-700">
            Leave Type *
          </label>
          <Controller
            name="leaveTypeId"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.leaveTypeId ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              >
                <option value="">Select Leave Type</option>
                {leaveTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.leaveTypeId && (
            <p className="mt-1 text-sm text-red-600">{errors.leaveTypeId.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
            Start Date *
          </label>
          <Controller
            name="startDate"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="date"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.startDate ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.startDate && (
            <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">
            End Date *
          </label>
          <Controller
            name="endDate"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="date"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.endDate ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.endDate && (
            <p className="mt-1 text-sm text-red-600">{errors.endDate.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <div className="bg-blue-50 p-4 rounded-md">
            <p className="text-sm text-blue-800">
              Total Days: <span className="font-bold">{totalDays}</span>
            </p>
          </div>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="reason" className="block text-sm font-medium text-gray-700">
            Reason *
          </label>
          <Controller
            name="reason"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                rows={4}
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.reason ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.reason && (
            <p className="mt-1 text-sm text-red-600">{errors.reason.message}</p>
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
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="cancelled">Cancelled</option>
              </select>
            )}
          />
          {errors.status && (
            <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
          )}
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
          {leaveRequest ? 'Update Leave Request' : 'Create Leave Request'}
        </button>
      </div>
    </form>
  );
};

export default LeaveForm;