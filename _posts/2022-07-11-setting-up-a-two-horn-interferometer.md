---
permalink: /SettingUp2HornInterferometer
layout: post
date:  2022-07-11
title: Setting up a two-horn interferometer
summary: How to set up two horns for interferometry.
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Observing']
order: 8
keywords: ["interferometer", "GNU Radio"]
meta_description: "Set up two horn telescopes with a LimeSDR. Follow the equipment checklist, cable connections, alignment steps, and data recording procedure."
needs: "Two horn telescopes"
equipment: "Two horn telescopes, amplifiers, stands, cables, a two-channel LimeSDR, and a computer with the interferometer software."
preparation: "Use this as an optional extension after single-horn setup. Review the wiring, alignment, and software compatibility before connecting both horns."
optional: true
---

## Procedure for setting up a two-horn interferometer {#procedure-for-setting-up-a-2-horn-interferometer}

Set up and run a two-horn interferometer with a Lime SDR and GNU Radio. Both programs use blocks from gr-rail, so [install it]({{ '/install-software/' | relative_url }}) first. The GNU Radio spectrometer programs write time-stamped data files once every integration time. The adding spectrometer is [Adding interferometer (download GRC)](https://raw.githubusercontent.com/WVURAIL/gr-radio_astro/gr-rail/examples/dspira/interferometry/limesdr-adding.grc){: download="" data-download=""}. Its data includes spectra for horns A and B, plus power spectra from their summed signals. The multiplying spectrometer is [Multiplying interferometer (download GRC)](https://raw.githubusercontent.com/WVURAIL/gr-radio_astro/gr-rail/examples/dspira/interferometry/limesdr-multiplying.grc){: download="" data-download=""}. Its data includes spectra for horns A and B, plus interference magnitude and phase.

1. List of equipment
  
   - 2 horn telescopes, each consisting of:

     - horn and can antennas
     - cradle
     - stand
     - bolts for cradle axle
     - clamps - recommended to secure the cradle position after the horn is aligned
   - Electronics

     - computer with the GNU Radio spectrometer program on it:
       - adding spectrometer program:  [Adding interferometer (download GRC)](https://raw.githubusercontent.com/WVURAIL/gr-radio_astro/gr-rail/examples/dspira/interferometry/limesdr-adding.grc){: download="" data-download=""}
       - multiplying spectrometer program: [Multiplying interferometer (download GRC)](https://raw.githubusercontent.com/WVURAIL/gr-radio_astro/gr-rail/examples/dspira/interferometry/limesdr-multiplying.grc){: download="" data-download=""}
     - Lime SDR with USB cable to connect to a computer – This SDR can digitize 2 channels.
     - 2 bias tees for powering the LNAs; the Lime does not provide power to the LNAs.
     - 5 V transformer to power the bias tees
     - 2 SMA cables to connect the Lime Rx outputs to the "RF" inputs of the bias tees
     - 2 long SMA cables to connect the "RF+dc" outputs of the bias tees to the LNAs
     - 2 LNAs

   - Accessories for setting up

     - duct tape - recommended for taping the devices and cables in place
     - inclinometer - recommended for setting the telescope angle
     - E-W (N-S) line - critical!
       - best method: determined, prior to a run, from the shadow of a vertical pole or string when the Sun transits
       - or determine using an accurate compass
     - Large protractor to help orient the telescopes
     - pliers for tightening the horn rotation axis
     - string - can be useful for aiding the alignment of the horns relative to each other
     - tape measure
     - tent in case of rain

2. Schematic diagram and photo of the electrical connections

   ![electrical connection schematic]({{ site.baseurl }}/images/interferometry/electrical-schematic.png)

   ![electrical connection photo]({{ site.baseurl }}/images/interferometry/electrical-connections.png)
      
      
3. Setting up the horns

   - Assemble 2 horns as would be done for a single horn observation.
   - For an east-west baseline, align the horns in parallel toward the same sky position (e.g. the transiting Sun). 
   - Here are some tips:
     - Sometime before doing interferometry, establish the N-S direction marking the shadow of a vertical pole when the Sun transits. [This video]({{ site.baseurl }}/Telescope_Setup#find-north-and-south) shows the method.
     - For an east-west baseline, use a large compass or square. Mark the east-west direction perpendicular to north-south. A tape measure or string can be useful for doing this.
   
4. Setting up the electrical connections (refer to the photo above)

   - The cable connected to RX1 on the Lime SDR collects data from horn A. RX2 collects data from horn B.
   - Plug in the 5 V DC transformer that powers the bias tees. Check that the power strip is on.
   - The "RF"  terminal of each bias tee is connected to the respective RX1 and RX2 on the Lime.
   - The "RF + dc" terminal of each bias tee is connected to the respective LNA.

5. <b>Computer power:</b> Be sure the computer power settings are such that it does not go to sleep. For longer runs, keep the computer plugged in.
   
         
6. <b>For adding interferometry:</b>

   - Run the spectrometer program limesdr-adding.grc

   - Plug the Lime SDR into a USB port.

   - On the computer set up the file directories for data collection:

     - Create a folder appropriately titled for the data collection, e.g. "Sun_scan_July21". Be sure any folders and filenames have no spaces in them.

     - Run GNU Radio: $ gnuradio-companion

     - Open the Variable boxes described below in limesdr-adding.grc. They are at the upper left of the GNU Radio canvas:

       - Open the "prefix_hornA" Variable block (double-click it). For "Value", enter the quoted path to the folder for horn A spectra. In this example, it is "hornA_july21". That folder is inside "sun_july21", which is inside "interferometer_data". This will be written in the prefix-hornA Variable box as: "/home/john/dspira_2021/interferometer_data/sun_july21/hornA_july21/"

       - Set up similar file pathnames in the Variable blocks "prefix_hornB" and "prefix_adding".

       - Be sure these sub-folders on the computer have been created.

   - If all is good, you are ready to go. Delete the test files in each folder (not required but recommended).

   - Start the program. Select "Long Integration" and "Writing to File". If all is good, the graphs should show signals being collected.

7. <b>For multiplying interferometry:</b>

   - Run the spectrometer program limesdr-multiplying.grc

   - Plug the Lime SDR into a USB port.

   - On the computer set up the file directories for data collection:

     - Create a folder appropriately titled for the data collection, e.g. "Sun_scan_July21". Be sure any folders and filenames have no spaces in them.

     - Run GNU Radio: $ gnuradio-companion

     - Open the Variable boxes described below in limesdr-multiplying.grc. They are at the upper left of the GNU Radio canvas:

       - Open the "prefix_mag" Variable block (double-click it). For "Value", enter the quoted path to the folder for interference magnitude. In this example, the data goes into "magnitude_july21". That folder is inside "sun_july21", which is inside "interferometer_data". This will be written in the prefix-mag Variable box as: "/home/john/dspira_2021/interferometer_data/sun_july21/magnitude_july21/"

       - Set up similar file pathnames in the Variable blocks "prefix_phase", "prefix_hornA", and "prefix_hornB". 

       - Be sure these sub-folders on the computer have been created.

   - If all is good, you are ready to go. Delete the test files in each folder (not required but recommended).
        
   - Start the program. Select "Long Integration" and "Writing to File". If all is good, the graphs should show signals being collected.



## Check recording before a long run

Briefly select `Writing to File`, then stop the program and inspect each output folder.
Confirm that new, time-stamped files contain data for the selected spectrometer.
Keep test observations separate from the science run.
Use your browser's Print command if you need a field copy of these instructions.
