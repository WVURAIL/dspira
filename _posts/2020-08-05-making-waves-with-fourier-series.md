---
permalink: /MakingWavesFourier
layout: post
date:   2020-08-05
title: Making Waves with Fourier Series
summary: Combine tones, draw a waveform and explore how Fourier harmonics change its shape.
tags: ['School-Teachers', 'Students', 'Hobbyists']
categories: ['Digital Signal Processing']
order: 2
keywords: ["Fourier transform", "sound", "harmonics", "high school", "Chromebook", "worksheet"]
meta_description: "Build complex waves by adding sine and cosine signals. Use this classroom activity to explore Fourier series and how waveforms are formed."
equipment: "Use a browser for the interactive exercise, GNU Radio for the flowgraph or the worksheet for the paper exercise. No receiver is needed."
no_telescope: "Open the Fourier explorer in a browser and remove the third harmonic. Which peak disappears?"
preparation: "Choose a browser, software or paper activity. Review sine waves before combining harmonics."
---

[Open the Fourier explorer]({{ '/fourier/' | relative_url }}){: .btn .btn-wvu-blue}

Try the two tones first. Predict which peak disappears when you move the highest harmonic from 3 to 2. Then sketch one cycle and find the lowest setting that preserves its shape.

## Classroom materials

[Making Waves with Fourier Series (view PDF)]({{ site.baseurl }}/assets/lessons/fourier-series/teacher-notes.pdf){: .btn .btn-wvu-blue}

A related paper exercise finds hidden periods in noisy graphs. It needs no software:

[Fourier Transform Activity (view PDF)]({{ site.baseurl }}/assets/worksheets/fourier-series/worksheet.pdf){: .btn .btn-wvu-blue}
[Graphs and masks to print (view PDF)]({{ site.baseurl }}/assets/worksheets/fourier-series/signal-graphs-and-masks.pdf){: .btn .btn-wvu-blue}

Print the graphs and masks at 100% so that they match in size. The first page has the answers.

Play these two sounds when the activity asks for them:

<p id="pulse-sound">A pulse every second</p>
<audio controls preload="none" aria-labelledby="pulse-sound" src="{{ site.baseurl }}/assets/worksheets/fourier-series/pulse-every-second.wav"></audio>

<p id="noisy-pulse-sound" class="mt-3">The same pulse with noise added</p>
<audio controls preload="none" aria-labelledby="noisy-pulse-sound" src="{{ site.baseurl }}/assets/worksheets/fourier-series/pulse-with-noise.wav"></audio>

To change the pulse and noise levels, use the [2018 pulse flowgraph for GNU Radio 3.7 (download GRC)]({{ site.baseurl }}/assets/worksheets/fourier-series/pulse-sounds-2018.grc){: download=""}.

Download the original GNU Radio 3.7 flowgraph below, then open it in GNU Radio Companion.
Review compatibility before using it with a newer installation. The software repository retains its source and revision notes.

[GNU Radio .grc file for Fourier Activity (download GRC)](https://raw.githubusercontent.com/WVURAIL/dspira-software/main/examples/fourier-analysis/wave-explorer.grc){: .btn .btn-wvu-blue download="" data-download=""}
