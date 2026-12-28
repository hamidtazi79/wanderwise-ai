'use server';

import { getAdminDb, verifyUser } from '@/lib/firebase-admin';
import { isTripDate } from '@/lib/trip-dates';
import { getTripWeather, type TripWeather } from '@/lib/weather';

type WeatherRequest = {
  latitude: number;
  longitude: number;
  startDate: string;
  duration: number;
};

type WeatherResult =
  | { ok: true; weather: TripWeather }
  | { ok: false; reason: 'premium' | 'unavailable' };

/** Weather for a Premium member's trip. The plan is checked here, not in the browser. */
export async function loadTripWeather(
  idToken: string,
  request: WeatherRequest
): Promise<WeatherResult> {
  try {
    const { uid } = await verifyUser(idToken);
    const { latitude, longitude, startDate, duration } = request;

    if (
      !Number.isFinite(latitude) ||
      Math.abs(latitude) > 90 ||
      !Number.isFinite(longitude) ||
      Math.abs(longitude) > 180 ||
      !isTripDate(startDate) ||
      !Number.isInteger(duration) ||
      duration < 1 ||
      duration > 14
    ) {
      return { ok: false, reason: 'unavailable' };
    }

    const profile = (
      await getAdminDb().collection('users').doc(uid).get()
    ).data();
    const status = profile?.subscriptionStatus;

    if (!status || status === 'free') {
      return { ok: false, reason: 'premium' };
    }

    const weather = await getTripWeather({
      latitude,
      longitude,
      startDate,
      duration,
    });

    return weather
      ? { ok: true, weather }
      : { ok: false, reason: 'unavailable' };
  } catch (error) {
    console.error('[weather] Could not load weather:', error);
    return { ok: false, reason: 'unavailable' };
  }
}
