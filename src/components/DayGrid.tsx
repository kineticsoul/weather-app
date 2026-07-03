import type { DailyWeather } from '../types'
import { DayTile } from './DayTile'

export function DayGrid({ days }: { days: DailyWeather[] }) {
    return (
        <ul role="list" className="flex gap-2 overflow-x-auto pb-2 sm:grid sm:grid-cols-7">
            {days.map((day) => (
                <DayTile key={day.date} day={day} />
            ))}
        </ul>
    )
}