#!/usr/bin/env python3
"""
Onshape STEP Import & Translation Automation
WARNING — QUOTA-HEAVY SCRIPT (PREFER MANUAL BROWSER DRAG-AND-DROP = 0 API CALLS!):
  Uploading + polling translation via REST API burns ~10-25+ calls from the personal 2,500/yr pool.
  Blocked by default via OnshapeClient(allow_spend=False). Always ask the user to drag-and-drop
  local .step files into the Onshape browser UI (0 API calls) unless explicitly authorized.
"""

import os
import sys
import uuid
import time
from pathlib import Path

# Add api directory to sys.path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from onshape_client import OnshapeClient, QuotaExceededError


def import_step_to_onshape(
    step_file_path: str,
    target_folder_name: str = "PCBA Imports",
    doc_name: str = None,
    create_composite: bool = True
):
    step_path = Path(step_file_path).resolve()
    if not step_path.exists():
        raise FileNotFoundError(f"STEP file not found: {step_path}")

    client = OnshapeClient()
    if not client.is_configured():
        raise ValueError("Onshape API credentials not configured in config/.env")
    if client.max_calls < 15:
        raise QuotaExceededError(
            f"import_step_to_onshape requires ~12-20 billable calls, which exceeds max_calls={client.max_calls}. "
            "Drag-and-drop the STEP file in the Onshape browser UI for 0 API calls instead, "
            "or explicitly pass ONSHAPE_MAX_CALLS=20 with user authorization."
        )

    session = client.get_session()
    print(f"Authenticated as: {session.get('name')} ({session.get('email')})")

    # 1. Locate target folder (deduplicate parent IDs; never swallow quota/permission guards)
    print(f"Locating '{target_folder_name}' folder...")
    docs = client.list_documents(limit=20)
    target_folder_id = None
    seen_parents = set()
    for item in docs.get("items", []):
        parent_id = item.get("parentId")
        if parent_id and parent_id not in seen_parents:
            seen_parents.add(parent_id)
            try:
                folder_info = client.request("GET", f"/folders/{parent_id}")
                if folder_info.get("name") == target_folder_name:
                    target_folder_id = parent_id
                    break
            except (PermissionError, QuotaExceededError):
                raise
            except Exception:
                pass

    if not target_folder_id:
        # Fallback to search
        print(f"Searching for folder '{target_folder_name}'...")
        # Check known Lamp folder
        lamp_folder_id = "e39c8b674b3e08089965e38a"
        try:
            lamp_tree = client.request("GET", f"/globaltreenodes/folder/{lamp_folder_id}")
            for node in lamp_tree.get("items", []):
                if node.get("name") == target_folder_name:
                    target_folder_id = node.get("id")
                    break
        except (PermissionError, QuotaExceededError):
            raise
        except Exception:
            pass

    if not target_folder_id:
        print(f"Target folder '{target_folder_name}' not found, creating at root.")

    # 2. Create document
    if not doc_name:
        doc_name = f"{time.strftime('%Y%m%d')} - {step_path.stem}"

    print(f"Creating document: '{doc_name}' in folder {target_folder_id}...")
    doc_body = {
        "name": doc_name,
        "isPublic": True  # Required for Free plan accounts
    }
    if target_folder_id:
        doc_body["parentId"] = target_folder_id

    doc = client.request("POST", "/api/documents", body=doc_body)
    did = doc.get("id")
    wid = doc.get("defaultWorkspace", {}).get("id")
    print(f"Document created: id={did}, workspace={wid}")

    # 3. Upload & Translate STEP file (routed through client.request for full quota/audit tracking)
    filename = step_path.name
    filesize = step_path.stat().st_size
    boundary = "----OnshapeBoundary" + uuid.uuid4().hex[:16]
    content_type = f"multipart/form-data; boundary={boundary}"

    form_fields = {
        "formatName": "STEP",
        "translate": "true",
        "storeInDocument": "true",
        "flattenAssemblies": "true",
        "createComposite": "true" if create_composite else "false",
        "yAxisIsUp": "false",
        "importWithinDocument": "true",
        "allowFaultyParts": "true",
        "encodedFilename": filename,
        "fileContentLength": str(filesize)
    }

    body_parts = []
    for k, v in form_fields.items():
        body_parts.append(f"--{boundary}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode("utf-8"))

    body_parts.append(f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"{filename}\"\r\nContent-Type: application/step\r\n\r\n".encode("utf-8"))

    with open(step_path, "rb") as f:
        body_parts.append(f.read())
    body_parts.append(f"\r\n--{boundary}--\r\n".encode("utf-8"))

    body_data = b"".join(body_parts)

    upload_path = f"/api/blobelements/d/{did}/w/{wid}"
    print(f"Uploading {filename} ({filesize / 1024 / 1024:.2f} MB)...")
    upload_res = client.request(
        "POST",
        upload_path,
        raw_body=body_data,
        content_type=content_type,
    )

    tid = upload_res.get("translationId")
    if not tid:
        print("Upload finished without translation ID.")
        return doc

    print(f"Translation initiated (id={tid}). Waiting for cloud translation...")
    for _ in range(10):
        time.sleep(5)
        t_res = client.request("GET", f"/api/translations/{tid}")
        state = t_res.get("requestState")
        if state == "DONE":
            print(f"Translation complete! Result elements: {t_res.get('resultElementIds')}")
            break
        elif state == "FAILED":
            print(f"Translation failed: {t_res.get('failureReason')}")
            break
        print(f"  Status: {state}...")

    # 4. Clean up default empty elements
    elements = client.list_elements(did, wid)
    for el in elements:
        if el.get("name") in ["Part Studio 1", "Assembly 1"] and el.get("elementType") in ["PARTSTUDIO", "ASSEMBLY"]:
            try:
                client.request("DELETE", f"/api/elements/d/{did}/w/{wid}/e/{el.get('id')}")
            except (PermissionError, QuotaExceededError):
                raise
            except Exception:
                pass

    doc_url = f"https://cad.onshape.com/documents/{did}/w/{wid}"
    print(f"\nSuccessfully imported to Onshape: {doc_url}")
    return doc


if __name__ == "__main__":
    default_step = str(Path(__file__).resolve().parents[3].parent / "lamp/pcba/outputs/Knob-12V-controller-PCBA.step")  # sibling lamp checkout
    step_file = sys.argv[1] if len(sys.argv) > 1 else default_step
    import_step_to_onshape(step_file)
