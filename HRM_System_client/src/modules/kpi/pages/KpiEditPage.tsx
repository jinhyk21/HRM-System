import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import KpiForm from '../components/KpiForm';
import { kpiApi, employeeApi } from '../../../services/apiClient';
import type { Kpi, Employee } from '../../../types';

const KpiEditPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [kpi, setKpi] = useState<Kpi | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (id) {
          const data = await kpiApi.getById(id);
          if (data) {
            setKpi(data);
          } else {
            setError('KPI not found');
          }
          
          // Load employees for assignment
          const emps = await employeeApi.getAll();
          setEmployees(emps);
        }
      } catch (err) {
        console.error('Error fetching KPI:', err);
        setError('Failed to load KPI data');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  const handleSubmit = async (formData: any) => {
    if (!id) return;
    
    try {
      // Calculate progress percentage
      const progress = Math.round((formData.currentValue / formData.targetValue) * 100);
      
      // Transform form data to match API expectations
      const kpiData: Partial<Kpi> = {
        title: formData.title,
        description: formData.description,
        targetValue: formData.targetValue,
        currentValue: formData.currentValue,
        unit: formData.unit,
        weight: formData.weight,
        categoryId: formData.categoryId,
        assignedTo: formData.assignedTo,
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: formData.status,
        progress,
        updatedAt: new Date().toISOString()
      };
      
      await kpiApi.update(id, kpiData);
      navigate(`/kpi`);
    } catch (err) {
      console.error('Error updating KPI:', err);
      setError('Failed to update KPI. Please try again.');
    }
  };

  const handleCancel = () => {
    navigate(`/kpi`);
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
              onClick={() => navigate('/kpi')}
              className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back to KPIs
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
          <h3 className="text-lg leading-6 font-medium text-gray-900">Edit KPI</h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Update the Key Performance Indicator: {kpi?.title}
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
          
          {kpi && (
            <KpiForm 
              kpi={kpi} 
              onSubmit={handleSubmit} 
              onCancel={handleCancel} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default KpiEditPage;