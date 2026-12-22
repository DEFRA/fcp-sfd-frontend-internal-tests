import { Given, When } from '@cucumber/cucumber'
import { ENVIRONMENT, TEST_SUITE_BASE_URL, signIn } from '../helpers/helpers.js'

Given('I am signed in', async function () {
  // The Entra test account only exists on Test so far; elsewhere skip rather than fail
  if (ENVIRONMENT !== 'test' && !process.env.ENTRA_USERNAME) return 'skipped'
  await signIn(this.page)
})

When('I request {string}', async function (path) {
  const finalResponse = await this.page.goto(`${TEST_SUITE_BASE_URL}${path}`)
  // goto returns the last response after redirects; keep the one for the requested URL
  let request = finalResponse.request()
  while (request.redirectedFrom()) request = request.redirectedFrom()
  this.response = await request.response()
})
