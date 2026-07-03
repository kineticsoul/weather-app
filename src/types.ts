export interface CurrentWeather {
    temperature: number
    description: string
    weatherCode: number
    humidity: number
    windSpeed: number
    source: 'weatherstack' | 'open-meteo'
    feelslike?: number
}

export type DayKind = 'history' | 'today' | 'forecast'

export interface DailyWeather {
    date: string
    tempMax: number
    tempMin: number
    weatherCode: number
    precipitation: number
    windMax: number
    kind: DayKind
}