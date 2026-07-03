import { WeatherProvider, useWeather } from './context/WeatherContext'
import { TodayCard } from './components/TodayCard'

function WeatherView() {
  const { state } = useWeather()
  return (
    <div className="mx-auto max-w-3xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Weather</h1>
      {state.current && <TodayCard current={state.current} />}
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