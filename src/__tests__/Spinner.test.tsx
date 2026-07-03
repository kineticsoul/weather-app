import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Spinner } from '../components/Spinner'

describe('Spinner', () => {
    it('has a status role with loading text', () => {
        render(<Spinner />)
        expect(screen.getByRole('status')).toHaveTextContent(/loading/i)
    })
})