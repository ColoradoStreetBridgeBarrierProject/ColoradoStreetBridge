"""Optional browser regressions for a built checkout. Requires Python Playwright."""
import os
from pathlib import Path
from urllib.parse import unquote, urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
BASE = "https://guide.test/"

def serve(route):
    url = route.request.url
    dest = (ROOT / unquote(urlsplit(url).path.lstrip("/"))).resolve()
    if dest.is_dir():
        dest /= "index.html"
    if url.startswith(BASE) and ROOT in dest.parents and dest.is_file():
        route.fulfill(path=dest)
    else:
        route.abort()

def check(browser, width, height):
    page = browser.new_page(viewport=dict(width=width, height=height), reduced_motion="reduce")
    page.set_default_timeout(4500)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/*", serve)

    def settled():
        page.evaluate("new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))")

    def visible_focus():
        return page.evaluate("""() => {
          const rect=document.activeElement.getBoundingClientRect();
          const top=Math.max(0,...Array.from(document.querySelectorAll('.topbar,.return-search'),el=>el.getBoundingClientRect().bottom));
          return rect.top>=top && rect.bottom<=innerHeight;
        }""")

    page.goto(BASE + "sources/")
    page.locator(".skip").press("Enter")
    notes = []
    for _ in range(90):
        page.keyboard.press("Tab")
        settled()
        key = page.evaluate("document.activeElement.closest('details')?.id")
        if key and key.startswith("csb-source-"):
            assert visible_focus(), key
            notes.append(key)
        if key == "corrections":
            break
    assert key == "corrections"
    assert notes == [f"csb-source-{i}" for i in range(1, 52)]
    page.goto(BASE + "sources/#csb-source-31")
    settled()
    assert page.locator("#csb-source-31[open] > summary:focus").count() and visible_focus()
    page.keyboard.press("Space")
    page.keyboard.press("Tab")
    assert page.locator("#csb-source-32 > summary:focus").count()

    page.goto(BASE + "who-said-what/")
    button = page.locator("#toggle-dates")
    button.press("Enter")
    assert page.locator(".remark-card:visible").count() == 76
    button.press("Space")
    assert not page.locator(".remark-card:visible").count()
    page.locator("#speaker-controls summary").press("Enter")
    page.locator("#speaker-year").select_option("2024")
    page.locator(".meeting-heading").first.press("Enter")
    if page.locator("#menu-toggle").is_visible():
        page.locator("#menu-toggle").press("Enter")
    page.locator("#tab-budget").click()
    page.go_back()
    settled()
    assert page.locator("#speaker-year").input_value() == "2024"
    assert page.locator(".meeting-group[open]").count() == 1

    for query, index, use_back in [("December%202019",0,True),("current%20status",0,False),
                                    ("Gordo",12,False),("Gordo",12,True)]:
        page.goto(BASE + "search/?q=" + query)
        result = page.locator(".search-results a").nth(index)
        result.scroll_into_view_if_needed()
        result.press("Enter")
        settled()
        assert page.locator(".return-search a").is_visible()
        if query == "Gordo":
            assert "Gordo" in page.evaluate("document.activeElement.innerText") and visible_focus()
        if query.startswith("December"):
            assert page.locator("#passage-forecasts-4:focus").count()
            assert page.evaluate("""() => {
              const el = document.activeElement;
              const node = [...el.childNodes].find(n=>n.data?.includes('December 2019'));
              const pos = node.data.indexOf('December 2019');
              const line = new Range();
              line.setStart(node,pos); line.setEnd(node,pos+13);
              const y = line.getBoundingClientRect().top;
              return y>=document.querySelector('.return-search').getBoundingClientRect().bottom && y<innerHeight;
            }""")
        if use_back:
            page.go_back()
        else:
            page.locator(".return-search a").click()
        settled()
        assert result.evaluate("a=>a===document.activeElement") and visible_focus()
    assert not errors, errors
    page.close()
    print(width, height, "navigation passed")

if __name__ == "__main__":
    with sync_playwright() as runner:
        browser = getattr(runner, os.getenv("ENGINE", "chromium")).launch(
            executable_path=os.getenv("BROWSER_PATH"))
        for size in [(390, 844), (1366, 768)]:
            check(browser, *size)
        browser.close()
