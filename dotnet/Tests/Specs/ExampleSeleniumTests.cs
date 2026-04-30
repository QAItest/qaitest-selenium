using NUnit.Framework;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using QAItest.Selenium.DotNet.Tests.Steps;

namespace QAItest.Selenium.DotNet.Tests.Specs;

public class ExampleSeleniumTests
{
    [Test]
    public async Task TestExampleWorkflow()
    {
        var options = new ChromeOptions();
        if (!string.Equals(Environment.GetEnvironmentVariable("SELENIUM_HEADLESS"), "false", StringComparison.OrdinalIgnoreCase))
        {
            options.AddArgument("--headless=new");
            options.AddArgument("--window-size=1440,900");
        }

        using IWebDriver driver = new ChromeDriver(options);
        driver.Manage().Timeouts().ImplicitWait = TimeSpan.FromSeconds(5);

        var exampleContext = ExampleSteps.Initialize(driver);
        await ExampleSteps.OpenExamplePageAsync(exampleContext);
        await ExampleSteps.ExpectExamplePageAsync(exampleContext);
    }
}
