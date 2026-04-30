from __future__ import annotations

import os
from pathlib import Path

import pytest
from selenium import webdriver
from selenium.webdriver.chrome.options import Options


FEATURES_ONLY = os.getenv("FEATURES_ONLY", "").strip()


def iter_feature_files(root: str = "tests/features") -> list[Path]:
    base = Path(root)
    if not base.exists():
        return []
    all_features = sorted(base.rglob("*.feature"))
    if not FEATURES_ONLY:
        return all_features
    selected = {item.strip() for item in FEATURES_ONLY.split(",") if item.strip()}
    return [path for path in all_features if path.as_posix() in selected or path.name in selected]


@pytest.fixture
def driver():
    options = Options()
    if os.getenv("SELENIUM_HEADLESS", "true").lower() != "false":
        options.add_argument("--headless=new")
        options.add_argument("--window-size=1440,900")

    driver_instance = webdriver.Chrome(options=options)
    driver_instance.implicitly_wait(int(os.getenv("SELENIUM_IMPLICIT_TIMEOUT_SECONDS", "5")))
    yield driver_instance
    driver_instance.quit()
