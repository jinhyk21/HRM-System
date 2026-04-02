import { Link } from 'react-router-dom';

const LandingPage = () => {
  const features = [
    {
      icon: 'group',
      title: 'Employee Management',
      description: 'Comprehensive employee profiles with personal information, contracts, documents, work history, salary tracking, and performance evaluations.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: 'business',
      title: 'Department Organization',
      description: 'Flexible department and team management with hierarchical structure support, department heads, and employee assignments.',
      color: 'from-emerald-500 to-emerald-600',
    },
    {
      icon: 'fingerprint',
      title: 'Attendance Tracking',
      description: 'Automated check-in/check-out system with geolocation support, working hours configuration, and real-time attendance monitoring.',
      color: 'from-violet-500 to-violet-600',
    },
    {
      icon: 'event_busy',
      title: 'Leave Management',
      description: 'Streamlined leave request workflow with multiple leave types, approval processes, and leave balance tracking.',
      color: 'from-amber-500 to-amber-600',
    },
    {
      icon: 'payments',
      title: 'Payroll & Compensation',
      description: 'Automated payroll calculation with salary scales, allowances, deductions, tax computation, and payslip generation.',
      color: 'from-rose-500 to-rose-600',
    },
    {
      icon: 'emoji_events',
      title: 'KPI & OKR Evaluation',
      description: 'Performance management system with KPI targets, OKR framework, periodic reviews, and comprehensive analytics.',
      color: 'from-cyan-500 to-cyan-600',
    },
  ];

  const modules = [
    { name: 'Human Resources', icon: 'manage_accounts' },
    { name: 'Time & Attendance', icon: 'schedule' },
    { name: 'Leave & Benefits', icon: 'card_giftcard' },
    { name: 'Payroll', icon: 'account_balance_wallet' },
    { name: 'KPI Management', icon: 'assessment' },
    { name: 'OKR Framework', icon: 'flag' },
    { name: 'Workflow Automation', icon: 'account_tree' },
    { name: 'Reports & Analytics', icon: 'bar_chart' },
  ];

  const stats = [
    { value: '150+', label: 'Enterprise Features' },
    { value: '100%', label: 'Web-Based Solution' },
    { value: '24/7', label: 'System Availability' },
    { value: '∞', label: 'Scalability' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header / Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1e40af] flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-xl">badge</span>
              </div>
              <span className="text-xl font-bold text-gray-900">HRM System</span>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/login"
                className="px-5 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#1e40af] text-white font-medium rounded-lg hover:shadow-lg transition-all duration-200"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 opacity-70" />
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-blue-200 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-200 rounded-full blur-3xl opacity-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full text-blue-600 text-sm font-medium mb-6">
              <span className="material-symbols-outlined text-sm">verified</span>
              Enterprise HRM Solution
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 tracking-tight mb-6">
              Professional{' '}
              <span className="bg-gradient-to-r from-[#2563eb] to-[#1e40af] bg-clip-text text-transparent">
                Human Resource
              </span>{' '}
              Management
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              A comprehensive HRM platform with 150+ features covering employee management, attendance, 
              payroll, KPI/OKR evaluation, and workflow automation for modern enterprises.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/login"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#1e40af] text-white font-semibold rounded-xl hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 text-lg"
              >
                Start Free Trial
              </Link>
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-200 text-lg flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">play_circle</span>
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-[#2563eb] to-[#1e40af] bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Core Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage your organization's human resources efficiently
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`inline-flex h-14 w-14 rounded-xl bg-gradient-to-br ${feature.color} items-center justify-center mb-6 shadow-sm group-hover:shadow-md transition-shadow`}>
                  <span className="material-symbols-outlined text-white text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Overview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Integrated Modules</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Seamless integration across all HR functions for unified workforce management
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {modules.map((module, index) => (
              <div
                key={index}
                className="group flex flex-col items-center p-6 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-200"
              >
                <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <span className="material-symbols-outlined text-[#2563eb]">{module.icon}</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">{module.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our HRM System?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Built for enterprises of all sizes, our solution provides robust tools 
                to streamline HR operations, boost productivity, and drive organizational success.
              </p>
              <div className="space-y-6">
                {[
                  { icon: 'check_circle', title: 'Role-Based Access Control', desc: 'Admin, Manager, and Employee roles with appropriate permissions' },
                  { icon: 'check_circle', title: 'Workflow Automation', desc: 'Automated approval processes for leave, payroll, and other HR operations' },
                  { icon: 'check_circle', title: 'Real-Time Analytics', desc: 'Comprehensive dashboards and reports with key HR metrics' },
                  { icon: 'check_circle', title: 'Scalable Architecture', desc: 'Supports organizations from small teams to large enterprises' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#2563eb] mt-0.5 flex-shrink-0">{item.icon}</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#1e40af] p-1">
                <div className="w-full h-full rounded-xl bg-white flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#1e40af] flex items-center justify-center mx-auto mb-6">
                      <span className="material-symbols-outlined text-white text-5xl">dashboard</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Unified Dashboard</h3>
                    <p className="text-gray-600">Get a complete overview of your organization at a glance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Three Powerful User Roles</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tailored experiences for every level in your organization
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                role: 'Admin',
                icon: 'admin_panel_settings',
                color: 'from-red-500 to-red-600',
                description: 'Full system access with complete control over all HR functions, user management, and system configuration.',
                features: ['All system modules', 'User management', 'System settings', 'Reports & analytics', 'Data backup'],
              },
              {
                role: 'Manager',
                icon: 'supervisor_account',
                color: 'from-blue-500 to-blue-600',
                description: 'Department-level management with tools to oversee team members, approve requests, and monitor performance.',
                features: ['Team overview', 'Approve leave requests', 'Performance reviews', 'Department reports', 'Team scheduling'],
              },
              {
                role: 'Employee',
                icon: 'person',
                color: 'from-emerald-500 to-emerald-600',
                description: 'Self-service portal for managing personal information, requesting leave, viewing payslips, and tracking attendance.',
                features: ['Personal profile', 'Leave requests', 'Attendance history', 'Payslip viewing', 'Goal tracking'],
              },
            ].map((item, index) => (
              <div
                key={index}
                className="relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                <div className="p-8">
                  <div className={`inline-flex h-14 w-14 rounded-xl bg-gradient-to-br ${item.color} items-center justify-center mb-6`}>
                    <span className="material-symbols-outlined text-white text-2xl">{item.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.role}</h3>
                  <p className="text-gray-600 mb-6">{item.description}</p>
                  <ul className="space-y-3">
                    {item.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <span className="material-symbols-outlined text-[#2563eb] text-lg">check</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2563eb] to-[#1e40af]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white rounded-full blur-3xl opacity-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white rounded-full blur-3xl opacity-10" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your HR Operations?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of organizations that trust our HRM System to manage their most valuable asset - their people.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 bg-white text-[#2563eb] font-semibold rounded-xl hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 text-lg"
            >
              Get Started Now
            </Link>
            <button className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-semibold rounded-xl border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-200 text-lg">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1e40af] flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-xl">badge</span>
                </div>
                <span className="text-lg font-bold text-gray-900">HRM System</span>
              </div>
              <p className="text-sm text-gray-600">
                Professional Human Resource Management Solution for modern enterprises.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><span className="hover:text-gray-900 cursor-pointer">Features</span></li>
                <li><span className="hover:text-gray-900 cursor-pointer">Pricing</span></li>
                <li><span className="hover:text-gray-900 cursor-pointer">Integrations</span></li>
                <li><span className="hover:text-gray-900 cursor-pointer">Updates</span></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><span className="hover:text-gray-900 cursor-pointer">Documentation</span></li>
                <li><span className="hover:text-gray-900 cursor-pointer">Guides</span></li>
                <li><span className="hover:text-gray-900 cursor-pointer">Support</span></li>
                <li><span className="hover:text-gray-900 cursor-pointer">API</span></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><span className="hover:text-gray-900 cursor-pointer">About</span></li>
                <li><span className="hover:text-gray-900 cursor-pointer">Blog</span></li>
                <li><span className="hover:text-gray-900 cursor-pointer">Privacy</span></li>
                <li><span className="hover:text-gray-900 cursor-pointer">Terms</span></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              © 2026 HRM System. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-gray-400 hover:text-gray-600 cursor-pointer">language</span>
              <span className="material-symbols-outlined text-gray-400 hover:text-gray-600 cursor-pointer">mail</span>
              <span className="material-symbols-outlined text-gray-400 hover:text-gray-600 cursor-pointer">phone</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;