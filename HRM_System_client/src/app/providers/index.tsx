import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import DashboardPage from '../../modules/dashboard/DashboardPage';

// Employee modules
import EmployeesPage from '../../modules/employees/pages/EmployeesPage';
import EmployeeDetailPage from '../../modules/employees/pages/EmployeeDetailPage';
import EmployeeEditPage from '../../modules/employees/pages/EmployeeEditPage';
import EmployeeNewPage from '../../modules/employees/pages/EmployeeNewPage';

// Department modules
import DepartmentsPage from '../../modules/departments/pages/DepartmentsPage';

// Placeholder components for other modules
const EmployeeDetailPagePlaceholder = () => <div>Employee Detail Page Coming Soon</div>;
const AttendancePage = () => <div>Attendance Module Coming Soon</div>;
const LeavePage = () => <div>Leave Module Coming Soon</div>;
const PayrollPage = () => <div>Payroll Module Coming Soon</div>;
const KpiPage = () => <div>KPI Module Coming Soon</div>;
const OkrPage = () => <div>OKR Module Coming Soon</div>;

const AppProviders = () => {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/employees/new" element={<EmployeeNewPage />} />
        <Route path="/employees/:id" element={<EmployeeDetailPage />} />
        <Route path="/employees/:id/edit" element={<EmployeeEditPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/departments/:id" element={<DepartmentDetailPage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/leave" element={<LeavePage />} />
        <Route path="/payroll" element={<PayrollPage />} />
        <Route path="/kpi" element={<KpiPage />} />
        <Route path="/okr" element={<OkrPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
};

export default AppProviders;