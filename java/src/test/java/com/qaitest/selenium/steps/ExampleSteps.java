package com.qaitest.selenium.steps;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public final class ExampleSteps {
  private ExampleSteps() {}

  public static ExampleContext initialize(WebDriver driver) {
    return new ExampleContext(driver, false);
  }

  public static void openExamplePage(ExampleContext context) {
    context.executed = true;
    context.driver.get("https://www.selenium.dev/selenium/web/web-form.html");
  }

  public static void expectExamplePage(ExampleContext context) {
    String title = context.driver.getTitle();
    String heading = context.driver.findElement(By.tagName("h1")).getText();
    if (!context.executed) {
      throw new IllegalStateException("Scenario did not execute");
    }
    if (!"Web form".equals(title) || !"Web form".equals(heading)) {
      throw new IllegalStateException("Unexpected Selenium example page state");
    }
  }

  public static final class ExampleContext {
    public final WebDriver driver;
    public boolean executed;

    public ExampleContext(WebDriver driver, boolean executed) {
      this.driver = driver;
      this.executed = executed;
    }
  }
}
