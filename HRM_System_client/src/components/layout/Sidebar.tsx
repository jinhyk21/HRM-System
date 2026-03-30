import { Link } from 'react-router-dom';
import { useState } from 'react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`bg-gray-800 text-white transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="p-4 border-b border-gray-700 flex items-center">
        {isOpen ? (
          <h1 className="text-xl font-bold">HRM System</h1>
        ) : (
          <div className="text-xl font-bold">HRM</div>
        )}
        <button 
          onClick={toggleSidebar}
          className="ml-auto p-1 rounded hover:bg-gray-700"
        >
          {isOpen ? '«' : '»'}
        </button>
      </div>
      <nav className="p-2">
        <ul>
          <li className="mb-1">
            <Link 
              to="/" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <span className="material-symbols-outlined mr-3">dashboard</span>
              {isOpen && <span>Dashboard</span>}
            </Link>
          </li>
          <li className="mb-1">
            <Link 
              to="/employees" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <span className="material-symbols-outlined mr-3">people</span>
              {isOpen && <span>Employees</span>}
            </Link>
          </li>
          <li className="mb-1">
            <Link 
              to="/departments" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <span className="material-symbols-outlined mr-3">business</span>
              {isOpen && <span>Departments</span>}
            </Link>
          </li>
          <li className="mb-1">
            <Link 
              to="/attendance" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <span className="material-symbols-outlined mr-3">calendar_clock</span>
              {isOpen && <span>Attendance</span>}
            </Link>
          </li>
          <li className="mb-1">
            <Link 
              to="/leave" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <span className="material-symbols-outlined mr-3">event_available</span>
              {isOpen && <span>Leave</span>}
            </Link>
          </li>
          <li className="mb-1">
            <Link 
              to="/payroll" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <span className="material-symbols-outlined mr-3">receipt_long</span>
              {isOpen && <span>Payroll</span>}
            </Link>
          </li>
          <li className="mb-1">
            <Link 
              to="/kpi" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <span className="material-symbols-outlined mr-3">trending_up</span>
              {isOpen && <span>KPI</span>}
            </Link>
          </li>
          <li className="mb-1">
            <Link 
              to="/okr" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <span className="material-symbols-outlined mr-3">target</span>
              {isOpen && <span>OKR</span>}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;