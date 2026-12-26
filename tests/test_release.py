"""Exercise version selection and Git publication against disposable local repositories."""

import json
import shutil
from pathlib import Path
from zipfile import ZipFile

import pytest

from scripts import release

ROOT = Path(__file__).parents[1]


@pytest.mark.parametrize(
    ("requested", "existing", "expected"),
    [
        ("1.0.0", set(), "1.0.0"),
        ("1.0.0", {"1.0.0"}, "1.0.1"),
        ("1.0.0", {"1.0.9", "1.0.10", "v1.0.5", "other"}, "1.0.11"),
        ("1.1.0", {"1.0.3"}, "1.1.0"),
        ("2.0.0", {"1.0.3", "1.0.4-beta"}, "2.0.0"),
    ],
)
def test_version(requested, existing, expected):
    assert release.next_version(requested, existing) == expected


def test_invalid_version():
    with pytest.raises(ValueError):
        release.next_version("v1.2.0", set())


@pytest.fixture
def repository(tmp_path, monkeypatch):
    # Only allow pushes to this temporary file-system remote.
    monkeypatch.setenv("GIT_ALLOW_PROTOCOL", "file")
    monkeypatch.setenv("GIT_CONFIG_GLOBAL", "/dev/null")
    monkeypatch.chdir(tmp_path)
    release.git("init", "--bare", "-b", "main", "origin.git")
    release.git("init", "-b", "main", "work")
    monkeypatch.chdir(tmp_path / "work")
    release.git("config", "user.name", "Test")
    release.git("config", "user.email", "test@example.invalid")
    release.git("remote", "add", "origin", str(tmp_path / "origin.git"))
    shutil.copytree(
        ROOT / "custom_components",
        "custom_components",
        ignore=shutil.ignore_patterns("__pycache__"),
    )
    Path("scripts").mkdir()
    shutil.copy(ROOT / "scripts/package.py", "scripts/")
    shutil.copy(ROOT / "LICENSE", ".")
    release.git("add", ".")
    release.git("commit", "-m", "First push")
    release.git("push", "origin", "main")
    return release.git("rev-parse", "HEAD")


def assert_archive(version, archive):
    assert archive.name == f"advanced-scenes-{version}.zip"
    with ZipFile(archive) as handle:
        assert json.loads(handle.read(release.MANIFEST.as_posix()))["version"] == version
    deployed = json.loads(release.git("show", f"{version}:{release.MANIFEST.as_posix()}"))
    assert deployed["version"] == version


def test_main_push_and_retry(repository):
    original = json.loads(release.MANIFEST.read_text())["version"]
    tag, archive = release.prepare(repository, set())
    assert tag == original
    assert_archive(tag, archive)
    assert release.git("rev-parse", f"{tag}^{{commit}}") == repository
    release.git("commit", "--allow-empty", "-m", "Merge a pull request")
    pushed = release.git("rev-parse", "HEAD")
    release.git("push", "origin", "main")
    release.git("switch", "--detach", pushed)
    bumped, archive = release.prepare(pushed, {original})
    assert bumped == release.next_version(original, {original})
    assert_archive(bumped, archive)
    head = release.git("rev-parse", "HEAD")
    assert head == release.git("ls-remote", "origin", release.MAIN).split()[0]
    assert release.git("diff", "--name-only", pushed, head) == release.MANIFEST.as_posix()
    release.git("switch", "--detach", pushed)
    assert release.prepare(pushed, {original, bumped})[0] == bumped
    assert len(release.git("tag").splitlines()) == 2


def test_newer_main_is_preserved(repository):
    release.git("commit", "--allow-empty", "-m", "Queued update")
    newer = release.git("rev-parse", "HEAD")
    release.git("push", "origin", "main")
    release.git("switch", "--detach", repository)
    requested = json.loads(release.MANIFEST.read_text())["version"]
    tag, archive = release.prepare(repository, {requested})
    assert_archive(tag, archive)
    assert release.git("ls-remote", "origin", release.MAIN).split()[0] == newer
    assert release.git("rev-parse", f"{tag}^") == repository


def test_release_creation_and_recovery(repository, monkeypatch):
    real = release.run
    calls = []
    existing = ""

    def fake_cli(*args):
        if args[0] != "gh":
            return real(*args)
        if args[1] == "api":
            return existing
        calls.append(args)
        return "local test"

    monkeypatch.setattr(release, "run", fake_cli)
    release.publish(repository)
    version = json.loads(release.MANIFEST.read_text())["version"]
    assert calls[0][:4] == ("gh", "release", "create", version)
    assert "--verify-tag" in calls[0]
    existing = f"{version}\tfalse"
    release.publish(repository)
    assert len(calls) == 1
    existing = f"{version}\ttrue"
    release.publish(repository)
    assert [c[2] for c in calls] == ["create", "upload", "edit"]
