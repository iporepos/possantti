"""Upload staged files to Cloudflare R2 and swap their links in content.

Files wait in a git-ignored staging area (any subfolder layout):
    static/images/ignored/...      figures and photos
    static/documents/ignored/...   PDFs and other documents
    static/data/ignored/...        chart data (JSON, CSV), e.g. data/ignored/<post>/ -> data bucket, blog/<post>/

Each file to publish has a JSON sidecar next to it, named <file>.json
(a data file x.json has x.json.json), that says where it goes:
    pes_topography.jpg.json
    { "bucket": "images", "key": "story/A006/pes_topography.jpg" }

A key ending in "/" takes the file's own name ("story/A006/"). Files
without a sidecar are never uploaded.

For each sidecar, this script:
1. uploads the file to <bucket>/<key>;
2. checks that the public URL (e.g. https://images.possantti.net/<key>)
   answers 200;
3. replaces the local path (e.g. /images/ignored/<sub>/<file>) with that
   URL in every content file that uses it.

Runs as a dry run (preview) unless --apply is given. Objects already in
the bucket are skipped unless --overwrite is given. Local files and
sidecars are never deleted.

Credentials are read from ~/.config/possantti/r2.env (outside the repo):
    R2_ACCESS_KEY_ID=...
    R2_SECRET_ACCESS_KEY=...
    R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com

Requires boto3 (python -m pip install --user boto3).

Usage, from the repo root:
    python tools/publish_images.py                 # preview everything staged
    python tools/publish_images.py cisvale-dsa     # only paths containing that folder
    python tools/publish_images.py cisvale-dsa --apply
"""

import argparse
import json
import mimetypes
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATIC = ROOT / "static"
STAGING = [STATIC / "images" / "ignored", STATIC / "documents" / "ignored", STATIC / "data" / "ignored"]
CONTENT = ROOT / "content"
ENV_FILE = Path.home() / ".config" / "possantti" / "r2.env"

# bucket -> public custom domain
BUCKETS = {
    "data": "https://data.possantti.net",
    "documents": "https://documents.possantti.net",
    "images": "https://images.possantti.net",
    "photos": "https://photos.possantti.net",
}


def load_env(path):
    if not path.exists():
        sys.exit(f"Credentials file not found: {path}")
    env = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            key, value = line.split("=", 1)
            env[key.strip()] = value.strip().strip('"').strip("'")
    missing = [k for k in ("R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_ENDPOINT") if not env.get(k)]
    if missing:
        sys.exit(f"Missing in {path}: {', '.join(missing)}")
    return env


def r2_client(env):
    import boto3
    from botocore.config import Config

    return boto3.client(
        "s3",
        endpoint_url=env["R2_ENDPOINT"],
        aws_access_key_id=env["R2_ACCESS_KEY_ID"],
        aws_secret_access_key=env["R2_SECRET_ACCESS_KEY"],
        region_name="auto",
        config=Config(request_checksum_calculation="when_required",
                      response_checksum_validation="when_required"),
    )


def staged_files(filters):
    """Yield every staged file (not a sidecar) whose path matches the filters."""
    for base in STAGING:
        if not base.exists():
            continue
        for f in sorted(base.rglob("*")):
            # a sidecar is <file>.json next to its file; a .json with no such file is data to publish
            if not f.is_file() or (f.suffix == ".json" and f.with_name(f.name[:-5]).is_file()):
                continue
            parts = f.relative_to(STATIC).parts
            if filters and not any(x in parts or x == f.name for x in filters):
                continue
            yield f


def read_sidecar(f):
    """Return (bucket, key) from <file>.json, or an error message."""
    sidecar = f.with_name(f.name + ".json")
    if not sidecar.exists():
        return None, None, "no sidecar"
    try:
        data = json.loads(sidecar.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        return None, None, f"invalid sidecar JSON ({e})"
    bucket, key = data.get("bucket"), (data.get("key") or "").strip().lstrip("/")
    if bucket not in BUCKETS:
        return None, None, f"unknown bucket '{bucket}' (use one of: {', '.join(BUCKETS)})"
    if not key:
        return None, None, "sidecar has no key"
    if key.endswith("/"):
        key += f.name
    return bucket, key, None


def content_pages():
    return {page: page.read_bytes() for page in CONTENT.rglob("*.md")}


def exists_in_bucket(client, bucket, key):
    from botocore.exceptions import ClientError

    try:
        client.head_object(Bucket=bucket, Key=key)
        return True
    except ClientError as e:
        if e.response["Error"]["Code"] in ("404", "NoSuchKey", "NotFound"):
            return False
        raise


def public_status(url):
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "possantti-publish"})
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return resp.status
    except urllib.error.HTTPError as e:
        return e.code


def main():
    parser = argparse.ArgumentParser(description="Upload staged files to R2 and swap their links.")
    parser.add_argument("filters", nargs="*", help="only staged paths containing these folder or file names")
    parser.add_argument("--apply", action="store_true", help="upload and edit content (default: preview only)")
    parser.add_argument("--overwrite", action="store_true", help="replace objects already in the bucket")
    args = parser.parse_args()

    pages = content_pages()
    jobs, unmapped = [], []
    for f in staged_files(args.filters):
        local = "/" + f.relative_to(STATIC).as_posix()
        users = [p for p, text in pages.items() if local.encode("utf-8") in text]
        bucket, key, problem = read_sidecar(f)
        if problem == "no sidecar":
            # unreferenced files without a sidecar are leftovers: stay quiet about them
            if users:
                unmapped.append((local, users))
        else:
            jobs.append((f, local, users, bucket, key, problem))

    if not jobs and not unmapped:
        print("No staged files with sidecars. Nothing to do.")
        return

    client = r2_client(load_env(ENV_FILE)) if jobs else None
    print("Mode:", "APPLY" if args.apply else "PREVIEW (nothing is changed; add --apply)", "\n")

    errors = 0
    for f, local, users, bucket, key, problem in jobs:
        print(local)
        if problem:
            print(f"  ERROR: {problem}")
            errors += 1
            continue

        url = f"{BUCKETS[bucket]}/{key}"
        in_bucket = exists_in_bucket(client, bucket, key)
        upload = not in_bucket or args.overwrite
        action = "upload" if not in_bucket else ("overwrite" if args.overwrite else "skip upload (already in bucket)")
        print(f"  -> {bucket}/{key}: {action}")
        for page in users:
            print(f"  -> link swap in {page.relative_to(ROOT)}")
        if not users:
            print("  (not used in content yet)")

        if not args.apply:
            continue

        if upload:
            from boto3.exceptions import S3UploadFailedError

            ctype = mimetypes.guess_type(f.name)[0] or "application/octet-stream"
            try:
                client.upload_file(str(f), bucket, key, ExtraArgs={"ContentType": ctype})
            except S3UploadFailedError as e:
                hint = " (the API token needs Object Read & Write)" if "AccessDenied" in str(e) else ""
                print(f"  ERROR: upload failed{hint}; links left unchanged")
                errors += 1
                continue
        status = public_status(url)
        if status != 200:
            print(f"  ERROR: {url} answered {status}; links left unchanged")
            errors += 1
            continue
        for page in users:
            # bytes in, bytes out: keeps each file's line endings as they are
            page.write_bytes(page.read_bytes().replace(local.encode("utf-8"), url.encode("utf-8")))
        print(f"  OK: {url}")

    if unmapped:
        print("\nUsed in content but without a sidecar (skipped):")
        for local, users in unmapped:
            print(f"  {local}  ({', '.join(str(p.relative_to(ROOT)) for p in users)})")

    print(f"\nDone with {errors} error(s)." if errors else "\nDone.")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
