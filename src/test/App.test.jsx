
import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import App from '../App'

describe('Mofolam Designs Homepage', () => {
  it('renders the Mofolam Designs brand name', () => {
    render(<App />)

    expect(screen.getAllByText('Mofolam').length).toBeGreaterThan(0)
    expect(screen.getAllByText('DESIGNS').length).toBeGreaterThan(0)
  })

  it('displays the main hero heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /made to *stand out/i })
    ).toBeInTheDocument()
  })

  it('displays all three fabric collections', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Ankara' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Adire' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Lace' })).toBeInTheDocument()
  })

  it('displays the Ready-to-Wear section', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /express yourself/i })
    ).toBeInTheDocument()
  })

  it('provides the correct WhatsApp contact link', () => {
    render(<App />)

    const contactSection = document.querySelector('#contact')

    const whatsappLink = within(contactSection).getByRole('link', {
      name: /chat with us on whatsapp/i,
    })

    expect(whatsappLink).toHaveAttribute(
      'href',
      'https://wa.me/2348168235316'
    )
  })

  it('displays the official Mofolam Designs website', () => {
    render(<App />)

    expect(
      screen.getByRole('link', {
        name: 'www.mofolamdesigns.com.ng',
      })
    ).toHaveAttribute('href', 'https://www.mofolamdesigns.com.ng')
  })
})
