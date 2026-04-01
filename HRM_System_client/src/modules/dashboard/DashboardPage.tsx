import { useState, useEffect } from 'react';
import { 
  employeeApi, 
  departmentApi, 
  attendanceApi, 
  leaveApi, 
  kpiApi, 
  okrApi 
} from '../../services/apiClient';
import type { 
  Employee, 
  Department, 
  AttendanceLog, 
  LeaveRequest, 
  Kpi, 
  Okr 
} from '../../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const COLORS = ['#3b82f6', '#06b6d4', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899'];

const DashboardPage = () => {
  const [stats, setStats] = useState({
    employees: 0,
    departments: 0,
    attendanceToday: 0,
    pendingLeaves: 0,
    activeKpis: 0,
    activeOkrs: 0
  });
  
  const [loading, setLoading] = useState(true);
  const [attendanceTrend, setAttendanceTrend] = useState<any[]>([]);
  const [deptDistribution, setDeptDistribution] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          employees,
          departments,
          attendanceLogs,
          leaveRequests,
          kpis,
          okrs
        ] = await Promise.all([
          employeeApi.getAll(),
          departmentApi.getAll(),
          attendanceApi.getAll(),
          leaveApi.getAll(),
          kpiApi.getAll(),
          okrApi.getAll()
        ]);

        // Calculate stats
        const today = new Date().toISOString().split('T')[0];
        const attendanceToday = attendanceLogs.filter(
          (log: AttendanceLog) => log.date?.includes(today)
        ).length;
        
        const pendingLeaves = leaveRequests.filter(
          (req: LeaveRequest) => req.status === 'pending'
        ).length;

        const activeKpis = kpis.filter(
          (k: Kpi) => k.status === 'active'
        ).length;

        const activeOkrs = okrs.filter(
          (o: Okr) => o.status === 'active'
        ).length;

        setStats({
          employees: employees.length,
          departments: departments.length,
          attendanceToday,
          pendingLeaves,
          activeKpis,
          activeOkrs
        });

        // Generate attendance trend data (last 7 days)
        const trendData = [];
        for (let i = 6; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];
          
          const dayAttendance = attendanceLogs.filter(
            (log: AttendanceLog) => log.date?.includes(dateStr)
          ).length;
          
          trendData.push({
            name: date.toLocaleDateString('en-US', { weekday: 'short' }),
            present: dayAttendance
          });
        }
        setAttendanceTrend(trendData);

        // Department distribution
        const deptMap: Record<string, number> = {};
        employees.forEach((emp: Employee) => {
          const dept = departments.find((d: Department) => d.id === emp.departmentId);
          if (dept) {
            deptMap[dept.name] = (deptMap[dept.name] || 0) + 1;
          }
        });

        const distribution = Object.entries(deptMap).map(([name, value]) => ({
          name,
          value
        }));
        setDeptDistribution(distribution);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    { 
      title: 'Total Employees', 
      value: stats.employees, 
      gradient: 'from-[#3b82f6] to-[#2563eb]', 
      icon: 'groups',
      bgColor: 'bg-[#eff6ff]' 
    },
    { 
      title: 'Departments', 
      value: stats.departments, 
      gradient: 'from-[#06b6d4] to-[#0891b2]', 
      icon: 'business',
      bgColor: 'bg-[#ecfeff]' 
    },
    { 
      title: 'Present Today', 
      value: stats.attendanceToday, 
      gradient: 'from-[#22c55e] to-[#16a34a]', 
      icon: 'check_circle',
      bgColor: 'bg-[#f0fdf4]' 
    },
    { 
      title: 'Pending Leaves', 
      value: stats.pendingLeaves, 
      gradient: 'from-[#f59e0b] to-[#d97706]', 
      icon: 'pending',
      bgColor: 'bg-[#fffbeb]' 
    },
    { 
      title: 'Active KPIs', 
      value: stats.activeKpis, 
      gradient: 'from-[#8b5cf6] to-[#7c3aed]', 
      icon: 'bar_chart',
      bgColor: 'bg-[#f5f3ff]' 
    },
    { 
      title: 'Active OKRs', 
      value: stats.activeOkrs, 
      gradient: 'from-[#ec4899] to-[#db2777]', 
      icon: 'target',
      bgColor: 'bg-[#fdf2f8]' 
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center">
          <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-solid border-[#2563eb] border-r-transparent" />
          <p className="mt-4 text-gray-500 text-sm">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1 text-sm">Overview of your HRM + KPI/OKR management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((stat, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl border border-gray-200 p-5 transition-all duration-200 hover:shadow-lg hover:border-gray-300 group"
          >
            <div className="flex flex-col gap-4">
              {/* Icon */}
              <div className={`${stat.bgColor} w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                <div className={`bg-gradient-to-br ${stat.gradient} rounded-lg p-2`}>
                  <span className="material-symbols-outlined text-white text-lg">{stat.icon}</span>
                </div>
              </div>
              
              {/* Stats */}
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trend Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Attendance Trend</h2>
              <p className="text-xs text-gray-500 mt-0.5">Last 7 days</p>
            </div>
            <span className="material-symbols-outlined text-gray-400">bar_chart_4_bars</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={attendanceTrend}
                margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    fontSize: '12px'
                  }}
                />
                <Bar 
                  dataKey="present" 
                  fill="#3b82f6" 
                  name="Present" 
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Department Distribution</h2>
              <p className="text-xs text-gray-500 mt-0.5">Employees by department</p>
            </div>
            <span className="material-symbols-outlined text-gray-400">donut_large</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deptDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {deptDistribution.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-4 justify-center">
            {deptDistribution.map((entry, index) => (
              <div key={index} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="text-xs text-gray-600">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-semibold text-gray-900">Recent Activities</h2>
            <a href="#" className="text-sm text-[#2563eb] hover:text-[#1e40af] font-medium">View All</a>
          </div>
          <div className="space-y-1 -mx-6 px-6">
            <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-[#eff6ff] flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#2563eb] text-xl">person_add</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">New employee onboarded</p>
                <p className="text-xs text-gray-500 mt-0.5">John Doe joined the Engineering department</p>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0">2h ago</span>
            </div>
            
            <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-[#f0fdf4] flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#22c55e] text-xl">check_circle</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">Leave request approved</p>
                <p className="text-xs text-gray-500 mt-0.5">Sarah Johnson's vacation approved for May 15-20</p>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0">5h ago</span>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-[#fffbeb] flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#f59e0b] text-xl">pending</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">Pending approval</p>
                <p className="text-xs text-gray-500 mt-0.5">3 leave requests waiting for approval</p>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0">1d ago</span>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-[#f5f3ff] flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#8b5cf6] text-xl">emoji_events</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">KPI target reached</p>
                <p className="text-xs text-gray-500 mt-0.5">Sales team achieved 98% of quarterly target</p>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0">2d ago</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
          <h2 className="text-base font-semibold text-gray-900 mb-6">Quick Actions</h2>
          <div className="space-y-2">
            <a 
              href="/employees/new" 
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#eff6ff] flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#2563eb] text-xl">person_add</span>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-[#2563eb]">Add Employee</span>
              <span className="material-symbols-outlined text-gray-300 ml-auto text-lg">arrow_forward</span>
            </a>
            
            <a 
              href="/attendance/new" 
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#f0fdf4] flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#22c55e] text-xl">login</span>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-[#22c55e]">Check In</span>
              <span className="material-symbols-outlined text-gray-300 ml-auto text-lg">arrow_forward</span>
            </a>

            <a 
              href="/leave/new" 
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#fffbeb] flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#f59e0b] text-xl">event_busy</span>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-[#f59e0b]">Request Leave</span>
              <span className="material-symbols-outlined text-gray-300 ml-auto text-lg">arrow_forward</span>
            </a>

            <a 
              href="/kpi/new" 
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#f5f3ff] flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#8b5cf6] text-xl">add_task</span>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-[#8b5cf6]">Create KPI</span>
              <span className="material-symbols-outlined text-gray-300 ml-auto text-lg">arrow_forward</span>
            </a>

            <a 
              href="/okr/new" 
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#fdf2f8] flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#ec4899] text-xl">flag</span>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-[#ec4899]">Set OKR</span>
              <span className="material-symbols-outlined text-gray-300 ml-auto text-lg">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;