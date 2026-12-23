# Repository organization and link maintenance

## Active ownership

| Repository | Responsibility |
| --- | --- |
| dspira-site | Educational site, lessons, worksheets, teacher guides, small lesson-specific code |
| dspira-software | Seven classroom telescope applications and twelve processing blocks; copied from gr-radio_astro |
| dspira-hardware | Physical designs and fabrication files; copied from os_radio_astro_hw |
| transient-search | Pulsar and fast radio burst search, 2019; called radio-research-software until December 2026; copied from gr-transient and gr-radio_astro |
| lightwork-memos | Numbered technical memos; copied from lightwork |
| lightwork-software | Glen Langston's programs and their eight blocks, which the memos describe; copied from gr-radio_astro |
| rail.wvu.edu | Lab website published separately from the lessons |
| rail-preview | Archived approval preview; the lesson build carries its own stylesheet checks |

The older repositories stay as they are for people who still use them, with fixes only.
DSPIRA applications and blocks have one maintained home in dspira-software.
DSPIRA installs `gnuradio.dspira`; the older gr-radio_astro package installs `gnuradio.radio_astro`. Both can be on one computer.
Existing GRC identifiers are preserved so saved flowgraphs can be reopened.
Regenerate saved flowgraphs after installing the new DSPIRA package.

## Compatibility policy

The public map is generated from `_data/repository_links.json` and available at
`/dspira/repository-map/` and `/dspira/repository-links.json`.

- os_radio_astro_hw and gr-radio_astro still identify distinct repositories. Use the maintained hardware and software links.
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
and gr-radio_astro wikis. The approval preview has since been archived.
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

DSPIRA's copied implementations keep their file notices. Later corrections are in the Git history.
All seven applications generate and pass syntax checks using the DSPIRA package alone.
Block checks cover exports, averaging, and single-vector calibration and CSV capture.
See dspira-software/docs/compatibility.md for compatibility results and remaining hardware checks.
