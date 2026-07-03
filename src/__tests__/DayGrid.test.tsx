import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DayGrid } from '../components/DayGrid'
import type { DailyWeather } from '../types'

const days: DailyWeather[] = [
    { date: '2026-06-29', tempMax: 20, tempMin: 10, weatherCode: 0, precipitation: 0, windMax: 5, kind: 'history' },
    { date: '2026-06-30', tempMax: 21, tempMin: 11, weatherCode: 1, precipitation: 0, windMax: 6, kind: 'history' },
    { date: '2026-07-01', tempMax: 22, tempMin: 12, weatherCode: 2, precipitation: 0, windMax: 7, kind: 'history' },
    { date: '2026-07-02', tempMax: 23, tempMin: 13, weatherCode: 3, precipitation: 0, windMax: 8, kind: 'today' },
    { date: '2026-07-03', tempMax: 24, tempMin: 14, weatherCode: 61, precipitation: 3, windMax: 9, kind: 'forecast' },
    { date: '2026-07-04', tempMax: 25, tempMin: 15, weatherCode: 71, precipitation: 4, windMax: 10, kind: 'forecast' },
    { date: '2026-07-05', tempMax: 26, tempMin: 16, weatherCode: 95, precipitation: 5, windMax: 11, kind: 'forecast' },
]

describe('DayGrid', () => {
    it('renders one listitem per day and marks today', () => {
        render(<DayGrid days={days} selectedDate="2026-07-02" onSelect={() => { }} />)
        expect(screen.getAllByRole('listitem')).toHaveLength(7)
        expect(screen.getByText('Today')).toBeInTheDocument()
    })

    it('marks exactly one tile as pressed', () => {
        render(<DayGrid days={days} selectedDate="2026-07-02" onSelect={() => { }} />)
        const pressed = screen.getAllByRole('button').filter((b) => b.getAttribute('aria-pressed') === 'true')
        expect(pressed).toHaveLength(1)
    })

    it('calls onSelect when a tile is clicked', async () => {
        const onSelect = vi.fn()
        render(<DayGrid days={days} selectedDate="2026-07-02" onSelect={onSelect} />)
        await userEvent.click(screen.getAllByRole('button')[4])
        expect(onSelect).toHaveBeenCalledWith('2026-07-03')
    })
})
