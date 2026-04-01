import { useState, useEffect } from 'react';
import {
  OFFICE_LOCATION,
  calculateDistance,
  isWithinAllowedDistance,
  getCurrentLocation,
} from '../../../constants/officeLocation';
import { attendanceApi, employeeApi } from '../../../services/apiClient';
import type { AttendanceLog, Employee } from '../../../types';

const AttendanceCheckInPage = () => {
  const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const [withinRange, setWithinRange] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [todayLog, setTodayLog] = useState<AttendanceLog | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Get current employee (from localStorage or first employee for demo)
  useEffect(() => {
    const loadCurrentEmployee = async () => {
      try {
        const employees = await employeeApi.getAll();
        // For demo purposes, we'll use the first employee
        // In a real app, you would get this from auth context
        const currentUserId = localStorage.getItem('currentUserId') || employees[0]?.id;
        const emp = employees.find((e: Employee) => e.id === currentUserId) || employees[0];
        setCurrentEmployee(emp || null);
      } catch (err) {
        console.error('Failed to load employee:', err);
        setError('Không thể tải thông tin nhân viên');
      } finally {
        setLoading(false);
      }
    };
    loadCurrentEmployee();
  }, []);

  // Get user location on mount
  useEffect(() => {
    const loadLocation = async () => {
      try {
        const pos = await getCurrentLocation();
        const { latitude, longitude } = pos.coords;
        setLocation({ latitude, longitude });

        const dist = calculateDistance(
          OFFICE_LOCATION.latitude,
          OFFICE_LOCATION.longitude,
          latitude,
          longitude
        );
        setDistanceKm(dist);
        setWithinRange(dist <= OFFICE_LOCATION.maxDistanceKm);
      } catch (err: any) {
        console.error('Location error:', err);
        setError(err.message || 'Không thể xác định vị trí của bạn');
        setWithinRange(false);
      }
    };
    loadLocation();
  }, []);

  // Reload attendance log when employee changes - use currentEmployee.id as dependency
  useEffect(() => {
    if (!currentEmployee) return;
    let cancelled = false;
    const loadTodayLog = async () => {
      try {
        const logs = await attendanceApi.getAll();
        const today = new Date().toISOString().split('T')[0];
        const todayLog = logs.find(
          (log: AttendanceLog) =>
            log.employeeId === currentEmployee.id && log.date?.includes(today)
        );
        if (!cancelled) {
          setTodayLog(todayLog || null);
        }
      } catch (err) {
        console.error('Failed to load today log:', err);
      }
    };
    loadTodayLog();
    return () => { cancelled = true; };
  }, [currentEmployee?.id]);

  const handleCheckIn = async () => {
    if (!currentEmployee || !location || !withinRange) return;

    setChecking(true);
    try {
      const now = new Date().toISOString();
      const today = new Date().toISOString().split('T')[0];

      if (todayLog && !todayLog.checkOut) {
        // Check out
        const hoursWorked = todayLog.checkIn
          ? (new Date(now).getTime() - new Date(todayLog.checkIn).getTime()) / (1000 * 60 * 60)
          : 0;

        await attendanceApi.update(todayLog.id, {
          checkOut: now,
          hoursWorked: Math.round(hoursWorked * 100) / 100,
        });

        // Update today's log directly instead of refetching
        setTodayLog({ ...todayLog, checkOut: now });
      } else {
        // Check in
        const hour = new Date().getHours();
        const status = hour >= 9 ? 'late' : 'present';

        await attendanceApi.create({
          employeeId: currentEmployee.id,
          checkIn: now,
          date: today,
          status,
          latitude: location.latitude,
          longitude: location.longitude,
          distanceKm: distanceKm ? Math.round(distanceKm * 100) / 100 : undefined,
        });

        // Create new log object for display
        setTodayLog({
          id: '',
          employeeId: currentEmployee.id,
          checkIn: now,
          date: today,
          status,
        } as AttendanceLog);
      }
    } catch (err) {
      console.error('Check-in/out error:', err);
      setError('Có lỗi xảy ra khi chấm công');
    } finally {
      setChecking(false);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const canCheckInOut = withinRange && currentEmployee;
  const isCheckedIn = todayLog && todayLog.checkIn;
  const isCheckedOut = todayLog && todayLog.checkOut;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="page-title">Chấm công hàng ngày</h1>
          <p className="page-subtitle">Nhấn nút bên dưới để chấm công vào/ra</p>
        </div>

        {/* Current time */}
        <div className="card mb-6 text-center">
          <div className="text-5xl font-mono font-bold text-gray-900 mb-2">
            {formatTime(currentTime)}
          </div>
          <div className="text-gray-500">{formatDate(currentTime)}</div>
        </div>

        {/* Employee info */}
        {currentEmployee && (
          <div className="card mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-800 font-bold text-xl">
                  {currentEmployee.fullName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <div className="font-semibold text-gray-900">{currentEmployee.fullName}</div>
                <div className="text-sm text-gray-500">{currentEmployee.employeeCode}</div>
              </div>
            </div>
          </div>
        )}

        {/* Location status */}
        <div className={`card mb-6 ${withinRange ? 'border-l-4 border-green-500' : 'border-l-4 border-red-500'}`}>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl">
              {withinRange ? 'check_circle' : 'cancel'}
            </span>
            <div>
              <div className="font-semibold text-gray-900">
                {withinRange ? 'Đang trong phạm vi cho phép' : 'Ngoài phạm vi cho phép'}
              </div>
              {distanceKm !== null && (
                <div className="text-sm text-gray-500">
                  Cách văn phòng: {distanceKm.toFixed(2)} km (Tối đa: {OFFICE_LOCATION.maxDistanceKm} km)
                </div>
              )}
              {location && (
                <div className="text-xs text-gray-400 mt-1">
                  Vĩ độ: {location.latitude.toFixed(6)}, Kinh độ: {location.longitude.toFixed(6)}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Today's attendance status */}
        {todayLog && (
          <div className="card mb-6">
            <h3 className="font-semibold mb-3">Trạng thái hôm nay</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-500">Check In</div>
                <div className="text-lg font-semibold">
                  {todayLog.checkIn ? new Date(todayLog.checkIn).toLocaleTimeString('vi-VN') : '---'}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Check Out</div>
                <div className="text-lg font-semibold">
                  {todayLog.checkOut ? new Date(todayLog.checkOut).toLocaleTimeString('vi-VN') : '---'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="card mb-6 border-l-4 border-red-500 bg-red-50">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-red-500">error</span>
              <div className="text-red-700">{error}</div>
            </div>
          </div>
        )}

        {/* Main check-in/out button */}
        <div className="text-center">
          <button
            onClick={handleCheckIn}
            disabled={!canCheckInOut || checking}
            tabIndex={0}
            className={`
              inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg
              text-sm font-medium cursor-pointer transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-offset-2
              ${
                canCheckInOut && !checking
                  ? isCheckedOut
                    ? 'bg-green-500 hover:bg-green-600 text-white focus:ring-green-500'
                    : isCheckedIn
                    ? 'bg-orange-500 hover:bg-orange-600 text-white focus:ring-orange-500'
                    : 'bg-blue-500 hover:bg-blue-600 text-white focus:ring-blue-500'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            {checking ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent" />
                <span>Đang xử lý...</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
                  <path d="M8 0.599609C3.91309 0.599609 0.599609 3.91309 0.599609 8C0.599609 9.13376 0.855461 10.2098 1.3125 11.1719L1.5918 11.7588L2.76562 11.2012L2.48633 10.6143C2.11034 9.82278 1.90039 8.93675 1.90039 8C1.90039 4.63106 4.63106 1.90039 8 1.90039C11.3689 1.90039 14.0996 4.63106 14.0996 8C14.0996 11.3689 11.3689 14.0996 8 14.0996C7.31041 14.0996 6.80528 14.0514 6.35742 13.9277C5.91623 13.8059 5.49768 13.6021 4.99707 13.2529C4.26492 12.7422 3.21611 12.5616 2.35156 13.1074L2.33789 13.1162L2.32422 13.126L1.58789 13.6436L2.01953 14.9297L3.0459 14.207C3.36351 14.0065 3.83838 14.0294 4.25293 14.3184C4.84547 14.7317 5.39743 15.011 6.01172 15.1807C6.61947 15.3485 7.25549 15.4004 8 15.4004C12.0869 15.4004 15.4004 12.0869 15.4004 8C15.4004 3.91309 12.0869 0.599609 8 0.599609ZM7.34473 4.93945V7.34961H4.93945V8.65039H7.34473V11.0605H8.64551V8.65039H11.0605V7.34961H8.64551V4.93945H7.34473Z" fill="currentColor"></path>
                </svg>
                <span>
                  {!withinRange
                    ? 'Ngoài phạm vi'
                    : !isCheckedIn
                    ? 'Chấm công vào'
                    : isCheckedOut
                    ? 'Đã xong'
                    : 'Chấm công ra'}
                </span>
              </>
            )}
          </button>

          {/* Status text below button */}
          <p className="mt-4 text-sm text-gray-500">
            {!withinRange
              ? 'Bạn cần ở trong phạm vi 2km từ văn phòng để chấm công'
              : !isCheckedIn
              ? 'Nhấn để chấm công vào làm việc hôm nay'
              : isCheckedOut
              ? 'Bạn đã chấm công ra. Chúc buổi tối vui vẻ!'
              : 'Nhấn để chấm công ra về'}
          </p>
        </div>

        {/* Office location info */}
        <div className="card mt-6">
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span className="material-symbols-outlined">location_on</span>
            <span>Vị trí văn phòng: {OFFICE_LOCATION.name}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceCheckInPage;