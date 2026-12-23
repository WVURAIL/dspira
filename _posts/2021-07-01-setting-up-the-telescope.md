---
permalink: /Telescope_Setup
layout: post
date:   2020-07-27
title: Setting up the telescope 
summary: How to set up the telescope for use.
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Observing']
order: 3
keywords: ["RTL-SDR", "PlutoSDR", "LimeSDR", "cables", "connect", "GNU Radio"]
meta_description: "Prepare a DSPIRA horn telescope for observing. Follow the setup guide and video to connect the equipment and get ready to collect data."
needs: "A horn telescope"
equipment: "The equipment checklist, assembled horn, amplifier, receiver, cables, and computer with telescope software."
preparation: "Review the checklist and setup video. Confirm amplifier power and receiver connections before starting the spectrometer."
---


## Equipment checklist

- An assembled horn and feed can.
- A low-noise amplifier (LNA).
- A supported software-defined radio (SDR), such as an Airspy, RTL-SDR, LimeSDR, or PlutoSDR.
- A coaxial cable connecting the LNA to the SDR.
- A USB cable connecting the SDR to the computer.
- A computer with GNU Radio and the DSPIRA telescope software installed.

Check the [receiver settings]({{ '/Spectrometer_sourceblock_settings' | relative_url }}) for your SDR and amplifier power arrangement.

## Setup demonstration

This video covers telescope setup and initial spectrometer settings.
Older videos call the program `spectrometer_w_cal.grc`; the current application is `calibrated-spectrometer.grc`.

<figure class="lesson-video" id="video-Oo28QCEZe_g">
{% include youtube.html title="Setting up a horn" url="https://youtu.be/Oo28QCEZe_g" video="Oo28QCEZe_g" %}
</figure>

## Find north and south

You need a north-south line to know where the telescope is pointing.
This video finds one with the Sun and the shadow of a plumb line.
A compass also works if you correct it for magnetic declination.

<figure class="lesson-video" id="video-GIz4Kjw8G8Q">
{% include youtube.html title="Finding a north-south line on a sunny day" url="https://www.youtube.com/watch?v=GIz4Kjw8G8Q" video="GIz4Kjw8G8Q" %}
</figure>
