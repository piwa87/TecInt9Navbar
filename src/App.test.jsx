import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import App from './App'

vi.mock('./api', () => ({ fetchExcursions: async () => [] }))
vi.mock('@iconify/react', () => ({
  Icon: ({ icon, onClick }) => <button onClick={onClick}>{icon}</button>,
}))

afterEach(() => {
  cleanup()
  window.history.replaceState({}, '', '/')
})

test.each([
  ['Participant', 'healthicons:travel', '/excursions', 'Join Excursion'],
  ['Organizer', 'clarity:administrator-solid', '/admin', 'Excursions'],
])('%s can open their excursion page', async (role, icon, path, link) => {
  render(<App />)
  expect(screen.getByText(role)).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: icon }))
  expect(await screen.findByRole('link', { name: link })).toBeTruthy()
  expect(window.location.pathname).toBe(path)
})
