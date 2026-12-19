#!/usr/bin/env python3
"""Deploy the current main branch to Vercel production. Writes no content.

Uploads the tracked repository files to the Vercel API and creates a
production deployment, then waits until it is READY. Exits non-zero on
failure so the workflow run shows it.
"""
import hashlib
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request

TOKEN = os.environ.get("VERCEL_TOKEN")
TEAM = os.environ.get("VERCEL_TEAM_ID", "team_3e0hSNV68oiftpT0zBPG9MsC")
PROJECT = os.environ.get("VERCEL_PROJECT_ID", "prj_NmNoicTMVGzuAcv1X2XARv3jzAOw")
API = "https://api.vercel.com"


def call(url, data=None, headers=None, method="GET"):
    h = {"Authorization": f"Bearer {TOKEN}"}
    h.update(headers or {})
    req = urllib.request.Request(url, data=data, headers=h, method=method)
    with urllib.request.urlopen(req) as resp:
        body = resp.read().decode()
        return json.loads(body) if body else {}


def main():
    if not TOKEN:
        sys.exit("VERCEL_TOKEN is not set")
    files = []
    for rel in subprocess.check_output(["git", "ls-files"]).decode().splitlines():
        if not os.path.isfile(rel):
            continue
        with open(rel, "rb") as f:
            content = f.read()
        sha = hashlib.sha1(content).hexdigest()
        try:
            call(f"{API}/v2/files?teamId={TEAM}", data=content, method="POST",
                 headers={"x-vercel-digest": sha, "Content-Length": str(len(content)),
                          "Content-Type": "application/octet-stream"})
        except urllib.error.HTTPError as e:
            if e.code not in (200, 201, 409):
                raise
        files.append({"file": rel, "sha": sha, "size": len(content)})
    print(f"Uploaded {len(files)} files")

    dep = call(f"{API}/v13/deployments?teamId={TEAM}", method="POST",
               headers={"Content-Type": "application/json"},
               data=json.dumps({"name": "brieflyq-web", "project": PROJECT,
                                "target": "production", "files": files,
                                "projectSettings": {"framework": "nextjs"}}).encode())
    dep_id = dep["id"]
    print("Deployment", dep_id, "https://" + dep.get("url", ""))

    for i in range(90):
        time.sleep(5)
        state = call(f"{API}/v13/deployments/{dep_id}?teamId={TEAM}").get("readyState")
        print(f"[{i + 1}] {state}")
        if state == "READY":
            print("Production deployment is live")
            return
        if state in ("ERROR", "CANCELED"):
            sys.exit(f"Deployment ended: {state}")
    sys.exit("Timed out waiting for the deployment")


if __name__ == "__main__":
    main()
