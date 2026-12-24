---
layout: page
title: DSPIRA historical material
permalink: /history/
eyebrow: Project history
lead: Browse earlier radio astronomy experiments, original files, and lab images.
meta_description: "Explore earlier DSPIRA radio astronomy experiments and lab images. Download original experiment files with source records and author credits."
---

Useful course materials now have active homes. Browse [teaching downloads]({{ '/teaching-resources/' | relative_url }}) and the [pulsar search]({{ '/research-examples/' | relative_url }}).

Start with the [current lessons]({{ '/' | relative_url }}) when planning a class.
The material below records earlier courses and research projects. Historical software may need older tools or unsupported hardware.

## The summer course

[Follow the course]({{ '/course/' | relative_url }}): seven labs, the lectures and slides, and an exercise with a 2017 Green Bank Telescope observation.
It links the original plots and notes.

[Build a waveform in the Fourier explorer]({{ '/fourier/' | relative_url }}).
Combine two tones, approximate a square wave or draw a period and listen to the result.

## Earlier experiments

Browse the [historical experiment catalog]({{ '/history/experiments/' | relative_url }}) for older receiver configurations, audio demonstrations, pulsar notebooks, and diagnostic figures. Each entry offers a direct download from this website; one ZIP also contains all 53 distinct files and their provenance. Current applications remain linked separately.

## Earlier lab images

These photographs, diagrams, and project graphics appeared on earlier versions of the lab website. For current projects, see [research and telescopes](https://rail.wvu.edu/where-we-work/).

<ul>
{% for image in site.data.historical_lab_images %}
<li><a href="{{ image.download_path | relative_url }}">{{ image.title | escape }}</a> &middot; <a href="{{ image.source_url }}">Source record</a></li>
{% endfor %}
</ul>

## Finding current resources

See [Parts and repositories]({{ '/repository-map/' | relative_url }}) to find maintained projects.
[Telescope software]({{ '/software/' | relative_url }}) covers gr-rail, with the telescope programs and their GNU Radio blocks.
[Build a telescope]({{ '/start/' | relative_url }}) covers telescope construction, and [Amplifier]({{ '/hardware/' | relative_url }}) covers circuit designs.
