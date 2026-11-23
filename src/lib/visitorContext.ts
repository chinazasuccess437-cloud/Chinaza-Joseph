export type TimeBasedGreeting = 'Good morning' | 'Good afternoon' | 'Good evening';

export interface ApproximateGeoLocation {
  latitude: number;
  longitude: number;
  regionLabel: string;
}

export interface VisitorLocationContext {
  greeting: TimeBasedGreeting;
  localTime: string;
  timeZone: string;
  city: string;
  region: string;
  locationLabel: string;
  geoSource: 'geolocation' | 'timezone';
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

function sanitizeRegionText(value: string): string {
  return value.replace(/nigeria/gi, '').replace(/\s+/g, ' ').trim();
}

/**
 * Computes "Good morning" / "Good afternoon" / "Good evening" from the user's local clock.
 */
export function getTimeBasedGreeting(date: Date = new Date()): TimeBasedGreeting {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getTimezoneDetails(): { timeZone: string; city: string; continent: string } {
  let timeZone = 'UTC';
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    timeZone = 'UTC';
  }

  const segments = timeZone.split('/');
  const continent = sanitizeRegionText((segments[0] || '').replace(/_/g, ' '));
  const city = sanitizeRegionText((segments[segments.length - 1] || '').replace(/_/g, ' '));
  return { timeZone, city, continent };
}

function inferBroadRegionFromCoords(latitude: number, longitude: number): string {
  if (latitude >= 35 && longitude >= -12 && longitude <= 45) return 'Europe';
  if (latitude >= 15 && latitude < 72 && longitude >= -170 && longitude <= -50) {
    return 'North America';
  }
  if (latitude >= -56 && latitude < 15 && longitude >= -82 && longitude <= -34) {
    return 'South America';
  }
  if (latitude >= -35 && latitude < 37 && longitude >= -20 && longitude <= 52) {
    return longitude < 16 && latitude >= 3 && latitude <= 16 ? 'West Africa' : 'Africa';
  }
  if (latitude >= -48 && latitude < -10 && longitude >= 110 && longitude <= 180) {
    return 'Oceania';
  }
  if (latitude >= 5 && latitude <= 60 && longitude > 52 && longitude <= 150) {
    return 'Asia';
  }
  return '';
}

/**
 * Builds the visitor's local time greeting and approximate regional context.
 */
export function detectVisitorTimeAndLocation(
  geo?: ApproximateGeoLocation | null,
  now: Date = new Date()
): VisitorLocationContext {
  const greeting = getTimeBasedGreeting(now);
  const localTime = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const { timeZone, city, continent } = getTimezoneDetails();

  const region = geo?.regionLabel
    ? sanitizeRegionText(geo.regionLabel)
    : continent || city || 'your area';

  const locationLabel = sanitizeRegionText(
    city && region && !region.toLowerCase().includes(city.toLowerCase())
      ? `${city}, ${region}`
      : city || region || timeZone
  );

  return {
    greeting,
    localTime,
    timeZone,
    city,
    region,
    locationLabel,
    geoSource: geo ? 'geolocation' : 'timezone',
    ...(geo
      ? {
          coordinates: {
            latitude: Number(geo.latitude.toFixed(2)),
            longitude: Number(geo.longitude.toFixed(2)),
          },
        }
      : {}),
  };
}

/**
 * Uses the browser's Geolocation API to detect approximate coordinates and region
 * without blocking or throwing when permission is unavailable or declined.
 */
export function detectApproximateBrowserLocation(
  timeoutMs = 5000
): Promise<ApproximateGeoLocation | null> {
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      resolve(null);
      return;
    }

    const { city, continent } = getTimezoneDetails();

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const macroRegion = inferBroadRegionFromCoords(latitude, longitude) || continent;
        const combined = sanitizeRegionText(
          city && macroRegion && city.toLowerCase() !== macroRegion.toLowerCase()
            ? `${city}, ${macroRegion}`
            : city || macroRegion
        );
        resolve({
          latitude,
          longitude,
          regionLabel: combined || 'your region',
        });
      },
      () => {
        resolve(null);
      },
      {
        enableHighAccuracy: false,
        timeout: timeoutMs,
        maximumAge: 300000,
      }
    );
  });
}

/**
 * Generates Chinaza's opening greeting message for the live chat session
 * based on the visitor's local time and approximate region.
 */
export function buildInitialPersonaGreeting(ctx: VisitorLocationContext): string {
  const regionPhrase = ctx.city || ctx.region;
  const welcomePrefix = regionPhrase
    ? `${ctx.greeting} from here to you in ${regionPhrase}!`
    : `${ctx.greeting}!`;

  return `${welcomePrefix} I'm Chinaza Joseph. Right now I'm focused on building chixus and connecting with serious investors and builders—speak live or ask me anything.`;
}
