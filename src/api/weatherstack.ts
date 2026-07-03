import type { CurrentWeather } from '../types'
import { DEFAULT_QUERY, WEATHERSTACK_URL } from '../constants'

interface WeatherStackRaw {
    success?: boolean
    error?: { info?: string }
    current?: {
        temperature: number
        weather_descriptions?: string[]
        weather_code?: number
        humidity: number
        wind_speed: number
        feelslike: number
    }
}

export function getWeatherStackKey(): string | undefined {
    const key = import.meta.env.VITE_WEATHERSTACK_KEY
    return key ? key : undefined
}

export function parseWeatherStack(data: WeatherStackRaw): CurrentWeather {
    if (data.success === false || !data.current) {
        throw new Error(data.error?.info ?? 'WeatherStack request unsuccessful')
    }
    const currentWeatherData = data.current
    return {
        temperature: currentWeatherData.temperature,
        description: currentWeatherData.weather_descriptions?.[0] ?? 'Unknown',
        weatherCode: currentWeatherData.weather_code ?? 0,
        humidity: currentWeatherData.humidity,
        feelslike: currentWeatherData.feelslike,
        windSpeed: currentWeatherData.wind_speed,
        source: 'weatherstack',
    }
}

export async function fetchCurrentWeather(): Promise<CurrentWeather> {
    const key = getWeatherStackKey()
    if (!key) throw new Error('WeatherStack key not configured')
    const params = new URLSearchParams({ access_key: key, query: DEFAULT_QUERY })
    const res = await fetch(`${WEATHERSTACK_URL}?${params.toString()}`)
    if (!res.ok) throw new Error(`WeatherStack failed with status ${res.status}`)
    return parseWeatherStack((await res.json()) as WeatherStackRaw)
}