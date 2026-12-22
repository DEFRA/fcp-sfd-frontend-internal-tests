# fcp-sfd-frontend-internal-tests

Journey tests for [fcp-sfd-frontend-internal](https://github.com/DEFRA/fcp-sfd-frontend-internal), the staff-facing Single Front Door service.

Built with [Cucumber.js](https://github.com/cucumber/cucumber-js) and the [Playwright](https://playwright.dev/) library, with [Allure](https://allurereport.org/) reports. It uses the same stack and conventions as [fcp-sfd-auto-test-suite](https://github.com/DEFRA/fcp-sfd-auto-test-suite), so people can work across both.

- [Local development](#local-development)
- [Running on CDP](#running-on-cdp)
- [Writing tests](#writing-tests)
- [Licence](#licence)

## Local development

### Requirements

Node.js `>= v24` and npm `>= v11`. With [nvm](https://github.com/creationix/nvm):

```bash
nvm use
```

### Setup

```bash
npm install
npm run setup:husky
npx playwright install chromium
```

`.npmrc` sets `ignore-scripts=true`, so `npm install` does not set up the pre-commit hook. `npm run setup:husky` does.

### Running the tests

The tests run against the deployed service. `ENVIRONMENT` picks it and defaults to `test`, which gives `https://fcp-sfd-frontend-internal.test.cdp-int.defra.cloud`.

```bash
npm test                      # everything except @knownIssue
npm run test:smoke            # @smoke only
ENVIRONMENT=dev npm test      # another environment
npx cucumber-js --tags '@startPage'
```

Scenarios that sign in (`@signIn`) use the Entra test account. Set `ENTRA_USERNAME` and `ENTRA_PASSWORD` in your shell before running them. Never commit the password. On CDP they are secrets on the test suite. Outside Test, the sign-in scenario is skipped if they are not set.

Generate the Allure report with `npm run report` (needs Java).

### Checks

```bash
npm run format:check
npm run lint
```

The pre-commit hook runs these plus `sfd-id-check`, which blocks real-looking CRNs and SBIs. The same checks run on every pull request.

## Running on CDP

Tests are run from the CDP Portal under Test Suites > `fcp-sfd-frontend-internal-tests`. A new image is built and published when a pull request is merged into `main` (see `.github/workflows/publish.yml`).

On CDP, `entrypoint.sh` runs `npm test`, publishes the Allure report to S3 with `bin/publish-tests.sh` and exits with 1 if any test failed. `CDP_PROXY=true` is set in cdp-app-config so the browser can reach sites outside CDP (for example the Entra sign in page). `ENTRA_USERNAME` and `ENTRA_PASSWORD` are set as secrets in the CDP Portal (Test only so far).

## Writing tests

- Features live in `features/`, step definitions in `tests/steps/`, shared code in `tests/helpers/`.
- Reuse existing steps before adding new ones. Generic page checks are in `tests/steps/pageAssertions.steps.js`.
- Check the h1, page title, URL and key links, not just the status code.
- Never hard-code CRNs, SBIs or names.
- Tag scenarios by area (for example `@startPage`). `@smoke` marks the quick checks.

## Licence

THIS INFORMATION IS LICENSED UNDER THE CONDITIONS OF THE OPEN GOVERNMENT LICENCE found at:

<http://www.nationalarchives.gov.uk/doc/open-government-licence/version/3>

The following attribution statement MUST be cited in your products and applications when using this information.

> Contains public sector information licensed under the Open Government licence v3

### About the licence

The Open Government Licence (OGL) was developed by the Controller of Her Majesty's Stationery Office (HMSO) to enable
information providers in the public sector to license the use and re-use of their information under a common open
licence.

It is designed to encourage use and re-use of information freely and flexibly, with only a few conditions.
