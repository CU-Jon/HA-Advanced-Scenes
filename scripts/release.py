"""Publish a single stable Marketplace version for a validated main push."""

import json
import os
import re
import subprocess
import sys
from pathlib import Path

MANIFEST = Path("custom_components/advanced_scenes/manifest.json")
VERSION = re.compile(r"(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)")
MAIN = "refs/heads/main"


def run(*args: str) -> str:
    """Execute without a shell. Preserve diagnostics on stderr."""
    return subprocess.run(args, check=True, text=True, stdout=subprocess.PIPE).stdout.strip()


def git(*args: str) -> str:
    return run("git", *args)


def next_version(requested: str, reserved: set[str]) -> str:
    """Respect explicit increases and never reuse a released or tagged version."""
    if not VERSION.fullmatch(requested):
        raise ValueError("Use a stable X.Y.Z version in manifest.json")
    existing = [
        tuple(map(int, match.groups()))
        for tag in reserved
        if (match := VERSION.fullmatch(tag.removeprefix("v")))
    ]
    if not existing or tuple(map(int, requested.split("."))) > max(existing):
        return requested
    major, minor, patch = max(existing)
    return f"{major}.{minor}.{patch + 1}"


def prepare(source: str, release_tags: set[str]) -> tuple[str, Path]:
    """Prepare the archive and publish Git refs. A retry reuses its original tag."""
    if git("rev-parse", "HEAD") != source or git("status", "--porcelain", "--untracked-files=no"):
        raise RuntimeError("Expected a clean checkout of the triggering commit")

    marker = f"Advanced Scenes release from {source}"
    tags = set()
    retry = None
    for line in git(
        "for-each-ref", "--format=%(refname:strip=2) %(subject)", "refs/tags"
    ).splitlines():
        tag, _, subject = line.partition(" ")
        tags.add(tag)
        if subject == marker and VERSION.fullmatch(tag):
            retry = tag

    if retry:
        target = git("rev-parse", f"refs/tags/{retry}^{{commit}}")
        if target != source and (
            git("rev-parse", f"{target}^") != source
            or git("diff", "--name-only", source, target) != MANIFEST.as_posix()
        ):
            raise RuntimeError("Existing release tag does not match the validated source")
        # Reconstruct the package from the original source, including its exact version.
        version = retry
    else:
        requested = json.loads(MANIFEST.read_text(encoding="utf-8"))["version"]
        version = next_version(requested, tags | release_tags)

    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    bump = manifest["version"] != version
    if bump:
        manifest["version"] = version
        MANIFEST.write_text(
            json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
        )

    archive = Path(run(sys.executable, "scripts/package.py", "--tag", version))
    if retry:
        if MANIFEST.read_text(encoding="utf-8").strip() != git(
            "show", f"{target}:{MANIFEST.as_posix()}"
        ):
            raise RuntimeError("Manifest differs from existing release tag")
        return version, archive

    git("config", "user.name", "github-actions[bot]")
    git("config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com")
    if bump:
        git("commit", "-m", f"Release Advanced Scenes {version}", "--", MANIFEST.as_posix())
    git("tag", "-a", version, "-m", marker)
    refs = [f"refs/tags/{version}"]
    # A newer main push may already be queued. Never rewrite it or release untested files.
    if bump and git("ls-remote", "--refs", "origin", MAIN).split()[0] == source:
        refs.append(f"HEAD:{MAIN}")
    git("push", "--atomic", "origin", *refs)
    return version, archive


def publish(source: str) -> None:
    """Check published releases as well as Git tags, including interrupted uploads."""
    entries = run(
        "gh",
        "api",
        "repos/{owner}/{repo}/releases?per_page=100",
        "--paginate",
        "--jq",
        ".[] | [.tag_name, .draft] | @tsv",
    )
    releases = dict(line.split("\t") for line in entries.splitlines())
    version, archive = prepare(source, set(releases))
    if version in releases:
        if releases[version] == "false":
            print(f"Release {version} already published for this push")
            return
        run("gh", "release", "upload", version, str(archive), "--clobber")
        print(run("gh", "release", "edit", version, "--draft=false"))
        return

    args = [
        "gh",
        "release",
        "create",
        version,
        str(archive),
        "--verify-tag",
        "--title",
        f"Advanced Scenes {version}",
    ]
    notes = Path("docs/releases") / f"{version}.md"
    if notes.is_file():
        args.extend(["--notes-file", str(notes)])
    else:
        args.extend(["--generate-notes", "--notes", git("show", "-s", "--format=%s", source)])
    print(run(*args))


if __name__ == "__main__":
    if os.environ.get("GITHUB_EVENT_NAME") != "push" or os.environ.get("GITHUB_REF") != MAIN:
        sys.exit("Releases require a main branch push")
    publish(os.environ["GITHUB_SHA"])
