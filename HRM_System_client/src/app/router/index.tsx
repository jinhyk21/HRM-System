import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../../components/common/ProtectedRoute';
import AppLayout from '../../components/layout/AppLayout';
import LoginPage from '../../modules/auth/pages/LoginPage';
import EmployeeDetailPage from '../../modules/employees/pages/EmployeeDetailPage';
import EmployeesPage from '../../modules/employees/pages/EmployeesPage';
import EmployeeNewPage from '../../modules/employees/pages/EmployeeNewPage';
import DepartmentDetailPage from '../../modules/departments/pages/DepartmentDetailPage';
import DepartmentsPage from '../../modules/departments/pages/DepartmentsPage';
import DepartmentNewPage from '../../modules/departments/pages/DepartmentNewPage';
import AttendanceCheckInPage from '../../modules/attendance/pages/AttendanceCheckInPage';
import AttendancePage from '../../modules/attendance/pages/AttendancePage';
import LeavePage from '../../modules/leave/pages/LeavePage';
import LeaveNewPage from '../../modules/leave/pages/LeaveNewPage';
import PayrollPage from '../../modules/payroll/pages/PayrollPage';
import KpiPage from '../../modules/kpi/pages/KpiPage';
import OkrPage from '../../modules/okr/pages/OkrPage';
import WorkflowPage from '../../modules/workflow/pages/WorkflowPage';

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        } 
      />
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
        path="/attendance/checkin" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <AttendanceCheckInPage />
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
        path="/workflow" 
        element={
          <ProtectedRoute>
            <AppLayout>
              <WorkflowPage />
            </AppLayout>
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
};

export default AppRouter;
