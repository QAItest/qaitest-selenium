using OpenQA.Selenium;

namespace QAItest.Selenium.DotNet.Tests.Steps;

public static class ExampleSteps
{
    public sealed class ExampleContext
    {
        public IWebDriver Driver { get; init; } = default!;
        public bool Executed { get; set; }
    }

    public static ExampleContext Initialize(IWebDriver driver) => new() { Driver = driver, Executed = false };

    public static Task OpenExamplePageAsync(ExampleContext context)
    {
        context.Executed = true;
        context.Driver.Navigate().GoToUrl("https://www.selenium.dev/selenium/web/web-form.html");
        return Task.CompletedTask;
    }

    public static Task ExpectExamplePageAsync(ExampleContext context)
    {
        var heading = context.Driver.FindElement(By.TagName("h1")).Text;
        if (!context.Executed)
        {
            throw new InvalidOperationException("Scenario did not execute.");
        }
        if (context.Driver.Title != "Web form" || heading != "Web form")
        {
            throw new InvalidOperationException("Unexpected Selenium example page state.");
        }
        return Task.CompletedTask;
    }
}
