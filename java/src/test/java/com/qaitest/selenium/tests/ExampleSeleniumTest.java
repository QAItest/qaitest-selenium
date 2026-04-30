package com.qaitest.selenium.tests;

import com.qaitest.selenium.steps.ExampleSteps;
import java.time.Duration;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

public class ExampleSeleniumTest {
  @Test
  void testExampleWorkflow() {
    ChromeOptions options = new ChromeOptions();
    if (!"false".equalsIgnoreCase(System.getenv().getOrDefault("SELENIUM_HEADLESS", "true"))) {
      options.addArguments("--headless=new", "--window-size=1440,900");
    }

    WebDriver driver = new ChromeDriver(options);
    driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(5));
    try {
      ExampleSteps.ExampleContext context = ExampleSteps.initialize(driver);
      ExampleSteps.openExamplePage(context);
      ExampleSteps.expectExamplePage(context);
    } finally {
      driver.quit();
    }
  }
}
