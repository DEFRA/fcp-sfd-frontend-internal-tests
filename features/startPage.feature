Feature: Start page

  The first page staff see before signing in. Read only, no sign in needed.

  @smoke @startPage
  Scenario: The start page loads and links to sign in
    When I request "/"
    Then the response status should be 200
    And the page URL should end with "/"
    And the page title should be "Farm and Land Service"
    And the page heading should be "Sign into Single Front Door"
    And the "Sign in" link should point to "/auth/sign-in"