const chrome = require("selenium-webdriver/chrome");
const { Builder } = require("selenium-webdriver");
const config = require("../../selenium.config");
const {
  initializeExampleContext,
  openSeleniumExamplePage,
  expectSeleniumExample
} = require("../steps/example/test_example_steps");

describe("TEST-101 example workflow", function () {
  this.timeout(120000);

  let driver;

  before(async function () {
    const options = new chrome.Options();
    if (config.headless) {
      options.addArguments("--headless=new", "--window-size=1440,900");
    }

    let builder = new Builder().forBrowser(config.browserName);
    if (config.remoteUrl) {
      builder = builder.usingServer(config.remoteUrl);
    }
    driver = await builder.setChromeOptions(options).build();
    await driver.manage().setTimeouts({ implicit: config.implicitTimeoutMs });
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it("opens the Selenium example page", async function () {
    const context = await initializeExampleContext(driver);
    await openSeleniumExamplePage(context);
    await expectSeleniumExample(context);
  });
});
