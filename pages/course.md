---
layout: page
title: The DSPIRA course
permalink: /course/
lead: For teachers, students and hobbyists who want to learn the subject. Follow the seven labs in order, at your own pace.
meta_description: "Take the DSPIRA course, for teachers, students and hobbyists. Work through seven labs in order, watch the lectures, find the slides and try two exercises with saved data."
---

The labs start with simulated signals and end with observations of hydrogen in the Milky Way. Lecture recordings and slides go with them.

Planning a class? [For teachers]({{ '/teach/' | relative_url }}) shows where to start with the equipment that your class has.
The labs are also in the list of [all {{ site.posts | size }} lessons]({{ '/all/' | relative_url }}), under their topics.

## Choose a starting point

- **With a browser**, [read the drift scan](#read-the-drift-scan) and check the numbers with a calculator.
- **With a spreadsheet or a terminal**, [inspect a recording](#inspect-a-recording) that has seven rows of data.
- **With GNU Radio**, start at [Lab 1](#seven-labs) and compare your output at each step.
- **With Python in a browser**, [fit a curve to seven measurements]({{ '/notebooks/velocity-curve/' | relative_url }}). There is nothing to install.
- **To review the theory**, watch the [signal processing](#signal-processing-lectures) or [astronomy](#astronomy-lectures) lectures.

## What you need

- **Labs 1, 3, 4 and 5:** a computer with [GNU Radio]({{ '/GNURadio_Installation' | relative_url }}). Lab 4 also uses audio input and output.
- **Lab 2:** GNU Radio, a software-defined radio receiver and an antenna.
- **Lab 6:** the [telescope parts]({{ '/BuildingHornTelescope_Overview' | relative_url }}), tools and space to build.
- **Lab 7:** Python, and spectra recorded with a horn telescope. This site has no recordings to download. Without a telescope, [read the drift scan](#read-the-drift-scan) instead.

Parts of Labs 1, 4 and 5 use a receiver. You can skip those parts.

**No receiver yet?** Read Lab 2 and continue with Lab 3. You can build the FM radio later.

**No Ubuntu?** Our installation steps are for Ubuntu Linux. You can [add it to a Windows computer]({{ '/Ubuntu_Installation' | relative_url }}) or [start it from a USB drive]({{ '/Install_Ubuntu_spectrometer_onFlashdrive' | relative_url }}).

**A Mac?** DSPIRA has not been able to run GNU Radio on a Mac. [GNU Radio's own installation page](https://wiki.gnuradio.org/index.php/InstallingGR) covers macOS and Windows.

**What should you know?** The labs were written for high school teachers. You make the programs by connecting blocks. Labs 1, 5 and 7 also use some Python.
Some explanations use calculus (Labs 2, 3 and 5) or complex numbers (Labs 3 and 5).

For help with a Linux terminal, read the [command line and Git guide]({{ '/CommandLine_and_Git/' | relative_url }}).

## Seven labs in order {#seven-labs}

The labs build on each other, so work through them in order.

| Lab | What you do | Check your result |
|---|---|---|
| 1 | [Signals and sampling]({{ '/dsplab-intro/' | relative_url }}). Build a waveform generator in GNU Radio. Then explore noise and sampling. | Compare the histograms of a sampled cosine and a noise source. |
| 2 | [Software-defined radio]({{ '/dsplab-sdr/' | relative_url }}). Connect a receiver and build an FM radio. | Identify where the receiver changes the sample rate before audio playback. |
| 3 | [Fourier series]({{ '/dsplab-fourier1/' | relative_url }}). Add sine waves to make square and triangle waves. | Predict which harmonics appear in a square wave with equal high and low durations. |
| 4 | [Digital filters]({{ '/dsplab-filters/' | relative_url }}). Extract notes from a chord. Build an audio equalizer and a guitar tuner. | Compare the chord spectrum before and after filtering one note. |
| 5 | [A spectrometer]({{ '/dsplab-fourier2/' | relative_url }}). Build one from the FFT block. Then add a polyphase filter bank. | Compare a tone in two FFT windows. Inspect the [I/Q example]({{ '/iq/' | relative_url }}). |
| 6 | [A radio telescope]({{ '/BuildingHornTelescope_Overview' | relative_url }}). Build the horn antenna. Connect the amplifier, receiver and computer. | Trace the signal from the horn through the amplifier and receiver to the [spectrometer]({{ '/HornOperation_runningSpectrometer' | relative_url }}). |
| 7 | [Observations]({{ '/Observations/' | relative_url }}). Map neutral hydrogen and measure the rotation curve of the Milky Way. | In the Green Bank example at the end, find the reference interval. Explain how it sets the temperature scale. |

Before you observe, read the [observation checklist]({{ '/teaching-resources/' | relative_url }}#prepare-an-observation).

## Signal processing lectures

The original course does not say which lecture goes with which lab. Choose by topic.
The slides may differ from the recordings in places.

| Lecture recording | Slides from 2018 |
|---|---|
| 1. [Introduction to signals](https://wvu.mediasite.com/Mediasite/Play/4ff26b2d1e334c199f9644f7c21f4f8d1d) | [Signal processing for radio astronomy (view PDF)]({{ '/assets/lessons/lectures/digital-signal-processing/signals-2018.pdf' | relative_url }}) |
| 2. [Periodic and non-periodic signals](https://wvu.mediasite.com/Mediasite/Play/bf73dba28e29455f9a966ce64f94042a1d) | [Periodic and non-periodic signals (view PDF)]({{ '/assets/lessons/lectures/digital-signal-processing/fourier-series-2018.pdf' | relative_url }}) |
| 3. [Fourier series](https://wvu.mediasite.com/Mediasite/Play/d9adb334770a49e089a77f7b0a70dea31d) | No matching slides |
| 4. [Frequency content of non-periodic signals](https://wvu.mediasite.com/Mediasite/Play/1d689eed4e1740d4b48dd7cc902e33281d) | [Fourier transform (view PDF)]({{ '/assets/lessons/lectures/digital-signal-processing/fourier-transform-2018.pdf' | relative_url }}) |
| 5. [Filters](https://wvu.mediasite.com/Mediasite/Play/6aea73645b554d3099a5e32831d445a01d) | [Filters (view PDF)]({{ '/assets/lessons/lectures/digital-signal-processing/filters-2018.pdf' | relative_url }}) |

Four more sets of slides have no lecture recording:

- [Fourier series project (view PDF)]({{ '/assets/lessons/lectures/digital-signal-processing/fourier-project-2018.pdf' | relative_url }})
- [Sampling (view PDF)]({{ '/assets/lessons/lectures/digital-signal-processing/sampling-2018.pdf' | relative_url }})
- [Mixing and modulation (view PDF)]({{ '/assets/lessons/lectures/digital-signal-processing/mixing-2018.pdf' | relative_url }})
- [Imaging and deconvolution, by David J. Wilner, 2014 (view PDF)]({{ '/assets/lessons/lectures/radio-astronomy/imaging-and-deconvolution-wilner-2014.pdf' | relative_url }})

The [signal processing lecture page]({{ '/dsp' | relative_url }}) adds recorded demonstrations and GNU Radio exercises.
It lists them beside the lectures they belong to.

## Astronomy lectures

The recordings have numbers but no topics. Watch them in this order:

1. [Astronomy lecture 1](https://wvu.mediasite.com/Mediasite/Play/03a2e48acc71480d8671fe86e49fc8291d)
2. [Astronomy lecture 2](https://wvu.mediasite.com/Mediasite/Play/9a78180f099e42cb83f3e7dcc5ecaa901d)
3. [Astronomy lecture 3](https://wvu.mediasite.com/Mediasite/Play/1f5b8658b1e04f4e9aef71c9bf8d4d121d)
4. Astronomy lecture 4, a planetarium session with no recording
5. [Astronomy lecture 5](https://wvu.mediasite.com/Mediasite/Play/d474f6f0d1714acf9b89d1b884d30c551d)
6. [Astronomy lecture 6](https://wvu.mediasite.com/Mediasite/Play/720042133bd34738af0d92c296f562e31d)
7. [Astronomy lecture 7](https://wvu.mediasite.com/Mediasite/Play/751df502867e4704880ba31de01d026c1d)

The 2018 course used these slides, in this order.
The recordings may come from another year, so the numbers may not match.

1. [Introduction to astronomy (view PDF)]({{ '/assets/lessons/lectures/astronomy/introduction-to-astronomy-2018.pdf' | relative_url }})
2. [Motion of the sky (view PDF)]({{ '/assets/lessons/lectures/astronomy/motion-of-the-sky-2018.pdf' | relative_url }})
3. [Time, planning observations, and coordinate systems (view PDF)]({{ '/assets/lessons/lectures/astronomy/planning-observations-2018.pdf' | relative_url }})
4. [Dark matter (view PDF)]({{ '/assets/lessons/lectures/astronomy/dark-matter-2018.pdf' | relative_url }})
5. [Galactic rotation (view PDF)]({{ '/assets/lessons/lectures/astronomy/galactic-rotation-2018.pdf' | relative_url }})
6. [Your observations (view PDF)]({{ '/assets/lessons/lectures/astronomy/your-observations-2018.pdf' | relative_url }})

The [astronomy lecture page]({{ '/Astronomy_Lecture_Recordings/' | relative_url }}) has short clips, thirteen more sets of slides and further reading.
To edit any of the slides, download the PowerPoint files for [astronomy]({{ '/teaching-resources/' | relative_url }}#astronomy-slides) or [signal processing]({{ '/teaching-resources/' | relative_url }}#dsp-slides).

## Practice

- [Fourier explorer]({{ '/fourier/' | relative_url }}): build a wave from harmonics in a browser. Use it with Lab 3.
- [I/Q sampling notebook]({{ '/iq/' | relative_url }}): read how a receiver mixes and samples a signal. Use it with Lab 5.
- [GNU Radio exercises]({{ '/dsp-examples/' | relative_url }}): download 29 flowgraphs on signals, sampling, Fourier analysis, filters and receivers.

Two more exercises follow: [inspect a recording](#inspect-a-recording) and [read the drift scan](#read-the-drift-scan).
Both use saved data, so you need no receiver or telescope.

## Inspect a recording {#inspect-a-recording}

[Download the sample measurements (CSV)]({{ '/lesson-examples/velocity-curve/quadrants_ii_iii_velocity_vs_longitude.csv' | relative_url }}){: download="quadrants_ii_iii_velocity_vs_longitude.csv" }.
These are longitude and velocity pairs for the [velocity curve exercise]({{ '/notebooks/velocity-curve/' | relative_url }}).
Open the file in a spreadsheet, or use the [terminal reference (plain text)]({{ '/assets/lessons/institute/terminal-reference.txt' | relative_url }}){: download="terminal-reference.txt" }.

1. Read the header. Which column uses degrees? Which uses kilometers per second?
2. Count the data rows, excluding the header.
3. Find the largest recorded velocity among these rows. At which longitude does it occur?

<details class="mb-4">
<summary>Check the sample</summary>
<p>There are seven data rows. The first column is galactic longitude in degrees.
The largest velocity in this sample is 66.1 km/s at 120°.
A fitted curve may peak between measured points.</p>
</details>

## Read the drift scan {#read-the-drift-scan}

Open the [2017 Green Bank Telescope notebook]({{ '/notebooks/gbt-drift/' | relative_url }}).
Its saved plots let you follow the analysis without installing Jupyter.
Look for the four views of the first 500 integrations and the plot of channel gains.

1. The recording contains 19,280 integrations of 4,096 channels each.
   The first and last timestamps are 10.7044 hours apart. Estimate the average spacing in seconds.
2. The reference uses rows 300 through 399.
   The team assumed a system temperature of 143.5 K and a sky temperature of 7 K.
   Divide a channel's mean reference power by their sum to obtain its gain.
3. Divide the same channel's reference power by that gain and subtract the system temperature.
   What do you get? Why inspect the next 100 integrations?

<details class="mb-4">
<summary>Check the calculation</summary>
<p>There are 19,279 intervals. Multiplying 10.7044 by 3,600 and dividing by 19,279 gives about 2 seconds per interval.
Use two timestamps with the same clock correction.</p>
<p>The gain calculation assigns 150.5 K to the reference power.
Subtracting 143.5 K gives 7 K by construction.
The next 100 integrations provide a separate check on changes in the spectrum.</p>
</details>

[Download Pranav Sanghavi’s earlier analysis (Jupyter notebook)]({{ '/lesson-examples/gbt-drift/gbt_drift_2017_notes.ipynb' | relative_url }}){: download="gbt_drift_2017_notes.ipynb" }.
It preserves the early cell order and ten static plots from August 3, 2017.
Compare how the two versions introduce the reference spectrum and the uncalibrated data.

## Who taught the course

DSPIRA stands for Digital Signal Processing in Radio Astronomy. West Virginia University ran this course in the summer for high school teachers, working with Green Bank Observatory. Summer groups met from 2017 through 2019.

- **Principal investigators:** Natalia Schmid and Kevin Bandura, West Virginia University.
- **Green Bank Observatory coordinator:** Richard Prestage.
- **Signal processing lectures:** Natalia Schmid, 2017 and 2018.
- **Astronomy lectures:** Loren Anderson, 2017 and 2018, and D. J. Pisano, 2017.
- **Labs:** Kevin Bandura and Pranav Sanghavi.

The original DSPIRA institute labs were developed at West Virginia University by Pranav Sanghavi and Kevin Bandura.
Some slides came from other authors. Keep the named contributors' credits with any teaching materials you use.
The [source notice from August 2026]({{ '/assets/lessons/lectures/SOURCE-NOTICE.txt' | relative_url }}) says who wrote which slides. Its remarks about the repository are out of date.
The [project license]({{ '/assets/lessons/lectures/SOURCE-LICENSE.txt' | relative_url }}) covers the labs.
