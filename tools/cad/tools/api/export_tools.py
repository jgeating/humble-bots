#!/usr/bin/env python3
"""
Onshape Export & Inspection Tool
Exports Part Studios and Assemblies into neutral CAD formats (STEP, STL, Parasolid)
and dumps feature trees or BOMs.
"""

import sys
import argparse
from pathlib import Path
from onshape_client import OnshapeClient

def parse_onshape_url(url: str):
    """
    Parses standard Onshape URL format:
    https://cad.onshape.com/documents/{did}/w/{wid}/e/{eid}
    """
    import re
    m = re.search(r"/documents/([a-f0-9]{24})/(?:w|v|m)/([a-f0-9]{24})/e/([a-f0-9]{24})", url)
    if not m:
        raise ValueError(f"Could not parse Document, Workspace, and Element IDs from URL: {url}")
    return m.group(1), m.group(2), m.group(3)

def export_element(did: str, wid: str, eid: str, fmt: str = "step", output_file: str = None):
    client = OnshapeClient()
    if not client.is_configured():
        print("Error: Onshape credentials not found. Configure config/.env first.")
        sys.exit(1)

    if not output_file:
        output_file = f"export_{eid}.{fmt}"

    print(f"Exporting element {eid} to format '{fmt}'...")
    if fmt.lower() == "step":
        client.export_part_studio_step(did, wid, eid, output_file)
    else:
        content = client.request("GET", f"/partstudios/d/{did}/w/{wid}/e/{eid}/{fmt.lower()}")
        with open(output_file, "wb") as f:
            f.write(content)
        print(f"Saved to {output_file}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Export CAD files from Onshape")
    parser.add_argument("--url", help="Onshape URL (e.g. https://cad.onshape.com/documents/.../w/.../e/...)")
    parser.add_argument("--did", help="Document ID")
    parser.add_argument("--wid", help="Workspace ID")
    parser.add_argument("--eid", help="Element ID")
    parser.add_argument("--format", default="step", choices=["step", "stl", "parasolid"], help="Export format")
    parser.add_argument("-o", "--output", help="Output file path")

    args = parser.parse_args()

    did, wid, eid = args.did, args.wid, args.eid
    if args.url:
        did, wid, eid = parse_onshape_url(args.url)

    if not (did and wid and eid):
        parser.print_help()
        print("\nExample: python3 tools/api/export_tools.py --url 'https://cad.onshape.com/documents/...' -o part.step")
        sys.exit(1)

    export_element(did, wid, eid, args.format, args.output)
