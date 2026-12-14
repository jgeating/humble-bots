#!/usr/bin/env python3
"""
onshape_headless_browser.py — Autonomous Zero-Credit, Zero-Popup Headless Browser Bridge for Onshape.

Uses Playwright with system Google Chrome in `--headless=new` mode and the persistent
profile shared with `chrome-devtools-mcp` (`~/.cache/chrome-devtools-mcp/chrome-profile`).

Capabilities (all 0 Onshape REST API credits, 0 popup windows in headless mode):
  1. Check session authentication status headlessly:
       .venv-cad/bin/python3 cad/tools/onshape_headless_browser.py --status --url <doc_url>
  2. One-time session login (interactive or headless via ONSHAPE_EMAIL / ONSHAPE_PASSWORD):
       .venv-cad/bin/python3 cad/tools/onshape_headless_browser.py --login
  3. Autonomous headless STEP import into an Onshape document:
       .venv-cad/bin/python3 cad/tools/onshape_headless_browser.py \
         --import-step path/to/part.step \
         --url "https://cad.onshape.com/documents/f684b2d8a7d7dcb7717f03f5/w/1c1661bdc5b16e150baf6f70/e/631feff943e74d1ab6074894"
"""
from __future__ import annotations
import argparse
import json
import os
import sys
import time
from pathlib import Path
from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeoutError

DEFAULT_PROFILE_DIR = Path.home() / ".cache" / "chrome-devtools-mcp" / "chrome-profile"
DEFAULT_STORAGE_STATE = Path.home() / ".cache" / "chrome-devtools-mcp" / "onshape_storage_state.json"
DEFAULT_DOC_URL = (
    "https://cad.onshape.com/documents/5c1a41b5ef40f95144ce5634/"
    "w/06e9e6ad257732977f2651a8/e/7872825e20d1ea5f5e37e7a4"
)


def _launch_context(pw, profile_dir: Path, headless: bool = True):
    profile_dir.mkdir(parents=True, exist_ok=True)
    args = [
        "--disable-blink-features=AutomationControlled",
        "--no-first-run",
        "--no-default-browser-check",
    ]
    if headless:
        args.extend([
            "--headless=new",
            "--hide-scrollbars",
            "--mute-audio",
            "--enable-webgl",
            "--ignore-gpu-blocklist",
        ])
    ctx = pw.chromium.launch_persistent_context(
        user_data_dir=str(profile_dir),
        channel="chrome",
        headless=headless,
        viewport={"width": 1600, "height": 1000},
        args=args,
    )
    if DEFAULT_STORAGE_STATE.is_file():
        try:
            state = json.loads(DEFAULT_STORAGE_STATE.read_text())
            cookies = [c for c in state.get("cookies", []) if "onshape" in c.get("domain", "")]
            if cookies:
                ctx.add_cookies(cookies)
        except Exception:
            pass
    return ctx


def _is_signed_in(page) -> bool:
    final_url = page.url.lower()
    title = page.title().lower()
    has_email_input = page.locator('input[name="email"], input[type="email"]').count() > 0
    return (
        ("signin" not in final_url)
        and ("login" not in final_url)
        and ("sign in" not in title)
        and not has_email_input
    )


def check_status(profile_dir: Path, url: str, screenshot_path: Path | None = None) -> dict:
    with sync_playwright() as pw:
        ctx = _launch_context(pw, profile_dir, headless=True)
        try:
            page = ctx.pages[0] if ctx.pages else ctx.new_page()
            page.goto(url, wait_until="domcontentloaded", timeout=30000)
            time.sleep(4.0)
            final_url = page.url
            title = page.title()
            signed_in = _is_signed_in(page)
            if screenshot_path:
                screenshot_path.parent.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(screenshot_path))
            return {
                "headless": True,
                "api_credits_used": 0,
                "signed_in": signed_in,
                "final_url": final_url,
                "title": title,
                "profile_dir": str(profile_dir),
                "screenshot": str(screenshot_path) if screenshot_path else None,
            }
        finally:
            ctx.close()


def login_session(profile_dir: Path, target_url: str, headless_credentials: bool = False) -> dict:
    email = os.environ.get("ONSHAPE_EMAIL", "").strip()
    password = os.environ.get("ONSHAPE_PASSWORD", "").strip()
    use_headless = bool(headless_credentials and email and password)

    with sync_playwright() as pw:
        ctx = _launch_context(pw, profile_dir, headless=use_headless)
        try:
            page = ctx.pages[0] if ctx.pages else ctx.new_page()
            page.goto(target_url, wait_until="domcontentloaded", timeout=30000)
            time.sleep(4.0)

            if _is_signed_in(page):
                return {"signed_in": True, "final_url": page.url, "title": page.title(), "mode": "already_authenticated"}

            if email and password:
                email_input = page.locator('input[name="email"], input[type="email"]').first
                email_input.wait_for(state="visible", timeout=15000)
                email_input.fill(email)
                pwd_input = page.locator('input[name="password"], input[type="password"]').first
                pwd_input.fill(password)
                submit_btn = page.locator('button[type="submit"], button:has-text("Sign in")').first
                submit_btn.click()
                for _ in range(30):
                    time.sleep(1.0)
                    if _is_signed_in(page):
                        break
                time.sleep(3.0)
                return {"signed_in": _is_signed_in(page), "final_url": page.url, "title": page.title(), "mode": "credentials"}

            print(
                "[Onshape Login] Please sign into Onshape in the opened browser window. "
                "Waiting up to 180s for authentication..."
            )
            for _ in range(180):
                time.sleep(1.0)
                if _is_signed_in(page):
                    break
            time.sleep(3.0)
            return {"signed_in": _is_signed_in(page), "final_url": page.url, "title": page.title(), "mode": "interactive_once"}
        finally:
            ctx.close()


def import_step_headless(
    profile_dir: Path,
    doc_url: str,
    step_path: Path,
    screenshot_path: Path | None = None,
) -> dict:
    if not step_path.is_file():
        raise FileNotFoundError(f"STEP file not found: {step_path}")

    with sync_playwright() as pw:
        ctx = _launch_context(pw, profile_dir, headless=True)
        try:
            page = ctx.pages[0] if ctx.pages else ctx.new_page()
            page.goto(doc_url, wait_until="domcontentloaded", timeout=45000)
            time.sleep(6.0)

            if not _is_signed_in(page):
                if screenshot_path:
                    screenshot_path.parent.mkdir(parents=True, exist_ok=True)
                    page.screenshot(path=str(screenshot_path))
                return {
                    "ok": False,
                    "reason": "not_signed_in",
                    "message": (
                        "Persistent headless profile is not signed into Onshape yet. "
                        "Run `onshape_headless_browser.py --login` once (or set ONSHAPE_EMAIL / ONSHAPE_PASSWORD)."
                    ),
                    "final_url": page.url,
                }

            # Locate the "+" (Insert new element) button in the bottom-left tab bar
            plus_selectors = [
                '[data-bs-original-title*="Insert new"]',
                '[title*="Insert new"]',
                '.os-tab-bar-add-button',
                '[data-id="create-tab-button"]',
                'button[aria-label*="Insert new"]',
                '.create-tab-menu-button',
            ]
            clicked_plus = False
            for sel in plus_selectors:
                loc = page.locator(sel).first
                if loc.count() > 0 and loc.is_visible():
                    loc.click()
                    clicked_plus = True
                    break

            if not clicked_plus:
                # Fallback: search by icon or bottom-left button
                loc = page.locator('button:has(.os-svg-icon), div[role="button"]').filter(has_text="+").first
                if loc.count() > 0 and loc.is_visible():
                    loc.click()
                    clicked_plus = True

            time.sleep(1.0)

            # Click "Import..." and supply the STEP file to the native file chooser
            import_item = page.locator('a:has-text("Import"), li:has-text("Import"), button:has-text("Import")').first
            with page.expect_file_chooser(timeout=15000) as fc_info:
                import_item.click()
            file_chooser = fc_info.value
            file_chooser.set_files(str(step_path.resolve()))
            time.sleep(2.0)

            # Confirm the Import modal dialog (select single Part Studio / Combine if shown)
            confirm_selectors = [
                '.modal-dialog button.btn-primary',
                'button:has-text("Import")',
                'button:has-text("OK")',
            ]
            for csel in confirm_selectors:
                btn = page.locator(csel).first
                if btn.count() > 0 and btn.is_visible():
                    btn.click()
                    break

            # Wait for background translation notification to process
            time.sleep(20.0)
            if screenshot_path:
                screenshot_path.parent.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(screenshot_path))

            return {
                "ok": True,
                "headless": True,
                "api_credits_used": 0,
                "step_uploaded": str(step_path.resolve()),
                "final_url": page.url,
                "screenshot": str(screenshot_path) if screenshot_path else None,
            }
        except PlaywrightTimeoutError as exc:
            if screenshot_path:
                screenshot_path.parent.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(screenshot_path))
            return {
                "ok": False,
                "reason": "timeout",
                "error": str(exc),
                "final_url": page.url,
                "screenshot": str(screenshot_path) if screenshot_path else None,
            }
        finally:
            ctx.close()


def main() -> None:
    ap = argparse.ArgumentParser(description="Headless Zero-Credit Onshape Browser Automation.")
    ap.add_argument("--profile-dir", type=Path, default=DEFAULT_PROFILE_DIR)
    ap.add_argument("--url", type=str, default=DEFAULT_DOC_URL)
    ap.add_argument("--status", action="store_true", help="Check headless login & document status (0 popups).")
    ap.add_argument("--login", action="store_true", help="Authenticate the persistent browser profile.")
    ap.add_argument("--headless-creds", action="store_true", help="Use ONSHAPE_EMAIL & ONSHAPE_PASSWORD headlessly.")
    ap.add_argument("--import-step", type=Path, help="Import a STEP file into the target Onshape document headlessly.")
    ap.add_argument("--screenshot", type=Path, default=None, help="Optional path to save verification screenshot.")
    args = ap.parse_args()

    if args.status:
        res = check_status(args.profile_dir, args.url, args.screenshot)
        print(json.dumps(res, indent=2))
        return

    if args.login:
        res = login_session(args.profile_dir, args.url, headless_credentials=args.headless_creds)
        print(json.dumps(res, indent=2))
        return

    if args.import_step:
        res = import_step_headless(args.profile_dir, args.url, args.import_step, args.screenshot)
        print(json.dumps(res, indent=2))
        if not res.get("ok"):
            sys.exit(1)
        return

    ap.print_help()


if __name__ == "__main__":
    main()
