import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App.jsx'

afterEach(cleanup)

describe('web admin shared UI', () => {
  it('renders shared components and completes the customer dialog flow', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'AirVault home' })).toBeTruthy()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeTruthy()
    expect(screen.getByRole('contentinfo')).toBeTruthy()

    const email = screen.getByRole('textbox', { name: 'Notification email' })
    expect(email.type).toBe('email')
    fireEvent.change(email, { target: { value: 'admin@example.invalid' } })
    expect(email.value).toBe('admin@example.invalid')

    fireEvent.click(screen.getByRole('button', { name: 'Add a customer' }))
    expect(screen.getByRole('dialog', { name: 'Create customer' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
