---
layout: catpag
category: Software setup
lead: Ubuntu, GNU Radio and gr-rail, on a laptop, a flash drive or a Raspberry Pi.
meta_description: "Set up a computer for DSPIRA radio astronomy. Install Ubuntu, GNU Radio, receiver drivers, and telescope software using the lesson sequence."
---

**Software needed for the horn telescope**

* The horn telescope uses a software-defined radio (SDR) to collect and process radio signals.

* An SDR device (dongle) is needed for this system. See the [SDR options page]({{ site.baseurl }}/SDR).

* A computer receives the SDR data. A *spectrometer* program processes it at the telescope's back end.

* The spectrometer program called *calibrated-spectrometer.grc* runs on the free, open-source software *GNU Radio* on the *Ubuntu* operating system. The *Installation of Ubuntu and SDR software on a Windows-based computer* instructions cover the required software. They explain obtaining *Ubuntu*, *GNU Radio*, and *gr-rail*, which has the spectrometer program.

* Instructions on how to use the *calibrated-spectrometer.grc* program can be found [here]({{ site.baseurl }}/HornOperation_runningSpectrometer){:target="_blank"}.

* Another option is to build a simple spectrometer program in *GNU Radio*. Instructions for doing this are provided below under *Build a simple spectrometer in GNU Radio*. These instructions teach *GNU Radio*, then introduce digital signal processing (DSP). The DSP lessons explain processes used in the spectrometer. Then steps on how to build a simple spectrometer in *GNU Radio* are provided.

**New to *Ubuntu* or the *command line interface*?**
You may wish to read the following intro to the Ubuntu environment. [**What is Ubuntu?** (view PDF)]({{ site.baseurl }}/assets/lessons/software-setup/understanding-ubuntu.pdf) before you start downloading and setting up software.

**Get the software**

* [**Installation on a bootable flash drive**]({{ site.baseurl }}/Install_Ubuntu_spectrometer_onFlashdrive). This is DSPIRA's preferred way to obtain the software needed for the horn telescope.  A 32 GB flash drive lets users run the software on Windows-based computers without dedicating a PC to it. The bootable flash drive holds all required software: Ubuntu, *GNU Radio*, and the spectrometer program under its older name, *spectrometer_w_cal.grc*.

* [**Installation of Ubuntu and SDR software on a Windows-based computer**]({{ site.baseurl }}/BuildingHorn_SoftwareInfo). Covers installing Ubuntu, *GNU Radio*, and *gr-rail*, with *calibrated-spectrometer.grc*.  **Apple computers:** DSPIRA has not successfully run GNU Radio on Apple computers. We therefore provide no Apple support material here.

**Build a simple spectrometer in *GNU Radio***

* [**Simple spectrometer**]({{ site.baseurl }}/Simple_Spectrometer). Introduces *GNU Radio*, basic DSP lessons, and steps for building a spectrometer in *GNU Radio*.
