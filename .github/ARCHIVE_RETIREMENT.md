# Retired repositories and websites

The public recovery releases were intentionally deleted on September 30, 2026.
DSPIRA and the lab website no longer download their archives or publish the
archive-dependent institute, CRA, and transient website copies.

## Current website ownership

- DSPIRA publishes current lessons, teaching resources, and downloads from active repositories.
- The historical experiment catalog and lab images remain under `/dspira/history/`.
  Their files are stored in this repository and do not depend on release assets.
- The lab's Publish Pages workflow rebuilds daily, so changes on `main` reach `/dspira/`.
- The former `/dspira/history/sites/`, `/dspira-archive/`, `/cra/`, and
  `/gr-transient/` publications are retired. Do not link current pages to them.

Original source records, author credits, and licenses stay with retained files.
The current repository map identifies maintained projects and replacement links.

## Software repositories

`gr-rail` holds the current software. It replaces `dspira-software`, which was
created on October 23, 2026.

`gr-dspira`, John Makous's practice blocks from 2018, was deleted on December 22,
2026. Its original commits are in `gr-radio_astro` under the tag
`archive/gr-dspira/2026-12-16`; keep that tag. Two of its blocks are the exercises
in `lesson-examples/signal-sources`.

On December 23, 2026, four repositories became branches of the older ones:

- `gr-rail` in `gr-radio_astro`
- `dspira-hardware` in `os_radio_astro_hw`
- `transient-search` in `gr-transient`
- `lightwork-memos` in `lightwork`

Each branch has the full history of the repository's `main`, and all tags moved too.
Commits that were only in pull requests did not move.

The four repositories were then deleted, so links to them, and to the earlier names
`dspira-software` and `radio-research-software`, no longer work.

## Preservation record

Before retirement, five recovery packages captured 573 default-branch files,
Git refs, branches, tags, public GitHub records, and restoration instructions.
The institute package also included its wiki and all 35 historical LFS objects.
The bundles were restored into fresh repositories, and refs, source files,
large-file contents, and ZIP integrity were verified.

Those checks describe the offline recovery copies. The deleted releases are no
longer public download destinations or website build dependencies.
Git history retains the earlier manifests and publication records.
