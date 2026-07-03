import { createContext, useCallback, useContext, useEffect, useReducer, useRef, type ReactNode } from 'react'
import { fetchCurrentWeather } from '../api/weatherstack'
import { fetchOpenMeteo } from '../api/openmeteo'
import { geocodeCity } from '../api/geocode'
import type { CurrentWeather, DailyWeather, Location } from '../types'

interface WeatherState {
    status: 'idle' | 'loading' | 'ready' | 'error'
    location: Location | null
    current: CurrentWeather | null
    days: DailyWeather[]
    selectedDate: string | null
    error: string | null
}
type WeatherAction =
    | { type: 'FETCH_START' }
    | { type: 'FETCH_SUCCESS'; location: Location; current: CurrentWeather; days: DailyWeather[] }
    | { type: 'FETCH_ERROR'; message: string }
    | { type: 'SELECT_DAY'; date: string }

const initialState: WeatherState = {
    status: 'idle',
    location: null,
    current: null,
    days: [],
    selectedDate: null,
    error: null,
}

function weatherReducer(state: WeatherState, action: WeatherAction): WeatherState {
    switch (action.type) {
        case 'FETCH_START':
            return { ...state, status: 'loading', error: null }
        case 'FETCH_SUCCESS': {
            const today = action.days.find((d) => d.kind === 'today')
            return {
                status: 'ready',
                location: action.location,
                current: action.current,
                days: action.days,
                selectedDate: today?.date ?? action.days[0]?.date ?? null,
                error: null,
            }
        }
        case 'FETCH_ERROR':
            return { ...state, status: 'error', error: action.message }
        case 'SELECT_DAY':
            return { ...state, selectedDate: action.date }
        default:
            return state
    }
}

interface WeatherContextValue {
    state: WeatherState
    search: (city: string) => void
    selectDay: (date: string) => void
}
const WeatherContext = createContext<WeatherContextValue | null>(null)

export function WeatherProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(weatherReducer, initialState)
    const controllerRef = useRef<AbortController | null>(null)

    const search = useCallback((city: string) => {
        const trimmed = city.trim()
        if (!trimmed) return
        controllerRef.current?.abort()
        const controller = new AbortController()
        controllerRef.current = controller
        const { signal } = controller

        dispatch({ type: 'FETCH_START' })
            ; (async () => {
                try {
                    const location = await geocodeCity(trimmed, signal)
                    const [ws, om] = await Promise.allSettled([
                        fetchCurrentWeather(location, signal),
                        fetchOpenMeteo(location, signal),
                    ])
                    if (om.status === 'rejected') throw om.reason
                    if (ws.status === 'rejected') console.warn('WeatherStack unavailable:', ws.reason)
                    const current = ws.status === 'fulfilled' ? ws.value : om.value.current
                    if (signal.aborted) return
                    dispatch({ type: 'FETCH_SUCCESS', location, current, days: om.value.days })
                } catch (err) {
                    if (signal.aborted || (err instanceof Error && err.name === 'AbortError')) return
                    const message = err instanceof Error && err.message === 'City not found.'
                        ? err.message : 'Could not load weather. Please try again.'
                    dispatch({ type: 'FETCH_ERROR', message })
                }
            })()
    }, [])

    const selectDay = useCallback((date: string) => dispatch({ type: 'SELECT_DAY', date }), [])

    useEffect(() => {
        search('Johannesburg')
        return () => controllerRef.current?.abort()
    }, [search])

    return <WeatherContext.Provider value={{ state, search, selectDay }}>{children}</WeatherContext.Provider>
}

export function useWeather(): WeatherContextValue {
    const ctx = useContext(WeatherContext)
    if (!ctx) throw new Error('useWeather must be used within a WeatherProvider')
    return ctx
}
