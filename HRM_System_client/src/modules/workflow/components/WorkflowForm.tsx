import { useForm, Controller, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useEffect } from 'react';
import type { Workflow, Employee } from '../../../types';
import { employeeApi } from '../../../services/apiClient';

// Define validation schema
const workflowSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  processType: z.enum(['approval', 'notification', 'automation', 'task']),
  triggers: z.array(z.object({
    id: z.string().optional(),
    name: z.string().min(1, 'Trigger name is required'),
    condition: z.string().optional(),
  })),
  steps: z.array(z.object({
    id: z.string().optional(),
    name: z.string().min(1, 'Step name is required'),
    type: z.enum(['approval', 'notification', 'task', 'decision']),
    assignee: z.string().optional(),
    dueDate: z.string().optional(),
    required: z.boolean().default(true),
  })),
  status: z.enum(['active', 'draft', 'archived']),
});

type WorkflowFormData = z.infer<typeof workflowSchema>;

interface WorkflowFormProps {
  workflow?: Workflow;
  onSubmit: (data: WorkflowFormData) => void;
  onCancel: () => void;
}

const WorkflowForm = ({ workflow, onSubmit, onCancel }: WorkflowFormProps) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    getValues
  } = useForm<WorkflowFormData>({
    resolver: zodResolver(workflowSchema),
    defaultValues: {
      title: '',
      description: '',
      processType: 'approval',
      triggers: [{ name: '', condition: '' }],
      steps: [{ name: '', type: 'approval', assignee: '', dueDate: '', required: true }],
      status: 'active'
    }
  });

  // Use watch to monitor trigger and step arrays
  const triggers = useWatch({ control, name: 'triggers' });
  const steps = useWatch({ control, name: 'steps' });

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
    if (workflow) {
      reset({
        title: workflow.title,
        description: workflow.description,
        processType: workflow.processType,
        triggers: workflow.triggers,
        steps: workflow.steps,
        status: workflow.status
      });
    }
  }, [workflow, reset]);

  const addTrigger = () => {
    const current = getValues('triggers');
    setValue('triggers', [...current, { name: '', condition: '' }]);
  };

  const removeTrigger = (index: number) => {
    const current = getValues('triggers');
    setValue('triggers', current.filter((_, i) => i !== index));
  };

  const addStep = () => {
    const current = getValues('steps');
    setValue('steps', [...current, { name: '', type: 'approval', assignee: '', dueDate: '', required: true }]);
  };

  const removeStep = (index: number) => {
    const current = getValues('steps');
    setValue('steps', current.filter((_, i) => i !== index));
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
        <div className="md:col-span-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Workflow Title *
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
          <label htmlFor="processType" className="block text-sm font-medium text-gray-700">
            Process Type *
          </label>
          <Controller
            name="processType"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                className={`mt-1 block w-full px-3 py-2 border ${
                  errors.processType ? 'border-red-500' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
              >
                <option value="approval">Approval</option>
                <option value="notification">Notification</option>
                <option value="automation">Automation</option>
                <option value="task">Task</option>
              </select>
            )}
          />
          {errors.processType && (
            <p className="mt-1 text-sm text-red-600">{errors.processType.message}</p>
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
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            )}
          />
          {errors.status && (
            <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
          )}
        </div>
      </div>

      {/* Triggers Section */}
      <div className="bg-gray-50 p-4 rounded-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Triggers</h3>
          <button
            type="button"
            onClick={addTrigger}
            className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Add Trigger
          </button>
        </div>
        
        {triggers?.map((_, index) => (
          <div key={index} className="grid grid-cols-12 gap-4 mb-4 p-3 bg-white rounded-md border border-gray-200">
            <div className="col-span-5">
              <Controller
                name={`triggers.${index}.name` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    placeholder="Trigger name"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-5">
              <Controller
                name={`triggers.${index}.condition` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    placeholder="Condition"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => removeTrigger(index)}
                className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Steps Section */}
      <div className="bg-gray-50 p-4 rounded-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Steps</h3>
          <button
            type="button"
            onClick={addStep}
            className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Add Step
          </button>
        </div>
        
        {steps?.map((_, index) => (
          <div key={index} className="grid grid-cols-12 gap-4 mb-4 p-3 bg-white rounded-md border border-gray-200">
            <div className="col-span-12">
              <label className="block text-sm font-medium text-gray-700">Step {index + 1}</label>
            </div>
            
            <div className="col-span-4">
              <Controller
                name={`steps.${index}.name` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    placeholder="Step name"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-3">
              <Controller
                name={`steps.${index}.type` as const}
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="approval">Approval</option>
                    <option value="notification">Notification</option>
                    <option value="task">Task</option>
                    <option value="decision">Decision</option>
                  </select>
                )}
              />
            </div>
            
            <div className="col-span-3">
              <Controller
                name={`steps.${index}.assignee` as const}
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Assignee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.firstName} {emp.lastName}
                      </option>
                    ))}
                  </select>
                )}
              />
            </div>
            
            <div className="col-span-2">
              <Controller
                name={`steps.${index}.dueDate` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="date"
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              />
            </div>
            
            <div className="col-span-12 flex items-center">
              <Controller
                name={`steps.${index}.required` as const}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="checkbox"
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                )}
              />
              <label className="ml-2 block text-sm text-gray-700">Required</label>
            </div>
            
            <div className="col-span-12 flex justify-end">
              <button
                type="button"
                onClick={() => removeStep(index)}
                className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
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
          {workflow ? 'Update Workflow' : 'Create Workflow'}
        </button>
      </div>
    </form>
  );
};

export default WorkflowForm;