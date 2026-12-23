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

| Repository | What belongs there |
| --- | --- |
| [dspira-site](https://github.com/WVURAIL/dspira-site) | Lessons, worksheets, teacher guides, and the educational website |
| [dspira-software](https://github.com/WVURAIL/dspira-software) | Telescope programs for classrooms, their processing blocks, and observation-processing scripts |
| [dspira-hardware](https://github.com/WVURAIL/dspira-hardware) | Schematics, board layouts, and fabrication files |
| [transient-search](https://github.com/WVURAIL/transient-search) | Notebooks and GNU Radio graphs for finding pulsars and fast radio bursts |
| [lightwork-memos](https://github.com/WVURAIL/lightwork-memos) | Numbered technical memos |
| [lightwork-software](https://github.com/WVURAIL/lightwork-software) | Glen Langston's programs for hydrogen spectra and event detection, which the memos describe |
| [WVU RAIL](https://rail.wvu.edu/) | Lab people, research, publications, and contact information |

Install the telescope programs and their blocks together from `dspira-software`.

## Older names and links

The older repositories stay as they are, so existing lesson plans and links keep working. They receive fixes only.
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
