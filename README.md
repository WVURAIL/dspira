# Archive of the dspira-site repository

`WVURAIL/dspira-site` held the DSPIRA lesson site, <https://rail.wvu.edu/dspira/>, until December 23, 2026.
Its files are now on the `new-site` branches of `dspira`, `cra` and `dspira-lessons`, and in the `dspira` folder of `rail.wvu.github.io`.

This commit keeps the repository's complete history, 1172 commits, with its branches and pull requests.
Ordinary clones do not download it. To get all of it (about 470 MB):

```sh
git init dspira-site-archive
cd dspira-site-archive
git fetch https://github.com/WVURAIL/dspira.git refs/archive/dspira-site/2026-12-23
git log FETCH_HEAD
```

| File | What it is |
| --- | --- |
| `pull-requests.json` | The pull requests, with their texts |
| `issues.json` | The issues. Numbers 20, 42 and 43 are now issues 30, 31 and 32 of `rail.wvu.github.io` |
| `comments.json` | The comments on them |
| `commit-ids.txt` | Which commit here is which original commit. The files are identical. An email address was replaced, which gives a commit and all later ones new IDs. Commits that are not listed kept theirs |

## Browse the files

| Branch or pull request | Its files |
| --- | --- |
| `main` branch | [3bd6d34](https://github.com/WVURAIL/dspira/tree/3bd6d342fbb2482df2087af53796071afe6f0561) |
| `archive/dspira-jupyter/published-2022` tag | [d57a164](https://github.com/WVURAIL/dspira/tree/d57a164bf4ff00612936d943cb67d32071ef8bd3) |
| `archive/dspira-jupyter/source-2022` tag | [45f2612](https://github.com/WVURAIL/dspira/tree/45f261273bed1aa124bbea236c289e099ba78802) |
| `archive/dspira/wiki/2026-12-16` tag | [ad24c64](https://github.com/WVURAIL/dspira/tree/ad24c640aa62ea60b1b06b5c9ed1e4208396ebfc) |
| Pull request 1: Bump nbconvert from 7.17.1 to 7.17.2 in /tools in the compatible-updates group across 1 directory | [226c69c](https://github.com/WVURAIL/dspira/tree/226c69c7c6aae7447187a5d0518606c9d76305f5) |
| Pull request 2: Bump the compatible-updates group across 1 directory with 3 updates | [8e6c9ca](https://github.com/WVURAIL/dspira/tree/8e6c9cadc974479888e9dcef0e0cc3fe74eb6a34) |
| Pull request 3: Bump the compatible-updates group across 1 directory with 5 updates | [60acd75](https://github.com/WVURAIL/dspira/tree/60acd756f35d81f15e28c17903aaff176afb467c) |
| Pull request 4: Bump the compatible-updates group across 1 directory with 6 updates | [c1142f1](https://github.com/WVURAIL/dspira/tree/c1142f18261acf2e70a70f39bbf65deecd0be1be) |
| Pull request 5: Bump the compatible-updates group with 2 updates | [96af390](https://github.com/WVURAIL/dspira/tree/96af39061c150a398442ef7888a6fbafb69ba486) |
| Pull request 6: Bump addressable from 2.9.2 to 2.10.0 in the compatible-updates group | [9d86c03](https://github.com/WVURAIL/dspira/tree/9d86c03ccf62942461c00f4c40007d35f0f494ba) |
| Pull request 7: Bump nbconvert from 7.17.2 to 7.18.0 in /tools in the compatible-updates group | [b0e6132](https://github.com/WVURAIL/dspira/tree/b0e613228423480a92300ac9e42c8faefd443e54) |
| Pull request 8: Run the Galactic Velocity Curve notebook in JupyterLite alongside the… | [5aeb812](https://github.com/WVURAIL/dspira/tree/5aeb8126a07db4d4942ad36bbdf485f27f4f230f) |
| Pull request 9: purgecss 9.1.0 | [48336c8](https://github.com/WVURAIL/dspira/tree/48336c889ce48c047e58cc4dca0c7f89d771fbec) |
| Pull request 10: Velocity lab: upgrade the notebook to nbformat 4.5 before adding cells | [abdae8f](https://github.com/WVURAIL/dspira/tree/abdae8fe4df3964592f7c9f26098c578e094b3be) |
| Pull request 11: Weekly link check: fix the dead links it finds | [b39e27f](https://github.com/WVURAIL/dspira/tree/b39e27fcaf4ed2941416145ec5583d73c0184aa4) |
| Pull request 12: Remove the rail.wvu.edu /dspira-lessons/ and /gr-dspira/ redirects | [0b17f93](https://github.com/WVURAIL/dspira/tree/0b17f93cede6771275b721c6f6a0af64e61b6fdb) |
| Pull request 13: Link checker comment: stop citing rail.wvu.edu/dspira-2019/ | [ca66b56](https://github.com/WVURAIL/dspira/tree/ca66b5609650908fb44c620d55485ee705702f2f) |
| Pull request 14: Plain wording in notes and comments | [8a88a38](https://github.com/WVURAIL/dspira/tree/8a88a38f04ee4877e3bf060d7a372b14899ca4ca) |
| Pull request 15: Repair the Astronomy module page; stop the build on invalid front matter | [583172b](https://github.com/WVURAIL/dspira/tree/583172b98a8e546c0dca07f4b94b86c3c5df8444) |
| Pull request 16: Link LightWork memos 21, 22 and 31 on rail.wvu.edu | [693ce89](https://github.com/WVURAIL/dspira/tree/693ce890f13f172a405b66a259cda7588f287113) |
| Pull request 17: Restore missing material and correct the velocity-curve worksheets | [8f145d9](https://github.com/WVURAIL/dspira/tree/8f145d96a3d5b79603f52c0de5abd23e0c3667aa) |
| Pull request 18: Home page: show the telescope, the welcome video and what it detects | [dab33a4](https://github.com/WVURAIL/dspira/tree/dab33a4bdd4f7160a83ad936872041c438544b7b) |
| Pull request 19: Search: match everyday words and spellings, and point to other pages | [0c32985](https://github.com/WVURAIL/dspira/tree/0c32985c95c6e0e8cef6b6819e0cb1604dfbd2cf) |
| Pull request 21: Bump the compatible-updates group with 2 updates | [8b50602](https://github.com/WVURAIL/dspira/tree/8b506026897641d49e1b53adde493b8051590f9a) |
| Pull request 22: Bump the compatible-updates group in /tools with 3 updates | [7ef8ca9](https://github.com/WVURAIL/dspira/tree/7ef8ca9d16b03428eef06f015d54b36279328f4a) |
| Pull request 23: Use one style for titles, headings, links, and captions | [40648ad](https://github.com/WVURAIL/dspira/tree/40648ad76152a78d5030bc0b7715c941830d9941) |
| Pull request 24: Replace deleted video playlists and check YouTube links weekly | [d480e85](https://github.com/WVURAIL/dspira/tree/d480e85f1a366bb5ae2358a0609717499a43a51f) |
| Pull request 25: Add the remaining DSPIRA channel videos and fix a dead slide link | [41fcce0](https://github.com/WVURAIL/dspira/tree/41fcce0394cc4bf85cac341ca634e7334f441a53) |
| Pull request 26: Rename the sinc variable in DSP lab 5 | [07aa8bf](https://github.com/WVURAIL/dspira/tree/07aa8bf18ff1fa1ea02f08e09c327fd50281c877) |
| Pull request 27: Update the notes on the full detection flowgraph | [675a5bc](https://github.com/WVURAIL/dspira/tree/675a5bc6c4be44805f897abd3a0a31c19e382128) |
| Pull request 28: Add Python 3 copies of three historical pulsar notebooks | [cec4b96](https://github.com/WVURAIL/dspira/tree/cec4b96ad882510c298ebb93ef397e523952b4bb) |
| Pull request 29: Point the Baby DSPIRA horn videos at the new playlists | [b24f369](https://github.com/WVURAIL/dspira/tree/b24f369795c8b80c672df1c3599b8d80cb8c96bd) |
| Pull request 30: Run the GBT drift teaching notebook on NumPy 2 | [5df3c1b](https://github.com/WVURAIL/dspira/tree/5df3c1b5bd2581afdae6ad4afb2e682e8f172a1e) |
| Pull request 31: Add a Python 3 copy of the early pulsar simulation notebook | [d2aafc7](https://github.com/WVURAIL/dspira/tree/d2aafc7af771120fd3f7bfa5b6df1eb2908857d3) |
| Pull request 32: Point forwarding links at their current addresses | [0d98820](https://github.com/WVURAIL/dspira/tree/0d98820c7b6db60cb7406f6b7901b20f4894dbc9) |
| Pull request 33: Use PyMuPDF 2.3 for the document checks | [7e3e9f4](https://github.com/WVURAIL/dspira/tree/7e3e9f4d3ff6500ca69b43a1743bc4bcf615a2b1) |
| Pull request 34: Build with Ruby 3.4 | [a67b24a](https://github.com/WVURAIL/dspira/tree/a67b24a4e31fe7b1f6ee8e266a5a28d562e2d402) |
| Pull request 35: Build with Node 26 | [d6c5bb7](https://github.com/WVURAIL/dspira/tree/d6c5bb72115b469031506debe69295a140897119) |
| Pull request 36: Point the Ubuntu 20.04 lesson at the gr38 branch of gr-radio_astro | [f8394dd](https://github.com/WVURAIL/dspira/tree/f8394dd7f2670760c2e5471c91ac9ae942374bb0) |
| Pull request 37: Update the lessons and links for the new repository layout | [32c9025](https://github.com/WVURAIL/dspira/tree/32c9025699f7fb9359fc2e9cd59213bfe5d26914) |
| Pull request 38: Teach gr-rail in the software lessons | [c14c5bb](https://github.com/WVURAIL/dspira/tree/c14c5bb6e5b6caa0a22b72ec837c64931211dfbe) |
| Pull request 39: Add a page for teachers | [0e05526](https://github.com/WVURAIL/dspira/tree/0e05526142427ba583d1f5c01ef5c8ab825f5342) |
| Pull request 40: Keep words whole in the teachers page's first table on phones | [c8cc36a](https://github.com/WVURAIL/dspira/tree/c8cc36a8a3a6eb54f34347aa55e7547a710a0974) |
| Pull request 41: Say that lightwork-software was removed | [df5f858](https://github.com/WVURAIL/dspira/tree/df5f858a75c28ad712117014708c838710068550) |
| Pull request 44: Point the lessons at the new branches | [372a296](https://github.com/WVURAIL/dspira/tree/372a2967ee37028fbd26d4c861c84c730a6e7b4d) |
| Pull request 45: Say how to update a gr-rail copy from the old address | [a986622](https://github.com/WVURAIL/dspira/tree/a986622093a05f3f2f27ec549fc26ddb92c7df36) |
| Pull request 46: Correct the notes on the four branches | [86b900c](https://github.com/WVURAIL/dspira/tree/86b900cbf3abe2390fffe53a4679b531203600a8) |
| Pull request 47: Point the 2026 software notice at gr-radio_astro | [bb7dcc8](https://github.com/WVURAIL/dspira/tree/bb7dcc885babdb19e658a235941c0cfe80b98475) |
