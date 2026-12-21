---
permalink: /Install_Ubuntu_spectrometer_onFlashdrive
layout: post
date:   2020-08-07
title: Installing Ubuntu 22.04 with spectrometer_w_cal.grc on a bootable flash drive
summary: Instructions for copying the Ubuntu/spectrometer_w_cal image on a bootable flash drive.
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Software setup']
order: 5
keywords: ["USB", "flash drive", "Linux", "Airspy"]
meta_title: "Install Ubuntu 22.04 and DSPIRA on a USB Drive"
meta_description: "Set up a bootable USB drive with Ubuntu 22.04 and the DSPIRA spectrometer. Follow the image-writing steps to prepare a telescope computer."
equipment: "A USB-bootable computer and image-writing software. The supplied Ubuntu 22.04 image needs 32 GB; Ubuntu 24.04 needs 128 GB."
preparation: "Choose an image and check computer boot support. Back up the selected USB drive before overwriting it."
---

## Image the flash drive {#image-the-flashdrive}

1. First, install *balenaEtcher*. This tool writes images to SD cards, USB drives, and other removable devices across different operating systems. It can be downloaded from <https://www.balena.io/etcher/>.

2. Download the file [ubuntu_radio_astro08_2022_2.zip](https://drive.google.com/file/d/1qAk6Z-XyFaoyRFH1mHWrmuKy9UBirV1s/view?usp=sharing) while in either Windows 10 or 11 or Ubuntu 22.04 or higher. This file will create a self contained persistent Ubuntu 22.04 computer environment.

3. If you wish to create a self contained persistent Ubuntu 24.04 computer environment, then download the file [ubuntu_radio_astro2025.zip](https://drive.google.com/file/d/1MsnEYCMAFJ5n6evtsGp7XBciwVclxbvA/view?usp=sharing)

4. Unzip this file in a folder of your choice.

5. Insert a 32 GB flash drive for Ubuntu 22.04, or a 128 GB drive for Ubuntu 24.04. We recommend a Samsung FIT Plus flash drive.

6. Run *balenaEtcher*. Choose the file *ubuntu_radio_astro08_2022_2.img* or *ubuntu_radio_astro2025.img* as the image and the flash drive as the target.


7. The *Ubuntu with spectrometer_w_cal.grc* image should now be on this bootable flash drive.

## How to run GNU Radio and the spectrometer_w_cal.grc program from the flash drive {#how-to-run-gnu-radio-and-the-spectrometer_w_calgrc-program-from-the-flashdrive}

1. To run GNU Radio and the *spectrometer_w_cal.grc* program, place the bootable flash drive in a USB port. 

2. Start or reboot the computer. While it is starting, hold down the bootable key (F12) to pull up a menu of boot options.

3. Scroll down to the flash drive and hit enter.

4. On the first installation screen, choose **run Ubuntu persistent live** (the choice at the top). IT MAY TAKE A FEW MINUTES FOR THE SYSTEM TO BOOT UP, DEPENDING ON THE FLASHDRIVE USED. BE PATIENT!

5. Open a Terminal by selecting the terminal icon on the left menu bar. 

6. Type and enter `gnuradio-companion` at the prompt. 

7. The *spectrometer_w_cal.grc* program should open. 

8. Before clicking Play at the top of the window, adjust the AIRSpy gains in the OSMOCOM block. The nominal gain values for the AIRSpy are 17 12 10. 

9. NOTE: When the save/write to file buttons are hit, the data files are written to the Spectra folder. Before you run GNU Radio, you will need to create the Spectra folder. Click on the Files icon on the left side of the screen. Create the Spectra folder at this level.

10. NOTE: The system clock time defaults to UTC/London. Change it if needed.

11. Enjoy radio astronomy observations!
