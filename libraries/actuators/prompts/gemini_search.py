#!/usr/bin/env python3
"""Gemini deep search through the API with Google Search grounding (the Gemini CLI 0.67 hangs).

    python3 gemini_search.py <workdir> [model]

Reads PROMPT.md + SCHEMA.md from <workdir>, runs one grounded call per search pass, writes
<workdir>/drop.json (merged records) and <workdir>/raw_<pass>.json. Key from ~/.gemini/.env,
never printed. Free tier only (owner: never pay). Owner asked for this trial on 2026-11-26.
"""
import json
import os
import re
import sys
import urllib.request

PASSES = {
    "broad": "Broad pass: well-known vendors (CubeMars, MyActuator, Unitree, DAMIAO, Robstride, Steadywin, "
             "HEBI, Harmonic Drive, ZeroErr, ROBOTIS, Kinova, Synapticon, Fourier) with official prices.",
    "cn_market": "Deep pass 1, Chinese marketplaces: search in Chinese on Taobao, Tmall, 1688, JD and Xianyu "
                 "for 关节模组, 准直驱关节电机, 一体化关节, 行星关节模组, 摆线关节模组, 谐波关节模组. Find small "
                 "Shenzhen/Suzhou/Changzhou makers the West does not know, with listed prices.",
    "cn_forums": "Deep pass 2, Chinese forums and teardowns: Zhihu, Bilibili, CSDN, 电子发烧友, 21ic, Gitee BOMs, "
                 "RoboMaster community: 机器狗 关节电机 拆解, 人形机器人 关节 成本, 关节电机 选型 推荐 价格. "
                 "Also English open-robot BOMs (Berkeley Humanoid Lite, K-Scale, OpenDog, Mini Pi).",
}


def key():
    for line in open(os.path.expanduser("~/.gemini/.env")):
        if line.startswith("GEMINI_API_KEY="):
            return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit("no GEMINI_API_KEY in ~/.gemini/.env")


def call(model, text, k):
    body = {"contents": [{"parts": [{"text": text}]}], "tools": [{"google_search": {}}],
            "generationConfig": {"temperature": 0.4}}
    req = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
        data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": k})
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.load(r)


def extract(resp):
    cand = (resp.get("candidates") or [{}])[0]
    text = "".join(p.get("text", "") for p in (cand.get("content") or {}).get("parts", []))
    m = re.search(r"```(?:json)?\s*(\{.*\})\s*```", text, re.S) or re.search(r"(\{.*\})", text, re.S)
    data = {}
    if m:
        try:
            data = json.loads(m.group(1))
        except json.JSONDecodeError as e:
            data = {"parse_error": str(e)}
    gm = cand.get("groundingMetadata") or {}
    data["grounding_queries"] = gm.get("webSearchQueries", [])
    data["grounding_urls"] = [c.get("web", {}).get("uri") for c in gm.get("groundingChunks", [])]
    return data, text


def main():
    wd = sys.argv[1]
    model = sys.argv[2] if len(sys.argv) > 2 else "gemini-4-hydrogen"
    base = open(os.path.join(wd, "PROMPT.md")).read() + "\n\n# SCHEMA.md\n" + open(os.path.join(wd, "SCHEMA.md")).read()
    k = key()
    merged = {"drop": "gemini_trial_20261126", "author": f"gemini ({model}, API + google_search)",
              "date": "2026-11-26", "searched": [], "blocked": [], "leads": [], "records": []}
    for name, focus in PASSES.items():
        prompt = (base + f"\n\n# This call\n{focus}\nUse Google Search many times. Return ONLY one JSON "
                  "object in a ```json fence, same shape as drop.json, 15-30 records for this pass.")
        try:
            resp = call(model, prompt, k)
        except Exception as e:  # noqa: BLE001 - log and continue with the next pass
            merged["blocked"].append(f"pass {name}: {type(e).__name__}: {e}")
            continue
        data, text = extract(resp)
        json.dump({"data": data, "text": text}, open(os.path.join(wd, f"raw_{name}.json"), "w"),
                  ensure_ascii=False, indent=1)
        for r in data.get("records", []):
            r.setdefault("notes", "")
            r["notes"] = (r["notes"] + f" [gemini pass {name}]").strip()
        merged["records"] += data.get("records", [])
        merged["leads"] += data.get("leads", [])
        merged["searched"] += data.get("searched", []) + data.get("grounding_queries", [])
        print(f"{name}: {len(data.get('records', []))} records, {len(data['grounding_urls'])} grounding urls")
    json.dump(merged, open(os.path.join(wd, "drop.json"), "w"), ensure_ascii=False, indent=1)
    print(f"total {len(merged['records'])} records -> {wd}/drop.json")


if __name__ == "__main__":
    main()
