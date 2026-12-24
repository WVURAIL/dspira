---
layout: post
date:   2020-08-14
title: "Digital signal processing using GNU Radio: Introductory lab"
summary: Build your first GNU Radio flowgraph and explore signals, sampling, and sound.
usemathjax: true
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Digital signal processing']
order: 3
keywords: ["Python", "flowgraph", "sampling", "sine wave", "sound"]
redirect_from: [/dsplab-intro/, /labs/01/, /labs/01_1/]
meta_description: "Get started with GNU Radio flowgraphs. Build signal generators and explore sampling, sound, histograms, and Python in this DSPIRA lab."
needs: "GNU Radio"
equipment: "A computer with GNU Radio and audio output. The GQRX radio section additionally requires a receiver, antenna, and drivers."
no_telescope: "Connect a signal generator to an audio output in GNU Radio. Skip the GQRX receiver section."
preparation: "Try the signal-generator exercises first. Classes without a receiver can skip GQRX and continue with simulated signals."
---

## 1. Introduction to GNU Radio and signals

This page guides you through our primary tool, GNU Radio. GNU Radio is a popular and robust software-defined radio package. It is open source and fairly easy to use. All "coding" is done with flowgraphs made of connected digital signal processing (DSP) blocks. The package includes commonly used blocks. You can also program your own. 


<!-- TOC -->

- [1. Introduction to GNU Radio and signals](#1-introduction-to-gnu-radio-and-signals)
  - [1.1. Installing GNU Radio](#11-installing-gnu-radio)
  - [1.2. GQRX: It's cool](#12-gqrx-its-cool)
    - [1.2.1. Getting started with GNU Radio](#121-getting-started-with-gnu-radio)
  - [1.3. Let's get familiar](#13-lets-get-familiar)
    - [1.3.1. A cosine waveform generator](#131-a-cosine-waveform-generator)
    - [1.3.2. A cosine waveform generator with variable frequency and sound](#132-a-cosine-waveform-generator-with-variable-frequency-and-sound)
    - [1.3.3. A general waveform generator](#133-a-general-waveform-generator)
  - [1.4. GNU Radio and Python](#14-gnu-radio-and-python)
    - [1.4.1. Arbitrary function generation](#141-arbitrary-function-generation)
  - [1.5. Note on the frequency display](#15-note-on-the-frequency-display)
  - [1.6. Exercises](#16-exercises)
  - [1.7. Random discrete signals](#17-random-discrete-signals)
  - [1.8. Sampling](#18-sampling)
  - [1.9. Histograms](#19-histograms)
  - [1.10. GNU Radio Companion example](#110-gnu-radio-companion-example)
  - [1.11. Make your own Gaussian noise block](#111-make-your-own-gaussian-noise-block)

<!-- /TOC -->

## 1.1. Installing GNU Radio

[Install GNU Radio]({{ site.baseurl }}/installing-gnu-radio/) on Ubuntu Linux. You do not need gr-radio_astro for this lab.

No Ubuntu? You can [add it to a Windows computer]({{ site.baseurl }}/installing-ubuntu/) or [start it from a USB drive]({{ site.baseurl }}/ubuntu-spectrometer-bootable-usb/).
DSPIRA has not been able to run GNU Radio on a Mac. [GNU Radio's own installation page](https://wiki.gnuradio.org/index.php/InstallingGR) covers macOS and Windows.


[↑ Back to top](#)

<div id="12-gqrx---its-cool"></div>

## 1.2. GQRX: It's cool

[GQRX](https://www.gqrx.dk) is an application written using GNU Radio. It acquires data from the dongle and has preset options for working with the signals. It can even store raw data for custom decoding. Install it with:

```bash
sudo apt install gqrx-sdr
```

Plug the dongle into USB. Check that the computer detects it by typing ``airspy_info``. If the software is installed correctly, it returns information about the dongle and no errors. Then type in the terminal:

``
gqrx
``

It will open a window that looks like this. 

![gqrx]({{ site.baseurl }}/images/dsp-intro/gqrx-window.png)

 On first use, the hardware or IO settings window should open automatically. It should also detect the dongle.  If not, choose ``AirSpy AIRSPY`` from the drop-down menu.
You can also open the window by clicking on the "circuit board" icon next to the play triangle. The I/O device settings should look like this:

![io]({{ site.baseurl }}/images/dsp-intro/gqrx-device-settings.png)

Once it is all in order, click play. The window should show the spectrum like this:

![spect out]({{ site.baseurl }}/images/dsp-intro/gqrx-spectrum.png)

Hit play. Change the frequency to 100 MHz. Notice the bright bands on the waterfall and the peaks. These are local FM stations.

![io]({{ site.baseurl }}/images/dsp-intro/gqrx-audio-settings.png)

The sample rate is very high, which is a feature of this hardware. Click the "circuit board" button again and change the input rate to 2500000. In the receiver options at right, set ``Mode`` to ``WFM`` (wideband FM). You can now listen to broadcast radio on your computer.

![io]({{ site.baseurl }}/images/dsp-intro/gqrx-receiver-settings.png)

We can use this application to receive and even decode all kinds of signals from 24 to 1800 MHz. Check out [Section 2.4]({{ site.baseurl }}/dsp-lab-software-defined-radio/#24-fun-sdrgnu-radio-things).

[↑ Back to top](#)


### 1.2.1. Getting started with GNU Radio

As mentioned earlier, *GQRX* has GNU Radio as its engine. We can start developing using this tool right away by typing ``gnuradio-companion`` in the terminal:

![start gnuradio-companion]({{ site.baseurl }}/images/dsp-intro/launch-gnu-radio.png)

This opens GNU Radio Companion (GRC):

![GNU Radio gui]({{ site.baseurl }}/images/dsp-intro/gnu-radio-workspace.png)

The “Options” block at the upper left controls general flowgraph settings. These include title, author, graphical interface, result displays, and canvas size. Right-click the block and choose Properties, or double-click it. This opens its configurable parameters. The “Variable” block below Options defines values used throughout the flowgraph. An example is the sample rate, \\(F_s = 32000 Hz\\) 

![top_block]({{ site.baseurl }}/images/dsp-intro/top-block-settings.png) ![variable block]({{ site.baseurl }}/images/dsp-intro/variable-block.png)

Every GRC window has these two very basic blocks. The white space is called the GRC canvas.

[↑ Back to top](#)

## 1.3. Let's get familiar

On the right side of the window is a list of the block categories that are available. Click on a triangle next to a category to see what blocks are available in that category. We will look for the waveform generator category to look for the signal source block. Alternatively, we can click on the magnifying/looking glass to the top right and search for the block we need. We will add the ``signal source`` block to the canvas by double-clicking on it.

![adding signal source]({{ site.baseurl }}/images/dsp-intro/add-signal-source.png)

To move a block, hold the left mouse button over it and drag it to the desired location. You can also rotate blocks by right-clicking on them and then clicking either “Rotate Counterclockwise” or “Rotate Clockwise”. Blocks can also be temporarily disabled by clicking on “Disable”, which is useful for debugging and what-if questions. The rearranged blocks with the options for the “Signal Source” visible are shown next.

----
**Aside**

The “Signal Source” block has a gray port on the left and a blue port on the right. Port colors identify the data type generated by an output or accepted by an input. The most common data types that we will use are:

- Blue for complex-valued 32-bit floating point data samples (32 bits for each, real and imaginary part).
- Orange for real-valued 32-bit floating point data samples
- Blue-Green for real-valued 32-bit (long) integer data samples
- Yellow for real-valued 16-bit (short) integer data samples
- Magenta for real-valued 8-bit (byte) integer data samples

![datatypes]({{ site.baseurl }}/images/dsp-intro/data-types.png)

GNU Radio processes large datasets in real time using streams. This differs from array-processing environments (like Matlab). Each signal-processing block has its own scheduler and execution thread. It runs as quickly as CPU capacity, data flow, and buffer space permit. A hardware source or sink can set the overall rate. Examples include 44100 samples/sec for audio and 10 Msamples/sec for an SDR interface. Software-only sources and sinks need a software timing constraint. Without one, a signal generator feeding a display could exceed the intended sampling rate. A special “Throttle” block that we will frequently encounter is used for this purpose. The figure below shows a “Throttle” block connected to the output of the “Signal Source” that we placed earlier. Click an output port, then the destination input port. This wires the two blocks together. The connected ports must have matching data types (i.e., the same color). If they are of different types, then the arrow of the connection will be red instead of black. The red “Throttle” label indicates a problem with that block in the flowgraph. Possible problems include missing parameters, undefined values, or missing port connections, as shown above. Fix any red arrows or labels before running the flowgraph.

![throttle blocking]({{ site.baseurl }}/images/dsp-intro/throttle-block.png)

----
[↑ Back to top](#)

### 1.3.1. A cosine waveform generator

First, generate a real cosine signal at 1000 Hz, the “Signal Source” default. Display it in both time and frequency domains. We start from a flowgraph which consists of a “Signal Source” connected to a “Throttle”. Double-click Signal Source to open its Properties. Under “Output Type”, change “Complex” to “Float”, as shown below. This makes the output real-valued. Then choose “QT” under “Instrumentation” (or just simply search for “QT GUI Sink”) and double-click on “QT GUI Sink”. This block displays the input waveform in both time and frequency domains. Change the data “Type” from “Complex” to “Float” and connect the input to the output of the “Throttle” block. Save the flowgraph, e.g., as ex01_1.grc.

![Example 1 Flowgraph]({{ site.baseurl }}/images/dsp-intro/example-1-flowgraph.png)

Run the flowgraph using the green triangle above the canvas or “Run” in the menu bar. You can choose between the “Frequency Display” and the “Time Domain Display” tabs as shown below. Drag the cursor to zoom into a rectangle. Increase the FFT size to 4096 or 8192. Try windows such as “rectangular” and “Kaiser”. Observe the changes, especially in the Frequency Display. The Frequency Display shows power spectral density (PSD). This is proportional to the squared magnitude of the Fourier transform.

![Example 1 Output Frequency]({{ site.baseurl }}/images/dsp-intro/example-1-frequency-display.png) ![Example 1 Output Frequency]({{ site.baseurl }}/images/dsp-intro/example-1-time-display.png)

### 1.3.2. A cosine waveform generator with variable frequency and sound

We can start from the ``ex01_1.grc`` flowgraph from our first exercise. Under “GUI Widgets” and “QT” select “QT GUI Range”. Double-click on the block so that you get to see its Properties. Change the “ID” from ``variable_qtgui_range_0`` to ``f0``. For the “Default Value” enter ``1000``. For the “Start” and the “Stop” values enter ``-2000`` and ``2000``, respectively. Next we double-click on the “Signal Source” block and change the “Frequency” entry from ``1000`` to ``f0``. The windows look like this:

![signal source default freq]({{ site.baseurl }}/images/dsp-intro/signal-frequency.png)

![QT Range properties]({{ site.baseurl }}/images/dsp-intro/range-settings.png)

To add a sound output, select “Audio” and then double-click on “Audio Sink”. Connect the “Audio Sink” input to the “Throttle” output. Keep the default “Sample Rate” of ``samp_rate (32000 samples/sec)``.

![Audio sink]({{ site.baseurl }}/images/dsp-intro/audio-sink.png)

Save the flowgraph, e.g., as ``ex01_2.grc``. Run the flowgraph to adjust “Signal Source” frequency with a slider from ``-2000 to +2000 Hz``. You will hear the corresponding sound. Choose either the “Frequency” or “Time Domain” graph.

![GUI out ex01_2]({{ site.baseurl }}/images/dsp-intro/example-2-display.png)

Difference between \\(+ve\ \&\ -ve\\) frequencies?

[↑ Back to top](#)

### 1.3.3. A general waveform generator

This subsection extends the previous exercise with more GNU Radio Companion features.  Begin with the ``ex01_2.grc`` flowgraph and remove the “Audio Sink” and the “QT GUI Sink”. Save this new flowgraph as ``ex01_3.grc``.

![GUI start ex01_3]({{ site.baseurl }}/images/dsp-intro/example-3-flowgraph.png)

Build a generator for real “Cosine”, “Rectangular”, and “Triangular” waveforms. Make the frequency and DC offset adjustable.  To this end we need “QT GUI Range” blocks and a “QT GUI Chooser (from “GUI Widgets” and “QT”). Find “QT GUI Time Sink” and “QT GUI Frequency Sink” under “Instrumentation” and “QT”. Connect both to the “Throttle” output. Change the input type of the Sink blocks from “Complex” to “Float”. The flowgraph should look like this:

![GUI start ex01_3]({{ site.baseurl }}/images/dsp-intro/example-3-display.png)

Double-click the second “QT GUI Range” to adjust waveform offset. Change its “Properties” as shown below:

![Offset]({{ site.baseurl }}/images/dsp-intro/signal-offset.png)

Next, double-click on the “QT GUI Chooser” that will be used to select different waveforms. The integer codes are 102 for “Cosine” and 103 for “Square”. Use 104 for “Triangle” and 105 for “Sawtooth”.

![Waveform chooser]({{ site.baseurl }}/images/dsp-intro/waveform-chooser.png)

Finally, double-click on the “Signal Source” block and modify the “Properties” to look as follows.

![Waveform properties]({{ site.baseurl }}/images/dsp-intro/waveform-settings.png)

Double-click each sink and change its autoscale property to "Yes". Click the green triangle above the flowgraph or click on “Run” and “Execute” in the GRC menu bar. The output is as below:

![Output 1]({{ site.baseurl }}/images/dsp-intro/waveform-display.png)

Set grid positions in each block's “GUI Hint” field. These positions arrange sliders, choosers, and time or frequency sinks in the interface. A grid positioning argument is a list of four integers of the form

```
row, column, row span, column span
```

If the “GUI Hint” entry is left blank, then the graphical elements are stacked vertically on top of each other. Otherwise, they are placed in the specified ``row``  and the specified ``column``, spanning ``row span`` rows and ``col span`` columns. Note that ``rowspan >= 1`` and ``colspan >= 1`` are required.

|  (0,0) |  (0,1) 	|   (0,2)	|   (0,3)	|   
|---	|---	|---	|---	|---	|
|  (1,0)	|   (1,1)	|   (1,2)	|   (1,3)	|   	
|  (2,0)	|   (2,1)	|   (2,2)	|   (2,3)	|   	


Rearrange the signal generator with the following GUI hints:

|Offset Slider (0,0,1,1)    | Waveform Selector (0,1,2,1) | 
|---	|---	|
|Frequency Slider (1,0,1,1) | 				"		  | 
|Time Display (2,0,1,1)		  | Frequency Display (2,1,1,1)|

The following dialog boxes show the updated GUI hints:

![GUI Hints]({{ site.baseurl }}/images/dsp-intro/gui-layout-hint-1.png)
![GUI Hints]({{ site.baseurl }}/images/dsp-intro/gui-layout-hint-2.png)
![GUI Hints]({{ site.baseurl }}/images/dsp-intro/gui-layout-hint-3.png)
![GUI Hints]({{ site.baseurl }}/images/dsp-intro/gui-layout-hint-4.png)
![GUI Hints]({{ site.baseurl }}/images/dsp-intro/gui-layout-hint-5.png)

This gives the following output:

![Output 1_rearranged]({{ site.baseurl }}/images/dsp-intro/rearranged-display.png)

[↑ Back to top](#)

## 1.4. GNU Radio and Python

GNU Radio Companion generates Python flowgraphs. Processing blocks use C++ or Python. You can also write your own blocks. For details, read the [GNU Radio Python guided tutorial](https://wiki.gnuradio.org/index.php/Guided_Tutorial_GNU_Radio_in_Python).


### 1.4.1. Arbitrary function generation

GNU Radio generates Python and uses it internally. We can therefore use Python's standard library and our own scripts for experiments. We shall look into making an arbitrary waveform. This is useful for testing systems designed in GNU Radio.

Use an "import" block to load a Python library. Use a "vector source" block to supply an arbitrary function. Start with a flowgraph like ``ex01_3.grc``. Replace "signal source" with "vector source" and add an "import block". Ignore the GUI elements for this exercise. We should have a flowgraph that looks like this:

![vector source]({{ site.baseurl }}/images/dsp-intro/vector-source.png)

We shall import a standard library called ``numpy``. It lets us make and work with matrices and vectors easily. Double-click the import block and fill out the import field as below:

![numpy]({{ site.baseurl }}/images/dsp-intro/numpy-import.png)

Create a rectangular pulse with adjustable width `tau` from 0 to 0.01 seconds (10 ms). Set that range using the "QT GUI Range" block.

Generate the pulse with this Python expression:

```python
np.hstack((np.ones(int(tau*samp_rate)), np.zeros(int(samp_rate) - int(tau*samp_rate))))
```

Before placing the blocks, consider a "Tag Object" block [^stream]. It helps synchronize the sinks using a *stream tag* from the vector source. This lets us observe the generated pulse. Set the Vector Source "Repeat" field to "Yes" to repeat the pulse of width tau. Note the "Tag" field in the block properties shown below.

[^stream]: For a technical explanation of the block see [stream tags](https://wiki.gnuradio.org/index.php/Stream_Tags)

![tau]({{ site.baseurl }}/images/dsp-intro/tau-variable.png)
![tag]({{ site.baseurl }}/images/dsp-intro/tag-settings.png)
![vector]({{ site.baseurl }}/images/dsp-intro/vector-settings.png)

Set each sink's trigger mode to "tag" and its "Tag Key" to ``t0``. Set the time sink's "Number of Points" to "samp_rate". For the frequency sink, use `8192`. Its FFT size must be a power of two. This is to properly visualize the signal and its frequency components.

![timetrigger]({{ site.baseurl }}/images/dsp-intro/time-trigger.png)
![freqtrigger]({{ site.baseurl }}/images/dsp-intro/frequency-trigger.png)

The flowgraph and output should then look like this:

![ex01_4]({{ site.baseurl }}/images/dsp-intro/example-4-flowgraph.png)
![ex01_4_output]({{ site.baseurl }}/images/dsp-intro/example-4-display.png)

[↑ Back to top](#)

## 1.5. Note on the frequency display

This particular display may not seem intuitive the first time you see it. It basically shows, as the name suggests, the 'frequency' components of the signal. This means the peaks in the graph represent the frequencies of the periodic signals that make up that particular signal. This is the basis of a very important concept called Fourier analysis. [Lab 3]({{ site.baseurl }}/dsp-lab-fourier-series/) and [Lab 5]({{ site.baseurl }}/dsp-lab-radio-astronomy/) cover it in detail.


## 1.6. Exercises

1. *Delaying Signals:* Add a "delay" block after the signal source. Control it with a "GUI Range" slider spanning 0 to 2000.  See how the signal changes in a time sink. **NOTE: The delay value indicates the delay in units of number of time samples. Each time sample is** $$ \frac{1}{\verb+samp_rate+} \rm{s} $$

2. GNU Radio has a host of "Math Operators" for combining signals:

![ex01_4_output]({{ site.baseurl }}/images/dsp-intro/example-4-updated-display.png)
 	
> Use multiple signal generators from section [1.3.3](#133-a-general-waveform-generator) to add and subtract and multiply to form new waveforms.


## 1.7. Random discrete signals

Think of a random signal as drawing numbered chips from a hat. An equation describes the relative abundance of each value: the 'distribution'.  One of the simplest is a uniform random signal, where each value has an equal number of chips.  

In GNU Radio we can create these signals with a 'Random Uniform Source' block.<!-- TOC -->

A very common distribution in nature is the Gaussian distribution.  

## 1.8. Sampling

Sampling resembles drawing chips from the hat. Quantization rounds each chip's value to the nearest integer. An analog-to-digital converter (ADC) measures a signal every clock cycle. It records the nearest available digital value.

## 1.9. Histograms

A histogram counts signal values within chosen intervals.  Plotting the histogram is a way of trying to measure the distribution of an incoming random signal.  

## 1.10. GNU Radio Companion example

Create the shown GNU Radio flowgraph.  
![sampling]({{ site.baseurl }}/images/dsp-intro/sampling.png)

Use a random source between -10 and 10.  The random source produces discrete integers. Add an Int to Float block with a 'scale' value to multiply each incoming sample.  

Run the flowgraph, with the scale factor at 1.  What does the time plot look like?  What does the histogram look like?  Now play with the scale factor.  Can the histogram have large gaps? Can you make the histogram look continuous?  What intuition do you gain from this about sampling a 'random' signal?  

Now also try different distribution sources.  Use the "Noise Source" block and set it to a Gaussian distribution.  What does the time stream look like?  What about the histogram?

Now again use a cosine input signal as you've used in a previous exercise.  What does the time series look like?  The histogram?  A cosine signal is not very random.  What if each cosine sample occurred at a random time (equivalently, passing a uniform random signal through a cosine function)?  Would the histogram look any different?  The resulting signal is random, with the form $$\frac{A}{\sqrt{1-y^2}}$$. It should agree with your histogram.  

## 1.11. Make your own Gaussian noise block

You are now ready to try to make your own Gaussian noise block out of other blocks.  

Create a new flowgraph in GRC.
Start with just a GLFSR Source block.  This is a 'linear feedback shift register'  block, which is a very simple way to create 'pseudorandom' noise.  Read about [linear-feedback shift registers](https://en.wikipedia.org/wiki/Linear-feedback_shift_register) for more details.  Set the type to float, the degree (how many elements in the shift register) to 32, repeat yes.  Change the seed to any number.  Leave the mask at zero to select GNU Radio's default polynomial. The sequence repeats after its finite period.  Try using other numbers to compare, 1075838979 is a nice choice for random looking data.  Use a histogram sink and a gui sink to look at the output.  The output is only -1 or 1. It remains unpredictable without the initial seed and elapsed cycle count.

 Add a number of these sources together:
 ![gaussian]({{ site.baseurl }}/images/dsp-intro/lfsr-noise.png)

 What does the output look like now?  This is one of the simple ways of going from a 'flat' random number to Gaussian white noise.


[↑ Back to top](#) · [Next lab]({{ site.baseurl }}/dsp-lab-software-defined-radio/)

----

Extra materials:

- [A guided tutorial by GNU Radio](https://wiki.gnuradio.org/index.php/Guided_Tutorial_GRC)
- This tutorial was adapted from Peter Mathys's ECEN 4652 Communication Laboratory at the University of Colorado Boulder. The original lab website is no longer available.
