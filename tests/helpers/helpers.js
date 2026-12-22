const ENVIRONMENT = process.env.ENVIRONMENT || 'test'

export const TEST_SUITE_BASE_URL = `https://fcp-sfd-frontend-internal.${ENVIRONMENT}.cdp-int.defra.cloud`

// Signs in through Microsoft Entra with the test account from the ENTRA_USERNAME and ENTRA_PASSWORD secrets
export async function signIn(page) {
  const { ENTRA_USERNAME, ENTRA_PASSWORD } = process.env
  if (!ENTRA_USERNAME || !ENTRA_PASSWORD) {
    throw new Error('Set ENTRA_USERNAME and ENTRA_PASSWORD')
  }

  await page.goto(`${TEST_SUITE_BASE_URL}/auth/sign-in`)

  await page.locator('input[name="loginfmt"]').fill(ENTRA_USERNAME)
  await page.locator('#idSIButton9').click()
  await page.locator('input[name="passwd"]').fill(ENTRA_PASSWORD)
  await page.locator('#idSIButton9').click()

  // "Stay signed in?" is not always shown
  const staySignedIn = page.locator('#idBtn_Back')
  const signedIn = page.waitForURL(`${TEST_SUITE_BASE_URL}/**`)
  await Promise.race([
    signedIn,
    staySignedIn
      .waitFor({ timeout: 15000 })
      .then(() => staySignedIn.click())
      .catch(() => {})
  ])
  await signedIn
}
