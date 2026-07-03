import type { CurrentWeather } from '../types'
import { formatTemp } from '../utils/format'
import { describeToIcon, weatherCodeToInfo } from '../utils/weatherCodes'

function Stat({ label, value }: { label: string; value: string }) {
    return (
        <div className="rounded-lg bg-white/5 p-2">
            <dt className="text-white/50">{label}</dt>
            <dd className="font-medium">{value}</dd>
        </div>
    )
}

export function TodayCard({ current }: { current: CurrentWeather }) {

    return (
        <section className="rounded-2xl bg-white/5 p-6">
            <h2 className="text-xl font-semibold">Today</h2>
            <div className="mt-4 flex items-center gap-4">
                <span aria-hidden="true" className="text-6xl">
                    {current.source === 'weatherstack'
                        ? describeToIcon(current.description)
                        : weatherCodeToInfo(current.weatherCode).icon}
                </span>
                <div>
                    <p className="text-5xl font-bold">{formatTemp(current.temperature)}</p>
                    <p className="text-white/80">{current.description}</p>
                </div>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <Stat label="Humidity" value={`${current.humidity}%`} />
                <Stat label="Wind" value={`${current.windSpeed} km/h`} />
            </dl>
        </section>
    )
}