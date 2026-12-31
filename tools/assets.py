"""Name every css/js file after its content, so a changed file always has a new address.

    python tools/assets.py          rename the files and update every page (run after editing css or js)
    python tools/assets.py check    the test: every page points to an existing, current file

Edit the file the pages point to. The file of the live release (origin/main) is kept for one more
release, for pages that were loaded before the publication; `check` names it.
"""
import hashlib, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ["assets/site.css", "assets/site-he.css", "assets/site.js", "assets/brand/wave22-logo.js"]
LIVE = "origin/main"


def pattern(name):
    stem, ext = name.rsplit(".", 1)
    return re.compile(re.escape("/" + stem) + r"(\.[0-9a-f]{8})?\." + ext + r"(\?[^\"']*)?(?=[\"'])")


def digest_name(name, data):
    stem, ext = name.rsplit(".", 1)
    return f"{stem}.{hashlib.sha256(data.replace(bytes([13, 10]), bytes([10]))).hexdigest()[:8]}.{ext}"


def hashed(name):
    stem, ext = name.rsplit(".", 1)
    exact = re.escape(Path(stem).name) + r"\.[0-9a-f]{8}\." + ext
    # The unhashed names are frozen copies for pages loaded before the switch; they are not listed here.
    return sorted(p.relative_to(ROOT).as_posix() for p in ROOT.glob(f"{stem}.*.{ext}") if re.fullmatch(exact, p.name))


def refs(name, text):
    return {m.group(0).lstrip("/") for m in pattern(name).finditer(text)}


def git(*args):
    return subprocess.run(["git", "-C", str(ROOT), *args], capture_output=True, check=True).stdout


def live(name, pages):
    """(path, bytes) of the file the live release points to, or None."""
    found = set()
    for page in pages:
        rel = page.relative_to(ROOT).as_posix()
        if git("ls-tree", "--name-only", LIVE, "--", rel):
            found |= refs(name, git("show", f"{LIVE}:{rel}").decode("utf-8"))
    if not found:
        return None
    if len(found) != 1:
        sys.exit(f"FAIL {name}: the pages of {LIVE} point to {sorted(found)}")
    path = found.pop().split("?")[0]
    return path, git("show", f"{LIVE}:{path}")


def main(check):
    pages = sorted(ROOT.rglob("*.html"))
    errors, notes = [], []
    for name in FILES:
        pointed = set().union(*(refs(name, p.read_text("utf-8")) for p in pages))
        if len(pointed) != 1:
            sys.exit(f"FAIL {name}: expected all pages to point to one file, found {sorted(pointed)}")
        ref = pointed.pop()
        if "?" in ref:
            sys.exit(f"FAIL {name}: hand-written version in {ref}")
        if ref == name and hashed(name):
            sys.exit(f"FAIL {name}: the pages point to the frozen copy, not to {hashed(name)}")
        if not (ROOT / ref).is_file():
            sys.exit(f"FAIL {name}: missing file {ref}")
        data = (ROOT / ref).read_bytes()
        wanted = digest_name(name, data)
        if check:
            if ref != wanted:
                errors.append(f"{ref} changed: run python tools/assets.py")
            others = [p for p in hashed(name) if p != ref]
            if len(others) > 1:
                errors.append(f"{name}: more than one previous file: {others}")
            elif others:
                if digest_name(name, (ROOT / others[0]).read_bytes()) != others[0]:
                    errors.append(f"{others[0]}: the kept previous file was edited")
                notes.append(f"kept from the previous release: {others[0]}")
            continue
        old = live(name, pages)
        (ROOT / wanted).write_bytes(data)
        keep = {wanted}
        if old and old[0] != wanted and old[0] != name:
            (ROOT / old[0]).write_bytes(old[1])
            keep.add(old[0])
            notes.append(f"kept from the previous release: {old[0]}")
        for path in hashed(name):
            if path not in keep:
                (ROOT / path).unlink()
        for page in pages:
            before = page.read_bytes().decode("utf-8")
            after = pattern(name).sub("/" + wanted, before)
            if after != before:
                page.write_bytes(after.encode("utf-8"))
    for page in pages:
        for ref in re.findall(r"(?:href|src)=[\"'](/[^\"']*\.(?:css|js)(?:\?[^\"']*)?)[\"']", page.read_text("utf-8")):
            rel = page.relative_to(ROOT).as_posix()
            if "?" in ref:
                errors.append(f"{rel}: hand-written version in {ref}")
            elif not (ROOT / ref.lstrip("/")).is_file():
                errors.append(f"{rel}: missing file {ref}")
    print("\n".join(errors or notes + [f"PASS {len(pages)} pages, {len(FILES)} files"]))
    sys.exit(1 if errors else 0)


main(sys.argv[1:] == ["check"])
