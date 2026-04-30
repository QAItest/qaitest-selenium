@TEST-401 @java @env_ui
Feature: Example Selenium workflow in Java

  Scenario: Open the Selenium example page in Java
    Given an example browser context is initialized in Java
    When the user opens the Selenium example page in Java
    Then the Java Selenium example should pass
