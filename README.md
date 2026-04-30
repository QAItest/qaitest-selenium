# qaitest-selenium

Open-source QA automation framework for Selenium, browser-driven UI testing, and BDD-friendly test organization across multiple languages.

Recommended software combo:
- `Selenium` for browser automation
- language-native test runners per workspace
- CI with GitLab CI, GitHub Actions, or Jenkins
- `Xray for Jira` for test case traceability, execution history, and report publishing

This repository is intentionally framework-first:
- no internal infrastructure
- no vendor-locked secrets flow
- no hardcoded application data
- no mandatory CI provider

It keeps reusable ideas from real-world automation projects:
- one dedicated subfolder per language
- explicit separation between feature intent, steps, specs, and utility helpers
- shared CI and report conventions
- optional `Xray for Jira` oriented reporting

## What this repository provides

- JavaScript Selenium workspace: [javascript](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/javascript)
- TypeScript Selenium workspace: [typescript](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/typescript)
- Python Selenium workspace: [python](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/python)
- Java Selenium workspace: [java](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/java)
- DotNet Selenium workspace: [dotnet](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/dotnet)
- CI examples: [CI](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/CI)
- Shared reports folder: [reports](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/reports)

## Language order

This repository is organized in the requested order:
1. JavaScript
2. TypeScript
3. Python
4. Java
5. DotNet

## Recommended stack

Selenium provides official language bindings, and this repository follows that model while preserving a BDD-friendly structure similar to the Python, Cypress, and Playwright repositories.

- `javascript/` uses `selenium-webdriver` with `mocha`
- `typescript/` uses `selenium-webdriver` with `typescript` and `mocha`
- `python/` uses `selenium`, `pytest`, and `pytest-bdd`
- `java/` uses `selenium-java` with JUnit-friendly test structure
- `dotnet/` uses `Selenium.WebDriver` with NUnit-friendly test structure

## Quick start

Choose one workspace and start there:

### JavaScript

```bash
cd javascript
npm install
npm run test-bdd
```

### TypeScript

```bash
cd typescript
npm install
npm run test-bdd
```

### Python

```bash
cd python
python -m pip install -e .
pytest -q
```

### Java

```bash
cd java
mvn test
```

### DotNet

```bash
cd dotnet
dotnet test
```

## Expected project layout

```text
qaitest-selenium/
|-- CI/
|-- reports/
|-- javascript/
|-- typescript/
|-- python/
|-- java/
|-- dotnet/
|-- .gitignore
|-- LICENSE
`-- README.md
```

## Workspaces

### JavaScript

- [javascript/selenium.config.js](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/javascript/selenium.config.js:1)
- [javascript/tests/features](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/javascript/tests/features)
- [javascript/tests/steps](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/javascript/tests/steps)
- [javascript/tests/specs](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/javascript/tests/specs)
- [javascript/utils](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/javascript/utils)

### TypeScript

- [typescript/selenium.config.ts](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/typescript/selenium.config.ts:1)
- [typescript/tests/features](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/typescript/tests/features)
- [typescript/tests/steps](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/typescript/tests/steps)
- [typescript/tests/specs](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/typescript/tests/specs)
- [typescript/utils](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/typescript/utils)

### Python

- [python/pyproject.toml](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/python/pyproject.toml:1)
- [python/tests/features](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/python/tests/features)
- [python/tests/steps](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/python/tests/steps)
- [python/utils](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/python/utils)

### Java

- [java/pom.xml](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/java/pom.xml:1)
- [java/src/test/resources/features](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/java/src/test/resources/features)
- [java/src/test/java/com/qaitest/selenium/steps](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/java/src/test/java/com/qaitest/selenium/steps)
- [java/src/test/java/com/qaitest/selenium/tests](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/java/src/test/java/com/qaitest/selenium/tests)
- [java/utils](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/java/utils)

### DotNet

- [dotnet/QAItest.Selenium.DotNet.csproj](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/dotnet/QAItest.Selenium.DotNet.csproj:1)
- [dotnet/Tests/Features](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/dotnet/Tests/Features)
- [dotnet/Tests/Steps](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/dotnet/Tests/Steps)
- [dotnet/Tests/Specs](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/dotnet/Tests/Specs)
- [dotnet/utils](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/dotnet/utils)

## Example test IDs

The sample workspaces use one example identifier per language:
- `TEST-101` for JavaScript
- `TEST-201` for TypeScript
- `TEST-301` for Python
- `TEST-401` for Java
- `TEST-501` for DotNet

## Utility modules

The repository keeps a utility layer per language so teams can adapt the same ideas in their preferred stack:

- secret loading
- Gherkin sanitization
- feature export
- report summarization
- Xray-oriented metadata helpers

## Xray for Jira

`Xray for Jira` is the recommended test-management combo for this repository.

Typical usage:
- keep business-readable test definitions and traceable IDs
- map scenario identifiers such as `TEST-101`, `TEST-201`, `TEST-301`, `TEST-401`, `TEST-501`
- execute Selenium flows in the language of your choice
- publish reports and evidence from CI
- transform or enrich outputs for `Xray for Jira`

## CI examples

Generic CI templates are available in [CI](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/CI):
- [CI/github-actions.yml](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/CI/github-actions.yml)
- [CI/gitlab-ci.yml](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/CI/gitlab-ci.yml)
- [CI/Jenkinsfile](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/CI/Jenkinsfile)

## Report examples

Generic JSON report examples are available in [reports](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/reports):
- [reports/cucumber-report-example.json](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/reports/cucumber-report-example.json:1)
- [reports/javascript-mocha-report-example.json](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/reports/javascript-mocha-report-example.json:1)
- [reports/typescript-mocha-report-example.json](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/reports/typescript-mocha-report-example.json:1)
- [reports/python-pytest-report-example.json](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/reports/python-pytest-report-example.json:1)
- [reports/java-junit-report-example.json](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/reports/java-junit-report-example.json:1)
- [reports/dotnet-nunit-report-example.json](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/reports/dotnet-nunit-report-example.json:1)

## License

This project uses the MIT license in [LICENSE](C:/Users/g.prospa/Documents/Team_Software/QA/5-PROJ/qaitest-selenium/LICENSE:1).
