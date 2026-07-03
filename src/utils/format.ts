export function formatTemp(celsius: number): string {
    return `${Math.round(celsius)}°C`
}

function parseLocalDate(iso: string): Date {
    const [year, month, day] = iso.split('-').map(Number)
    return new Date(year, month - 1, day)
}

export function formatDay(iso: string): string {
    return parseLocalDate(iso).toLocaleDateString('en-US', { weekday: 'short' })
}

export function formatDate(iso: string): string {
    return parseLocalDate(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}