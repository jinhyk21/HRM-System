// Office location GPS coordinates (Ho Chi Minh City, Vietnam - example)
// You can change these coordinates to match your actual office location
export const OFFICE_LOCATION = {
  latitude: 10.7769, // Ho Chi Minh City coordinates
  longitude: 106.7009,
  name: 'Office - Ho Chi Minh City',
  maxDistanceKm: 2, // Maximum allowed distance for clock in/out
};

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