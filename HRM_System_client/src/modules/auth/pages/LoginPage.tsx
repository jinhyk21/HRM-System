import { Link } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import useAuthStore from '../../../app/store';
import { useEffect } from 'react';

const LoginPage = () => {
  const { login, isAuthenticated, checkAuthStatus } = useAuthStore();

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  if (isAuthenticated) {
    window.location.href = '/';
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
        <div>
          <div className="mx-auto h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="material-symbols-outlined text-blue-600 text-3xl">badge</span>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to HRM System
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Enter your credentials to access the system
          </p>
          <p className="mt-2 text-center text-xs text-gray-500">
            Demo accounts: admin/manager/employee with password "password"
          </p>
        </div>
        <LoginForm onLogin={login} isLoading={false} />
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Try: admin/manager/employee with password "password"</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;