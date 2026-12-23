---
permalink: /Astronomy_VelocityCurve_Overview
layout: post
date:   2020-07-19
title: Determining a velocity curve of the Milky Way Galaxy
summary: Instructions and handouts for determining a velocity curve of the Milky Way Galaxy.
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Astronomy']
order: 6
keywords: ["dark matter", "rotation curve", "redshift", "blueshift", "AP Physics", "advanced high school", "college", "worksheet", "Python", "notebook", "21 cm hydrogen line"]
meta_description: "Use horn telescope data to plot the Milky Way rotation curve. Find instructions and classroom handouts for this DSPIRA astronomy activity."
needs: "A horn telescope"
handouts: "velocity-curve"
equipment: "Observation handouts, Stellarium, and a calibrated horn telescope for collecting spectra. Analysis uses a spreadsheet or the optional notebook."
preparation: "Review Doppler shifts and galactic coordinates. Replace the historical observing dates and locations before planning your own observations."
---

**Overview for the teacher**

* [Unit description and outline (view PDF)]({{ site.baseurl }}/assets/lessons/velocity-curve/unit-outline.pdf){: .btn .btn-wvu-blue}

  The whole unit at a glance: what the students build toward, in what order, and
  why. Written for AP Physics. Students use the Milky Way's rotation curve to deduce the existence of dark matter.


- **Level:** Advanced high school and college

- **Objective:** Students use a horn telescope to measure HI spectra along the Milky Way's galactic plane. Observations of galactic quadrants II and III show students that the Milky Way is rotating. Students use observations of galactic quadrant I to determine a velocity curve. They compare it with expected curves for different galactic mass distributions.


- **What students should know:**

    + The students have been exposed to the horn telescope and understand how to read a spectrum. 

    + Students understand radio waves and the hydrogen spin-flip transition. This transition produces the 21 cm waves detected by the horn telescope. 

    + Students apply Doppler shifts to spectral peaks to find the detected hydrogen's relative velocity.

    + The students understand trigonometry.

    + The students understand relative velocity.

    + The students understand Newton’s law of gravitation and can relate it to the orbital motion of satellites.

- **Key terms:** Horn telescope, HI spectrum, galactic coordinates, horizontal coordinates, Stellarium. Doppler shift, red shift, blue shift, relative velocity. Circular motion, law of gravitation, orbital motion.

- **Related video for the teacher:** [Galaxy survey trailer](#video-tDCPp8RIM4g)

<figure class="lesson-video" id="video-tDCPp8RIM4g">
{% include youtube.html title="Galaxy survey trailer" url="https://youtu.be/tDCPp8RIM4g" video="tDCPp8RIM4g" %}
</figure>

- **Teacher preparation:**  
    + Share one horn with the class, or assign separate horns to student groups.

    + The students have used a horn telescope before. It is recommended that the following lessons have been completed:
        - Introduction to the horn telescope

        - Electromagnetic spectrum

        - The 21 cm wavelength of neutral hydrogen

        - Understanding coordinate systems

    + Teachers should understand red-shifted and blue-shifted signals. Quadrant II generally shows blue-shifted peaks, while quadrant III shows red-shifted peaks. Together, these trends imply clockwise galactic rotation in standard galactic coordinates.

    + Teachers should understand the tangent method and its relationship between galactic distances, angles, and line-of-sight motion. In quadrant I, tangent-point motion is away from the Sun. This produces the red-shifted peaks students seek. See the teacher notes under Part 2: Galactic quadrant I observation.

- **Sequence of activities:** The teacher notes for each part provide more details.

**Introduction:** These activities introduce the concepts and give students experience with the horn telescope.

   a. Group these four activities together. Small groups can take turns using the horn telescope for the practical activity.

   b. The students may have had some of these experiences if other lesson modules have been done (basic observational tools).

 **Part 1:** The students collect spectra at different galactic longitudes along the galactic plane in quadrants II and III.

   a. The students analyze the spectra to determine the relative velocity of the detected hydrogen.

   b. The students determine that the galaxy is rotating.

  **Part 2:** The students then collect spectra at different galactic longitudes along the galactic plane in quadrant I.

   a. Assuming circular motion of the galaxy, the speed of the tangent point along the observation line is calculated.

   b. A graph showing galactic speed versus distance from the galactic center is created using these results.

   c. This graph is compared to the graph expected in different models of mass distribution in the galaxy.


## Intro activities for radio astronomy

**Objective:** These activities let this module stand alone from start to finish. There is also some overlap with the basic observational tools lesson. These basic activities will bring fuller understanding to creating the galactic velocity curve.

**Teacher notes:** Assign all four activities so students have work to complete while others use the telescope. Small groups can then take turns discovering what the horn can do. (Most teachers will have only one telescope.)

* [Introduction to horn telescope (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/horn-introduction.pdf){: .btn .btn-wvu-blue}

* [Introduction to horn telescope follow-up (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/horn-introduction-answer-key.pdf)

* [The electromagnetic spectrum (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/electromagnetic-spectrum.pdf){: .btn .btn-wvu-blue}

   Further reading for this activity:
   [introduction to wavelengths and radiation (view PDF)]({{ site.baseurl }}/assets/lessons/electromagnetic-spectrum/introduction.pdf).

* [The 21 cm wavelength of neutral hydrogen (view PDF)]({{ site.baseurl }}/assets/lessons/velocity-curve/hydrogen-21cm.pdf){: .btn .btn-wvu-blue}

* [Celestial coordinate systems (view PDF)]({{ site.baseurl }}/assets/lessons/velocity-curve/coordinate-systems.pdf){: .btn .btn-wvu-blue}

* [Using Stellarium (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/stellarium.pdf){: .btn .btn-wvu-blue}


## Part 1: Galactic quadrants II and III observation
{: #part-1-galactic-quadrants-ii--iii-observation}

**Objective:** In this activity, the students collect spectra of the Milky Way along the galactic plane in quadrants II and III. From these they should be able to deduce that the Milky Way is rotating and the direction of rotation.

[Teacher notes for Part 1 (view PDF)]({{ site.baseurl }}/assets/lessons/velocity-curve/part-1-teacher-notes.pdf){: .btn .btn-wvu-blue}

[Student handout for Part 1 observation (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/part-1-observations.pdf){: .btn .btn-wvu-blue}

[Student handout for Part 1 analysis and interpretation (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/part-1-conclusions.pdf){: .btn .btn-wvu-blue}



## Analysis code (optional)

A Jupyter notebook is available for classes that want a numerical fit. It performs a sine fit and plots the result:

* [Read the galactic velocity curve fit notebook]({{ '/notebooks/velocity-curve/' | relative_url }}){: .btn .btn-wvu-blue}

Students replace the sample data in `quadrants_ii_iii_velocity_vs_longitude.csv` with
their own measurements and re-run. The fitted amplitude and phase give a
quantitative handle on the rotation the students deduced qualitatively above.


## Part 2: Galactic quadrant I observation

**Objective:** In this activity, the students collect spectra of the Milky Way along the galactic plane in quadrant I. Students determine the speeds represented by the spectra's most red-shifted features. They then use the tangent method to calculate galactic velocity at different distances from the galactic center.

[Teacher notes for Part 2 (view PDF)]({{ site.baseurl }}/assets/lessons/velocity-curve/part-2-teacher-notes.pdf){: .btn .btn-wvu-blue}

[Student handout for Part 2 observation (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/part-2-observations.pdf){: .btn .btn-wvu-blue}

[Student handout for Part 2 analysis and interpretation (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/part-2-conclusions.pdf){: .btn .btn-wvu-blue}



## Example handouts from an earlier run

One class used these worksheets for Part 1 in 2018. They illustrate **how a teacher structured the observation**. Adapt them before using them with your class.

The observing sheet now has blank fields for your class's dates and schedule.
Students find their own azimuth and altitude in Stellarium and complete the table themselves.
The conclusions sheet retains example data from the original class.
The Part 1 and Part 2 handouts above are the current lesson versions.

* [Galactic plane observation 1, 2018 (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/galactic-plane-observation-1-2018.pdf){: .btn .btn-wvu-blue}. The observing sheet. Its spreadsheet analysis section is useful whatever dates you observe on.
* [Galactic plane observation 1: Conclusions, 2018 (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/galactic-plane-observation-1-conclusions-2018.pdf){: .btn .btn-wvu-blue}. Class results for quadrants II and III, including uncertainty estimates and conclusion questions.


## All velocity curve handouts in one place

An earlier Part 2 worksheet from 2019 is also available:
[View PDF: 2019 Part 2 worksheet]({{ '/assets/worksheets/velocity-curve/galactic-plane-observation-2-2019.pdf' | relative_url }}).
It includes teacher notes and an observation plan. Adapt its class-specific details before use.

   * [Galactic plane quadrants II and III observations: Teacher notes (view PDF)]({{ site.baseurl }}/assets/lessons/velocity-curve/part-1-teacher-notes.pdf)

   * [Galactic plane quadrants II and III observations (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/part-1-observations.pdf)

   * [Galactic plane quadrants II and III observations: Conclusions (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/part-1-conclusions.pdf)

   * [Galactic plane quadrant I observations: Teacher notes (view PDF)]({{ site.baseurl }}/assets/lessons/velocity-curve/part-2-teacher-notes.pdf)

   * [Galactic plane quadrant I observations (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/part-2-observations.pdf)

   * [Galactic plane quadrant I observations: The tangent method (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/tangent-method.pdf)

   * [Galactic plane quadrant I observations: Analysis and conclusions (view PDF)]({{ site.baseurl }}/assets/worksheets/velocity-curve/part-2-conclusions.pdf)
