"""Publish the DSPIRA velocity example as a separate browser workspace."""

from pathlib import Path
import argparse
import csv
import json
import math
import shutil
import subprocess
import tempfile

import nbformat
from bs4 import BeautifulSoup

BOOK = "velocity-curve.ipynb"
CSV = "quadrants_ii_iii_velocity_vs_longitude.csv"
EDITOR = "jupyterlite"
LAUNCH = f"/dspira/{EDITOR}/lab/index.html?path={BOOK}"
GUIDE = """### Fit a velocity curve in your browser

Choose **Run → Run All Cells**. The first run downloads Python packages and may take a minute.
To use your own observations, right-click `quadrants_ii_iii_velocity_vs_longitude.csv` in the
file browser and choose **Open With → Editor**. Keep the header, edit the rows, save,
and run all cells again.

Use sample or public observations. Save the notebook, then right-click your files and
choose **Download** to keep a copy outside this browser."""
SETUP = 'import piplite\nawait piplite.install(["numpy", "scipy", "matplotlib"])'


def check(condition, reason):
    if not condition:
        raise ValueError(reason)


def prepare(site, content):
    source = site / "assets/notebooks/velocity-curve" / BOOK
    sample = site / "lesson-examples/velocity-curve" / CSV
    doc = nbformat.read(source, as_version=4)
    # Cell ids need nbformat 4.5; the published notebook is older. Fixed ids keep the build reproducible.
    if doc.nbformat_minor < 5:
        doc = nbformat.v4.upgrade(doc, from_version=4, from_minor=doc.nbformat_minor)
        for i, cell in enumerate(doc.cells):
            cell.id = f"cell-{i}"
    nbformat.validate(doc)
    check(all(c.cell_type in {"markdown", "code"} for c in doc.cells),
          "Expected only Markdown and Python cells")
    check(any(CSV in c.source for c in doc.cells if c.cell_type == "code"),
          "The notebook no longer references the published sample")
    with sample.open(newline="", encoding="utf-8") as f:
        header, *rows = csv.reader(f)
    check(header == ["galactic_longitude_deg", "velocity_km_s"] and len(rows) >= 4
          and all(len(row) == 2 and all(math.isfinite(float(x)) for x in row) for row in rows),
          "Expected numeric longitude and velocity pairs")
    for cell in doc.cells:
        if cell.cell_type == "code":
            cell.outputs = []
            cell.execution_count = None
    doc.metadata.kernelspec = dict(name="python", language="python", display_name="Python (Pyodide)")
    doc.cells[:0] = [
        nbformat.v4.new_markdown_cell(GUIDE, id="browser-guide"),
        nbformat.v4.new_code_cell(SETUP, id="browser-libraries"),
    ]
    nbformat.validate(doc)
    content.mkdir()
    nbformat.write(doc, content / BOOK)
    shutil.copyfile(sample, content / CSV)


def build(site):
    destination = site / EDITOR
    check(not destination.exists(), f"Expected clean build destination: {destination}")
    reader = site / "notebooks/velocity-curve/index.html"
    soup = BeautifulSoup(reader.read_text(encoding="utf-8"), "html.parser")
    buttons = soup.select("a[data-velocity-lab]")
    check(len(buttons) == 1 and buttons[0].get("href") == LAUNCH,
          "Missing or incorrect browser link. Include tools/velocity-lab.yml in the Jekyll build.")
    check(soup.select_one("a[download]") and soup.select_one(".notebook-example .cell"),
          "The notebook preview and download must remain available")
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        content, output = folder / "content", folder / "site"
        prepare(site, content)
        # Build in a blank directory. Never collect other files from the checkout.
        subprocess.run(["jupyter", "lite", "build", "--contents", "content",
                        "--output-dir", "site"], cwd=folder, check=True)
        cfg = output / "jupyter-lite.json"
        settings = json.loads(cfg.read_text())
        opts = settings["jupyter-config-data"]
        name = "DSPIRA-velocity-curve"
        for kind in ("contents", "settings", "workspaces"):
            opts[kind + "StorageName"] = name + "-" + kind
        cfg.write_text(json.dumps(settings, ensure_ascii=False, indent=2) + "\n")
        kernel = "@jupyterlite/pyodide-kernel-extension"
        entry = next(e["load"] for e in opts["federated_extensions"] if e["name"] == kernel)
        for p in ("lab/index.html", "config-utils.js", "service-worker.js", "build/lab/bundle.js",
                  "api/contents/all.json", "build/third-party-licenses.json",
                  f"extensions/{kernel}/{entry}", f"extensions/{kernel}/static/third-party-licenses.json"):
            check((output / p).stat().st_size > 0, f"Missing app file: {p}")
        files = output / "files"
        check({p.name for p in files.iterdir()} == {BOOK, CSV}, "Unexpected classroom content")
        for filename in (BOOK, CSV):
            check((files / filename).read_bytes() == (content / filename).read_bytes(),
                  f"Changed classroom file: {filename}")
        # Retain the parent configuration used by the Lab client. Provide an ordinary
        # link at the root instead of the upstream automatic navigation.
        (output / "index.html").write_text(
            '<!doctype html><html lang="en"><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width, initial-scale=1">'
            '<title>DSPIRA velocity curve</title>'
            '<script id="jupyter-config-data" type="application/json" data-jupyter-lite-root=".">{}</script>'
            '<main><h1>DSPIRA velocity curve</h1>'
            f'<p><a href="lab/index.html?path={BOOK}">Open the notebook in JupyterLite</a></p>'
            '<p><a href="../notebooks/velocity-curve/">Return to the velocity curve lesson</a></p></main></html>\n')
        notices = Path(__file__).resolve().parent / "velocity-lab-notices"
        shutil.copytree(notices, output / "notices")
        # Development source maps alone add over 40 MB to the shared Pages site.
        for p in output.rglob("*.map"):
            p.unlink()
        check(not any(p.is_symlink() for p in output.rglob("*")), "Unexpected symlink in editor")
        total = sum(p.stat().st_size for p in output.rglob("*") if p.is_file())
        check(total < 40_000_000, f"Browser workspace exceeds its budget: {total} bytes")
        shutil.copytree(output, destination)
        print(f"Published the velocity notebook, CSV and JupyterLite ({total:,} bytes).")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site", type=Path, required=True)
    build(parser.parse_args().site.resolve())
