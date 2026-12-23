---
permalink: /HornOperation_spectrometer_description
layout: post
date:   2020-07-24
title: Horn telescope spectrometer description
summary: Description of the calibrated-spectrometer.grc program features.
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Observing']
order: 4
keywords: ["flowgraph", "Airspy", "GNU Radio"]
meta_description: "Explore the controls and displays in the DSPIRA horn spectrometer. Learn what the spectrum, calibration, and data recording settings do."
needs: "A browser"
equipment: "A browser for this controls reference. Following along requires the spectrometer application and a configured telescope receiver."
preparation: "Complete software and receiver setup before using the controls. Read the separate calibration procedure before calibrating."
---

The program used to run the telescope is a GNU Radio program called *calibrated-spectrometer.grc*. Get it from the [DSPIRA software guide]({{ '/software/' | relative_url }}). The *calibrated-spectrometer.grc* program has several features to make data collection with the horn telescope user-friendly. Each feature on the display is described below. Older videos call this program `spectrometer_w_cal.grc`.

Set up the horn. Cable the LNA to the Airspy, then connect the Airspy to the computer's USB port.  Then open the calibrated-spectrometer.grc program in GNU Radio.
[This video shows how to set up a horn and start the program.](#video-Oo28QCEZe_g)

<figure class="lesson-video" id="video-Oo28QCEZe_g">
{% include youtube.html title="Setting up a horn" url="https://youtu.be/Oo28QCEZe_g" video="Oo28QCEZe_g" %}
</figure>

You can also watch [this video](#video-50B2Uv-SoDY), which describes these user interface features in detail.

<figure class="lesson-video" id="video-50B2Uv-SoDY">
{% include youtube.html title="The DSPIRA horn spectrometer environment" url="https://youtu.be/50B2Uv-SoDY" video="50B2Uv-SoDY" %}
</figure>

For a shorter introduction to the display, watch this video.

<figure class="lesson-video" id="video-zY9FtLCVhnY">
{% include youtube.html title="Introduction to the spectrometer display" url="https://www.youtube.com/watch?v=zY9FtLCVhnY" video="zY9FtLCVhnY" %}
</figure>

## 1. Features of the *Spectrum* tab

![spectrometer screen]({{ site.baseurl }}/images/observing/uncalibrated-spectrum.png)

   * **Graphical Display** boxes:

        - **Spectrum** graph – shows the signal vs. frequency spectrum, which is the primary focus of our investigations with a radio telescope.

        - **System Heartbeat** – This is actually a histogram of signals being detected. During normal operation, this display should continuously jump up and down during a run. As long as it is “beating,” things are good. If this graph looks frozen, then the program has probably stopped running, and you will need to restart the program.



   * **Spectrum Display** options:

        - **_filtered spectrum with no calibration_** - the raw spectrum collected is displayed with the noise spikes filtered out.

        - **_spectrum with calibration_** - the hot and cold calibrations are factored in to display the true signal received from the galaxy.

        - **_hot calibration_** - Select when pointing the telescope at the “hot” source (the ground) during the calibration procedure.

        - **_cold calibration_** - Use this mode for the cold-sky measurement. Follow the [calibration procedure]({{ site.baseurl }}/HornOperation_Calibration) for the switching and pointing sequence.

        - **_unfiltered spectrum with no calibration_** - the raw spectrum collected is displayed with no changes made to it.

   * **Integration Time** options:

        - The detected radio signals are extremely weak. The software therefore adds signals together, or integrates them, over time. This is the integration time. This averages out the noise in the signal, making the galaxy signal more prominent. The user has the option of setting two different integration times when using this spectrometer. 

        - The user can change these settings in the integration variable blocks before starting the program.

        - **Short Integration**
           + This is useful for quick sampling of what the telescope is looking at.

           + The default setting for the shorter integration time is 0.4 s. 

        - **Long Integration**
           + This is useful when you want smoother data. Use the longer setting for targeted pointings that need good data.

           + The default setting for the longer integration time is 10 s. 

   * **Integration Reset** – This resets the data averaging when the long integration time is selected. Use this when you change the telescope's pointing during a long integration. It ensures the displayed average represents the new pointing.

   * **Full or Clipped Spectrum**

       - **Clipped spectrum** removes both ends of the spectrum: 1414 to 1415 MHz and 1423 to 1424 MHz. This removes distracting background features. See *The system background signal* in [What can a horn telescope measure?]({{ site.baseurl }}/HornOperation_Intro).


      - **Full spectrum** – This keeps the whole recorded band.

   * **Capture Current Spectrum** button

       - Save the main graph's live spectrum in a .csv text file for later use.

   * **Write to .csv File**

       - This option saves the spectrum to a new file after each integration period. It supports unattended data collection.

       - See the video [Saving data using the *spectrometer_w_cal.grc* program](#video-dWX0rRU99Z8).

<figure class="lesson-video" id="video-dWX0rRU99Z8">
{% include youtube.html title="Saving data with the DSPIRA spectrometer" url="https://youtu.be/dWX0rRU99Z8" video="dWX0rRU99Z8" %}
</figure>


## 2. Features of the *System Temp/Gain* tab

   ![System Temp/Gain screen]({{ site.baseurl }}/images/observing/system-temperature-and-gain.png)

   * These graphs are not needed during most telescope runs. They are mainly for those who are interested in the quantitative performance of the telescope.

   * **System Temperature Spectrum** shows the signal contributed by the telescope system itself. 

   * **Gain** – This is the factor that is used by the spectrometer to scale the detected signal into known astronomical units.
