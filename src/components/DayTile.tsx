import type { DailyWeather } from '../types'
import { formatDay, formatTemp } from '../utils/format'
import { weatherCodeToInfo } from '../utils/weatherCodes'

export function DayTile({ day }: { day: DailyWeather }) {
    const info = weatherCodeToInfo(day.weatherCode)
    const label = day.kind === 'today' ? 'Today' : formatDay(day.date)
    return (
        <li className="flex min-w-20 flex-1 flex-col items-center gap-1 rounded-lg bg-white/5 px-2 py-3">
            <span className="text-sm font-semibold">{label}</span>
            <span aria-hidden="true" className="text-3xl">{info.emoji}</span>
            <span className="text-sm">{formatTemp(day.tempMax)}</span>
            <span className="text-xs text-white/60">{formatTemp(day.tempMin)}</span>
        </li>
    )
}