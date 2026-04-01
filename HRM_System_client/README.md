# HRM System Client

A comprehensive Human Resource Management (HRM) system with integrated KPI and OKR tracking capabilities. Built with React, TypeScript, and Tailwind CSS.

## Features

### Core HRM Modules
- **Dashboard**: Overview of key metrics and analytics
- **Employee Management**: Full CRUD operations for employee records
- **Department Management**: Organize employees by departments
- **Attendance Tracking**: Track employee attendance and hours
- **Leave Management**: Handle leave requests and approvals
- **Payroll Management**: Manage employee compensation

### Performance Tracking
- **KPI Tracking**: Monitor Key Performance Indicators
- **OKR Management**: Objectives and Key Results tracking
- **Workflow Management**: Business process workflows

### Technical Features
- Modern UI with blue/red gradient theme
- Responsive design with collapsible sidebar
- Data visualization with Recharts
- Form validation with React Hook Form
- Mock API implementation
- TypeScript type safety

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5175`.

## Project Structure

```
src/
├── app/                    # Application routing and main providers
├── components/             # Reusable UI components
├── modules/                # Feature modules
│   ├── dashboard/          # Dashboard module
│   ├── employees/          # Employee management
│   ├── departments/        # Department management
│   ├── attendance/         # Attendance tracking
│   ├── leave/              # Leave management
│   ├── payroll/            # Payroll management
│   ├── kpi/                # KPI tracking
│   ├── okr/                # OKR management
│   └── workflow/           # Workflow management
├── services/               # API clients and services
├── types/                  # Type definitions
└── utils/                  # Utility functions
```

## Technologies Used

- React 18
- TypeScript
- Tailwind CSS
- React Router v6
- Recharts
- React Hook Form
- Vite (bundler)

## Mock Data Initialization

The application uses mock data initialized in [src/utils/mockDataInitializer.ts](file://d:\HRM_System_app\HRM_System_client\src\utils\mockDataInitializer.ts) for demonstration purposes. In a production environment, this would connect to a real backend API.

## Contributing

Feel free to submit issues and enhancement requests.

## License

This project is licensed under the MIT License.
