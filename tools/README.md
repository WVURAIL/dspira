# tools

## Notebook publication

`_data/notebooks.json` lists every published teaching and research notebook.
Pages use the `notebook` layout, then `publish_assets.py` adds their rendered content and downloads after Jekyll builds.
Install the renderer before running publication:

```sh
python3 -m pip install -r tools/notebook-requirements.txt
bundle exec jekyll build
python3 tools/publish_assets.py --site _site
python3 tools/test_publish_notebooks.py
python3 tools/check_notebook_pages.py --site _site
```

Teaching sources live in `lesson-examples/`. Edit their `.ipynb` files, retaining plot descriptions in output metadata under `dspira_alt`.
Research sources stay on the `transient-search` branch of `WVURAIL/gr-transient`; each build reads all four from one resolved commit.
The daily publication check detects research updates as well as hardware updates.
Notebook publication never executes code. It shows saved outputs when available and labels examples without saved outputs.
It extracts static plots from older Matplotlib widgets and removes executable notebook HTML.
The built-page check verifies displayed code, matching downloads, plot descriptions, and section links.
Generated downloads, plot images, and source checksums live under `_site/assets/notebooks/`.
Use `--notebook-revision <full-commit-sha>` to reproduce a specific research snapshot.

The I/Q source was recovered from its published HTML, with its 13 original plots.
The GBT notebook includes ten restored plots from its 2017 export. Its missing HDF5 data still prevents rerunning the observation.
Both original webpage addresses remain available. Notebook pages use the site's normal layout and the download is the complete source notebook.

## Assembly instructions

The horn, cradle, and stand webpages include text and original illustrations exported from their teaching Word documents.
Edit the `.docx` guides in `assets/lessons/horn-construction/`, export their matching PDFs, then run:

```sh
python3 tools/export_assembly_guides.py
python3 tools/export_assembly_guides.py --check
```

Commit the documents, `_includes/assembly/`, and `images/horn-construction/assembly/` together.
Build and publication checks reject stale website exports.
The exporter preserves measurements, tables, step order, image descriptions, and image bytes.
It changes paper-page references to webpage directions. Update its image names when adding or removing illustrations.
Review the resulting webpages and PDFs before publishing.

The can lesson adds detailed demonstrations to the printable horn and can guide.
Keep those explanations consistent when changing the guide's probe or can dimensions.

## Hardware document publication

`publish_assets.py` also publishes the hardware documents listed in `_data/hardware_publication.json`.
Each build copies their original bytes from one commit of the `dspira-hardware` branch of `WVURAIL/os_radio_astro_hw`.
Files appear under `_site/assets/hardware/`; `source.json` records the source commit and each file's SHA256 checksum.
PDF and Word links receive content versions, so revised documents get fresh browser URLs.
Missing files or invalid document formats fail the build, leaving the last successful website online.

Edit amplifier guides in `dspira-hardware`. Add new publication paths to `_data/hardware_publication.json` in this repository.
Use `/assets/hardware/<source-path>` with Jekyll's `relative_url` filter when linking a published document.
Register PDF and Word pairs in `_data/hardware_documents.json` to include them in the teacher catalog.

The Publish Pages workflow checks for hardware updates daily and skips rebuilding when the source revision is unchanged.
The check uses `_config.yml` for the website address, including after a domain change.
Run Publish Pages manually to publish sooner. Pushes to this repository also publish the current hardware documents.

For a local build:

```sh
bundle exec jekyll build
python3 tools/test_publish_hardware.py
python3 tools/publish_assets.py --site _site
```

Add `--hardware-revision <full-commit-sha>` to reproduce a particular hardware revision.
Serve the completed `_site` directory under `/dspira/` to preview its generated downloads.
Rerun the publication step after rebuilding Jekyll.

## Example scripts

CI runs the tests of [sky-mapping](../lesson-examples/sky-mapping/README.md#tests) and [signal-sources](../lesson-examples/signal-sources/README.md#trace-the-sample-numbers) on Ubuntu 24.04.
Their guides list the commands.

## check_links.py

Finds broken links in the lessons.

```bash
python3 tools/check_links.py              # everything, a few minutes
python3 tools/check_links.py --offline    # skip the internet, about a second
```

Run it from the top of the repository. It uses only the Python 3 standard
library. Results go to `link-report.md`, which is gitignored.

Full URLs pointing to this site's `/dspira/` pages are checked locally instead of fetched. The script defines its own host name. Update it during the rail.wvu.edu migration, as described in the lab repository's `.github/CUTOVER.md`.

The offline half checks links between lesson pages, heading anchors, and
whether referenced images and PDFs exist. Most real breakage shows up there, so
run it before any push that touches links.

### Heading anchors

Lab tables of contents use page anchors. Renaming a section can break those links even when the page loads and its build succeeds. Thirty
of them were dead this way.

The checker resolves anchors such as `[1.6. Exercises](#16-exercises)` and `{{ site.baseurl }}/dsplab-sdr/#21-introduction`.
GitHub Pages generates lowercase IDs with punctuation removed and `-1`/`-2` suffixes for duplicates. These rules come from kramdown-parser-gfm. `test_check_links.py` verifies them against output from the actual gems.

```bash
python3 tools/test_check_links.py                          # fixtures + canaries
python3 tools/check_links.py --offline --fail-on anchors    # what CI runs
```

`--fail-on anchors` exits non-zero only for anchors. CI uses it to tolerate missing external PDFs. Broken table-of-contents links still fail the build immediately.

When writing or regenerating a table of contents, make its anchors **lowercase**. Some editor plugins produce anchors such as `#11-Installation-Guide`, which match nothing here. Most of the thirty failures came from these anchors.

Findings are split three ways:

- **Broken**: confirmed dead, worth fixing. This includes deleted YouTube videos and playlists, which are looked up by ID.
- **Needs a human**: could not be settled automatically. Google Drive, Google Docs, and Mediasite may return "200 OK" for deleted or private content. Other sites reject automated requests.
  These are listed separately.
- **OK**: responded normally.

Hosts that always land in the middle bucket:

- `physicsopenlab.org` answers every automated request with 403 regardless of
  user agent. The pages are fine in a browser.
- `home.ifa.hawaii.edu` serves an expired certificate, so the check cannot
  verify it. Readers get a browser warning, and the `/labs/` page notes this
  next to the link.
- `indico.phys.vt.edu` and `wiki.analog.com` refuse HEAD, with 400 and 500
  respectively. The checker retries HEAD errors with GET, so these links pass. They are listed here as examples of hosts that reject HEAD requests.

A link in the middle bucket is not evidence of a problem. If internet access fails entirely, the checker reports it and switches to offline mode instead of marking every external link broken.

## check_layout.py

Finds pages that scroll sideways.

```bash
bundle exec jekyll build                    # it reads _site
python3 tools/check_layout.py               # about 15 seconds
python3 tools/check_layout.py --fine        # every page at every width, slower
python3 tools/check_layout.py --self-test   # break a page, check this notices
```

It needs a browser, the only dependency in `tools/` outside the standard
library:

```bash
pip install playwright && playwright install chromium
```

Internet access is required for fonts from use.typekit.net. Design System CSS
is served locally. Both this check and `check_contrast.py` need the fonts loaded
to measure the rendered page correctly.

Horizontal overflow shows no error on a desktop. On a phone, scrolling down
moves the whole page sideways, and readers rarely report it.

Two cases were found by this check:

- A lesson title containing `spectrometer_w_cal.grc`. Headings can reach 3.1rem. One unbreakable 25-character word can exceed a 320px phone's width.
  The page overflowed by 54px, and had since 2020.
- A sixth entry in the navigation. Five navigation items fit; six overflowed by up to 38px. This happened only between **721 and 756px**, just above the mobile-menu breakpoint.

The second case is why the sweep is continuous. A check that tests only 375,
768 and 1280px would miss a bug between 721 and 756px.

Every page is checked at eight common widths. The front page also tests the shared header and footer every 10px from 320 to
1440. `--fine` does that to every page.

Loading each page once and resizing is eight times faster than reloading. `--self-test` verifies this shortcut using clean and deliberately broken pages. The clean page must pass, and the broken page must fail. CI runs it before the
real check, the same way `test_check_links.py` runs before the link check.

**What counts as overflow.** Some elements scroll their own content, such as equations, wide tables, and code blocks. They can be wider than their containers without moving the page, so the checker does not flag them. It looks for unclipped boxes extending beyond the page's right edge, and reports the deepest offending element, its worst viewport width, and the overflow distance.

An earlier version flagged any element wider than its own box. It blamed two correctly scrolling equations and missed the actual cause. `--self-test` includes scrolling content beside a genuine 40px overflow and checks that the report names the real problem.

**Pages keep changing after they load.** MathJax paints a rough preview and
replaces it with the real equations a few hundred milliseconds later. Measuring during that interval made results depend on CDN response time, and the same commit passed and failed. Once loading finished, the page fit every tested width.

The checker watches apparent overflow for up to two seconds to see whether it resolves. Resolved overflow is reported as `settling:` without failing the build, since visitors on slow connections may still see it.
Only overflow that remains after the page has finished loading fails the build.

A stable measurement alone is not enough, because preview content can stay
still briefly before the equations replace it. `--self-test` covers this case.

**Pages that navigate themselves.** Both browser checks measure every page on one
shared browser page, which is much faster than a reload per width. Automatic navigation breaks that approach. Examples include meta-refresh redirects and page loads whose navigation continues after a timeout. The next `goto` fails with "interrupted by another navigation", and the browser page stays unusable, so later checks fail too.
One such failure once caused thirty-nine failures in CI, each blamed on a
page that was fine.

The checker has two guards. It detects meta-refresh stubs from their files and reports them as skipped, since they have no layout to measure. After any failed load the page is parked at `about:blank`, or
replaced if it will not park. Forcing every first load to fail verified retry recovery on all 79 pages. `--self-test` includes a redirect stub before other pages, reproducing the original failure.

Pages with an accepted overflow are listed in `ALLOW` at the top of the script,
each with a reason. There are two, both exported Jupyter notebooks carrying
their own inlined Bootstrap. To accept a new overflow, add it to that list
with its reason.

It only looks for horizontal overflow. It cannot assess appearance or detect overlapping text, poor contrast, or distorted images.

## check_headings.py

Checks that titles and headings use sentence case and have no closing period or colon.

```bash
python3 tools/check_headings.py               # a fraction of a second
python3 tools/check_headings.py --self-test   # check the rules themselves
```

If it flags a real name, add the name to `tools/heading_names.txt`.

## check_math.py

Checks that displayed equations render as displayed equations.

```bash
python3 tools/check_math.py               # about a tenth of a second
python3 tools/check_math.py --self-test   # break it on purpose
```

Standard library only, like the link checker.

kramdown treats

```markdown
$$
f(x) = |x|
$$
```

as a displayed equation only when the opening `$$` starts a block, which needs a
blank line above it. Without a blank line after the introduction, kramdown treats those three lines as part of the paragraph. The equation renders **inline** at body size instead of centered on its own line.

There is no warning: the build passes and MathJax renders the equation. Inline math does not wrap and can cause overflow. At 320px, `/dsplab-fourier1/` overflowed by 211px. Its triangle-wave definition immediately followed "The triangular wave is defined as:".
Three equations had this problem. Only one caused overflow, so layout checks alone missed the other two.

It also flags a fence with prose immediately *below* it. A paragraph after a
closing fence parses correctly, but every affected equation had this spacing
pattern, so the checker flags it too.

The checker ignores `$$` inside code fences. It also ignores deliberate inline math such as `$$x(t)$$`. Only
a `$$` alone on its line is a fence. Both cases are in `--self-test` to keep
false alarms out.

## check_contrast.py

Checks that every piece of text meets WCAG AA contrast.

```bash
bundle exec jekyll build
python3 tools/check_contrast.py               # about 13 seconds
python3 tools/check_contrast.py --self-test   # break it on purpose
```

It uses the same browser as `check_layout.py`, so in CI it adds no install.

Contrast cannot be read off the stylesheet. It depends on the colours actually displayed together, and ancestor backgrounds and translucent layers can change the result of a text-colour rule. The check measures
the rendered result at 390px and 1280px. WCAG 2.1 AA requires 4.5:1 for body text and 3:1 for large text (24px, or 18.66px bold).

Teachers project these lessons in classrooms. Marginal contrast on a laptop can become unreadable on a projector.

**Only elements with their own text are measured.** An earlier version measured every element with a text-node child, including containers inheriting colours used only by their descendants. It reported 81 of 82 pages
broken, all wrongly. `--self-test` covers that mistake.

The first correct run found five failing colour pairs in two exported Jupyter notebooks, all from the default Pygments palette. Notebook pages use the site's shared typography and accessible code colours in `css/lessons.scss`.

The site colours come from the Design System. New failures are more likely to involve utility classes on unsuitable backgrounds, such as `text-wvu-gold` on white. Fix these in the page, not in `css/lessons.scss`.

It does not cover text over images, focus indicators, or anything needing a
pointer or keyboard.

## Older I/Q asset addresses

The old `images/iq/` figures and `css/iq-notebook.css` remain available for existing links.
The current `/iq/` page is generated from `lesson-examples/iq/iq-quadrature-sampling.ipynb` through notebook publication.
Update that source instead of editing a separate HTML export.

## Preserve moved download addresses

`publish_assets.py` rebuilds old file addresses from `_data/legacy_assets.json` after Jekyll runs.
It copies local lesson assets and verifies pinned downloads from active repositories.
It rejects missing sources, conflicting destinations, unsafe paths, and checksum mismatches.
Run `python3 tools/test_publish_assets.py`, then `python3 tools/publish_assets.py --site _site`.
See [the asset guide](../assets/README.md) before moving an existing download.

## Embedded lesson videos

`check_videos.py --site _site` checks the built YouTube players, accessible titles, YouTube links, timestamps, and video anchors.
It also catches duplicate players and unintended autoplay.
Lesson authors use `_includes/youtube.html`; embeds work without the site's JavaScript.
The descriptive caption links to the original video or playlist.
The player uses YouTube's privacy-enhanced domain and loads lazily.
