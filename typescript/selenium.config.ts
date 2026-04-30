const config = {
  baseUrl: process.env.SELENIUM_BASE_URL || "https://www.selenium.dev/selenium/web/web-form.html",
  browserName: process.env.SELENIUM_BROWSER || "chrome",
  remoteUrl: process.env.SELENIUM_REMOTE_URL || "",
  headless: (process.env.SELENIUM_HEADLESS || "true").toLowerCase() !== "false",
  implicitTimeoutMs: Number(process.env.SELENIUM_IMPLICIT_TIMEOUT_MS || "5000"),
  explicitTimeoutMs: Number(process.env.SELENIUM_EXPLICIT_TIMEOUT_MS || "10000")
};

export default config;
