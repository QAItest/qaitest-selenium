@TEST-201 @typescript @env_ui
Feature: Example Selenium workflow in TypeScript

  Scenario: Open the Selenium example page in TypeScript
    Given an example browser context is initialized in TypeScript
    When the user opens the Selenium example page in TypeScript
    Then the TypeScript Selenium example should pass
