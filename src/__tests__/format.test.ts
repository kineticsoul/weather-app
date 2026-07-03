import { describe, it, expect } from 'vitest'
import { formatTemp } from '../utils/format'

describe('formatTemp', () => {
  it('rounds and appends °C', () => {
    expect(formatTemp(23.6)).toBe('24°C')
  })
})