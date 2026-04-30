import { Builder } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";
import config from "../../selenium.config";
import {
  initializeExampleContext,
  openSeleniumExamplePage,
  expectSeleniumExample
} from "../steps/example/test_example_steps";

describe("TEST-201 example workflow", function () {
  this.timeout(120000);

  let driver: Awaited<ReturnType<Builder["build"]>>;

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
