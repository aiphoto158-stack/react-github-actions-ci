// @vitest-environment jsdom

import { afterEach, describe, it, expect } from 'vitest'
import {
  render,
  screen,
  fireEvent,
  cleanup
} from '@testing-library/react'

import '@testing-library/jest-dom/vitest'
import App from './App.jsx'

// Clean up after every test
afterEach(() => {
  cleanup()
})

describe('App Component', () => {

  it('should display Get started heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Get started' })
    ).toBeInTheDocument()
  })

  it('should increase count when button is clicked', () => {
    render(<App />)

    const button = screen.getByRole('button', {
      name: 'Count is 0'
    })

    fireEvent.click(button)

    expect(
      screen.getByRole('button', { name: 'Count is 1' })
    ).toBeInTheDocument()
  })

})