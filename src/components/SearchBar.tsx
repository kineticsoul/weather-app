import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useWeather } from '../context/WeatherContext'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { MIN_QUERY_LENGTH, DEBOUNCE_MS } from '../constants'

export function SearchBar() {
  const { search } = useWeather()
  const [value, setValue] = useState('')
  const debounced = useDebouncedValue(value, DEBOUNCE_MS)
  const lastSearched = useRef('')

  function runSearch(city: string) {
    const trimmed = city.trim()
    if (!trimmed || trimmed === lastSearched.current) return
    lastSearched.current = trimmed
    search(trimmed)
  }

  useEffect(() => {
    if (debounced.trim().length < MIN_QUERY_LENGTH) return
    runSearch(debounced)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    runSearch(value) // submit ignores the min-length guard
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
