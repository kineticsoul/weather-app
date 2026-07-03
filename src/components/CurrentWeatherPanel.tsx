import type { CurrentWeather, DailyWeather } from '../types'
import { formatTemp, formatDate } from '../utils/format'
import { describeToIcon, weatherCodeToInfo } from '../utils/weatherCodes'

interface Props {
    current: CurrentWeather
    day: DailyWeather
    isToday: boolean
}

export function CurrentWeatherPanel({ current, day, isToday }: Props) {
    console.log('current', current)
    const when = isToday ? 'Today' : formatDate(day.date)
    const icon = isToday
        ? current.source === 'weatherstack'
            ? describeToIcon(current.description)
            : weatherCodeToInfo(current.weatherCode).icon
        : weatherCodeToInfo(day.weatherCode).icon
    const label = isToday ? current.description : weatherCodeToInfo(day.weatherCode).label
    const bigTemp = isToday ? current.temperature : day.tempMax

    return (
        <section className="rounded-2xl bg-white/5 p-6">
            <h2 className="text-xl font-semibold">{when}</h2>
            <div className="mt-4 flex items-center gap-4">
                <span aria-hidden="true" className="text-6xl">{icon}</span>
                <div>
                    <p className="text-5xl font-bold">{formatTemp(bigTemp)}</p>
                    <p className="text-white/80">{label}</p>
                </div>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                {isToday ? (
                    <>
                        <div><dt className="text-white/60">Humidity</dt><dd>{current.humidity}%</dd></div>
                        <div><dt className="text-white/60">Wind</dt><dd>{Math.round(current.windSpeed)} km/h</dd></div>
                    </>
                ) : (
                    <>
                        <div><dt className="text-white/60">Low</dt><dd>{formatTemp(day.tempMin)}</dd></div>
                        <div><dt className="text-white/60">Precipitation</dt><dd>{day.precipitation} mm</dd></div>
                        <div><dt className="text-white/60">Wind</dt><dd>{Math.round(day.windMax)} km/h</dd></div>
                    </>
                )}
            </dl>
        </section>
    )
}