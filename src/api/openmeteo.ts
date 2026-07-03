import { weatherCodeToInfo } from '../utils/weatherCodes'
import type { CurrentWeather, DailyWeather, DayKind, Location } from '../types'
import { JHB, PAST_DAYS, FORECAST_URL } from '../constants'

interface OpenMeteoRaw {
    daily?: {
        time: string[]
        weather_code: number[]
        temperature_2m_max: number[]
        temperature_2m_min: number[]
        precipitation_sum: number[]
        wind_speed_10m_max: number[]
    }
    current?: {
        temperature_2m: number
        weather_code: number
        wind_speed_10m: number
        relative_humidity_2m: number
    }
}

export interface OpenMeteoResult {
    days: DailyWeather[]
    current: CurrentWeather
}

function kindForIndex(i: number): DayKind {
    if (i < PAST_DAYS) return 'history'
    if (i === PAST_DAYS) return 'today'
    return 'forecast'
}

export function parseOpenMeteo(data: OpenMeteoRaw): OpenMeteoResult {
    const daily = data.daily
    if (!daily || !Array.isArray(daily.time) || daily.time.length === 0) {
        throw new Error('Malformed Open-Meteo response')
    }
    const days: DailyWeather[] = daily.time.map((date, i) => ({
        date,
        tempMax: daily.temperature_2m_max[i],
        tempMin: daily.temperature_2m_min[i],
        weatherCode: daily.weather_code[i],
        precipitation: daily.precipitation_sum[i],
        windMax: daily.wind_speed_10m_max[i],
        kind: kindForIndex(i),
    }))

    const c = data.current
    const today = days[PAST_DAYS] ?? days[0]
    const current: CurrentWeather = c
        ? {
            temperature: c.temperature_2m,
            description: weatherCodeToInfo(c.weather_code).label,
            weatherCode: c.weather_code,
            humidity: c.relative_humidity_2m,
            windSpeed: c.wind_speed_10m,
            source: 'open-meteo',
        }
        : {
            temperature: today.tempMax,
            description: weatherCodeToInfo(today.weatherCode).label,
            weatherCode: today.weatherCode,
            humidity: 0,
            windSpeed: today.windMax,
            source: 'open-meteo',
        }

    return { days, current }
}

export async function fetchOpenMeteo(
    location: Location,
    signal?: AbortSignal,
): Promise<OpenMeteoResult> {
    const params = new URLSearchParams({
        latitude: String(location.latitude),
        longitude: String(location.longitude),
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max',
        current: 'temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m',
        past_days: String(PAST_DAYS),
        forecast_days: '4',
        timezone: 'auto',
    })
    const res = await fetch(`${FORECAST_URL}?${params.toString()}`, { signal })
    if (!res.ok) throw new Error(`Open-Meteo failed with status ${res.status}`)
    return parseOpenMeteo((await res.json()) as OpenMeteoRaw)
}