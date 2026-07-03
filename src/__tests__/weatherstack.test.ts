import { describe, it, expect, vi, afterEach } from 'vitest'
import { parseWeatherStack, fetchCurrentWeather } from '../api/weatherstack'

const okPayload = {
  current: {
    temperature: 19,
    weather_descriptions: ['Partly cloudy'],
    weather_code: 116,
    humidity: 70,
    wind_speed: 14,
  },
}
const jsonResponse = (data: unknown, ok = true, status = 200) =>
  Promise.resolve({ ok, status, json: async () => data } as Response)

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
})

describe('parseWeatherStack', () => {
  it('maps a successful payload to CurrentWeather', () => {
    expect(parseWeatherStack(okPayload)).toEqual({
      temperature: 19,
      description: 'Partly cloudy',
      weatherCode: 116,
      humidity: 70,
      windSpeed: 14,
    })
  })

  it('throws on success:false', () => {
    expect(() => parseWeatherStack({ success: false, error: { info: 'bad key' } })).toThrow('bad key')
  })
})

describe('fetchCurrentWeather', () => {
  it('throws when no key is configured', async () => {
    vi.stubEnv('VITE_WEATHERSTACK_KEY', '')
    await expect(fetchCurrentWeather()).rejects.toThrow(/key/i)
  })

  it('fetches and parses with a key', async () => {
    vi.stubEnv('VITE_WEATHERSTACK_KEY', 'test-key')
    vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse(okPayload))
    expect((await fetchCurrentWeather()).temperature).toBe(19)
  })
})