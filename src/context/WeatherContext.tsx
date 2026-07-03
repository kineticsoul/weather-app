import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react'
import { fetchCurrentWeather } from '../api/weatherstack'
import { fetchOpenMeteo } from '../api/openmeteo'
import type { CurrentWeather, DailyWeather } from '../types'

interface WeatherState {
    status: 'idle' | 'loading' | 'ready' | 'error'
    current: CurrentWeather | null
    days: DailyWeather[]
    error: string | null
}
type WeatherAction =
    | { type: 'FETCH_START' }
    | { type: 'FETCH_SUCCESS'; current: CurrentWeather; days: DailyWeather[] }
    | { type: 'FETCH_ERROR'; message: string }

const initialState: WeatherState = { status: 'idle', current: null, days: [], error: null }

function weatherReducer(state: WeatherState, action: WeatherAction): WeatherState {
    switch (action.type) {
        case 'FETCH_START':
            return { ...state, status: 'loading', error: null }
        case 'FETCH_SUCCESS':
            return { status: 'ready', current: action.current, days: action.days, error: null }
        case 'FETCH_ERROR':
            return { ...state, status: 'error', error: action.message }
        default:
            return state
    }
}

interface WeatherContextValue {
    state: WeatherState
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

    return <WeatherContext.Provider value={{ state }}>{children}</WeatherContext.Provider>
}

export function useWeather(): WeatherContextValue {
    const ctx = useContext(WeatherContext)
    if (!ctx) throw new Error('useWeather must be used within a WeatherProvider')
    return ctx
}