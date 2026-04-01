import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useEffect } from 'react';
import type { Kpi, Employee } from '../../../types';
import { employeeApi } from '../../../services/apiClient';

// Define validation schema
const kpiSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  targetValue: z.number().min(0, 'Target value must be non-negative'),
  currentValue: z.number().min(0, 'Current value must be non-negative'),
  unit: z.string().min(1, 'Unit is required'),
  weight: z.number().min(0).max(100, 'Weight must be between 0 and 100'),
  categoryId: z.string().optional(),
  assignedTo: z.array(z.string()).min(1, 'At least one assignee is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  status: z.enum(['active', 'completed', 'archived']),
});

type KpiFormData = z.infer<typeof kpiSchema>;

interface KpiFormProps {
  kpi?: Kpi;
  onSubmit: (data: KpiFormData) => void;
  onCancel: () => void;
}

const KpiForm = ({ kpi, onSubmit, onCancel }: KpiFormProps) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    getValues
  } = useForm<KpiFormData>({
    resolver: zodResolver(kpiSchema),
    defaultValues: {
      title: '',
      description: '',
      targetValue: 0,
      currentValue: 0,
      unit: 'units',
      weight: 100,
      categoryId: '',
      assignedTo: [],
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0],
      status: 'active'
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
    if (kpi) {
      reset({
        title: kpi.title,
        description: kpi.description,
        targetValue: kpi.targetValue,
        currentValue: kpi.currentValue,
        unit: kpi.unit,
        weight: kpi.weight,
        categoryId: kpi.categoryId,
        assignedTo: kpi.assignedTo,
        startDate: kpi.startDate.split('T')[0],
        endDate: kpi.endDate.split('T')[0],
        status: kpi.status
      });
    }
  }, [kpi, reset]);

  const toggleAssignee = (id: string) => {
    const current = getValues('assignedTo');
    if (current.includes(id)) {
      setValue('assignedTo', current.filter(item => item !== id));
    } else {
      setValue('assignedTo', [...current, id]);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // Calculate progress percentage
  const progress = kpi ? Math.round((kpi.currentValue / kpi.targetValue) * 100) : 0;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            KPI Title *
          </label>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="text"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.title ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                rows={3}
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.description ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="targetValue" className="block text-sm font-medium text-gray-700">
            Target Value *
          </label>
          <Controller
            name="targetValue"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="number"
                min="0"
                step="0.01"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.targetValue ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.targetValue && (
            <p className="mt-1 text-sm text-red-600">{errors.targetValue.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="currentValue" className="block text-sm font-medium text-gray-700">
            Current Value *
          </label>
          <Controller
            name="currentValue"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="number"
                min="0"
                step="0.01"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.currentValue ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.currentValue && (
            <p className="mt-1 text-sm text-red-600">{errors.currentValue.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="unit" className="block text-sm font-medium text-gray-700">
            Unit *
          </label>
          <Controller
            name="unit"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="text"
                placeholder="e.g., units, %, $, etc."
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.unit ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.unit && (
            <p className="mt-1 text-sm text-red-600">{errors.unit.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="weight" className="block text-sm font-medium text-gray-700">
            Weight (%)*
          </label>
          <Controller
            name="weight"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="number"
                min="0"
                max="100"
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.weight ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.weight && (
            <p className="mt-1 text-sm text-red-600">{errors.weight.message}</p>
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
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Assigned To *
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-40 overflow-y-auto p-2 border border-gray-300 rounded-md">
            {employees.map(emp => (
              <label key={emp.id} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={getValues('assignedTo').includes(emp.id)}
                  onChange={() => toggleAssignee(emp.id)}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">
                  {emp.firstName} {emp.lastName}
                </span>
              </label>
            ))}
          </div>
          {errors.assignedTo && (
            <p className="mt-1 text-sm text-red-600">{errors.assignedTo.message}</p>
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
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            )}
          />
          {errors.status && (
            <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
          )}
        </div>
      </div>

      {/* Progress Preview */}
      <div className="bg-blue-50 p-4 rounded-md">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-medium text-gray-900">Progress Preview</h3>
          <span className="text-sm font-medium text-gray-700">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className={`h-2.5 rounded-full ${
              progress >= 100 ? 'bg-green-600' : 
              progress >= 75 ? 'bg-blue-500' : 
              progress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
            }`} 
            style={{ width: `${progress}%` }}
          ></div>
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
          {kpi ? 'Update KPI' : 'Create KPI'}
        </button>
      </div>
    </form>
  );
};

export default KpiForm;