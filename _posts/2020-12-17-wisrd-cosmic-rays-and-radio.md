---
permalink: /WISRDUpdate
layout: post
date:   2020-12-17
title: Cosmic rays and radio, at the WISRD lab
summary: A student group running the horn telescopes alongside a cosmic ray detector, looking for radio from air showers.
tags: ['School-Teachers', 'Students', 'Hobbyists']
categories: ['Community labs']
order: 1
keywords: ["students", "detector"]
meta_description: "See how the WISRD student lab uses horn telescopes with a cosmic ray detector. Explore its search for radio signals from air showers."
equipment: "A browser for the student project reference. Reproducing the experiment requires its radio and cosmic-ray detection equipment."
preparation: "Use this as an optional research example. Review the linked project details before planning a similar experiment."
optional: true
---

The Wildwood Institute for STEM Research and Development is a student research
lab in Los Angeles. The group built these telescopes and operates them beside a [Quarknet](https://quarknet.org/) cosmic-ray detector. They look for radio bursts coinciding with air showers, extending beyond the DSPIRA curriculum.

They investigate radiation from high-energy particle cascades in the atmosphere, including Cherenkov and bremsstrahlung emission. A cosmic-ray shower and radio transient might therefore be two observations of the same event. Detecting that coincidence is difficult. It remains an open research question, with no predetermined classroom answer.

## What they have published

**[Preparations for the Detection of Radio Waves Created by High-Energy Cosmic
Rays using the WISRD Cosmic Ray Detector](https://drive.google.com/file/d/1IJ3-HkYX14fHSujKklYOS62CL6nTMqmP/view)**
by L. Perttula, R. Cortez, S. Zohar, J. Reis and J. A. Wise. The opening paper
of the *WISRD Research &amp; Engineering Journal*, Volume 4 Issue 1, Spring 2022,
pages 2 to 12. The report describes four scintillators, their photomultiplier tubes, and a Fermilab data acquisition board. It explains the detector's calibration and integration with radio telescopes.

**[Cosmic ray detector calibration, spring 2023](https://drive.google.com/file/d/1blapCsGn7M0rHwacW5Ehk3zLXRY6rN84/view)**.
A progress poster. They are replacing a voltage box and stepper motors with Raspberry Pi-controlled digital potentiometers for remote calibration. They also report an unexplained oscillation in anomalous-event rates that remains under investigation.

## If you want to try this

[gr-rail]({{ '/install-software/' | relative_url }}) has the GNU Radio blocks for this. Companion lists them under **RAIL**:

- `detect` finds events, and `event_sink` saves them.
- `triggered_save_csv` saves samples when a trigger arrives.
- `correlate` multiplies the signals of two or more antennas.
- `dedispersion` lines up the channels of a dispersed pulse.

Glen Langston's `NsfDetect` [programs](https://github.com/WVURAIL/gr-radio_astro/blob/gr-rail/examples/nsf/README.md#choose-a-program) use the first two. The [LightWork memo series]({{ site.lab_url }}/lightwork/) covers event capture in memos 023 and 027.

The group's own site is at [wisrd.org](https://www.wisrd.org/).
