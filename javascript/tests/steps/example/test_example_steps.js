const { By, until } = require("selenium-webdriver");
const config = require("../../../selenium.config");

async function initializeExampleContext(driver) {
  return { driver, executed: false };
}

async function openSeleniumExamplePage(context) {
  context.executed = true;
  await context.driver.get(config.baseUrl);
}

async function expectSeleniumExample(context) {
  await context.driver.wait(until.titleIs("Web form"), config.explicitTimeoutMs);
  const heading = await context.driver.findElement(By.tagName("h1")).getText();
  if (!context.executed) {
    throw new Error("Example scenario did not execute.");
  }
  if (heading !== "Web form") {
    throw new Error(`Unexpected heading: ${heading}`);
  }
}

module.exports = {
  initializeExampleContext,
  openSeleniumExamplePage,
  expectSeleniumExample
};
