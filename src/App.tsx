import { WeatherProvider, useWeather } from './context/WeatherContext'
import { TodayCard } from './components/TodayCard'
import { DayGrid } from './components/DayGrid'
import { Spinner } from './components/Spinner'
import { ErrorMessage } from './components/ErrorMessage'

function WeatherView() {
  const { state } = useWeather()
  return (
    <div className="mx-auto max-w-3xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Weather</h1>
      {state.status === 'loading' && <Spinner />}
      {state.status === 'error' && state.error && <ErrorMessage message={state.error} />}
      {state.status === 'ready' && state.current && (
        <main className="space-y-4">
          <TodayCard current={state.current} />
          <DayGrid days={state.days} />
        </main>
      )}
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