export interface WeatherInfo {
    label: string
    icon: string
}

const WMO_CODES: Record<number, WeatherInfo> = {
    0: { label: 'Clear sky', icon: '☀️' },
    1: { label: 'Mainly clear', icon: '🌤️' },
    2: { label: 'Partly cloudy', icon: '⛅' },
    3: { label: 'Overcast', icon: '☁️' },
    45: { label: 'Fog', icon: '🌫️' },
    48: { label: 'Depositing rime fog', icon: '🌫️' },
    51: { label: 'Light drizzle', icon: '🌦️' },
    53: { label: 'Moderate drizzle', icon: '🌦️' },
    55: { label: 'Dense drizzle', icon: '🌦️' },
    56: { label: 'Light freezing drizzle', icon: '🌧️' },
    57: { label: 'Dense freezing drizzle', icon: '🌧️' },
    61: { label: 'Light rain', icon: '🌦️' },
    63: { label: 'Moderate rain', icon: '🌧️' },
    65: { label: 'Heavy rain', icon: '🌧️' },
    66: { label: 'Light freezing rain', icon: '🌧️' },
    67: { label: 'Heavy freezing rain', icon: '🌧️' },
    71: { label: 'Light snow', icon: '🌨️' },
    73: { label: 'Moderate snow', icon: '🌨️' },
    75: { label: 'Heavy snow', icon: '❄️' },
    77: { label: 'Snow grains', icon: '🌨️' },
    80: { label: 'Light rain showers', icon: '🌦️' },
    81: { label: 'Moderate rain showers', icon: '🌧️' },
    82: { label: 'Violent rain showers', icon: '⛈️' },
    85: { label: 'Light snow showers', icon: '🌨️' },
    86: { label: 'Heavy snow showers', icon: '❄️' },
    95: { label: 'Thunderstorm', icon: '⛈️' },
    96: { label: 'Thunderstorm with light hail', icon: '⛈️' },
    99: { label: 'Thunderstorm with heavy hail', icon: '⛈️' },
}

const UNKNOWN: WeatherInfo = { label: 'Unknown', icon: '❓' }

export function weatherCodeToInfo(code: number): WeatherInfo {
    return WMO_CODES[code] ?? UNKNOWN
}

export function describeToIcon(description: string): string {
    const text = description.toLowerCase()
    if (text.includes('thunder')) return '⛈️'
    if (text.includes('snow')) return '🌨️'
    if (text.includes('drizzle')) return '🌦️'
    if (text.includes('rain') || text.includes('shower')) return '🌧️'
    if (text.includes('fog') || text.includes('mist')) return '🌫️'
    if (text.includes('overcast')) return '☁️'
    if (text.includes('cloud')) return '⛅'
    if (text.includes('clear') || text.includes('sunny')) return '☀️'
    return '🌡️'
}