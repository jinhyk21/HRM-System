import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../../components/common/ProtectedRoute';
import AuthGuard from '../../components/common/AuthGuard';
import AppLayout from '../../components/layout/AppLayout';
import LoginPage from '../../modules/auth/pages/LoginPage';
import DashboardPage from '../../modules/dashboard/DashboardPage';

// Employee modules
import EmployeesPage from '../../modules/employees/pages/EmployeesPage';
import EmployeeDetailPage from '../../modules/employees/pages/EmployeeDetailPage';
import EmployeeEditPage from '../../modules/employees/pages/EmployeeEditPage';
import EmployeeNewPage from '../../modules/employees/pages/EmployeeNewPage';

// Department modules
import DepartmentsPage from '../../modules/departments/pages/DepartmentsPage';
import DepartmentDetailPage from '../../modules/departments/pages/DepartmentDetailPage';
import DepartmentNewPage from '../../modules/departments/pages/DepartmentNewPage';
import DepartmentEditPage from '../../modules/departments/pages/DepartmentEditPage';

// Attendance modules
import AttendancePage from '../../modules/attendance/pages/AttendancePage';
import AttendanceNewPage from '../../modules/attendance/pages/AttendanceNewPage';
import AttendanceEditPage from '../../modules/attendance/pages/AttendanceEditPage';
import AttendanceCheckInPage from '../../modules/attendance/pages/AttendanceCheckInPage';

// Leave modules
import LeavePage from '../../modules/leave/pages/LeavePage';
import LeaveNewPage from '../../modules/leave/pages/LeaveNewPage';
import LeaveEditPage from '../../modules/leave/pages/LeaveEditPage';

// Payroll modules
import PayrollPage from '../../modules/payroll/pages/PayrollPage';
import PayrollNewPage from '../../modules/payroll/pages/PayrollNewPage';
import PayrollEditPage from '../../modules/payroll/pages/PayrollEditPage';

// KPI modules
import KpiPage from '../../modules/kpi/pages/KpiPage';
import KpiNewPage from '../../modules/kpi/pages/KpiNewPage';
import KpiEditPage from '../../modules/kpi/pages/KpiEditPage';

// OKR modules
import OkrPage from '../../modules/okr/pages/OkrPage';
import OkrNewPage from '../../modules/okr/pages/OkrNewPage';
import OkrEditPage from '../../modules/okr/pages/OkrEditPage';

// Workflow modules
import WorkflowPage from '../../modules/workflow/pages/WorkflowPage';
import WorkflowNewPage from '../../modules/workflow/pages/WorkflowNewPage';
import WorkflowEditPage from '../../modules/workflow/pages/WorkflowEditPage';

const AppProviders = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      
      {/* Home Route - Shows Landing Page for unauthenticated, redirects to dashboard for authenticated */}
      <Route 
        path="/" 
        element={
          <AuthGuard>
            <DashboardPage />
          </AuthGuard>
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <DashboardPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      
      {/* Protected Routes */}
      <Route 
        path="/employees" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <EmployeesPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/employees/new" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <EmployeeNewPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/employees/:id" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <EmployeeDetailPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/employees/:id/edit" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <EmployeeEditPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/departments" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <DepartmentsPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/departments/new" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <DepartmentNewPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/departments/:id" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <DepartmentDetailPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/departments/:id/edit" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <DepartmentEditPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/attendance" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <AttendanceCheckInPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/attendance/list" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <AttendancePage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/attendance/new" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <AttendanceNewPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/attendance/:id/edit" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <AttendanceEditPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/leave" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <LeavePage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/leave/new" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <LeaveNewPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/leave/:id/edit" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <LeaveEditPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/payroll" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <PayrollPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/payroll/new" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <PayrollNewPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/payroll/:id/edit" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <PayrollEditPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/kpi" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <KpiPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/kpi/new" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <KpiNewPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/kpi/:id/edit" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <KpiEditPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/okr" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <OkrPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/okr/new" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <OkrNewPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/okr/:id/edit" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <OkrEditPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/workflow" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <WorkflowPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/workflow/new" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <WorkflowNewPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/workflow/:id/edit" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <WorkflowEditPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
      
      {/* Catch all - redirect to login if not authenticated, home if authenticated */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppProviders;