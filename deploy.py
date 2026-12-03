#!/usr/bin/env python3
"""Deploy ParcelPro to Vercel from the uploaded-file manifests.
Usage: python3 deploy.py server|client
Prints the deployment result (URL, id, state). Env vars must already be
set on the project (see create_project_env) before deploying.
"""
import json
import os
import subprocess
import sys

TEAM_ID = "team_zgB8u3OEv6c3cYrvTxhT7kqB"
ROOT = os.path.expanduser("~/workspace/parcelpro")

PROJECTS = {
    "server": {
        "id": "prj_Fj0u9Emhp9L2eG0y8nWXxxU3S0u6",
        "name": "parcelpro-server",
        "projectSettings": {"framework": None},
    },
    "client": {
        "id": "prj_3dzsOSN16DgW9Lh1eG2RyLC7nFc2",
        "name": "parcelpro-client",
        "projectSettings": {
            "framework": "nextjs",
            "buildCommand": "npm run build",
            "installCommand": "npm install",
        },
    },
}


def main():
    which = sys.argv[1]
    cfg = PROJECTS[which]
    with open(os.path.join(ROOT, f"deploy-manifest-{which}.json")) as f:
        files = json.load(f)
    print(f"{which}: deploying {len(files)} files to {cfg['name']}", flush=True)
    body = {
        "name": cfg["name"],
        "project": cfg["id"],
        "target": "production",
        "files": files,
        "projectSettings": cfg["projectSettings"],
    }
    args = {"teamId": TEAM_ID, "requestBody": body}
    r = subprocess.run(
        ["vercel", "call-tool", "--name", "create_deployment",
         "--arguments-json", json.dumps(args)],
        capture_output=True, text=True, timeout=300,
    )
    print("rc:", r.returncode)
    print(r.stdout[:3000])
    print(r.stderr[:1000])


if __name__ == "__main__":
    main()
