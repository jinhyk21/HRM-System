// Office location GPS coordinates - Chung cư Học viện Quốc phòng, Hà Nội
// Default coordinates can be overridden via localStorage
const DEFAULT_OFFICE = {
  latitude: 21.0506, // Học viện Quốc phòng, Hà Nội
  longitude: 105.8002,
  name: 'Chung cư Học viện Quốc phòng, Hà Nội',
  maxDistanceKm: 0.5,
};

function getOfficeLocation() {
  const stored = localStorage.getItem('office_location');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return DEFAULT_OFFICE;
    }
  }
  return DEFAULT_OFFICE;
}

export const OFFICE_LOCATION = getOfficeLocation();

// Set custom office location from DevTools
// Usage in browser console: window.setOfficeLocation(21.0506, 105.8002)
export function setOfficeLocation(lat: number, lng: number, name?: string) {
  const location = { latitude: lat, longitude: lng, name: name || 'Custom Location', maxDistanceKm: DEFAULT_OFFICE.maxDistanceKm };
  localStorage.setItem('office_location', JSON.stringify(location));
  // Update the exported reference
  Object.assign(OFFICE_LOCATION, location);
  console.log(`Office location set to: ${lat}, ${lng}`);
}

// Get office location from localStorage
export function getOfficeLocationInfo(): string {
  const stored = localStorage.getItem('office_location');
  if (stored) {
    try {
      const loc = JSON.parse(stored);
      return `Custom: ${loc.latitude}, ${loc.longitude} (${loc.name || 'unnamed'})`;
    } catch {}
  }
  return `Default: ${OFFICE_LOCATION.latitude}, ${OFFICE_LOCATION.longitude} (${OFFICE_LOCATION.name})`;
}

// Haversine formula to calculate distance between two GPS coordinates
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

// Check if user is within allowed distance from office
export function isWithinAllowedDistance(
  userLat: number,
  userLon: number,
  maxDistanceKm: number = OFFICE_LOCATION.maxDistanceKm
): boolean {
  const distance = calculateDistance(
    OFFICE_LOCATION.latitude,
    OFFICE_LOCATION.longitude,
    userLat,
    userLon
  );
  return distance <= maxDistanceKm;
}

// Allow DevTools to override coordinates for testing
function enableDevToolsTesting(): void {
  // Check for test coordinates override
  window.addEventListener('storage', (e) => {
    if (e.key === 'office_location' && e.newValue) {
      try {
        const newLoc = JSON.parse(e.newValue);
        Object.assign(OFFICE_LOCATION, newLoc);
      } catch {}
    }
  });
}

enableDevToolsTesting();

// Get user's current GPS location
export function getCurrentLocation(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    });
  });
}