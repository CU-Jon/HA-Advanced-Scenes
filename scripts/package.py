"""Build a deterministic, manual-install archive from the runtime allowlist."""

import argparse
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
COMPONENT = ROOT / "custom_components" / "advanced_scenes"


def package(tag=None):
    manifest = json.loads((COMPONENT / "manifest.json").read_text(encoding="utf-8"))
    version = manifest["version"]
    if tag is not None and tag != version:
        raise ValueError("Tag must match manifest version")
    files = [*COMPONENT.glob("*.py")]
    for name in (
        "manifest.json",
        "strings.json",
        "services.yaml",
        "translations/en.json",
        "brand/icon.png",
        "brand/icon@2x.png",
        "frontend/panel.js",
    ):
        files.append(COMPONENT / name)
    if (COMPONENT / "translations/en.json").read_bytes() != (
        COMPONENT / "strings.json"
    ).read_bytes():
        raise ValueError("Update English translations to match strings.json")
    if b"advanced-scenes-panel" not in (COMPONENT / "frontend/panel.js").read_bytes():
        raise ValueError("Build the frontend before packaging")
    dest = ROOT / "dist" / f"advanced-scenes-{version}.zip"
    dest.parent.mkdir(exist_ok=True)
    with ZipFile(dest, "w") as archive:
        for path in sorted(files):
            info = ZipInfo(path.relative_to(ROOT).as_posix())
            info.external_attr = 0o100644 << 16
            archive.writestr(info, path.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)
        archive.writestr(
            ZipInfo("custom_components/advanced_scenes/LICENSE"), (ROOT / "LICENSE").read_bytes()
        )
    with ZipFile(dest) as archive:
        if archive.testzip() is not None:
            raise ValueError("Archive integrity check failed")
    return dest


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--tag")
    print(package(parser.parse_args().tag))
