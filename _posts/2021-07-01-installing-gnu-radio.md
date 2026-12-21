---
permalink: /GNURadio_Installation
layout: post
date:  2021-07-01
title: Installing GNU Radio
summary:  Details for installing GNU Radio
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Software Setup']
order: 6
keywords: ["Ubuntu", "Linux"]
meta_description: "Install GNU Radio for a DSPIRA horn telescope. Follow the software setup steps and prepare your computer to run radio astronomy flowgraphs."
equipment: "An Ubuntu computer with internet access and permission to install software."
preparation: "Review software compatibility first. Install GNU Radio before building the DSPIRA processing blocks."
---

To install GNU Radio, complete the following:

   1. Open a terminal window.

   2. Type and enter `sudo apt update`
   
   3. Type and enter `sudo apt upgrade`
      
   4. Type and enter

      `sudo apt install gnuradio gr-osmosdr airspy python3-h5py python3-ephem git cmake liborc-0.4-dev -y`.

      You may need to respond 'Y' to a few prompts before installation is complete.

