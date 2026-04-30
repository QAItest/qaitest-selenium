@TEST-101 @javascript @env_ui
Feature: Example Selenium workflow in JavaScript

  Scenario: Open the Selenium example page in JavaScript
    Given an example browser context is initialized in JavaScript
    When the user opens the Selenium example page in JavaScript
    Then the JavaScript Selenium example should pass
