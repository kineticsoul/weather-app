import type { DailyWeather, DayKind } from '../types'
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
}

function kindForIndex(i: number): DayKind {
    if (i < PAST_DAYS) return 'history'
    if (i === PAST_DAYS) return 'today'
    return 'forecast'
}

export function parseForecast(data: OpenMeteoRaw): DailyWeather[] {
    const daily = data.daily
    if (!daily || !Array.isArray(daily.time) || daily.time.length === 0) {
        throw new Error('Malformed Open-Meteo response')
    }
    return daily.time.map((date, i) => ({
        date,
        tempMax: daily.temperature_2m_max[i],
        tempMin: daily.temperature_2m_min[i],
        weatherCode: daily.weather_code[i],
        precipitation: daily.precipitation_sum[i],
        windMax: daily.wind_speed_10m_max[i],
        kind: kindForIndex(i),
    }))
}

export async function fetchForecast(): Promise<DailyWeather[]> {
    const params = new URLSearchParams({
        latitude: String(JHB.latitude),
        longitude: String(JHB.longitude),
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max',
        past_days: String(PAST_DAYS),
        forecast_days: '4',
        timezone: 'auto',
    })
    const res = await fetch(`${FORECAST_URL}?${params.toString()}`)
    if (!res.ok) throw new Error(`Open-Meteo failed with status ${res.status}`)
    return parseForecast((await res.json()) as OpenMeteoRaw)
}