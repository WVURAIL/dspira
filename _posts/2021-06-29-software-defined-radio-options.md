---
permalink: /SDR
layout: post
date:   2020-07-27
title: SDR options 
summary: Options for a software-defined radio (SDR).
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Receiver electronics']
order: 3
keywords: ["RTL-SDR", "Airspy", "PlutoSDR", "receiver", "dongle", "cost", "price", "bandwidth"]
meta_description: "Compare software-defined radio receivers for a DSPIRA telescope. Learn which receiver options connect the antenna system to your computer."
equipment: "A browser to compare SDR receivers. Operating one requires a computer, compatible driver, amplifier, and connecting cables."
preparation: "Choose a receiver before installing its driver. Review its sample rate, source-block settings, and amplifier power requirements."
---


A software-defined radio (SDR) is needed for digitizing the radio signal to feed into the spectrometer program.

Options:

+ The SDR we prefer is the [Airspy R2](https://airspy.com/airspy-r2/), $169. This operates in a 10 MHz bandwidth and is the SDR that the classroom spectrometer is set up for.

+ A less expensive option is the [Airspy Mini](https://airspy.com/airspy-mini/), $99. It operates in a 6 MHz bandwidth. Only a minor adjustment to the software is needed if this SDR is used. For details see the [spectrometer source block settings page]({{ site.baseurl }}/Spectrometer_sourceblock_settings).

+ RTL-SDR - the cheapest option, and the one that needs the most care. Three settings have to change: the source block, the sample rate, **and** the tuning frequency. Its 2.4 MHz band is narrow. The default `freq` setting places the hydrogen line outside the recorded band. The telescope works but detects no hydrogen. For details see the [spectrometer source block settings page]({{ site.baseurl }}/Spectrometer_sourceblock_settings).

+ Lime - This can be used with 2 horns to do interferometry as well as a single horn. It uses the Lime source block in the GNU Radio program. For details see the [spectrometer source block settings page]({{ site.baseurl }}/Spectrometer_sourceblock_settings).

+ ADALM-PLUTO uses the PlutoSDR source block, which needs additional installation steps on Linux. Change both its sample rate and tuning frequency. For details see the [spectrometer source block settings page]({{ site.baseurl }}/Spectrometer_sourceblock_settings).


Our software, [gr-rail]({{ '/install-software/' | relative_url }}), has programs that are set up for these receivers:

+ [DSPIRA's spectrometers](https://github.com/WVURAIL/gr-radio_astro/blob/gr-rail/examples/dspira/README.md#telescope) for the Airspy R2, RTL-SDR, PlutoSDR and LimeSDR
+ [Glen Langston's programs](https://github.com/WVURAIL/gr-radio_astro/blob/gr-rail/examples/nsf/README.md#choose-a-program) for the RTL-SDR, Airspy, Airspy Mini, PlutoSDR and SDRplay RSP1A

For source block changes, see the [spectrometer source block settings page]({{ site.baseurl }}/Spectrometer_sourceblock_settings).


**Cable hardware:** A coaxial cable (SMA male to SMA male, such as LMR-240) is needed to connect the LNA to the SDR. Typically a 10 ft length is adequate, but any length up to 25 ft should work fine.