import { Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

Then('the response status should be {int}', async function (status) {
  expect(this.response.status()).toBe(status)
})

Then('the page heading should be {string}', async function (heading) {
  await expect(
    this.page.getByRole('heading', { level: 1, name: heading, exact: true })
  ).toBeVisible()
})

Then('the page title should be {string}', async function (title) {
  await expect(this.page).toHaveTitle(title)
})

Then('the page URL should end with {string}', async function (path) {
  await expect(this.page).toHaveURL(new RegExp(`${escapeRegExp(path)}$`))
})

// Matches a visible link by its exact text. Not getByRole('link'): GOV.UK start buttons are <a role="button">
Then('the {string} link should point to {string}', async function (name, href) {
  const link = this.page.locator('a').filter({
    hasText: new RegExp(`^\\s*${escapeRegExp(name)}\\s*$`),
    visible: true
  })
  await expect(link).toBeVisible()
  await expect(link).toHaveAttribute('href', href)
})
