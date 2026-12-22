Feature: Sign in

  Staff sign in with Microsoft Entra and land on the SBI search page.

  @smoke @signIn
  Scenario: Signing in takes staff to the SBI search page
    Given I am signed in
    Then the page URL should end with "/search-sbi"
    And the page heading should be "Search by single business identifier (SBI)"
    And the "Sign out" link should point to "/auth/sign-out"
