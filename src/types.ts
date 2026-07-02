export interface WeatherCondition {
    temp: number
    condition: string
    icon: string
}
export type DayType = 'history' | 'today' | 'forecast'

export interface CurrentDayDetails {
    temp: number
    feelsLike: number
    humidity: number
    windSpeed: number
    description: string
}

export interface DayWeather {
    date: string
    kind: DayType
    tempMax: number
    tempMin: number
    condition: WeatherCondition
    current?: CurrentDayDetails
}

export interface GeoLocation {
    name: string
    country: string
    lat: number
    lon: number
}

export interface AppWeather {
    location: GeoLocation
    days: DayWeather[]
}