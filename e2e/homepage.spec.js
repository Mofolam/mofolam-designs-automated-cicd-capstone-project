
import { test, expect } from '@playwright/test'

test.describe('Mofolam Designs Homepage', () => {
  test('should display the brand name', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByText('Mofolam').first()).toBeVisible()
  })

  test('should display the main hero heading', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', { name: /made to.*stand out/i })
    ).toBeVisible()
  })

  test('should display all three fabric collections', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'Ankara' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Adire' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Lace' })).toBeVisible()
  })

  test('should display the Ready-to-Wear section', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', { name: /express yourself/i })
    ).toBeVisible()
  })

  test('should provide the correct WhatsApp contact link', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('link', { name: /chat with us on whatsapp/i })
    ).toHaveAttribute('href', 'https://wa.me/2348168235316')
  })
})
