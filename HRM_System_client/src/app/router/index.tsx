import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../../components/common/ProtectedRoute';
import AppLayout from '../providers';
import LoginPage from '../../modules/auth/pages/LoginPage';
import EmployeeDetailPage from '../../modules/employee/pages/EmployeeDetailPage';
import DepartmentDetailPage from '../../modules/department/pages/DepartmentDetailPage';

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
        path="/employees/*" 
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        } 
      >
        <Route path=":id" element={<EmployeeDetailPage />} />
      </Route>
      <Route 
        path="/departments/*" 
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        } 
      >
        <Route path=":id" element={<DepartmentDetailPage />} />
      </Route>
      <Route 
        path="/attendance/*" 
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/leave/*" 
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/payroll/*" 
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/kpi/*" 
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/okr/*" 
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
};

export default AppRouter;