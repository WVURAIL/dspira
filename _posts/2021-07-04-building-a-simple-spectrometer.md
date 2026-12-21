---
permalink: /Simple_Spectrometer
layout: post
date:   2021-07-04
title:  Build a Simple Spectrometer
summary:  Introductory GNU Radio lessons are presented along with steps for building a simple spectrometer
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Software Setup']
order: 9
keywords: ["flowgraph", "FFT", "GNU Radio"]
meta_description: "Build a simple radio astronomy spectrometer in GNU Radio. Follow introductory lessons and connect the processing blocks into a flowgraph."
equipment: "GNU Radio and the linked lesson PDFs. The waveform exercises need no receiver; live telescope input requires an SDR."
no_telescope: "Use the first two GNU Radio worksheets to build and combine simulated waveforms."
preparation: "Begin with the introductory waveform lessons. Review FFTs and filters before building the spectrometer."
---


+ Introductory Lessons on Using GNU Radio and Some Basic DSP
    - [Lesson 1 (view PDF)]({{ site.baseurl }}/assets/worksheets/simple-spectrometer/01-simple-waveform.pdf) - Introduction to GNU Radio basics.
    - [Lesson 2 (view PDF)]({{ site.baseurl }}/assets/worksheets/simple-spectrometer/02-multiple-sources.pdf) - Learning more GNU Radio tools building a multiple waveform source.
    - [Lesson 3 (view PDF)]({{ site.baseurl }}/assets/worksheets/simple-spectrometer/03-fourier-series.pdf) - Demonstration of Fourier series.
    - [Lesson 4 (view PDF)]({{ site.baseurl }}/assets/worksheets/simple-spectrometer/04-fft.pdf) - Demonstration of how an FFT block works.
    - [Lesson 5 (view PDF)]({{ site.baseurl }}/assets/worksheets/simple-spectrometer/05-filters.pdf) - Filter basics.

+ [Build a Simple Spectrometer (view PDF)]({{ site.baseurl }}/assets/lessons/simple-spectrometer/build-a-spectrometer.pdf) - Directions on building a simple spectrometer for a horn telescope, with detailed explanations of the blocks.

Teachers can download [editable Word versions of all five worksheets]({{ '/teaching-resources/#editable-gnu-radio-worksheets' | relative_url }}).

## Notes for the spectrometer guide

The PDF uses older GNU Radio screenshots. Use the [current receiver settings]({{ '/Spectrometer_sourceblock_settings' | relative_url }}) when configuring your SDR.

The [current examples]({{ '/dsp-examples/' | relative_url }}) include flowgraphs checked with GNU Radio 3.10.
