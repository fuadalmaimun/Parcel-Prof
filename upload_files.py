#!/usr/bin/env python3
"""Upload ParcelPro deploy files to Vercel (one upload_file call per file)
and write manifests with {file, sha, size} for create_deployment.
Usage: python3 upload_files.py server|client
Manifest: ~/workspace/parcelpro/deploy-manifest-<which>.json
"""
import base64
import hashlib
import json
import os
import subprocess
import sys

TEAM_ID = "team_zgB8u3OEv6c3cYrvTxhT7kqB"
ROOT = os.path.expanduser("~/workspace/parcelpro")

SKIP_DIRS = {"node_modules", "dist", ".next", ".mongo-data", ".git"}
SKIP_FILES = {".env"}


def collect(which):
    base = os.path.join(ROOT, which)
    out = []
    for dirpath, dirnames, filenames in os.walk(base):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for fn in sorted(filenames):
            if fn in SKIP_FILES:
                continue
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, base)  # path inside the deployment root
            out.append((rel, full))
    return out


def upload(rel, full):
    data = open(full, "rb").read()
    args = {
        "teamId": TEAM_ID,
        "contentLength": len(data),
        "requestBody": base64.b64encode(data).decode(),
        "xVercelDigest": hashlib.sha1(data).hexdigest(),
        "xNowSize": len(data),
    }
    r = subprocess.run(
        ["vercel", "call-tool", "--name", "upload_file",
         "--arguments-json", json.dumps(args)],
        capture_output=True, text=True, timeout=180,
    )
    if r.returncode != 0:
        raise RuntimeError(f"upload failed rc={r.returncode}: {r.stdout[:500]} {r.stderr[:500]}")
    outer = json.loads(r.stdout)
    if not outer.get("ok"):
        raise RuntimeError(f"upload not ok: {r.stdout[:500]}")
    return {"file": rel, "sha": hashlib.sha1(data).hexdigest(), "size": len(data)}


def main():
    which = sys.argv[1]  # server | client
    files = collect(which)
    print(f"{which}: {len(files)} files", flush=True)
    manifest = []
    for i, (rel, full) in enumerate(files, 1):
        entry = upload(rel, full)
        manifest.append(entry)
        print(f"[{i}/{len(files)}] ok {rel} ({entry['size']} bytes)", flush=True)
    out_path = os.path.join(ROOT, f"deploy-manifest-{which}.json")
    with open(out_path, "w") as f:
        json.dump(manifest, f, indent=1)
    print(f"MANIFEST WRITTEN: {out_path} ({len(manifest)} files)", flush=True)


if __name__ == "__main__":
    main()
