import type { DailyWeather } from '../types'
import { formatDay, formatTemp } from '../utils/format'
import { weatherCodeToInfo } from '../utils/weatherCodes'

interface Props {
    day: DailyWeather
    selected: boolean
    onSelect: (date: string) => void
}

export function DayTile({ day, selected, onSelect }: Props) {
    const info = weatherCodeToInfo(day.weatherCode)
    const label = day.kind === 'today' ? 'Today' : formatDay(day.date)
    return (
        <li className="min-w-[5rem] flex-1">
            <button
                type="button"
                aria-pressed={selected}
                aria-label={`${label}, ${info.label}, high ${formatTemp(day.tempMax)}`}
                onClick={() => onSelect(day.date)}
                className={`flex w-full flex-col items-center gap-1 rounded-lg px-2 py-3 transition ${selected ? 'bg-white/20 ring-2 ring-sky-400' : 'bg-white/5 hover:bg-white/10'
                    }`}
            >
                <span className="text-sm font-semibold">{label}</span>
                <span aria-hidden="true" className="text-3xl">{info.icon}</span>
                <span className="text-sm">{formatTemp(day.tempMax)}</span>
                <span className="text-xs text-white/60">{formatTemp(day.tempMin)}</span>
            </button>
        </li>
    )
}