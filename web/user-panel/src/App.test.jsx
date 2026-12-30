import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App.jsx'

afterEach(cleanup)

describe('user panel shared UI', () => {
  it('renders shared components and completes the account dialog flow', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'AirVault home' })).toBeTruthy()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeTruthy()
    expect(screen.getByRole('contentinfo')).toBeTruthy()

    const email = screen.getByRole('textbox', { name: 'Account email' })
    expect(email.type).toBe('email')
    fireEvent.change(email, { target: { value: 'customer@example.invalid' } })
    expect(email.value).toBe('customer@example.invalid')

    fireEvent.click(screen.getByRole('button', { name: 'View account options' }))
    expect(screen.getByRole('dialog', { name: 'Account options' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
