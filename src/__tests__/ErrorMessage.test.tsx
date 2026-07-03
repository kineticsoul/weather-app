import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ErrorMessage } from '../components/ErrorMessage'

describe('ErrorMessage', () => {
  it('renders the message in an alert', () => {
    render(<ErrorMessage message="Could not load weather." />)
    expect(screen.getByRole('alert')).toHaveTextContent('Could not load weather.')
  })
})