import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { kpiApi, employeeApi } from '../../../services/apiClient';
import type { Kpi, Employee } from '../../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const KpiPage = () => {
  const [kpis, setKpis] = useState<Kpi[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [kpisData, employeesData] = await Promise.all([
          kpiApi.getAll(),
          employeeApi.getAll()
        ]);
        setKpis(kpisData);
        setEmployees(employeesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getEmployeeNames = (employeeIds: string[]) => {
    return employeeIds
      .map(id => {
        const emp = employees.find(e => e.id === id);
        return emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown';
      })
      .join(', ');
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this KPI?')) {
      try {
        await kpiApi.delete(id);
        // Refresh the list
        const updatedKpis = await kpiApi.getAll();
        setKpis(updatedKpis);
      } catch (error) {
        console.error('Error deleting KPI:', error);
      }
    }
  };

  const filteredKpis = statusFilter === 'all' 
    ? kpis 
    : kpis.filter(k => k.status === statusFilter);

  // Prepare data for the chart
  const chartData = filteredKpis.map(kpi => ({
    name: kpi.title,
    progress: kpi.progress,
    target: kpi.targetValue,
    current: kpi.currentValue
  }));

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Key Performance Indicators (KPIs)</h1>
          <Link
            to="/kpi/new"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Add KPI
          </Link>
        </div>

        <div className="mt-4 mb-6">
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        {/* KPI Overview Chart */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-lg font-medium text-gray-900 mb-4">KPI Progress Overview</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 60,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, 'Progress']} />
                <Bar dataKey="progress">
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.progress >= 100 ? '#10B981' : entry.progress >= 75 ? '#3B82F6' : '#EF4444'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* KPI List Table */}
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    KPI Title
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Assigned To
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Target
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Current
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Progress
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredKpis.map((kpi) => (
                  <tr key={kpi.id} className="hover:bg-blue-50 transition-all duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{kpi.title}</div>
                      <div className="text-sm text-gray-500">{kpi.description}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {getEmployeeNames(kpi.assignedTo)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {kpi.unit ? `${kpi.targetValue} ${kpi.unit}` : kpi.targetValue}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {kpi.unit ? `${kpi.currentValue} ${kpi.unit}` : kpi.currentValue}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2.5 mr-2">
                          <div 
                            className={`h-2.5 rounded-full ${
                              kpi.progress >= 100 ? 'bg-green-600' : 
                              kpi.progress >= 75 ? 'bg-blue-500' : 'bg-red-500'
                            }`} 
                            style={{ width: `${kpi.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-700">{kpi.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${getStatusColor(kpi.status)}`}
                      >
                        {kpi.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-3">
                        <Link 
                          to={`/kpi/${kpi.id}/edit`} 
                          className="text-blue-600 hover:text-blue-900"
                        >
                          Edit
                        </Link>
                        <button 
                          onClick={() => handleDelete(kpi.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredKpis.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No KPIs found</p>
          </div>
        )}
      </div>
    </div>
  );
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-blue-100 text-blue-800';
    case 'completed':
      return 'bg-green-100 text-green-800';
    case 'archived':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default KpiPage;