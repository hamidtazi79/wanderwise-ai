/**
 * Weather for a trip. Runs on the server only.
 *
 * - Forecast: MET Norway, about 9 days ahead. Free for commercial use with a
 *   credit on the page. https://docs.api.met.no/doc/TermsOfService
 * - Usual weather: NASA POWER averages for each month, 2001 to 2025.
 *
 * Open-Meteo is not used because its free service does not allow websites
 * that have subscriptions or ads.
 */
import { addDays } from '@/lib/trip-dates';

export type WeatherKind =
  | 'sunny'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'showers'
  | 'rain'
  | 'snow'
  | 'thunder';

export type ForecastDay = {
  date: string;
  kind: WeatherKind;
  high: number;
  low: number;
  rainMm: number;
  /** Today, when part of the day has already passed. */
  isPartial: boolean;
};

export type UsualMonth = {
  /** 1 is January. */
  month: number;
  high: number;
  low: number;
  rainMm: number;
};

export type TripWeather = {
  forecast: ForecastDay[];
  usual: UsualMonth[];
  isOver: boolean;
  /** The trip is close enough for a forecast, but none could be loaded. */
  forecastFailed: boolean;
};

type MetEntry = {
  time: string;
  data: {
    instant: {
      details: { air_temperature?: number; cloud_area_fraction?: number };
    };
    next_1_hours?: MetPeriod;
    next_6_hours?: MetPeriod;
  };
};

type MetPeriod = {
  summary?: { symbol_code?: string };
  details?: {
    precipitation_amount?: number;
    air_temperature_max?: number;
    air_temperature_min?: number;
  };
};

type MetForecast = { elevation: number | null; entries: MetEntry[] };

const HOUR_MS = 60 * 60 * 1000;
const FORECAST_DAYS = 9;
const MONTHS = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
];
const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

async function fetchJson(url: string, keepSeconds: number) {
  const response = await fetch(url, {
    // MET Norway requires every website to say who it is.
    headers: { 'User-Agent': 'WanderwiseAI/1.0 https://www.wanderwise.uk' },
    // Answers are kept and shared, so the services are not asked repeatedly.
    next: { revalidate: keepSeconds },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`${new URL(url).hostname} answered ${response.status}`);
  }

  return response.json();
}

async function fetchForecast(lat: string, lon: string): Promise<MetForecast> {
  const json = await fetchJson(
    `https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=${lat}&lon=${lon}`,
    3 * 60 * 60
  );
  const entries = json?.properties?.timeseries;

  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error('MET Norway sent no forecast.');
  }

  const elevation = json?.geometry?.coordinates?.[2];

  return {
    elevation: Number.isFinite(elevation) ? elevation : null,
    entries,
  };
}

function pickKind(
  symbols: string[],
  daytimeClouds: number[],
  rainMm: number
): WeatherKind {
  const has = (word: string) => symbols.some((symbol) => symbol.includes(word));

  if (has('thunder')) return 'thunder';
  if (rainMm >= 0.5 && (has('snow') || has('sleet'))) return 'snow';
  if (rainMm >= 2) return 'rain';
  if (rainMm >= 0.5) return 'showers';

  const foggy = symbols.filter((symbol) => symbol.includes('fog')).length;
  if (symbols.length && foggy > symbols.length / 2) return 'fog';

  const clouds = daytimeClouds.length
    ? daytimeClouds.reduce((sum, value) => sum + value, 0) /
      daytimeClouds.length
    : 50;

  if (clouds < 30) return 'sunny';
  if (clouds < 70) return 'partly-cloudy';
  return 'cloudy';
}

/** Turns hourly and six-hourly entries into one summary for each local day. */
export function summariseForecast(
  entries: MetEntry[],
  offsetMs: number,
  today: string
): ForecastDay[] {
  const days = new Map<
    string,
    {
      hours: number;
      temperatures: number[];
      clouds: number[];
      symbols: string[];
      rainMm: number;
    }
  >();

  for (const { time, data } of entries) {
    // Every hour is counted once: hourly while it lasts, then six-hourly.
    const hours = data.next_1_hours ? 1 : 6;
    const period = data.next_1_hours ?? data.next_6_hours;
    const temperature = data.instant?.details?.air_temperature;

    if (!period || typeof temperature !== 'number') continue;

    const middle = new Date(
      Date.parse(time) + offsetMs + (hours * HOUR_MS) / 2
    );
    const date = middle.toISOString().slice(0, 10);
    const localHour = middle.getUTCHours();
    const day = days.get(date) ?? {
      hours: 0,
      temperatures: [],
      clouds: [],
      symbols: [],
      rainMm: 0,
    };

    day.hours += hours;
    day.rainMm += period.details?.precipitation_amount ?? 0;

    if (hours === 6) {
      // The hottest and coldest moments fall between six-hourly readings.
      const max = period.details?.air_temperature_max;
      const min = period.details?.air_temperature_min;
      day.temperatures.push(max ?? temperature, min ?? temperature);
    } else {
      day.temperatures.push(temperature);
    }

    if (localHour >= 7 && localHour < 19) {
      const cloud = data.instant.details.cloud_area_fraction;
      if (typeof cloud === 'number') day.clouds.push(cloud);
      if (period.summary?.symbol_code) {
        day.symbols.push(period.summary.symbol_code);
      }
    }

    days.set(date, day);
  }

  return [...days.entries()]
    .filter(([date, day]) =>
      date === today ? day.hours >= 3 : date > today && day.hours >= 18
    )
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, day]) => ({
      date,
      kind: pickKind(day.symbols, day.clouds, day.rainMm),
      high: Math.round(Math.max(...day.temperatures)),
      low: Math.round(Math.min(...day.temperatures)),
      rainMm: Math.round(day.rainMm * 10) / 10,
      isPartial: date === today && day.hours < 18,
    }));
}

/**
 * Usual weather by month. NASA's own "maximum" fields are extremes, not normal
 * days, so the usual high and low come from the average temperature and the
 * average difference between day and night.
 */
async function fetchUsual(
  lat: string,
  lon: string,
  months: number[],
  elevation: number | null
): Promise<UsualMonth[]> {
  const json = await fetchJson(
    `https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M,T2M_RANGE,PRECTOTCORR&community=RE&longitude=${lon}&latitude=${lat}&format=JSON`,
    30 * 24 * 60 * 60
  );
  const values = json?.properties?.parameter;
  const gridElevation = json?.geometry?.coordinates?.[2];

  // NASA averages a wide area. Air cools about 6.5 °C per 1,000 m, so this
  // corrects a city that lies below or above the land around it.
  const correction =
    elevation != null && Number.isFinite(gridElevation)
      ? ((gridElevation - elevation) * 6.5) / 1000
      : 0;

  return months.map((month) => {
    const key = MONTHS[month - 1];
    const mean = values?.T2M?.[key];
    const range = values?.T2M_RANGE?.[key];
    const rain = values?.PRECTOTCORR?.[key];

    // NASA writes -999 where it has no value.
    if (![mean, range, rain].every((n) => Number.isFinite(n) && n > -900)) {
      throw new Error('NASA POWER has no averages for this place.');
    }

    return {
      month,
      high: Math.round(mean + range / 2 + correction),
      low: Math.round(mean - range / 2 + correction),
      rainMm: Math.round(rain * DAYS_IN_MONTH[month - 1]),
    };
  });
}

/** Returns null when neither service could help. */
export async function getTripWeather(
  {
    latitude,
    longitude,
    startDate,
    duration,
  }: {
    latitude: number;
    longitude: number;
    startDate: string;
    duration: number;
  },
  now = Date.now()
): Promise<TripWeather | null> {
  // About 1 km is precise enough, and lets nearby trips share one answer.
  const lat = latitude.toFixed(2);
  const lon = longitude.toFixed(2);

  // Local time from the sun's position: close enough to split days.
  const offsetMs = Math.round(longitude / 15) * HOUR_MS;
  const today = new Date(now + offsetMs).toISOString().slice(0, 10);

  const tripDates = Array.from({ length: duration }, (_, index) =>
    addDays(startDate, index)
  );
  const remaining = tripDates.filter((date) => date >= today);

  if (remaining.length === 0) {
    return { forecast: [], usual: [], isOver: true, forecastFailed: false };
  }

  // Also used for the height of the place, so it is asked for later trips too.
  const met = await fetchForecast(lat, lon).catch((error) => {
    console.error('[weather] Forecast failed:', error);
    return null;
  });

  const forecast = met
    ? summariseForecast(met.entries, offsetMs, today).filter(({ date }) =>
        remaining.includes(date)
      )
    : [];
  const covered = new Set(forecast.map(({ date }) => date));
  const uncovered = remaining.filter((date) => !covered.has(date));

  // A trip whose last hours are today needs no monthly averages.
  const months = [
    ...new Set(uncovered.map((date) => Number(date.slice(5, 7)))),
  ];
  const usual = months.length
    ? await fetchUsual(lat, lon, months, met?.elevation ?? null).catch(
        (error) => {
          console.error('[weather] Usual weather failed:', error);
          return [];
        }
      )
    : [];

  if (forecast.length === 0 && usual.length === 0) return null;

  return {
    forecast,
    usual,
    isOver: false,
    forecastFailed: !met && remaining[0] < addDays(today, FORECAST_DAYS),
  };
}
