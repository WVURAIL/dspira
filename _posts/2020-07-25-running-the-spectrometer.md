---
permalink: /HornOperation_runningSpectrometer
layout: post
date: 2020-07-25
title: Running the calibrated spectrometer
summary: Instructions on how to use the calibrated-spectrometer.grc program in GNU Radio.
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Observing']
order: 5
keywords: ["record data", "CSV", "spreadsheet", "drift scan", "flowgraph"]
meta_description: "Run the DSPIRA spectrometer in GNU Radio. Follow the startup steps, choose the receiver settings, and begin viewing radio telescope data."
needs: "A horn telescope"
equipment: "An assembled telescope, powered amplifier, configured receiver, and computer with the spectrometer application. Provide a writable data folder."
preparation: "Complete telescope and software setup. Check receiver settings, output paths, and computer power settings before starting an observation."
---

The program is `examples/dspira/spectrometry/calibrated-spectrometer.grc` in your [gr-rail]({{ '/install-software/' | relative_url }}) folder. Older videos and bootable images call it `spectrometer_w_cal.grc`.

The video shown [here](#video-50B2Uv-SoDY) explains the features in this program.

<figure class="lesson-video" id="video-50B2Uv-SoDY">
{% include youtube.html title="The DSPIRA horn spectrometer environment" url="https://youtu.be/50B2Uv-SoDY" video="50B2Uv-SoDY" %}
</figure>

## Before starting the program

The video [here](#video-Oo28QCEZe_g) explains how to set up the horn and make adjustments to the user-defined settings referred to below.

<figure class="lesson-video" id="video-Oo28QCEZe_g">
{% include youtube.html title="Setting up a horn" url="https://youtu.be/Oo28QCEZe_g" video="Oo28QCEZe_g" %}
</figure>

   * Check the user-defined settings illustrated below. These are the `Variable` blocks in the upper right corner of the GNU Radio canvas.

      ![User-defined blocks]({{ site.baseurl }}/images/observing/user-defined-blocks.png)

      - Double-click the box, enter a new value in the Value box, and click OK.

      - `integration_time1` is the short integration time, and `integration_time2` is the long integration time. These can be changed to any value at 0.4 s or above.

      - Check the `prefix` variable before recording. It combines the output folder with an optional filename prefix.

        Current application downloads use your home folder and begin filenames with `spectrum_`.
        Follow the [software guide]({{ '/software/#choose-where-observations-are-saved' | relative_url }}) to choose a folder with `DSPIRA_OUTPUT_DIR`.
        Create that folder before launching GNU Radio Companion.

        You can also edit `prefix` directly. Enter an absolute path inside quotes, such as `"/home/jansky/horn_data/spectrum_"`.
        Replace the example with your own existing, writable folder.
        Use a trailing slash instead of `spectrum_` if you want filenames to begin with the timestamp.

        Older images and videos may show a different default path. Check your installed flowgraph before collecting data.

   * CAUTION: Plug your laptop into power. Otherwise, it may enter sleep mode and stop the program during a long run. Change the power settings on your computer so that it never suspends or goes to sleep.


## After starting the program

   * The first screen that appears looks like the following:

![Opening screen]({{ site.baseurl }}/images/observing/uncalibrated-spectrum.png)

   * This display is used for most observations that are uncalibrated.

   * Adjust the `ymin` and `ymax` values to scale the graph as desired.

   * Fill in the `azimuth`, `elevation`, and `location`, if desired. 

      - **NOTE: Press ENTER after each value so the program records it.**

      - These parameters are included in the title, as described in the *Saving a spectrum to a data file* section below. This is also demonstrated in [this video.](#video-dWX0rRU99Z8).

<figure class="lesson-video" id="video-dWX0rRU99Z8">
{% include youtube.html title="Saving data with the DSPIRA spectrometer" url="https://youtu.be/dWX0rRU99Z8" video="dWX0rRU99Z8" %}
</figure>

   * The `Short Integration` option is good for quick observations and demonstrations. Once the pointing is settled, switch to `Long Integration` for a longer run with smoother data.

   * The `Clipped Spectrum` is the better selection for most viewings. The `Full Spectrum` is good for demonstrating how the signal processing affects the spectrum. It also might be useful for the expert user who wants the full spectrum.

## Saving a spectrum to a data file

   * [Video](#video-dWX0rRU99Z8) - describes how to save data.

   * Click `Capture Current Spectrum` to save the displayed spectrum as a .csv data file. The data file is written to the folder under the path in the `prefix` Variable box.

   * Select `Writing to file` under `Write to csv File`. The program then creates a new file in the data folder after each integration period. For instance, if Long Integration is selected and set to 10 s, a new file is written every 10 s. So for a 20-minute run, a total of 120 files will be written to the data folder.

   Use this option for drift scans or unattended observations scheduled for later.

   * Data file format:
      - The .csv format is a .txt data file that can be opened in any spreadsheet.

      - When opened in a spreadsheet, the data will appear in 2 columns. The first column contains frequency in MHz. The recorded band depends on your receiver settings. The second column is the signal.

      - A graph of Signal vs. Frequency can easily be created after opening a file in a spreadsheet.

      - The file name has a format that contains the date, time, location, azimuth, and elevation, with “_spectrum” at the end. The location, azimuth, and elevation are recorded with the values in the corresponding fields on the spectrometer interface screen.

      - For example, `2020-07-15_12.30.00.000001_Morgantown_200_30_spectrum.csv` identifies data collected in Morgantown on July 15, 2020. The telescope pointed at azimuth 200 degrees and elevation 30 degrees.

