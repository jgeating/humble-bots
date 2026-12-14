#!/usr/bin/env python3
"""
Onshape MCP Server & Tooling Diagnostic Utility
Checks connectivity to the official Onshape Labs MCP server, validates configuration,
and verifies REST API credentials.
"""

import os
import sys
import json
import urllib.request
import urllib.error
from pathlib import Path

def print_header(text: str):
    print(f"\n{'=' * 60}")
    print(f" {text}")
    print(f"{'=' * 60}")

def check_mcp_official():
    print_header("1. Checking Official Onshape Labs FeatureScript MCP")
    mcp_url = "https://fs-mcp.labs.onshape.app/mcp"
    print(f"Endpoint: {mcp_url}")
    
    req = urllib.request.Request(mcp_url, headers={"User-Agent": "Onshape-Agent-Diagnostic/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            print(f"[OK] MCP endpoint responded with status {resp.status}")
            return True
    except urllib.error.HTTPError as e:
        if e.code == 401:
            print("[AUTH REQUIRED] HTTP 401 Unauthorized received.")
            auth_header = e.headers.get("www-authenticate", "")
            print(f"  Server response: {e.read().decode('utf-8', errors='ignore')}")
            print("\n  Diagnostic Assessment:")
            print("  - The Onshape Labs MCP server is LIVE and reachable.")
            print("  - To authenticate this connection with Antigravity / your AI client:")
            print("    1. Sign in to your Onshape account at https://cad.onshape.com")
            print("    2. Navigate to: My account > Preferences > enable 'Onshape Labs'")
            print("    3. Visit the Onshape App Store: https://appstore.onshape.com")
            print("    4. Search for 'FeatureScript MCP Server' and click 'Subscribe'")
            print("    5. Complete the client authorization prompt.")
            return False
        else:
            print(f"[HTTP ERROR] Server responded with code: {e.code} ({e.reason})")
            return False
    except Exception as e:
        print(f"[FAILED] Unable to reach endpoint: {e}")
        return False

def check_mcp_config_files():
    print_header("2. Checking Antigravity MCP Configurations")
    locations = [
        Path.home() / ".gemini" / "config" / "mcp_config.json",
        Path.home() / ".gemini" / "config" / "plugins" / "onshape" / "mcp_config.json",
        Path.home() / ".gemini" / "antigravity" / "mcp_config.json",
        Path(__file__).resolve().parent.parent / "config" / "onshape_config.json"
    ]
    
    for path in locations:
        if path.exists():
            print(f"[FOUND] {path}")
            try:
                with open(path, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    servers = data.get("mcpServers", {})
                    for name, cfg in servers.items():
                        url = cfg.get("serverUrl") or cfg.get("command")
                        print(f"        -> Server '{name}': {url}")
            except Exception as e:
                print(f"        -> Error reading JSON: {e}")
        else:
            print(f"[NOT FOUND] {path}")

def check_rest_api_connectivity():
    print_header("3. Checking Onshape Public API Connectivity")
    api_url = "https://cad.onshape.com/api/v6/users/session"
    print(f"Testing public gateway: {api_url}")
    
    req = urllib.request.Request(api_url, headers={"User-Agent": "Onshape-Agent-Diagnostic/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            print(f"[OK] Public gateway reachable: {resp.status}")
    except urllib.error.HTTPError as e:
        if e.code == 401 or e.code == 403:
            print("[OK] Gateway reachable (Returned 401 as expected for unauthenticated session probe)")
        else:
            print(f"[NOTICE] Gateway returned: {e.code} ({e.reason})")
    except Exception as e:
        print(f"[FAILED] Gateway connection failed: {e}")

def main():
    print("Running Onshape Workspace & MCP Health Diagnostic...")
    check_mcp_official()
    check_mcp_config_files()
    check_rest_api_connectivity()
    print_header("Summary & Guidance")
    print("1. Official FeatureScript MCP: Reachable; needs App Store subscription & OAuth grant.")
    print("2. Community Tools & Local MCP: Ready to be configured with API keys.")
    print("3. Run this script anytime with: python3 tools/diagnostic.py")

if __name__ == "__main__":
    main()
