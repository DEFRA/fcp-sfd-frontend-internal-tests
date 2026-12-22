import { When } from '@cucumber/cucumber'
import { TEST_SUITE_BASE_URL } from '../helpers/helpers.js'

When('I request {string}', async function (path) {
  this.response = await this.page.goto(`${TEST_SUITE_BASE_URL}${path}`)
})
