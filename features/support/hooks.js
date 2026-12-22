import {
  Before,
  After,
  BeforeAll,
  AfterAll,
  setDefaultTimeout,
  Status
} from '@cucumber/cucumber'
import { chromium } from 'playwright'

let browser

setDefaultTimeout(60 * 1000)

const useCdpProxy = process.env.CDP_PROXY === 'true'

async function launchBrowser() {
  const launchOptions = { headless: true }

  if (useCdpProxy) {
    launchOptions.proxy = { server: 'http://localhost:3128' }
    launchOptions.args = [
      '--disable-background-networking',
      '--dns-prefetch-disable'
    ]
  }

  return chromium.launch(launchOptions)
}

// One browser per worker, a new context per scenario so cookies and sessions don't leak
BeforeAll(async function () {
  browser = await launchBrowser()
})

Before(async function () {
  if (!browser?.isConnected()) {
    browser = await launchBrowser()
  }

  this.context = await browser.newContext()
  this.page = await this.context.newPage()
})

// Screenshot before the context closes. Not on Microsoft sign-in pages, which show the account name
After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    try {
      if (!this.page.url().startsWith('https://login.microsoftonline.com')) {
        const screenshot = await this.page.screenshot({ fullPage: true })
        this.attach(screenshot, 'image/png')
      }
      this.attach(`URL at failure: ${this.page.url()}`, 'text/plain')
    } catch {
      // Page already closed; the failure itself is still reported
    }
  }

  if (this.context) await this.context.close()
})

AfterAll(async function () {
  if (browser?.isConnected()) await browser.close()
  browser = null
})
