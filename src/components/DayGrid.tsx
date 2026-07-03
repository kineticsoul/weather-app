import type { DailyWeather } from '../types'
import { DayTile } from './DayTile'

interface Props {
    days: DailyWeather[]
    selectedDate: string
    onSelect: (date: string) => void
}

export function DayGrid({ days, selectedDate, onSelect }: Props) {
    return (
        <ul role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {days.map((day) => (
                <DayTile key={day.date} day={day} selected={day.date === selectedDate} onSelect={onSelect} />
            ))}
        </ul>
    )
}