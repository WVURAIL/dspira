---
layout: page
title: DSPIRA repository map
permalink: /repository-map/
eyebrow: Project organization
lead: Find the current home for lessons, software, hardware, memos, and historical material.
meta_description: "Find current DSPIRA repositories and replacement links. See where telescope software, transient search notebooks, hardware designs, and lessons are maintained."
---

Start with the DSPIRA website for lessons and downloads. Contributors can use this map to find the right source repository.

## Current projects

| Project | What belongs there |
| --- | --- |
| [dspira-site](https://github.com/WVURAIL/dspira-site) | This website: lessons, worksheets, teacher guides, and analysis scripts |
| [gr-rail](https://github.com/WVURAIL/gr-radio_astro/tree/gr-rail) | Our GNU Radio blocks and telescope programs |
| [dspira-hardware](https://github.com/WVURAIL/os_radio_astro_hw/tree/dspira-hardware) | Schematics, board layouts, and fabrication files |
| [transient-search](https://github.com/WVURAIL/gr-transient/tree/transient-search) | Notebooks, notes, and records for finding pulsars and fast radio bursts |
| [lightwork-memos](https://github.com/WVURAIL/lightwork/tree/lightwork-memos) | Numbered technical memos |
| [rail.wvu.github.io](https://github.com/WVURAIL/rail.wvu.github.io) | The [lab website](https://rail.wvu.edu/), with people, research, publications, and contact information |

gr-rail, dspira-hardware, transient-search and lightwork-memos are branches of our older repositories. The links open the right branch.

gr-rail has two groups of telescope programs. Both use the same blocks, so you [install one package]({{ '/install-software/' | relative_url }}).

- [`examples/dspira`](https://github.com/WVURAIL/gr-radio_astro/tree/gr-rail/examples/dspira): the classroom programs for these lessons
- [`examples/nsf`](https://github.com/WVURAIL/gr-radio_astro/tree/gr-rail/examples/nsf): Glen Langston's programs for hydrogen spectra and event detection, which the memos describe

It also has Kevin Bandura's lightning detectors in [`examples/lightning`](https://github.com/WVURAIL/gr-radio_astro/tree/gr-rail/examples/lightning) and Andrew Dyck's pulsar search with simulated data in [`examples/transient`](https://github.com/WVURAIL/gr-radio_astro/tree/gr-rail/examples/transient).

## Older names and links

gr-rail is the successor to `gr-radio_astro`. It also replaces `dspira-software` and `lightwork-software`.
The original files stay on the `main` branch of each older repository, such as `gr-radio_astro`, so existing lesson plans and links keep working. They receive fixes only.
The list below shows where the updated copy of each file is.

Retained experiments and lab images are available as [historical material]({{ '/history/' | relative_url }}).

[Download the link map as JSON]({{ '/repository-links.json' | relative_url }}){: download=""}.

<details>
<summary>Find the updated copy of an older file</summary>
<div class="table-responsive">
<table class="table">
<caption>Older addresses and their updated copies</caption>
<thead><tr><th scope="col">Older address</th><th scope="col">Updated copy</th><th scope="col">Notes</th></tr></thead>
<tbody>
{% for entry in site.data.repository_links %}
<tr><td><code class="text-break">{{ entry.old | remove: 'https://' }}</code></td><td><a href="{{ entry.new }}">{{ entry.new | remove: 'https://' }}</a></td><td>{{ entry.behavior }}</td></tr>
{% endfor %}
</tbody>
</table>
</div>
</details>

## Contribute in the right place

Use the [lesson contribution guide]({{ '/newpost/' | relative_url }}) for classroom materials.
Use the [software guide]({{ '/software/' | relative_url }}) and [hardware guide]({{ '/hardware/' | relative_url }}) for telescope resources.
