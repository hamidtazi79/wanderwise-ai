'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { User } from 'firebase/auth';
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Droplets,
  Lock,
  Sun,
  type LucideIcon,
} from 'lucide-react';

import type { GenerateSmartItineraryOutput } from '@/ai/flows/generate-smart-itineraries';
import { loadTripWeather } from '@/app/itinerary/weather-actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import {
  addDays,
  formatTripDate,
  getLocalToday,
  isTripDate,
} from '@/lib/trip-dates';
import type { TripWeather as Weather, WeatherKind } from '@/lib/weather';

type TripWeatherProps = {
  destination: string;
  duration: number;
  startDate?: string;
  trip: GenerateSmartItineraryOutput | null;
  isPremium: boolean;
  user: User | null;
  /** Saves a new travel date. Resolves to false when it could not be saved. */
  onDateChange: (startDate: string) => Promise<boolean>;
};

const KINDS: Record<
  WeatherKind,
  { label: string; icon: LucideIcon; color: string }
> = {
  sunny: { label: 'Sunny', icon: Sun, color: 'text-amber-500' },
  'partly-cloudy': {
    label: 'Partly cloudy',
    icon: CloudSun,
    color: 'text-amber-500',
  },
  cloudy: { label: 'Cloudy', icon: Cloud, color: 'text-slate-500' },
  fog: { label: 'Fog', icon: CloudFog, color: 'text-slate-500' },
  showers: { label: 'Light rain', icon: CloudDrizzle, color: 'text-sky-500' },
  rain: { label: 'Rain', icon: CloudRain, color: 'text-sky-600' },
  snow: { label: 'Snow or sleet', icon: CloudSnow, color: 'text-sky-400' },
  thunder: {
    label: 'Thunderstorms',
    icon: CloudLightning,
    color: 'text-violet-500',
  },
};

function toFahrenheit(celsius: number) {
  return Math.round((celsius * 9) / 5 + 32);
}

function describeRain(rainMm: number) {
  if (rainMm < 15) return 'Very little rain';
  if (rainMm < 50) return 'Some rain';
  if (rainMm < 120) return 'Regular rain';
  return 'A lot of rain';
}

/** The planned place nearest the middle of the trip. */
function findCentre(trip: GenerateSmartItineraryOutput | null) {
  const places = [
    ...(trip?.days ?? []).flatMap((day) => [
      ...(day.morning ?? []),
      ...(day.afternoon ?? []),
      ...(day.evening ?? []),
    ]),
    ...(trip?.hotelRecommendations ?? []),
  ]
    .map(({ latitude, longitude }) => ({
      latitude: Number(latitude ?? NaN),
      longitude: Number(longitude ?? NaN),
    }))
    .filter(
      ({ latitude, longitude }) =>
        Number.isFinite(latitude) &&
        Number.isFinite(longitude) &&
        Math.abs(latitude) <= 90 &&
        Math.abs(longitude) <= 180 &&
        !(latitude === 0 && longitude === 0)
    );

  if (places.length === 0) return null;

  const middle = (values: number[]) =>
    [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
  const latitude = middle(places.map((place) => place.latitude));
  const longitude = middle(places.map((place) => place.longitude));
  const distance = (place: { latitude: number; longitude: number }) =>
    Math.hypot(place.latitude - latitude, place.longitude - longitude);

  return places.reduce((best, place) =>
    distance(place) < distance(best) ? place : best
  );
}

function Temperatures({ high, low }: { high: number; low: number }) {
  return (
    <div className="shrink-0 text-right">
      <p className="font-semibold tabular-nums">
        {high}° <span className="text-muted-foreground">/ {low}°C</span>
      </p>
      <p className="text-xs tabular-nums text-muted-foreground">
        {toFahrenheit(high)}° / {toFahrenheit(low)}°F
      </p>
    </div>
  );
}

function DateForm({
  startDate,
  onDateChange,
  onDone,
}: {
  startDate?: string;
  onDateChange: (startDate: string) => Promise<boolean>;
  onDone: () => void;
}) {
  const today = getLocalToday();
  const [value, setValue] = useState(startDate ?? '');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const save = async () => {
    if (!isTripDate(value) || value < today) {
      setMessage('Choose today or a later date.');
      return;
    }

    setIsSaving(true);
    setMessage('');

    const saved = await onDateChange(value);

    setIsSaving(false);

    if (saved) {
      onDone();
    } else {
      setMessage('The date was not saved. Please try again.');
    }
  };

  return (
    <div>
      <label htmlFor="trip-start-date" className="text-sm font-medium">
        First day of your trip
      </label>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <Input
          id="trip-start-date"
          type="date"
          min={today}
          max={addDays(today, 730)}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="min-h-11 sm:max-w-56"
        />

        <Button onClick={save} disabled={isSaving} className="min-h-11">
          {isSaving ? 'Saving...' : 'Show weather'}
        </Button>
      </div>

      {message && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {message}
        </p>
      )}
    </div>
  );
}

function WeatherDetails({
  weather,
  startDate,
}: {
  weather: Weather;
  startDate: string;
}) {
  if (weather.isOver) {
    return (
      <p className="text-sm text-muted-foreground">
        These dates have passed. Choose a new date to see the weather again.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {weather.forecast.length > 0 && (
        <section>
          <h3 className="font-semibold">Forecast</h3>

          <ul className="mt-2 divide-y">
            {weather.forecast.map((day) => {
              const { label, icon: Icon, color } = KINDS[day.kind];
              const dayNumber =
                Math.round(
                  (Date.parse(day.date) - Date.parse(startDate)) / 86400000
                ) + 1;

              return (
                <li key={day.date} className="flex items-center gap-3 py-3">
                  <Icon
                    aria-hidden="true"
                    className={`h-7 w-7 shrink-0 ${color}`}
                  />

                  <div className="min-w-0 flex-1">
                    <p className="font-medium">
                      {formatTripDate(day.date)}
                      <span className="ml-2 text-xs font-normal text-muted-foreground">
                        Day {dayNumber}
                      </span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {day.isPartial ? 'Rest of today: ' : ''}
                      {label}
                      {day.rainMm >= 0.5 && ` · ${day.rainMm} mm`}
                    </p>
                  </div>

                  <Temperatures high={day.high} low={day.low} />
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {weather.usual.length > 0 && (
        <section>
          <h3 className="font-semibold">
            {weather.forecast.length > 0
              ? 'Usual weather for your later days'
              : 'Usual weather for your dates'}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {weather.forecastFailed
              ? 'The forecast could not be loaded just now, so this shows the average for the month.'
              : 'This is the average for the month, not a forecast. The forecast appears about 9 days ahead.'}
          </p>

          <ul className="mt-2 divide-y">
            {weather.usual.map((month) => (
              <li key={month.month} className="flex items-center gap-3 py-3">
                <Droplets
                  aria-hidden="true"
                  className="h-7 w-7 shrink-0 text-sky-500"
                />

                <div className="min-w-0 flex-1">
                  <p className="font-medium">
                    {formatTripDate(
                      `2001-${String(month.month).padStart(2, '0')}-01`,
                      { month: 'long' }
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {describeRain(month.rainMm)} · about {month.rainMm} mm in
                    the month
                  </p>
                </div>

                <Temperatures high={month.high} low={month.low} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="text-xs leading-5 text-muted-foreground">
        {weather.forecast.length > 0 && (
          <>
            Forecast based on data from{' '}
            <a
              href="https://www.met.no/en"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              MET Norway
            </a>{' '}
            (
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              CC BY 4.0
            </a>
            ), summarised by day.{' '}
          </>
        )}
        {weather.usual.length > 0 && (
          <>
            Averages worked out from{' '}
            <a
              href="https://power.larc.nasa.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              NASA POWER
            </a>{' '}
            data, 2001 to 2025.
          </>
        )}
      </p>
    </div>
  );
}

export default function TripWeather({
  destination,
  duration,
  startDate,
  trip,
  isPremium,
  user,
  onDateChange,
}: TripWeatherProps) {
  const centre = useMemo(() => findCentre(trip), [trip]);
  const date = isTripDate(startDate) ? startDate : undefined;
  const latitude = centre?.latitude;
  const longitude = centre?.longitude;

  const [weather, setWeather] = useState<Weather | null>(null);
  const [hasFailed, setHasFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (
      !isPremium ||
      !user ||
      !date ||
      latitude === undefined ||
      longitude === undefined
    ) {
      return;
    }

    let active = true;

    setWeather(null);
    setHasFailed(false);

    user
      .getIdToken()
      .then((idToken) =>
        loadTripWeather(idToken, {
          latitude,
          longitude,
          startDate: date,
          duration: Number(duration),
        })
      )
      .then((result) => {
        if (!active) return;
        if (result.ok) setWeather(result.weather);
        else setHasFailed(true);
      })
      .catch((error) => {
        console.error('Weather could not be loaded:', error);
        if (active) setHasFailed(true);
      });

    return () => {
      active = false;
    };
  }, [isPremium, user, date, latitude, longitude, duration, attempt]);

  // Without any map position there is no place to look up.
  if (!centre) return null;

  return (
    <Card className="border-sky-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CloudSun aria-hidden="true" className="h-5 w-5 text-sky-500" />
          Trip weather
        </CardTitle>
        <CardDescription>
          {date
            ? `${destination}, from ${formatTripDate(date, {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}`
            : `What to expect in ${destination}.`}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {!isPremium ? (
          <div className="rounded-2xl bg-muted/50 p-5 text-center">
            <Lock
              aria-hidden="true"
              className="mx-auto h-6 w-6 text-amber-500"
            />
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Premium shows the forecast for trips in the next 9 days, and the
              usual weather for later dates.
            </p>
            <Button asChild className="mt-4 min-h-11">
              <Link href="/pricing">Upgrade to Premium</Link>
            </Button>
          </div>
        ) : !date || isEditing ? (
          <DateForm
            startDate={date}
            onDateChange={onDateChange}
            onDone={() => setIsEditing(false)}
          />
        ) : (
          <>
            {weather ? (
              <WeatherDetails weather={weather} startDate={date} />
            ) : hasFailed ? (
              <div role="alert">
                <p className="text-sm text-muted-foreground">
                  The weather could not be loaded just now. Your trip is not
                  affected.
                </p>
                <Button
                  variant="outline"
                  className="mt-3 min-h-11"
                  onClick={() => setAttempt((count) => count + 1)}
                >
                  Try again
                </Button>
              </div>
            ) : (
              <div className="space-y-3" aria-label="Loading weather">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            )}

            <Button
              variant="outline"
              className="mt-4 min-h-11"
              onClick={() => setIsEditing(true)}
            >
              Change date
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
