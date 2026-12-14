#!/usr/bin/env python3
"""
Lightweight Onshape REST API Client (HMAC-SHA256 Authenticated)
Zero external dependencies (uses standard library: hmac, hashlib, urllib).
Supports Access Key + Secret Key authentication from environment or config file.
"""

import os
import sys
import json
import uuid
import hmac
import hashlib
import base64
import urllib.request
import urllib.parse
import urllib.error
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Any, Optional

class QuotaExceededError(RuntimeError):
    """Raised when OnshapeClient hits its hard per-run billable call ceiling."""


class OnshapeClient:
    def __init__(
        self,
        access_key: Optional[str] = None,
        secret_key: Optional[str] = None,
        base_url: str = "https://cad.onshape.com",
        config_path: Optional[str] = None,
        allow_spend: Optional[bool] = None,
        max_calls: Optional[int] = None,
    ):
        self.base_url = base_url.rstrip("/")
        self.access_key = access_key
        self.secret_key = secret_key
        self.allow_spend = (
            allow_spend
            if allow_spend is not None
            else os.environ.get("ONSHAPE_ALLOW_SPEND", "").strip() == "1"
        )
        self.max_calls = (
            max_calls
            if max_calls is not None
            else int(os.environ.get("ONSHAPE_MAX_CALLS") or "10")
        )
        self.calls_made = 0
        self.billable_calls = 0
        self._audit_log_path = (
            Path(__file__).resolve().parent.parent.parent / "config" / ".api_call_audit.log"
        )
        
        # Load from config or env if not directly passed
        if not (self.access_key and self.secret_key):
            self._load_credentials(config_path)

    def _load_credentials(self, config_path: Optional[str] = None):
        # 1. Environment variables
        self.access_key = os.environ.get("ONSHAPE_ACCESS_KEY") or self.access_key
        self.secret_key = os.environ.get("ONSHAPE_SECRET_KEY") or self.secret_key
        self.base_url = os.environ.get("ONSHAPE_BASE_URL", self.base_url).rstrip("/")
        
        # 2. .env file in workspace root or config dir
        if not (self.access_key and self.secret_key):
            repo_root_env = Path(__file__).resolve().parent.parent.parent / "config" / ".env"
            candidates = [Path(".env"), Path("config/.env"), Path("../.env"), repo_root_env]
            for env_candidate in candidates:
                if env_candidate.exists():
                    self._parse_env_file(env_candidate)
                    if self.access_key and self.secret_key:
                        break

        # 3. JSON config file
        if not (self.access_key and self.secret_key):
            candidates = [
                Path(config_path) if config_path else None,
                Path("config/onshape_config.json"),
                Path.home() / ".onshape" / "config.json"
            ]
            for c in filter(None, candidates):
                if c.exists():
                    try:
                        with open(c, "r", encoding="utf-8") as f:
                            cfg = json.load(f)
                            api = cfg.get("api", {})
                            self.access_key = api.get("accessKey") or self.access_key
                            self.secret_key = api.get("secretKey") or self.secret_key
                            self.base_url = api.get("baseUrl", self.base_url).rstrip("/")
                            if self.access_key and self.secret_key:
                                break
                    except Exception:
                        pass

    def _parse_env_file(self, path: Path):
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                k = k.strip()
                v = v.strip().strip("\"'")
                if k == "ONSHAPE_ACCESS_KEY" and not self.access_key:
                    self.access_key = v
                elif k == "ONSHAPE_SECRET_KEY" and not self.secret_key:
                    self.secret_key = v
                elif k == "ONSHAPE_BASE_URL":
                    self.base_url = v.rstrip("/")

    def is_configured(self) -> bool:
        return bool(self.access_key and self.secret_key)

    def _build_auth_headers(self, method: str, path: str, query: str = "", content_type: str = "application/json") -> Dict[str, str]:
        """Builds HMAC-SHA256 authentication headers according to Onshape API specs."""
        nonce = str(uuid.uuid4()).replace("-", "")[:25]
        # Format HTTP-date (RFC 2822 format in GMT)
        now = datetime.now(timezone.utc)
        date_str = now.strftime("%a, %d %b %Y %H:%M:%S GMT")
        
        # Canonical string to sign:
        # (method + '\n' + nonce + '\n' + date + '\n' + contentType + '\n' + path + '\n' + queryString + '\n').lower()
        method_str = method.lower()
        content_type_str = (content_type if method_str in ["post", "put", "patch"] else "").lower()
        
        string_to_sign = (
            f"{method_str}\n"
            f"{nonce}\n"
            f"{date_str}\n"
            f"{content_type_str}\n"
            f"{path.lower()}\n"
            f"{query.lower()}\n"
        ).lower()
        
        signature = base64.b64encode(
            hmac.new(
                self.secret_key.encode("utf-8"),
                string_to_sign.encode("utf-8"),
                hashlib.sha256
            ).digest()
        ).decode("utf-8")
        
        auth_header = f"On {self.access_key}:HmacSHA256:{signature}"
        
        headers = {
            "Date": date_str,
            "On-Nonce": nonce,
            "Authorization": auth_header,
            "Accept": "application/vnd.onshape.v1+json, application/json",
            "User-Agent": "Onshape-Antigravity-Client/1.0"
        }
        if content_type_str:
            headers["Content-Type"] = content_type
        return headers

    def _append_audit_log(self, method: str, path: str, status: int):
        ts = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        billable = 1 if 200 <= status < 400 else 0
        line = (
            f"{ts} | pid={os.getpid()} | run_billable={self.billable_calls}/{self.max_calls} "
            f"| {method.upper()} {path} -> HTTP {status} (billable={billable})\n"
        )
        sys.stderr.write(f"[OnshapeClient QUOTA] {line}")
        try:
            self._audit_log_path.parent.mkdir(parents=True, exist_ok=True)
            with open(self._audit_log_path, "a", encoding="utf-8") as lf:
                lf.write(line)
        except Exception:
            pass

    def request(
        self,
        method: str,
        path: str,
        query_params: Optional[Dict[str, Any]] = None,
        body: Optional[Any] = None,
        raw_body: Optional[bytes] = None,
        content_type: str = "application/json",
    ) -> Any:
        if not self.is_configured():
            raise ValueError(
                "Onshape API keys not configured (keys in cad/config/.env are locked out by default). "
                "Do NOT scrape commented keys without explicit per-turn user authorization."
            )
        if not self.allow_spend:
            raise PermissionError(
                "QUOTA GUARD: OnshapeClient blocked because allow_spend is False (and ONSHAPE_ALLOW_SPEND!=1). "
                "Only set allow_spend=True / ONSHAPE_ALLOW_SPEND=1 when the user explicitly authorizes "
                "spending personal 2,500/yr REST API calls in the current conversation turn."
            )
        if self.billable_calls >= self.max_calls:
            raise QuotaExceededError(
                f"QUOTA GUARD: Hard per-run cap of {self.max_calls} billable calls reached. "
                "Aborting immediately to prevent runaway retry loops."
            )
        
        if not path.startswith("/"):
            path = "/" + path
        if not path.startswith("/api/"):
            path = "/api/v6" + path
            
        query_str = urllib.parse.urlencode(query_params or {})
        headers = self._build_auth_headers(method, path, query_str, content_type=content_type)
        
        full_url = f"{self.base_url}{path}"
        if query_str:
            full_url = f"{full_url}?{query_str}"
            
        data = None
        if raw_body is not None:
            data = raw_body
            headers["Content-Type"] = content_type
            headers["Content-Length"] = str(len(raw_body))
        elif body is not None:
            data = json.dumps(body).encode("utf-8")
            headers["Content-Type"] = content_type
            
        req = urllib.request.Request(full_url, data=data, headers=headers, method=method.upper())
        self.calls_made += 1
        try:
            with urllib.request.urlopen(req) as resp:
                status = getattr(resp, "status", 200)
                if 200 <= status < 400:
                    self.billable_calls += 1
                self._append_audit_log(method, path, status)
                content_type = resp.headers.get("Content-Type", "")
                content = resp.read()
                if "application/json" in content_type:
                    return json.loads(content.decode("utf-8"))
                return content
        except urllib.error.HTTPError as e:
            if 200 <= e.code < 400:
                self.billable_calls += 1
            self._append_audit_log(method, path, e.code)
            err_msg = e.read().decode("utf-8", errors="ignore")
            raise RuntimeError(f"Onshape API Error [{e.code}]: {err_msg}") from e

    # --- Convenience Methods ---

    def get_session(self) -> Dict[str, Any]:
        """Test authentication and fetch the authenticated user session."""
        return self.request("GET", "/users/sessioninfo")

    def list_documents(self, limit: int = 20, filter_query: Optional[str] = None) -> Dict[str, Any]:
        """List documents accessible to the authenticated user."""
        params = {"limit": limit}
        if filter_query:
            params["q"] = filter_query
        return self.request("GET", "/documents", query_params=params)

    def get_document(self, document_id: str) -> Dict[str, Any]:
        """Retrieve document metadata and details."""
        return self.request("GET", f"/documents/{document_id}")

    def list_workspaces(self, document_id: str) -> Dict[str, Any]:
        """List all workspaces in a document."""
        return self.request("GET", f"/documents/{document_id}/workspaces")

    def list_elements(self, document_id: str, workspace_id: str) -> Dict[str, Any]:
        """List all tabs/elements (Part Studios, Assemblies, Drawings, Feature Studios)."""
        return self.request("GET", f"/documents/d/{document_id}/w/{workspace_id}/elements")

    def get_features(self, document_id: str, workspace_id: str, element_id: str) -> Dict[str, Any]:
        """Retrieve the feature tree and FeatureScript definitions from a Part Studio."""
        return self.request("GET", f"/partstudios/d/{document_id}/w/{workspace_id}/e/{element_id}/features")

    def get_assembly(self, document_id: str, workspace_id: str, element_id: str) -> Dict[str, Any]:
        """Retrieve the assembly structure, mate definitions, and instances."""
        return self.request("GET", f"/assemblies/d/{document_id}/w/{workspace_id}/e/{element_id}")

    def export_part_studio_step(self, document_id: str, workspace_id: str, element_id: str, output_path: str):
        """Export a Part Studio as a STEP file."""
        content = self.request("GET", f"/partstudios/d/{document_id}/w/{workspace_id}/e/{element_id}/step")
        with open(output_path, "wb") as f:
            f.write(content)
        print(f"Exported STEP file to: {output_path}")

if __name__ == "__main__":
    client = OnshapeClient()
    if not client.is_configured():
        print("OnshapeClient: No API credentials found in environment or config.")
        print("To configure, copy config/.env.example to config/.env and add your Access and Secret keys.")
        sys.exit(0)
    try:
        session = client.get_session()
        print("Successfully authenticated with Onshape!")
        print(f"User: {session.get('name')} ({session.get('email')})")
        print(f"Company: {session.get('companyName') or 'Personal'}")
    except Exception as e:
        print(f"Authentication test failed: {e}")
