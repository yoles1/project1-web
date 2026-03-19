/** Maps a lat/lng coordinate to an AgeLink region string. */
export function coordsToRegion(lat: number, lng: number): string {
  if (lat > 32.6 && lng < 35.2) return 'Haifa';
  if (lat > 32.4)               return 'Northern District';
  if (lat > 31.5 && lng < 35.1) return 'Tel Aviv';
  return 'Tel Aviv'; // default
}

export function getBrowserLocation(): Promise<GeolocationCoordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => resolve(pos.coords),
      err => reject(err),
      { timeout: 8000 }
    );
  });
}
