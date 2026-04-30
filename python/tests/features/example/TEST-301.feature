@TEST-301 @python @env_ui
Feature: Example Selenium workflow in Python

  Scenario: Open the Selenium example page in Python
    Given an example browser context is initialized in Python
    When the user opens the Selenium example page in Python
    Then the Python Selenium example should pass
