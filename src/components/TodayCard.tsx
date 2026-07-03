import type { CurrentWeather } from '../types'

export function TodayCard({ current }: { current: CurrentWeather }) {
    return (
        <section className="rounded-2xl bg-white/5 p-6">
            <h2 className="text-xl font-semibold">Today</h2>
            <p className="text-5xl font-bold">{current.temperature}</p>
            <p>{current.description}</p>
            <p>Humidity: {current.humidity}</p>
            <p>Wind: {current.windSpeed}</p>
        </section>
    )
}