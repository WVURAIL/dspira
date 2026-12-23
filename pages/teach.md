---
layout: page
title: For teachers
permalink: /teach/
meta_description: "Plan a radio astronomy class with DSPIRA. Choose activities for your equipment, review teacher notes, prepare downloads, and share classroom materials."
lead: Find a lesson that fits your equipment, download its materials, and prepare your class.
---

## Choose by equipment

| Your class has | Start here | Prepare first |
|---|---|---|
| A web browser | [Build a wave from harmonics]({{ '/fourier/' | relative_url }}) | Try removing a tone and drawing a wave. Audio is optional. |
| Internet access and a calculator | [How fast are we moving?]({{ '/HowFastAreWeMoving' | relative_url }}) | Choose a worksheet level and read the teacher notes. |
| Computers with GNU Radio | [Signals and sound lab]({{ '/dsplab-intro/' | relative_url }}) | Follow the [current software guide]({{ '/software/' | relative_url }}) and test the first flowgraph. |
| Time and workspace for construction | [Build a telescope]({{ '/start/#build' | relative_url }}) | Review parts, costs, tools, and software compatibility. |
| A working horn telescope | [Observe the radio sky]({{ '/categories/observing/' | relative_url }}) | Check setup, calibration, and data storage. |
{: .whole-words}

Browse [activities that need no telescope]({{ '/all/' | relative_url }}?no_telescope=1). Filter by equipment such as a browser or a worksheet.

## Choose by topic

Each table follows the order of the lessons. **You need** is the least you need for the main activity. The lesson page lists everything.

{% assign topics = 'Astronomy,Digital signal processing,Observing' | split: ',' %}
{% for topic in topics %}
### {{ topic }}

<table>
<caption class="visually-hidden">{{ topic }} lessons, what they need and their handouts</caption>
<thead><tr><th scope="col">Lesson</th><th scope="col">You need</th><th scope="col">Handouts</th></tr></thead>
<tbody>
{% assign lessons = site.categories[topic] | sort: 'order' %}
{% for lesson in lessons %}
<tr>
<th scope="row"><a href="{{ lesson.url | relative_url }}">{{ lesson.title }}</a></th>
<td>{{ lesson.needs | default: lesson.equipment }}</td>
<td>{% if lesson.handouts %}<a href="{{ '/teaching-resources/' | relative_url }}#{{ lesson.handouts }}" aria-label="Handouts for {{ lesson.title | escape }}">Download</a>{% else %}<span class="visually-hidden">None</span>{% endif %}</td>
</tr>
{% endfor %}
</tbody>
</table>
{% endfor %}

The [simple spectrometer worksheets]({{ '/Simple_Spectrometer' | relative_url }}) introduce GNU Radio step by step.
For a longer sequence, follow the [seven institute labs]({{ '/institute/' | relative_url }}).
The [drift scan exercise]({{ '/institute/' | relative_url }}#read-the-drift-scan) uses archived Green Bank Telescope observations from 2017. Students can work from saved plots with a calculator.

## Download and adapt materials

Find all [printable and editable teaching materials]({{ '/teaching-resources/' | relative_url }}) in one place.
Download Word files for worksheets and guides, or PowerPoint files for presentations.
Lesson pages link directly to the printable PDFs.

Browse [notebook examples]({{ '/notebooks/' | relative_url }}) for Python code and saved plots.
Download a notebook from its preview page to adapt it for your class.

## Get the software and build the telescope

| You want to | Go to |
|---|---|
| Run the GNU Radio labs or the telescope | [Install gr-rail]({{ '/install-software/' | relative_url }}), our package for GNU Radio. The classroom flowgraphs are in [examples/dspira](https://github.com/WVURAIL/gr-radio_astro/tree/gr-rail/examples/dspira). |
| Build the horn and the stand | [Horn construction]({{ '/categories/horn-construction/' | relative_url }}) |
| Build or buy the amplifier | [Amplifier options]({{ '/LNA' | relative_url }}). The design files are in [dspira-hardware](https://github.com/WVURAIL/os_radio_astro_hw/tree/dspira-hardware). |
| Ask for a receiver and an amplifier | [Telescope kits]({{ '/kits/' | relative_url }}) |
| See what others built and measured | [LightWork memos]({{ site.lab_url }}/lightwork/) by Glen Langston and others |

## Prepare for class

Open **Equipment and preparation** near the top of each lesson for activity-specific requirements.
These notes summarize the written activities. They identify software-only exercises, receiver requirements, and optional alternatives.

1. Open every worksheet, video, and download you plan to use.
2. Choose the tasks that fit your students' preparation.
3. Check equipment access and any installation permissions.
4. Work through the selected tasks and allow time for questions and setup.

Classroom timings have not been confirmed across this collection. Plan from your selected tasks instead of assuming a whole module fits one class.
Allow setup time separately from student activity time. Hardware testing and classroom use have not been verified by reviewing the written instructions.
For telescope sessions, review [software compatibility]({{ '/software/' | relative_url }}) before scheduling observations.

[Request a starter kit]({{ '/kits/' | relative_url }}) if equipment access is a barrier.

## Share or ask

[Contribute an activity]({{ '/newpost/' | relative_url }}) using an ordinary document and email. GitHub is optional.
Send preparation notes, equipment requirements, and classroom timings when available.

Email [rail@wvu.edu](mailto:rail@wvu.edu), or [ask the community]({{ '/forum/' | relative_url }}).
