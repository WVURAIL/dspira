# Repository organization and link maintenance

## Active ownership

| Project | Where it is | Responsibility |
| --- | --- | --- |
| dspira-site | its own repository | Educational site, lessons, worksheets, teacher guides, small lesson-specific code, observation-processing scripts |
| gr-rail | `gr-rail` branch of gr-radio_astro | GNU Radio blocks and telescope programs: the classroom's in examples/dspira, Glen Langston's in examples/nsf, the 2019 pulsar search in examples/transient. The successor to the package on `main`; it replaces dspira-software and lightwork-software |
| dspira-hardware | `dspira-hardware` branch of os_radio_astro_hw | Physical designs and fabrication files |
| transient-search | `transient-search` branch of gr-transient | Pulsar and fast radio burst search, 2019: notebooks, notes and records; called radio-research-software until December 2026 |
| lightwork-memos | `lightwork-memos` branch of lightwork | Numbered technical memos |
| rail.wvu.github.io | its own repository | Lab website, rail.wvu.edu, which also publishes the lessons |

The `main` branches of the older repositories stay as they are for people who still use them, with fixes only.
The four branches were repositories of their own until December 23, 2026. Links to those addresses no longer work.
Pages and data files here link to old commits in gr-radio_astro, gr-transient and os_radio_astro_hw. Keep all branches there and the `archive/` and `pinned-` tags, which hold most of those commits.
Two of them in gr-radio_astro, 9de98c9 and cdbda4f, are held only by its pull requests 51 to 53.
GitHub reads the settings for Dependabot, scheduled checks and manual runs from the default branch, `main`, which we keep as it is. Update the actions and packages of the four branches by hand.
GNU Radio blocks and telescope programs have one maintained home in gr-rail.
gr-rail installs `gnuradio.rail`; the older gr-radio_astro package installs `gnuradio.radio_astro`. Both can be on one computer.
Block identifiers begin with `rail_`. gr-rail also defines the older identifiers, so saved flowgraphs open.
Its docs/blocks.md lists the names that changed.

## Compatibility policy

The public map is generated from `_data/repository_links.json` and available at
`/dspira/repository-map/` and `/dspira/repository-links.json`.

- `main` in os_radio_astro_hw and gr-radio_astro holds the older files. For maintained hardware and software, link to the `dspira-hardware` and `gr-rail` branches.
- The older repositories keep their files at their original addresses. The map lists the
  maintained copy of each file and a link to the original commit.
- Archive-dependent websites and recovery downloads were retired after their releases were deleted.
- See ARCHIVE_RETIREMENT.md for current hosting ownership and retained material.
- Original commit messages, tags, citations, binary documents, and frozen research
  instructions retain historical names. Their continued presence is intentional.
- Ubuntu 20.04 instructions use the gr38 branch of gr-radio_astro. They do not refer
  to the current application directory and must not be rewritten as current installs.

## Audit scope

The original audit reviewed text in all 24 organization repositories, plus the DSPIRA
and gr-radio_astro wikis. The approval preview, rail-preview, is no longer on GitHub.
The lab publishes the lessons from main. The lesson build carries its own stylesheet tools in .github/site-tools.
Binary attachments were preserved. Search counts below identify repositories that
contained relevant names before the reorganization; they are not broken-link counts.

| Repository | Matching text lines before changes |
| --- | --- |
| dspira-site | 41 |
| wvurail.github.io | 1 |
| rail-preview | 0 |
| dspira-lessons | 0 |
| dspira-archive | 6 |
| gr-radio_astro | 59 |
| pilot-proxy | 0 |
| RFIsher | 0 |
| kotekan | 0 |
| datatrail-cli | 0 |
| Optimization-of-Radio-Array-Telescopes-to-Search-for-Fast-Radio-Bursts | 0 |
| wvu_beamer_template | 0 |
| dtv-census | 0 |
| DigitalNoiseSource | 0 |
| RadioFisher | 0 |
| Antenna_Test_Files | 0 |
| keysight_network_analyser_control | 0 |
| rawice | 0 |
| os_radio_astro_hw | 6 |
| gr-dspira | 9 |
| rflab_test | 0 |
| gr-transient | 5 |
| cra | 7 |
| lightwork | 2 |

## Teacher workflow

`/newpost/` supplies an email route and two downloadable templates. The GitHub
lesson submission form is optional. The guide covers author credit, editable
originals, tested versions, review, and permanent lesson addresses.
The first teacher trial is prepared but has not been conducted.

## Software validation boundary

The copied blocks keep their file notices. Later corrections are in the Git history.
The checks in gr-rail install the package, test its blocks, and generate its flowgraphs. They do not use a receiver.
See the docs folder in gr-rail for the installation, block, and receiver guides.
