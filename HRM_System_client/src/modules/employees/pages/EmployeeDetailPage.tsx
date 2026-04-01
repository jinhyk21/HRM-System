import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { employeeApi, departmentApi } from '../../../services/apiClient';
import type { Employee, Department } from '../../../types';

const EmployeeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [emp, allDepts] = await Promise.all([
          id ? employeeApi.getById(id) : Promise.resolve(null),
          departmentApi.getAll()
        ]);
        setEmployee(emp);
        setDepartments(allDepts);
      } catch (err) {
        console.error('Error fetching employee:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const getDepartmentName = (deptId?: string) => {
    const dept = departments.find(d => d.id === deptId);
    return dept ? dept.name : 'Not assigned';
  };

  const handleDelete = async () => {
    if (!id) return;
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await employeeApi.delete(id);
        navigate('/employees');
      } catch (err) {
        console.error('Error deleting employee:', err);
      }
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div></div>;
  }

  if (!employee) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6"><h3 className="text-lg leading-6 font-medium text-red-800">Employee Not Found</h3></div>
          <div className="px-4 py-5 sm:p-6">
            <button onClick={() => navigate('/employees')} className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">Back to Employees</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900">{employee.fullName}</h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">{employee.employeeCode} - {getDepartmentName(employee.departmentId)}</p>
            </div>
            <div className="flex space-x-3">
              <Link to={`/employees/${id}/edit`} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">Edit</Link>
              <button onClick={handleDelete} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          <div className="py-6 px-4 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="block text-sm font-medium text-gray-700">Full Name</p>
                <p className="mt-1 text-sm text-gray-900">{employee.fullName}</p>
              </div>
              <div>
                <p className="block text-sm font-medium text-gray-700">Email</p>
                <p className="mt-1 text-sm text-gray-900">{employee.email || 'N/A'}</p>
              </div>
              <div>
                <p className="block text-sm font-medium text-gray-700">Phone</p>
                <p className="mt-1 text-sm text-gray-900">{employee.phone || 'N/A'}</p>
              </div>
              <div>
                <p className="block text-sm font-medium text-gray-700">Date of Birth</p>
                <p className="mt-1 text-sm text-gray-900">{employee.dob ? new Date(employee.dob).toLocaleDateString() : 'N/A'}</p>
              </div>
              <div>
                <p className="block text-sm font-medium text-gray-700">Gender</p>
                <p className="mt-1 text-sm text-gray-900 capitalize">{employee.gender || 'N/A'}</p>
              </div>
              <div>
                <p className="block text-sm font-medium text-gray-700">Employment Status</p>
                <p className="mt-1"><span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${employee.employmentStatus === 'active' ? 'bg-green-100 text-green-800' : employee.employmentStatus === 'probation' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{employee.employmentStatus}</span></p>
              </div>
            </div>
          </div>
          {employee.address && (
            <div className="py-6 px-4 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">Address</h3>
              <div className="mt-1 text-sm text-gray-900">{employee.address}</div>
            </div>
          )}
          <div className="py-6 px-4 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">Employment Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="block text-sm font-medium text-gray-700">Department</p>
                <p className="mt-1 text-sm text-gray-900">{getDepartmentName(employee.departmentId)}</p>
              </div>
              <div>
                <p className="block text-sm font-medium text-gray-700">Hire Date</p>
                <p className="mt-1 text-sm text-gray-900">{employee.hireDate ? new Date(employee.hireDate).toLocaleDateString() : 'N/A'}</p>
              </div>
              <div>
                <p className="block text-sm font-medium text-gray-700">Employee Code</p>
                <p className="mt-1 text-sm text-gray-900">{employee.employeeCode}</p>
              </div>
            </div>
          </div>
          {employee.emergencyContact && (
            <div className="py-6 px-4 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">Emergency Contact</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="block text-sm font-medium text-gray-700">Name</p>
                  <p className="mt-1 text-sm text-gray-900">{employee.emergencyContact.name}</p>
                </div>
                <div>
                  <p className="block text-sm font-medium text-gray-700">Relationship</p>
                  <p className="mt-1 text-sm text-gray-900">{employee.emergencyContact.relationship}</p>
                </div>
                <div>
                  <p className="block text-sm font-medium text-gray-700">Phone</p>
                  <p className="mt-1 text-sm text-gray-900">{employee.emergencyContact.phone}</p>
                </div>
                <div>
                  <p className="block text-sm font-medium text-gray-700">Email</p>
                  <p className="mt-1 text-sm text-gray-900">{employee.emergencyContact.email || 'N/A'}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetailPage;