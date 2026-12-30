import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App.jsx'

afterEach(cleanup)

describe('public website shared UI', () => {
  it('renders shared components and completes the contact dialog flow', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'AirVault home' })).toBeTruthy()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeTruthy()
    expect(screen.getByRole('contentinfo')).toBeTruthy()

    const email = screen.getByRole('textbox', { name: 'Email address' })
    expect(email.type).toBe('email')
    fireEvent.change(email, { target: { value: 'visitor@example.invalid' } })
    expect(email.value).toBe('visitor@example.invalid')

    fireEvent.click(screen.getByRole('button', { name: 'Talk to our team' }))
    expect(screen.getByRole('dialog', { name: 'Let’s find the right solution' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Got it' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
