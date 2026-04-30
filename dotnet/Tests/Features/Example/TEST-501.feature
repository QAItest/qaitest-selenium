@TEST-501 @dotnet @env_ui
Feature: Example Selenium workflow in DotNet

  Scenario: Open the Selenium example page in DotNet
    Given an example browser context is initialized in DotNet
    When the user opens the Selenium example page in DotNet
    Then the DotNet Selenium example should pass
