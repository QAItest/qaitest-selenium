from pathlib import Path

from pytest_bdd import given, scenarios, then, when
from selenium.webdriver.common.by import By

FEATURE_FILE = Path(__file__).resolve().parents[2] / "features" / "example" / "TEST-301.feature"
scenarios(str(FEATURE_FILE))


@given("an example browser context is initialized in Python")
def example_context(driver):
    return {"driver": driver, "executed": False}


@when("the user opens the Selenium example page in Python")
def open_homepage(example_context):
    example_context["executed"] = True
    example_context["driver"].get("https://www.selenium.dev/selenium/web/web-form.html")


@then("the Python Selenium example should pass")
def expect_homepage(example_context):
    assert example_context["executed"] is True
    assert example_context["driver"].title == "Web form"
    assert example_context["driver"].find_element(By.TAG_NAME, "h1").text == "Web form"
