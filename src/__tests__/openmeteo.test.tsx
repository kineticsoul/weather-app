import { describe, it, expect, vi, afterEach } from 'vitest'
import { parseForecast, fetchForecast } from '../api/openmeteo.ts'

const raw = {
    daily: {
        time: ['2026-06-29', '2026-06-30', '2026-07-01', '2026-07-02', '2026-07-03', '2026-07-04', '2026-07-05'],
        weather_code: [0, 1, 2, 3, 61, 71, 95],
        temperature_2m_max: [20, 21, 22, 23, 24, 25, 26],
        temperature_2m_min: [10, 11, 12, 13, 14, 15, 16],
        precipitation_sum: [0, 0, 1, 2, 3, 4, 5],
        wind_speed_10m_max: [5, 6, 7, 8, 9, 10, 11],
    },
}
const jsonResponse = (data: unknown, ok = true, status = 200) =>
    Promise.resolve({ ok, status, json: async () => data } as Response)

afterEach(() => vi.restoreAllMocks())

describe('parseForecast', () => {
    it('builds 7 days tagged history/today/forecast', () => {
        const days = parseForecast(raw)
        expect(days).toHaveLength(7)
        expect(days.map((d) => d.kind)).toEqual(['history', 'history', 'history', 'today', 'forecast', 'forecast', 'forecast'])
        expect(days[4]).toEqual({ date: '2026-07-03', tempMax: 24, tempMin: 14, weatherCode: 61, precipitation: 3, windMax: 9, kind: 'forecast' })
    })
    it('throws on a malformed response', () => {
        expect(() => parseForecast({})).toThrow(/malformed/i)
    })
})

describe('fetchForecast', () => {
    it('returns 7 days on success', async () => {
        vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse(raw))
        expect(await fetchForecast()).toHaveLength(7)
    })
})