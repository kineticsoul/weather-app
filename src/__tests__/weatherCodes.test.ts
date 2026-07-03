import { describe, it, expect } from 'vitest'
import { describeToIcon, weatherCodeToInfo } from '../utils/weatherCodes'

describe('describeToIcon', () => {
  it('maps sunny/cloudy/rain text to icons', () => {
    expect(describeToIcon('Sunny')).toBe('☀️')
    expect(describeToIcon('Partly cloudy')).toBe('⛅')
    expect(describeToIcon('Light rain shower')).toBe('🌧️')
  })
  it('falls back for unknown text', () => {
    expect(describeToIcon('Xyzzy')).toBe('🌡️')
  })
})

describe('weatherCodeToInfo', () => {
  it('maps known WMO codes', () => {
    expect(weatherCodeToInfo(0)).toEqual({ label: 'Clear sky', icon: '☀️' })
    expect(weatherCodeToInfo(61).label).toBe('Light rain')
    expect(weatherCodeToInfo(95).icon).toBe('⛈️')
  })
  it('returns a default for unknown codes', () => {
    expect(weatherCodeToInfo(1234)).toEqual({ label: 'Unknown', icon: '❓' })
  })
})