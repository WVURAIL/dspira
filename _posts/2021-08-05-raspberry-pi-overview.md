---
permalink: /RaspberryPi
layout: post
date:  2021-07-01
title: Raspberry Pi
summary: How to set up a Raspberry Pi for radio astronomy.
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Software setup']
order: 10
keywords: ["Ubuntu", "Linux"]
meta_description: "Set up a Raspberry Pi for DSPIRA radio astronomy. Find supported devices, Ubuntu installation steps, remote access tips, and software links."
optional: true
equipment: "A Raspberry Pi, power supply, microSD card, and computer with a card reader. Desktop use also needs display and input devices."
preparation: "Choose an image or manual installation. Check device and image requirements before using this optional historical setup route."
---

Raspberry Pis are inexpensive. Newer models can handle the GNU Radio signal processing needed for radio astronomy. 


  - [Supported Raspberry Pi devices](#supported-raspberry-pi-devices)
  - [Installing Ubuntu image with radio astronomy preinstalled on a Raspberry Pi](#installing-ubuntu-image-with-radio-astronomy-preinstalled-on-a-raspberry-pi)
  - [Setting OS and installing software from scratch](#setting-os-and-installing-software-from-scratch)
    - [Operating system requirement](#operating-system-requirement)
    - [Installing Ubuntu on Raspberry Pi](#installing-ubuntu-on-raspberry-pi)
      - [Prerequisites](#prerequisites)
    - [After installing the OS](#post-os-installation-actions)
      - [Interacting with the Raspberry Pi](#interacting-with-the-raspberry-pi)
      - [Installing DSPIRA software](#installing-dspira-software)


## Supported Raspberry Pi devices

These historical examples use at least 4 GB of RAM. The [Raspberry Pi 400](https://www.raspberrypi.com/products/raspberry-pi-400-unit/) has 4 GB.
Check the selected operating system's requirements. The current DSPIRA release still needs a Raspberry Pi hardware test.
1. Raspberry Pi 4 Model B
2. Raspberry Pi 400


## Installing Ubuntu image with radio astronomy preinstalled on a Raspberry Pi
This image requires a minimum of 16GB of space on the SD card. 
1. Download the image [here](https://drive.google.com/file/d/1KzfgMEwgwTTZUaCeNR5kRgLj9MfMKyAh/view?usp=sharing)
2. Unzip the `.zip` file.
3. Use [Raspberry Pi Imager](https://www.raspberrypi.com/software/) to install this image.
   1. Insert SD card into your card reader on your computer
   2. Open Raspberry Pi imager.
   3. Click `Choose OS`, and choose `Use Custom`. 
   4. Select the correct image file downloaded in step 1 and 2 from your system.
   5. Click `Choose storage` and select your inserted SD card.
   6. Click write. 
   7. More info [here](https://www.raspberrypi.com/documentation/computers/getting-started.html) and a [video](#video-ntaXWS8Lk34)
4. Insert SD card to Raspberry Pi and power it up.
5. The default user name is `pi`, with password `raspberry`. Change the password after first boot. 

<figure class="lesson-video" id="video-ntaXWS8Lk34">
{% include youtube.html title="How to use Raspberry Pi Imager | Install Raspberry Pi OS to your Raspberry Pi (Raspbian)" url="https://www.youtube.com/watch?v=ntaXWS8Lk34" video="ntaXWS8Lk34" %}
</figure>


## Setting up the OS and installing software from scratch {#setting-os-and-installing-software-from-scratch}

Use the sections below to choose an operating system, install Ubuntu, and set up the radio astronomy software.
### Operating system requirement

1. Ubuntu for Raspberry Pi [More about Ubuntu on the Raspberry Pi](https://ubuntu.com/raspberry-pi)

This historical setup guide describes older GNU Radio versions. For the maintained library and classroom applications, use the [software guide]({{ '/software/' | relative_url }}).

### Installing Ubuntu on Raspberry Pi
#### Prerequisites

1. Support Raspberry Pi
2. A microSD card (9GB minimum, 16GB recommended)
3. A computer with a microSD card drive
4. A USB-C power supply suitable for your Raspberry Pi
5. A monitor with an HDMI interface (Optionally for installing Ubuntu Server)
6. A micro HDMI cable (Optionally for installing Ubuntu Server)
7. A USB keyboard and mouse (Optionally for installing Ubuntu Server)

[Instructions from Ubuntu to install the OS on the Raspberry Pi 4](https://ubuntu.com/tutorials/how-to-install-ubuntu-on-your-raspberry-pi#1-overview){:target="_blank"}

_NOTE_: Firstly, for Ubuntu desktop a monitor and mouse and keyboard is required. For command-line access without Ubuntu's desktop interface, install Ubuntu Server. See [instruction for Ubuntu server installation here](https://ubuntu.com/tutorials/how-to-install-ubuntu-on-your-raspberry-pi#1-overview){:target="_blank"}. Secondly, Raspberry Pi is built on an ARM based architecture  any version of Ubuntu will not work. The OS has to specific to the Pi.

### After installing the OS {#post-os-installation-actions}

#### Interacting with the Raspberry Pi

1. Using a monitor and mouse and keyboard like any other desktop.
2. Using SSH:
   1. This method can be used on any machine with ssh server enabled.
   2. Install X server on your computer. [VcXsrv](https://sourceforge.net/projects/vcxsrv/){:target="_blank"} on Windows and [XQuartz](https://www.xquartz.org/){:target="_blank"} for macOS. 
   3. Power up the Raspberry Pi and connect your computer via ethernet cable
   4. First we need to determine the IP address of the Raspberry Pi: [How to determine Raspberry Pi IP address](https://www.raspberrypi.com/documentation/computers/remote-access.html#ip-address){:target="_blank"}
   5. If the determined IP address is `<IP address>` then in the terminal type `ssh -Y pi@<IP address>`
   6. More info on SSH [here](https://www.raspberrypi.com/documentation/computers/remote-access.html#ssh){:target="_blank"}
3. Using PuTTY on Windows: 
   1. [Download PuTTY](https://www.chiark.greenend.org.uk/~sgtatham/putty/){:target="_blank"}.
   2. Add IP address in the hostname field.
4. Using VNC: More info [here](https://www.raspberrypi.com/documentation/computers/remote-access.html#vnc){:target="_blank"}

    

#### Installing DSPIRA software

[Installing DSPIRA software]({{ site.baseurl }}/install-software/){: .btn .btn-wvu-blue target="_blank"}

Notes: run `volk_profile` after installing everything to make sure GNU Radio is optimized to work on your device.

.
