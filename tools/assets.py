"""Name every css/js file after its content, so a changed file always has a new address.

    python tools/assets.py          rename the files and update every page (run after editing css or js)
    python tools/assets.py check    the test: every page points to an existing, current file
"""
import hashlib, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ["assets/site.css", "assets/site-he.css", "assets/site.js", "assets/brand/wave22-logo.js"]


def pattern(name):
    stem, ext = name.rsplit(".", 1)
    return re.compile(re.escape("/" + stem) + r"(\.[0-9a-f]{8})?\." + ext + r"(\?[^\"']*)?(?=[\"'])")


def current(name):
    stem, ext = name.rsplit(".", 1)
    found = [p for p in ROOT.glob(f"{stem}*.{ext}")
             if re.fullmatch(re.escape(Path(stem).name) + r"(\.[0-9a-f]{8})?\." + ext, p.name)]
    # The old unhashed names are frozen copies for pages that were loaded before the switch; never edit them.
    hashed = [p for p in found if p.name != Path(name).name]
    found = hashed or found
    if len(found) != 1:
        sys.exit(f"FAIL {name}: expected exactly one file, found {[p.name for p in found]}")
    digest = hashlib.sha256(found[0].read_bytes().replace(b"\r\n", b"\n")).hexdigest()[:8]
    return found[0], f"{stem}.{digest}.{ext}"


def main(check):
    pages = sorted(ROOT.rglob("*.html"))
    errors = []
    for name in FILES:
        path, wanted = current(name)
        if path != ROOT / wanted:
            if check:
                errors.append(f"{path.relative_to(ROOT).as_posix()} changed: run python tools/assets.py")
            else:
                path.rename(ROOT / wanted)
        if not check:
            for page in pages:
                old = page.read_bytes().decode("utf-8")
                new = pattern(name).sub("/" + wanted, old)
                if new != old:
                    page.write_bytes(new.encode("utf-8"))
    for page in pages:
        for ref in re.findall(r"(?:href|src)=[\"'](/[^\"']*\.(?:css|js)(?:\?[^\"']*)?)[\"']", page.read_text("utf-8")):
            rel = page.relative_to(ROOT).as_posix()
            plain = re.sub(r"\.[0-9a-f]{8}(?=\.(?:css|js)$)", "", ref.split("?")[0].lstrip("/"))
            if plain in FILES and "?" not in ref and ref != "/" + current(plain)[1]:
                errors.append(f"{rel}: {ref} is not the current file, run python tools/assets.py")
            elif "?" in ref:
                errors.append(f"{rel}: hand-written version in {ref}")
            elif not (ROOT / ref.lstrip("/")).is_file():
                errors.append(f"{rel}: missing file {ref}")
    print("\n".join(errors) if errors else f"PASS {len(pages)} pages, {len(FILES)} files")
    sys.exit(1 if errors else 0)


main(sys.argv[1:] == ["check"])
