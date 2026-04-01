import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OkrForm from '../components/OkrForm';
import { okrApi, employeeApi } from '../../../services/apiClient';
import type { Okr } from '../../../types';

const OkrNewPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: any) => {
    setLoading(true);
    setError(null);
    
    try {
      // Calculate overall progress
      const overallProgress = data.keyResults && data.keyResults.length > 0 
        ? data.keyResults.reduce((sum: number, kr: any) => sum + kr.progress, 0) / data.keyResults.length
        : 0;
      
      // Transform form data to match API expectations
      const okrData: Omit<Okr, 'id'> = {
        title: data.title,
        description: data.description,
        objective: data.objective,
        keyResults: data.keyResults,
        ownerId: data.ownerId,
        assignedTo: data.assignedTo,
        startDate: data.startDate,
        endDate: data.endDate,
        status: data.status,
        progress: overallProgress,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      await okrApi.create(okrData);
      navigate('/okr');
    } catch (err) {
      console.error('Error creating OKR:', err);
      setError('Failed to create OKR. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/okr');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Add New OKR</h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Create a new Objective and Key Results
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
          
          <OkrForm 
            onSubmit={handleSubmit} 
            onCancel={handleCancel} 
          />
        </div>
      </div>
    </div>
  );
};

export default OkrNewPage;