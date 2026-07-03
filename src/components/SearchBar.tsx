import { useState, type FormEvent } from 'react'
import { useWeather } from '../context/WeatherContext'

export function SearchBar() {
    const { search } = useWeather()
    const [value, setValue] = useState('')

    function onSubmit(e: FormEvent) {
        e.preventDefault()
        const trimmed = value.trim()
        if (!trimmed) return
        search(trimmed)
    }

    return (
        <form onSubmit={onSubmit} role="search" className="flex gap-2">
            <label htmlFor="city" className="sr-only">Search city</label>
            <input
                id="city"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search city…"
                className="flex-1 rounded-lg bg-white/10 px-4 py-2 outline-none focus:ring-2 focus:ring-sky-400"
            />
            <button type="submit" className="rounded-lg bg-sky-400 px-4 py-2 font-semibold text-slate-900">Search</button>
        </form>
    )
}