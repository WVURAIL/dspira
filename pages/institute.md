---
layout: page
title: Seven institute labs
permalink: /institute/
eyebrow: DSPIRA field guide
lead: Follow a signal from a waveform generator to a hydrogen spectrum. Start with saved data if you have no receiver.
meta_description: "Follow the original seven DSPIRA labs, inspect a sample CSV and check the 2017 Green Bank Telescope drift scan with saved plots."
---

## Choose a starting point

**With a browser**, [read the drift scan](#read-the-drift-scan) and check the numbers with a calculator.
**With a terminal**, [inspect a recording](#inspect-a-recording) using seven rows from the velocity exercise.
**With GNU Radio**, follow the labs below and compare the output at each step.

## Follow the seven labs

The summer institute numbered these activities from 1 to 7.
Use the links to reach the maintained lessons and [practice flowgraphs]({{ '/dsp-examples/' | relative_url }}).

| Lab | Activity | Check your result |
|---|---|---|
| 1 | [Signals and sampling]({{ '/dsplab-intro/' | relative_url }}) | Compare the histograms of a sampled cosine and a noise source. |
| 2 | [Software-defined radio]({{ '/dsplab-sdr/' | relative_url }}) | Identify where the receiver changes the sample rate before audio playback. |
| 3 | [Fourier series]({{ '/dsplab-fourier1/' | relative_url }}) | Predict which harmonics appear in a square wave with equal high and low durations. |
| 4 | [Digital filters]({{ '/dsplab-filters/' | relative_url }}) | Compare the chord spectrum before and after filtering one note. |
| 5 | [A spectrometer]({{ '/dsplab-fourier2/' | relative_url }}) | Compare a tone in two FFT windows. Inspect the [I/Q example]({{ '/iq/' | relative_url }}). |
| 6 | [A radio telescope]({{ '/BuildingHornTelescope_Overview' | relative_url }}) | Trace the signal from the horn through the amplifier and receiver to the [spectrometer]({{ '/HornOperation_runningSpectrometer' | relative_url }}). |
| 7 | [Observations]({{ '/Observations/' | relative_url }}) | Identify the reference interval and explain how it affects the temperature scale. |

For class preparation, see the [astronomy slides]({{ '/teaching-resources/' | relative_url }}#astronomy-slides),
[DSP slides]({{ '/teaching-resources/' | relative_url }}#dsp-slides) and
[observation checklist]({{ '/teaching-resources/' | relative_url }}#prepare-an-observation).
Keep the named contributors' credits with any teaching materials you use.

## Inspect a recording {#inspect-a-recording}

[Download the sample measurements (CSV)]({{ '/lesson-examples/velocity-curve/quadrants_ii_iii_velocity_vs_longitude.csv' | relative_url }}){: download="quadrants_ii_iii_velocity_vs_longitude.csv" }.
These are longitude and velocity pairs for the [velocity curve exercise]({{ '/notebooks/velocity-curve/' | relative_url }}).
Open the file in a spreadsheet, or use the [terminal reference (plain text)]({{ '/assets/lessons/institute/terminal-reference.txt' | relative_url }}){: download="terminal-reference.txt" }.

1. Read the header. Which column uses degrees? Which uses kilometers per second?
2. Count the data rows, excluding the header.
3. Find the largest recorded velocity among these rows. At which longitude does it occur?

<details>
<summary>Check the sample</summary>
<p>There are seven data rows. The first column is Galactic longitude in degrees.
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

<details>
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

The original DSPIRA institute labs were developed at West Virginia University by Pranav Sanghavi and Kevin Bandura.
See the [institute source notice]({{ '/assets/lessons/lectures/SOURCE-NOTICE.txt' | relative_url }}) and
[project license]({{ '/assets/lessons/lectures/SOURCE-LICENSE.txt' | relative_url }}).
