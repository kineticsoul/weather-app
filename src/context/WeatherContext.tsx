import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react'
import { fetchCurrentWeather } from '../api/weatherstack'
import { fetchOpenMeteo } from '../api/openmeteo'
import type { CurrentWeather, DailyWeather } from '../types'

interface WeatherState {
    status: 'idle' | 'loading' | 'ready' | 'error'
    current: CurrentWeather | null
    days: DailyWeather[]
    error: string | null
    selectedDate: string | null
}
type WeatherAction =
    | { type: 'FETCH_START' }
    | { type: 'FETCH_SUCCESS'; current: CurrentWeather; days: DailyWeather[] }
    | { type: 'FETCH_ERROR'; message: string }
    | { type: 'SELECT_DAY'; date: string }

const initialState: WeatherState = { status: 'idle', current: null, days: [], error: null, selectedDate: null }

function weatherReducer(state: WeatherState, action: WeatherAction): WeatherState {
    switch (action.type) {
        case 'FETCH_START':
            return { ...state, status: 'loading', error: null }
        case 'FETCH_SUCCESS': {
            const today = action.days.find((d) => d.kind === 'today')
            return {
                status: 'ready',
                current: action.current,
                days: action.days,
                selectedDate: today?.date ?? action.days[0]?.date ?? null,
                error: null,
            }
        }
        case 'SELECT_DAY':
            return { ...state, selectedDate: action.date }
        case 'FETCH_ERROR':
            return { ...state, status: 'error', error: action.message }
        default:
            return state
    }
}

interface WeatherContextValue {
    state: WeatherState
    selectDay: (date: string) => void
}
const WeatherContext = createContext<WeatherContextValue | null>(null)

export function WeatherProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(weatherReducer, initialState)

    useEffect(() => {
        dispatch({ type: 'FETCH_START' })
            ; (async () => {
                const [ws, om] = await Promise.allSettled([fetchCurrentWeather(), fetchOpenMeteo()])
                if (om.status === 'rejected') {
                    dispatch({ type: 'FETCH_ERROR', message: 'Could not load weather. Please try again.' })
                    return
                }
                if (ws.status === 'rejected') {
                    console.warn('WeatherStack unavailable; using Open-Meteo current:', ws.reason)
                }
                const current = ws.status === 'fulfilled' ? ws.value : om.value.current
                dispatch({ type: 'FETCH_SUCCESS', current, days: om.value.days })
            })()
    }, [])

    const selectDay = (date: string) => dispatch({ type: 'SELECT_DAY', date })
    return <WeatherContext.Provider value={{ state, selectDay }}>{children}</WeatherContext.Provider>
}

export function useWeather(): WeatherContextValue {
    const ctx = useContext(WeatherContext)
    if (!ctx) throw new Error('useWeather must be used within a WeatherProvider')
    return ctx
}