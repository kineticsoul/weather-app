import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react'
import { fetchCurrentWeather } from '../api/weatherstack'
import type { CurrentWeather } from '../types'

interface WeatherState {
    current: CurrentWeather | null
}
type WeatherAction = { type: 'SET_CURRENT'; current: CurrentWeather }

const initialState: WeatherState = { current: null }

function weatherReducer(state: WeatherState, action: WeatherAction): WeatherState {
    switch (action.type) {
        case 'SET_CURRENT':
            return { ...state, current: action.current }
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
        fetchCurrentWeather().then((current) => dispatch({ type: 'SET_CURRENT', current }))
    }, [])

    return <WeatherContext.Provider value={{ state }}>{children}</WeatherContext.Provider>
}

export function useWeather(): WeatherContextValue {
    const ctx = useContext(WeatherContext)
    if (!ctx) throw new Error('useWeather must be used within a WeatherProvider')
    return ctx
}