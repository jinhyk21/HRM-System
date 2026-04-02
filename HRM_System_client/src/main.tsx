import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Import mock data initializer - runs automatically
import './utils/mockDataInitializer'

// Office location constant for DevTools
const DEFAULT_OFFICE = { latitude: 21.0506, longitude: 105.8002, name: 'Chung cư Học viện Quốc phòng, Hà Nội', maxDistanceKm: 0.5 };

// Expose DevTools helpers
function getOfficeLocationInternal() {
  const stored = localStorage.getItem('office_location');
  if (stored) {
    try { return JSON.parse(stored); } catch { return { ...DEFAULT_OFFICE }; }
  }
  return { ...DEFAULT_OFFICE };
}

(window as any).setOfficeLocation = function(lat: number, lng: number, name?: string) {
  const location = { latitude: lat, longitude: lng, name: name || 'Custom Location', maxDistanceKm: 0.5 };
  localStorage.setItem('office_location', JSON.stringify(location));
  console.log(`%cOffice location set to: ${lat}, ${lng} (${name || 'Custom'})`, 'color: #2563eb; font-weight: bold;');
  window.dispatchEvent(new StorageEvent('storage', { key: 'office_location', newValue: JSON.stringify(location) }));
};

(window as any).getOfficeLocationInfo = getOfficeLocationInternal;

// Reset mock data
(window as any).resetMockData = function() {
  const keys = ['hrm_initialized', 'employees', 'departments', 'positions', 'attendanceLogs', 'leaveRequests', 'leaveTypes', 'payrolls', 'payrollCycles', 'kpis', 'okrs', 'workflows', 'shifts', 'contracts', 'tenants', 'users', 'roles'];
  keys.forEach(k => localStorage.removeItem(k));
  console.log('%cMock data reset! Reload page to reinitialize.', 'color: #ef4444; font-weight: bold;');
};

// Log on startup
console.log('%c[HRM DevTools]', 'color: #2563eb; font-weight: bold;')
console.log('  setOfficeLocation(lat, lng, name?)  - Change office GPS coordinates')
console.log('  getOfficeLocationInfo()             - Get current office location')
console.log('  resetMockData()                     - Reset and reinitialize mock data')
console.log('  Current office:', getOfficeLocationInternal())
console.log('  Example: setOfficeLocation(21.0506, 105.8002, "VP Học viện QP")')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)