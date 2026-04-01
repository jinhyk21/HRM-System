import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useEffect } from 'react';
import type { Okr, Employee, KeyResult } from '../../../types';
import { employeeApi } from '../../../services/apiClient';

// Define validation schema
const okrSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  objective: z.string().min(1, 'Objective is required'),
  keyResults: z.array(
    z.object({
      id: z.string().optional(),
      title: z.string().min(1, 'Key result title is required'),
      description: z.string().optional(),
      targetValue: z.number().min(0, 'Target value must be non-negative'),
      currentValue: z.number().min(0, 'Current value must be non-negative'),
      unit: z.string().min(1, 'Unit is required'),
      weight: z.number().min(0).max(100, 'Weight must be between 0 and 100'),
      progress: z.number().min(0).max(100, 'Progress must be between 0 and 100'),
    })
  ),
  ownerId: z.string().min(1, 'Owner is required'),
  assignedTo: z.array(z.string()),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  status: z.enum(['active', 'completed', 'archived']),
});

type OkrFormData = z.infer<typeof okrSchema>;

interface OkrFormProps {
  okr?: Okr;
  onSubmit: (data: OkrFormData) => void;
  onCancel: () => void;
}

const OkrForm = ({ okr, onSubmit, onCancel }: OkrFormProps) => {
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
  } = useForm<OkrFormData>({
    resolver: zodResolver(okrSchema),
    defaultValues: {
      title: '',
      description: '',
      objective: '',
      keyResults: [{ title: '', description: '', targetValue: 0, currentValue: 0, unit: 'units', weight: 100, progress: 0 }],
      ownerId: '',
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
    if (okr) {
      reset({
        title: okr.title,
        description: okr.description,
        objective: okr.objective,
        keyResults: okr.keyResults,
        ownerId: okr.ownerId,
        assignedTo: okr.assignedTo,
        startDate: okr.startDate.split('T')[0],
        endDate: okr.endDate.split('T')[0],
        status: okr.status
      });
    }
  }, [okr, reset]);

  const addKeyResult = () => {
    const current = getValues('keyResults');
    setValue('keyResults', [
      ...current,
      { title: '', description: '', targetValue: 0, currentValue: 0, unit: 'units', weight: 100, progress: 0 }
    ]);
  };

  const removeKeyResult = (index: number) => {
    const current = getValues('keyResults');
    setValue('keyResults', current.filter((_, i) => i !== index));
  };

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

  // Calculate overall progress
  const keyResults = watch('keyResults');
  const overallProgress = keyResults && keyResults.length > 0 
    ? keyResults.reduce((sum, kr) => sum + kr.progress, 0) / keyResults.length
    : 0;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            OKR Title *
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
          <label htmlFor="objective" className="block text-sm font-medium text-gray-700">
            Objective *
          </label>
          <Controller
            name="objective"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                rows={2}
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.objective ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              />
            )}
          />
          {errors.objective && (
            <p className="mt-1 text-sm text-red-600">{errors.objective.message}</p>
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
          <label htmlFor="ownerId" className="block text-sm font-medium text-gray-700">
            Owner *
          </label>
          <Controller
            name="ownerId"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.ownerId ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              >
                <option value="">Select Owner</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.firstName} {emp.lastName}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.ownerId && (
            <p className="mt-1 text-sm text-red-600">{errors.ownerId.message}</p>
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

      {/* Assigned To Section */}
      <div className="bg-gray-50 p-4 rounded-md">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-medium text-gray-900">Assigned To</h3>
        </div>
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
      </div>

      {/* Key Results Section */}
      <div className="bg-gray-50 p-4 rounded-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Key Results</h3>
          <button
            type="button"
            onClick={addKeyResult}
            className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Add Key Result
          </button>
        </div>
        
        {watch('keyResults')?.map((_, index) => (
          <div key={index} className="grid grid-cols-12 gap-4 mb-4 p-3 bg-white rounded-md border border-gray-200">
            <div className="col-span-12">
              <label className="block text-sm font-medium text-gray-700">Key Result {index + 1}</label>
            </div>
            
            <div className="col-span-12">
              <Controller
                name={`keyResults.${index}.title` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    placeholder="Key result title"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-12">
              <Controller
                name={`keyResults.${index}.description` as const}
                control={control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    placeholder="Description"
                    rows={2}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-4">
              <Controller
                name={`keyResults.${index}.targetValue` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Target value"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-4">
              <Controller
                name={`keyResults.${index}.currentValue` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Current value"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-4">
              <Controller
                name={`keyResults.${index}.unit` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    placeholder="Unit (e.g., %, $, etc.)"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-6">
              <Controller
                name={`keyResults.${index}.weight` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="number"
                    min="0"
                    max="100"
                    placeholder="Weight (%)"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-6">
              <Controller
                name={`keyResults.${index}.progress` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="number"
                    min="0"
                    max="100"
                    placeholder="Progress (%)"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-12 flex justify-end">
              <button
                type="button"
                onClick={() => removeKeyResult(index)}
                className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Preview */}
      <div className="bg-blue-50 p-4 rounded-md">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-medium text-gray-900">Overall Progress</h3>
          <span className="text-sm font-medium text-gray-700">{overallProgress.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className={`h-2.5 rounded-full ${
              overallProgress >= 100 ? 'bg-green-600' : 
              overallProgress >= 75 ? 'bg-blue-500' : 
              overallProgress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
            }`} 
            style={{ width: `${overallProgress}%` }}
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
          {okr ? 'Update OKR' : 'Create OKR'}
        </button>
      </div>
    </form>
  );
};

export default OkrForm;