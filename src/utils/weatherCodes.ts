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