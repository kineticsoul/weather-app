import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { TodayCard } from '../components/TodayCard'
import type { CurrentWeather } from '../types'

const current: CurrentWeather = {
    temperature: 25, description: 'Sunny', weatherCode: 113, humidity: 40, windSpeed: 12, source: 'weatherstack'
}

describe('TodayCard', () => {
    it('shows the raw current values', () => {
        render(<TodayCard current={current} />)
        expect(screen.getByRole('heading', { name: /today/i })).toBeInTheDocument()
        expect(screen.getByText('25')).toBeInTheDocument()
        expect(screen.getByText('Sunny')).toBeInTheDocument()
        expect(screen.getByText(/40/)).toBeInTheDocument()
    })
})