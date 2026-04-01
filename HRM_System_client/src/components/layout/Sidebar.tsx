import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  // Helper function to determine active link
  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const menuItems = [
    { path: '/', name: 'Dashboard', icon: 'dashboard' },
    { path: '/employees', name: 'Employees', icon: 'people' },
    { path: '/departments', name: 'Departments', icon: 'business' },
    { path: '/attendance', name: 'Chấm công', icon: 'login' },
    { path: '/attendance/list', name: 'Bảng chấm công', icon: 'calendar_clock' },
    { path: '/leave', name: 'Leave', icon: 'event_available' },
    { path: '/payroll', name: 'Payroll', icon: 'receipt_long' },
    { path: '/kpi', name: 'KPI', icon: 'trending_up' },
    { path: '/okr', name: 'OKR', icon: 'target' },
    { path: '/workflow', name: 'Workflow', icon: 'sync_alt' },
  ];

  return (
    <div 
      className={`bg-white border-r border-gray-200 transition-all duration-300 ease-in-out flex flex-col ${isOpen ? 'w-64' : 'w-[72px]'}`}
    >
      {/* Logo Section */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
        {isOpen ? (
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#1e40af] flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-base">group_work</span>
            </div>
            <span className="text-lg font-bold text-gray-900 tracking-tight">HRM System</span>
          </div>
        ) : (
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#1e40af] flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-white text-base">group_work</span>
          </div>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-3 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const active = isActive(item.path);
            return (
              <li key={item.path}>
                <Link 
                  to={item.path} 
                  className={`flex items-center rounded-lg transition-all duration-200 group relative ${
                    active 
                      ? 'bg-[#eff6ff] text-[#2563eb]' 
                      : 'text-gray-600 hover:bg-gray-100'
                  } ${isOpen ? 'px-3 py-2.5' : 'px-2 py-3 justify-center'}`}
                  title={!isOpen ? item.name : ''}
                >
                  <span className={`material-symbols-outlined transition-all duration-200 ${
                    active ? 'text-[#2563eb]' : 'text-gray-400 group-hover:text-gray-600'
                  }`} 
                    style={{ fontSize: '20px' }}
                  >
                    {item.icon}
                  </span>
                  {isOpen && (
                    <span className={`ml-3 text-sm font-medium ${active ? 'text-[#2563eb] font-semibold' : ''}`}>
                      {item.name}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Collapse Toggle Button */}
      <div className="p-3 border-t border-gray-100">
        <button 
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all duration-200"
          title={isOpen ? 'Collapse' : 'Expand'}
        >
          <span className="material-symbols-outlined transition-transform duration-300" style={{ fontSize: '20px', transform: isOpen ? 'rotate(0deg)' : 'rotate(180deg)' }}>
            chevron_left
          </span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
