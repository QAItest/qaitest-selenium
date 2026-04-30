import { By, until, type ThenableWebDriver } from "selenium-webdriver";
import config from "../../../selenium.config";

export type ExampleContext = {
  driver: ThenableWebDriver;
  executed: boolean;
};

export async function initializeExampleContext(driver: ThenableWebDriver): Promise<ExampleContext> {
  return { driver, executed: false };
}

export async function openSeleniumExamplePage(context: ExampleContext): Promise<void> {
  context.executed = true;
  await context.driver.get(config.baseUrl);
}

export async function expectSeleniumExample(context: ExampleContext): Promise<void> {
  await context.driver.wait(until.titleIs("Web form"), config.explicitTimeoutMs);
  const heading = await context.driver.findElement(By.tagName("h1")).getText();
  if (!context.executed) {
    throw new Error("Example scenario did not execute.");
  }
  if (heading !== "Web form") {
    throw new Error(`Unexpected heading: ${heading}`);
  }
}
