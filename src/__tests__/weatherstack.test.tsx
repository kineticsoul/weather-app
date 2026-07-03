import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { WeatherProvider, useWeather } from '../context/WeatherContext'

const okPayload = {
  current: { temperature: 25, weather_descriptions: ['Sunny'], weather_code: 113, humidity: 40, wind_speed: 12 },
}
const jsonResponse = (data: unknown) =>
  Promise.resolve({ ok: true, status: 200, json: async () => data } as Response)

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
})

function Probe() {
  const { state } = useWeather()
  return <span data-testid="temp">{state.current?.temperature ?? ''}</span>
}

describe('WeatherProvider', () => {
  it('fetches on mount and exposes the current weather', async () => {
    vi.stubEnv('VITE_WEATHERSTACK_KEY', 'test-key')
    vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse(okPayload))
    render(<WeatherProvider><Probe /></WeatherProvider>)
    await waitFor(() => expect(screen.getByTestId('temp')).toHaveTextContent('25'))
  })

  it('throws when useWeather is used outside a provider', () => {
    const Bare = () => { useWeather(); return null }
    expect(() => render(<Bare />)).toThrow(/WeatherProvider/)
  })
})