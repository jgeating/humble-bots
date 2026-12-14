#!/usr/bin/env python3
"""
Lightweight Local Stdio MCP Server for Onshape
Implements the Model Context Protocol (MCP) JSON-RPC over stdin/stdout.
Allows Antigravity, Claude, or any MCP client to query Onshape without OAuth expiration.
Zero external dependencies (uses standard library + onshape_client.py).
"""

import os
import sys
import json
import logging
from pathlib import Path

# Add tools/api directory to sys.path to import OnshapeClient
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "api"))
from onshape_client import OnshapeClient

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s", stream=sys.stderr)

TOOLS_METADATA = [
    {
        "name": "onshape_get_session",
        "description": "Verify connection and retrieve current authenticated Onshape user details.",
        "inputSchema": {
            "type": "object",
            "properties": {},
            "required": []
        }
    },
    {
        "name": "onshape_list_documents",
        "description": "Search and list Onshape documents accessible to the user.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "limit": {
                    "type": "integer",
                    "description": "Maximum number of documents to return (default 10)",
                    "default": 10
                },
                "query": {
                    "type": "string",
                    "description": "Optional search query string"
                }
            },
            "required": []
        }
    },
    {
        "name": "onshape_list_elements",
        "description": "List all tabs/elements (Part Studios, Assemblies, Drawings) in a document workspace.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "document_id": {
                    "type": "string",
                    "description": "The 24-character Onshape document ID"
                },
                "workspace_id": {
                    "type": "string",
                    "description": "The 24-character Onshape workspace ID"
                }
            },
            "required": ["document_id", "workspace_id"]
        }
    },
    {
        "name": "onshape_get_features",
        "description": "Inspect the feature tree and FeatureScript parameters of a Part Studio.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "document_id": {"type": "string", "description": "Document ID"},
                "workspace_id": {"type": "string", "description": "Workspace ID"},
                "element_id": {"type": "string", "description": "Part Studio element ID"}
            },
            "required": ["document_id", "workspace_id", "element_id"]
        }
    },
    {
        "name": "onshape_get_assembly",
        "description": "Inspect the assembly structure, parts instances, and mates in an Assembly element.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "document_id": {"type": "string", "description": "Document ID"},
                "workspace_id": {"type": "string", "description": "Workspace ID"},
                "element_id": {"type": "string", "description": "Assembly element ID"}
            },
            "required": ["document_id", "workspace_id", "element_id"]
        }
    }
]

class LocalOnshapeMCPServer:
    def __init__(self):
        self.client = OnshapeClient()

    def handle_request(self, request: dict) -> dict:
        method = request.get("method")
        msg_id = request.get("id")
        params = request.get("params", {})

        if method == "initialize":
            return {
                "jsonrpc": "2.0",
                "id": msg_id,
                "result": {
                    "protocolVersion": "2024-11-05",
                    "capabilities": {
                        "tools": {}
                    },
                    "serverInfo": {
                        "name": "onshape-local-mcp",
                        "version": "1.0.0"
                    }
                }
            }

        elif method == "notifications/initialized":
            return None

        elif method == "tools/list":
            return {
                "jsonrpc": "2.0",
                "id": msg_id,
                "result": {
                    "tools": TOOLS_METADATA
                }
            }

        elif method == "tools/call":
            tool_name = params.get("name")
            args = params.get("arguments", {})
            try:
                res = self.execute_tool(tool_name, args)
                return {
                    "jsonrpc": "2.0",
                    "id": msg_id,
                    "result": {
                        "content": [
                            {
                                "type": "text",
                                "text": json.dumps(res, indent=2)
                            }
                        ]
                    }
                }
            except Exception as e:
                return {
                    "jsonrpc": "2.0",
                    "id": msg_id,
                    "result": {
                        "content": [
                            {
                                "type": "text",
                                "text": f"Error executing tool '{tool_name}': {str(e)}"
                            }
                        ],
                        "isError": True
                    }
                }

        else:
            return {
                "jsonrpc": "2.0",
                "id": msg_id,
                "error": {
                    "code": -32601,
                    "message": f"Method '{method}' not found"
                }
            }

    def execute_tool(self, name: str, args: dict):
        if not self.client.is_configured():
            self.client = OnshapeClient()

        if not self.client.is_configured():
            return {
                "error": "Onshape API credentials not configured. Please supply ONSHAPE_ACCESS_KEY and ONSHAPE_SECRET_KEY."
            }

        if name == "onshape_get_session":
            return self.client.get_session()
        elif name == "onshape_list_documents":
            return self.client.list_documents(limit=args.get("limit", 10), filter_query=args.get("query"))
        elif name == "onshape_list_elements":
            return self.client.list_elements(args["document_id"], args["workspace_id"])
        elif name == "onshape_get_features":
            return self.client.get_features(args["document_id"], args["workspace_id"], args["element_id"])
        elif name == "onshape_get_assembly":
            return self.client.get_assembly(args["document_id"], args["workspace_id"], args["element_id"])
        else:
            raise ValueError(f"Unknown tool: {name}")

    def run(self):
        logging.info("Onshape Local MCP Server started on stdio.")
        while True:
            try:
                line = sys.stdin.readline()
                if not line:
                    break
                line = line.strip()
                if not line:
                    continue
                req = json.loads(line)
                resp = self.handle_request(req)
                if resp is not None:
                    sys.stdout.write(json.dumps(resp) + "\n")
                    sys.stdout.flush()
            except Exception as e:
                logging.error(f"Error handling message: {e}")

if __name__ == "__main__":
    server = LocalOnshapeMCPServer()
    server.run()
