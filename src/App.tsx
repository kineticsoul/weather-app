import { WeatherProvider, useWeather } from './context/WeatherContext'
import { CurrentWeatherPanel } from './components/CurrentWeatherPanel'
import { SearchBar } from './components/SearchBar'
import { DayGrid } from './components/DayGrid'
import { Spinner } from './components/Spinner'
import { ErrorMessage } from './components/ErrorMessage'

function WeatherView() {
  const { state, selectDay } = useWeather()

  return (
    <div className="mx-auto max-w-3xl p-4">
      <header className="mb-4 space-y-4">
        <h1 className="mb-4 text-2xl font-bold">Weather</h1>
        <SearchBar />
      </header>
      {state.status === 'loading' && <Spinner />}
      {state.status === 'error' && state.error && <ErrorMessage message={state.error} />}
      {state.status === 'ready' && state.current && state.selectedDate && (() => {
        const day = state.days.find((d) => d.date === state.selectedDate) ?? state.days[0]
        return (
          <main className="space-y-4">
            <CurrentWeatherPanel current={state.current} day={day} isToday={day.kind === 'today'} />
            <DayGrid days={state.days} selectedDate={state.selectedDate} onSelect={selectDay} />
          </main>
        )
      })()}
    </div>
  )
}

export default function App() {
  return (
    <WeatherProvider>
      <WeatherView />
    </WeatherProvider>
  )
}