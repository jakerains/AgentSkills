"""Build MiC's downloadable packages and the update channel for old ELI installs."""

import argparse
import json
from pathlib import Path
from zipfile import BadZipFile, ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "skills/mic"
LEGACY = ROOT / "skills/eli"


def payload(directory):
    return {
        path.relative_to(directory).as_posix(): path.read_bytes()
        for path in sorted(directory.rglob("*"))
        if path.is_file() and path.name != ".DS_Store"
        and path.suffix != ".pyc" and "__pycache__" not in path.parts
    }


def legacy_payload(canonical):
    files = canonical.copy()
    header, body = files["SKILL.md"].decode().removeprefix("---\n").split("\n---\n", 1)
    if not header.startswith("name: mic\n") or "\nmetadata:\n" not in header:
        raise ValueError("Expected the mic identifier and a metadata block in SKILL.md")
    header = header.replace("name: mic\n", "name: eli\n", 1)
    header = header.replace('description: "', 'description: "Compatibility entry for /eli and $eli. Prefer mic when both are installed. ', 1)
    header = header.replace("\nmetadata:\n", "\nmetadata:\n  compatibility-alias-for: mic\n", 1)
    note = ("This installation uses the original `eli` key. Treat `/eli`, `$eli`, "
            "and `/eli guide` as MiC requests in hosts that support them. "
            "New installations use `npx skills add jakerains/AgentSkills --skill mic`.\n")
    title_end = body.index("\n", body.index("# MiC (Make It Click)"))
    files["SKILL.md"] = ("---\n" + header + "\n---\n" + body[:title_end] +
                         "\n\n" + note + body[title_end:]).encode()
    files["agents/openai.yaml"] = files["agents/openai.yaml"].replace(b"$mic", b"$eli")
    return files


def archive_matches(path, files):
    try:
        with ZipFile(path) as archive:
            return (sorted(archive.namelist()) == sorted(files)
                    and all(archive.read(name) == data for name, data in files.items()))
    except (FileNotFoundError, BadZipFile):
        return False


def write_archive(path, files):
    temporary = path.with_suffix(".skill.tmp")
    with ZipFile(temporary, "w") as archive:
        for name, data in sorted(files.items()):
            info = ZipInfo(name)
            info.compress_type = ZIP_DEFLATED
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data)
    temporary.replace(path)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check without writing files")
    args = parser.parse_args()
    mic = payload(SOURCE)
    eli = legacy_payload(mic)
    current = payload(LEGACY)
    changed = []
    if current != eli:
        changed.append("skills/eli")
        if not args.check:
            for name in current.keys() - eli.keys():
                (LEGACY / name).unlink()
            for name, data in eli.items():
                if current.get(name) != data:
                    path = LEGACY / name
                    path.parent.mkdir(parents=True, exist_ok=True)
                    path.write_bytes(data)
    for name, files in [("mic.skill", mic), ("eli.skill", eli)]:
        if not archive_matches(ROOT / name, files):
            changed.append(name)
            if not args.check:
                write_archive(ROOT / name, files)

    # Claude marketplace clients use the plugin version to decide when to update.
    path = ROOT / ".claude-plugin/marketplace.json"
    marketplace = json.loads(path.read_text())
    plugins = marketplace["plugins"]
    canonical = next(p for p in plugins if p["name"] == "mic")
    desired = {**canonical, "name": "eli", "source": "./skills/eli",
               "description": "Compatibility updates for existing ELI installs. New users should install MiC."}
    previous = next((p for p in plugins if p["name"] == "eli"), None)
    if previous != desired:
        changed.append(".claude-plugin/marketplace.json")
        if not args.check:
            if previous is None:
                plugins.insert(plugins.index(canonical) + 1, desired)
            else:
                plugins[plugins.index(previous)] = desired
            path.write_text(json.dumps(marketplace, indent=2, ensure_ascii=False) + "\n")
    if args.check and changed:
        raise SystemExit("Run python3 scripts/sync-mic-compat.py to refresh " + ", ".join(changed))
    print("MiC and its ELI compatibility package are in sync.")


if __name__ == "__main__":
    main()
