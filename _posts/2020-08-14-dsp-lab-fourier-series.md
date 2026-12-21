---
layout: post
usemathjax: true
date:   2020-08-14
title: "Digital Signal Processing using GNU Radio - Fourier Analysis"
summary: Build signals from sine waves and explore their Fourier transforms.
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Digital Signal Processing']
order: 5
keywords: ["FFT", "sine wave", "square wave"]
permalink: /dsplab-fourier1/
meta_description: "Explore Fourier series and transforms in GNU Radio. Build periodic waveforms and use transform pairs to connect time and frequency views."
equipment: "A computer with GNU Radio for the waveform and transform exercises. No radio receiver is needed."
no_telescope: "Generate a square wave in GNU Radio and identify the harmonics in its spectrum."
preparation: "Review the introductory signal-generator exercises, sine waves, and frequency displays before combining harmonics."
---

[Try the Fourier explorer]({{ '/fourier/' | relative_url }}) to compare two tones and their spectrum before opening GNU Radio.

## 1. Fourier Analysis

Fourier Analysis is a very powerful tool that comes into play when we discuss periodic signals. Colloquially, a periodic signal repeats.  

<!-- TOC -->

- [1. Fourier Analysis](#1-fourier-analysis)
    - [3.1. Introduction](#31-introduction)
    - [3.2. Fourier Series](#32-fourier-series)
        - [3.2.1. A Square Wave](#321-a-square-wave)
        - [3.2.2. A Triangle Wave](#322-a-triangle-wave)
        - [3.2.3. A Sawtooth wave.](#323-a-sawtooth-wave)
    - [3.3. Fourier Series and Fourier Transforms](#33-fourier-series-and-fourier-transforms)
        - [3.3.1. Fourier Transform](#331-fourier-transform)
        - [3.3.2. Example](#332-example)
    - [3.4. Fourier Transform Pairs](#34-fourier-transform-pairs)

<!-- /TOC -->

## 3.1. Introduction

Mathematically a signal $$x(t)$$ is periodic if there exists a positive constant $$T$$ such that:

$$
x(t) = x(t + T)
$$

for all values of $$t$$. The smallest value of $$T$$ for which this is true is called the fundamental period and is denoted $$T_o$$. The corresponding *fundamental frequency* is $$f_o = \frac{1}{T_o}$$. If $$T_o$$ is in seconds, then $$f_o$$ is in Hertz (Hz). The fundamental angular frequency is $$\omega_o = 2\pi f_o$$ and is measured in rad/sec.

[↑ Go to the Top of the Page](#)

## 3.2. Fourier Series

A Fourier series is an expansion of a periodic function f(x) in terms of an infinite sum of sines and cosines. The computation and study of Fourier series is known as harmonic analysis and is extremely useful as a way to break up an arbitrary periodic function into a set of simple terms that can be plugged in, solved individually, and then recombined to obtain the solution to the original problem or an approximation to it to whatever accuracy is desired or practical. [^1]

[^1]: http://mathworld.wolfram.com/FourierSeries.html

Mathematically in a simple sense an arbitrary function $$f(t)$$ can be decomposed as:

$$
f(x) = a_0 + \sum_{n=1}^{\infty} a_n cos(nx) + b_n sin(nx) 
$$ 


We shall explore this concept by making two waveforms using sinusoids:

### 3.2.1. A Square Wave
<span id="321-a-sqaure-wave"></span>

From [Lab 1]({{ site.baseurl }}/dsplab-intro/), we have the function generator. We use that to make a square wave of amplitude = 1. 

Mathematically it can be written as:

$$
f(x) = 
  \begin{cases} 
   0 & \text{if } -\pi \leq x \lt 0 \\
   1       & \text{if } 0 \leq x \lt \pi
  \end{cases}\ and\ f(x+2\pi)=f(x)
$$ 

Which has a period of $$2\pi$$.  For an arbitrary period P:

$$
f(x) = 
  \begin{cases} 
   0 & \text{if } -P/2 \leq x \lt 0 \\
   1       & \text{if } 0 \leq x \lt P/2
  \end{cases}\ and\ f(x+P)=f(x)
$$


The corresponding Fourier series of the square wave with period $$2\pi$$

$$
f(x) = \frac{1}{2} + \sum_{k=1}^{\infty} \frac{2}{(2k-1)\pi} sin[(2k-1)x] \\
\ \ \ = \frac{1}{2} + \frac{2}{\pi}sin(x) + \frac{2}{3\pi}sin(3x) + \frac{2}{5\pi}sin(5x) + \frac{2}{7\pi}sin(7x) + ... + + \frac{2}{n\pi}sin(nx)\ (\ n\ is\ odd)
$$

and for arbitrary period P:

$$
f(x) = \frac{1}{2} + \sum_{k=1}^{\infty} \frac{2}{(2k-1)\pi} sin[\frac{2\pi}{P}(2k-1)x] \\
\ \ \ = \frac{1}{2} + \frac{2}{\pi}sin(\frac{2\pi}{P}x) + \frac{2}{3\pi}sin(\frac{2\pi}{P}3x) + \frac{2}{5\pi}sin(\frac{2\pi}{P}5x) + \frac{2}{7\pi}sin(\frac{2\pi}{P}7x) + ... + + \frac{2}{n\pi}sin(\frac{2\pi}{P}nx)\ (\ n\ is\ odd)
$$


Use more and more sources to add additional sinusoids and see what waveform you get after each added term.  How many terms until you're square wave looks good?  5?  10?  



It should look similar to this:

![square wave]({{ site.baseurl }}/images/fourier-series/square-wave.png)

This analysis matters in digital design. Many digital signals use square waves to represent ones and zeros.  So if your signal is at 10MHz, how fast should the electronics and design work?


[↑ Go to the Top of the Page](#)

### 3.2.2. A Triangle Wave

The triangular wave is defined as:

$$
f(x)=|x|\  for\ -1\lt x \leq 1\ and\ f(x+2)=f(x)\ for\ all\ x
$$

Its corresponding fourier series is:

$$
f(x) = \frac{1}{2} - \sum_{k=1}^{\infty} \frac{4}{(2k-1)^2\pi^2} cos[(2k-1)\pi x] \\
= \frac{1}{2} - \frac{4}{\pi^2}cos(\pi x) - \frac{4}{9\pi^2}cos(3 \pi x) - \frac{4}{25\pi^2}cos(5\pi x) - ...
$$

Make a flowgraph out of the expanded terms above and check the output after each operation. Do you need more or fewer components to begin looking like a triangle wave as compared to a square wave?  Why do you think that is?  

It should give an output like this:

![Triangle wave]({{ site.baseurl }}/images/fourier-series/triangle-wave.png)

---


### 3.2.3. A Sawtooth wave.

Now mathematically define a sawtooth wave and find it's Fourier series expansion.  Then create its flow-graph, again with more and more Fourier components.  Again, do you need more/less Fourier components as compared to a square or triangle wave?  

## 3.3. Fourier Series and Fourier Transforms

We segue into the concept of Fourier transforms directly by seeing how they relate to fourier series. First some mathematics to associate familiarity, the Fourier transform of $$x(t)$$ is given by:

$$
X(\omega) = \int_{-\infty}^{+\infty} x(t) cos(\omega t)dt -i \int_{-\infty}^{+\infty} x(t) sin(\omega t) = \int_{-\infty}^{+\infty}x(t)e^{-i\omega t}dt
$$

For periodic x(t) with a Fourier series, this integral extracts the expansion's sine and cosine components.  

In more detail: For the complex representation of a Fourier series of a periodic function $$x(t)$$ :

$$
x(t) = \sum_{-\infty}^{\infty} c_n e^{jn\omega t}
$$

The coefficients, $$ c_n $$ of $$ x(t) $$ (which  has the period $$ T $$ is given by the relation:

$$
c_n = \frac{1}{T} X(n\omega_o)
$$

where $$X(\omega)$$ is the Fourier transform and $$\omega_o = \frac{2\pi}{T}$$

**In summary, the Fourier series of a signal is a sum of sines and cosines. And, the Fourier transform decomposes the signal into it's its frequency components with their relative strength. This can be visually seen in a neat animation as shown below ( *credit: wikipedia* ) and in the next section**

![animation FS]({{ site.baseurl }}/images/fourier-series/fourier-series-and-transform.gif)

[↑ Go to the Top of the Page](#)

### 3.3.1. Fourier Transform

Use the [Square Wave](#321-a-square-wave) and the [Triangle Wave](#322-a-triangle-wave) flowgraphs from the previous exercise.

First use a ``signal source`` block to make a square wave and feed the signal into a ``QT frequency sink``

**The Frequency Sink takes the Fourier Transform of the incoming signal and plots the output of the fourier transform**

Add another ``QT Frequency Sink`` with one input per Fourier-series sinusoid. Feed each sinusoid into its own input 

The output looks like this:

![1.png]({{ site.baseurl }}/images/fourier-series/fourier-analysis.png)

The colored peaks are the Fourier transforms of the individual sinusoids. Do they align with the Fourier Transform of the pure square wave? If you add more terms of the Fourier series to the sink, how do they compare?

Repeat this exercise for the triangle wave.

We've been taking Fourier transform of the signal every time we see a plot with frequency in the time axes. 

 We shall visit Fourier transforms in detail again that in Lab 5. 

### 3.3.2. Example

We can use gnuradio-companion to display a signal's Fourier components graphically.  Create a flow-graph with a signal source->FFT(Fourier transform)-> complex to real/imag -> vector sinks.  The output of the real-part contains the cosine components of the transform.  The imaginary part contains the sine components of the Fourier expansion.  

Plot the time series to inspect your input. Use the frequency sink to read component frequencies.  

An example flowgraph looks like:
![sawtooth]({{ site.baseurl }}/images/fourier-series/sawtooth-wave.png)

The FFT block is a special block which does the Fourier transform really fast. Play around with the FFT block and your general waveform generator from Lab 1 to take their Fourier transform.  Use this to read off the Fourier series coefficients.  This can still be used with a periodic signal with much less obvious structure.

## 3.4. Fourier Transform Pairs

Let us revisit Fourier transform by exploring the concept through their various properties. Refer to this [Table of Fourier Transform Pairs and Properties (view PDF)](https://ws.binghamton.edu/fowler/fowler%20personal%20page/EE301_files/FT%20Tables_rev3.pdf) and implement in GNU Radio the following :

1. Fourier Transform a Sinusoid and 
2. Fourier transform of the sinusoid delayed by one sample
3. The output of the Fourier transform of a constant source of the value 1 is a Dirac delta function. Find the FT of the Dirac delta function and the Dirac delta function time delayed.
4. Fourier transform of $$ e^{j\omega_o t} $$
5. Demonstrate convolution with a square wave. *Hint: Choose ``reverse`` in the ``Forward/Reverse`` option to perform an inverse Fourier transform. Hint: The output should be a triangle wave*
6. Fourier transform  a square pulse of different widths (i.e. tau *refer lab 1.3.1*)

Try to implement other properties from the link of fourier transform pairs and properties as well. 

**NOTE: Use the ``FFT`` Block for the above exercises. Use complex sources. The `FFT` block takes an input vector and outputs a complex vector. Use to appropriate stream to vector and complex to real/imaginary convertor blocks where necessary**

**The power of the FFT output is given by multiplying the complex output of the FFT by its complex conjugate**

**Use vector sinks for vector signals. Their data arrives in fixed-size chunks (vector length)**

[↑ Go to the Top of the Page](#)

---

[↑ Go to the Top of the Page](#) ......[Next Lab]({{ site.baseurl }}/dsplab-filters/)
