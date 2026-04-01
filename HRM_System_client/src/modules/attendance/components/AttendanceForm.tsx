import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useEffect } from 'react';
import type { AttendanceLog, Employee } from '../../../types';
import { employeeApi } from '../../../services/apiClient';

// Define validation schema
const attendanceSchema = z.object({
  employeeId: z.string().min(1, 'Employee is required'),
  date: z.string().min(1, 'Date is required'),
  checkIn: z.string().min(1, 'Check-in time is required'),
  checkOut: z.string().optional(),
  status: z.enum(['present', 'absent', 'late', 'half_day', 'on_leave']),
  notes: z.string().optional(),
});

type AttendanceFormData = z.infer<typeof attendanceSchema>;

interface AttendanceFormProps {
  attendance?: AttendanceLog;
  onSubmit: (data: AttendanceFormData) => void;
  onCancel: () => void;
}

const AttendanceForm = ({ attendance, onSubmit, onCancel }: AttendanceFormProps) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm<AttendanceFormData>({
    resolver: zodResolver(attendanceSchema),
    defaultValues: {
      employeeId: '',
      date: new Date().toISOString().split('T')[0],
      checkIn: '',
      checkOut: '',
      status: 'present',
      notes: ''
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
    if (attendance) {
      reset({
        employeeId: attendance.employeeId,
        date: attendance.date.split('T')[0], // Format to YYYY-MM-DD
        checkIn: attendance.checkIn ? attendance.checkIn.split('T')[1].substring(0, 5) : '',
        checkOut: attendance.checkOut ? attendance.checkOut.split('T')[1].substring(0, 5) : '',
        status: attendance.status,
        notes: attendance.notes || ''
      });
    }
  }, [attendance, reset]);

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
                    {emp.fullName}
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
          <label htmlFor="date" className="block text-sm font-medium text-gray-700">
            Date *
          </label>
          <Controller
            name="date"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="date"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.date ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.date && (
            <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="checkIn" className="block text-sm font-medium text-gray-700">
            Check-In Time *
          </label>
          <Controller
            name="checkIn"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="time"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.checkIn ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.checkIn && (
            <p className="mt-1 text-sm text-red-600">{errors.checkIn.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="checkOut" className="block text-sm font-medium text-gray-700">
            Check-Out Time
          </label>
          <Controller
            name="checkOut"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="time"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.checkOut ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.checkOut && (
            <p className="mt-1 text-sm text-red-600">{errors.checkOut.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700">
            Status *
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
                <option value="present">Present</option>
                <option value="absent">Absent</option>
                <option value="late">Late</option>
                <option value="half_day">Half Day</option>
                <option value="on_leave">On Leave</option>
              </select>
            )}
          />
          {errors.status && (
            <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
            Notes
          </label>
          <Controller
            name="notes"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="text"
                placeholder="Additional notes"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.notes ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.notes && (
            <p className="mt-1 text-sm text-red-600">{errors.notes.message}</p>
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
          {attendance ? 'Update Attendance' : 'Create Attendance'}
        </button>
      </div>
    </form>
  );
};

export default AttendanceForm;