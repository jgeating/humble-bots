#!/bin/bash
# fetch.sh <vendor_id> <url> [filename]  -> stores in ../geats/vendor-files (private repo beside this one, Git LFS; override with VENDOR_FILES)/<vendor_id>/ and appends to SOURCES.json
set -e
HERE=$(cd "$(dirname "$0")" && pwd); V=${VENDOR_FILES:-$HERE/../../../geats/vendor-files}/$1; mkdir -p "$V"
F=${3:-$(basename "${2%%\?*}")}
code=$(curl -sS -L -A "Mozilla/5.0" --max-time 90 -o "$V/$F" -w "%{http_code}" "$2") || code=000
if [ "$code" != "200" ]; then echo "FAIL $code $2"; rm -f "$V/$F"; exit 1; fi
python3 - "$V" "$F" "$2" <<'PY'
import json,sys,hashlib,os,datetime
v,f,u=sys.argv[1:]
p=os.path.join(v,"SOURCES.json")
L=json.load(open(p)) if os.path.exists(p) else []
L=[x for x in L if x["file"]!=f]
L.append({"file":f,"url":u,"accessed":datetime.date.today().isoformat(),"sha256":hashlib.sha256(open(os.path.join(v,f),"rb").read()).hexdigest()})
json.dump(L,open(p,"w"),indent=1)
print("ok",f,os.path.getsize(os.path.join(v,f)))
PY
