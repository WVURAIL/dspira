---
permalink: /LNA
layout: post
date:   2020-07-27
title: Low-noise amplifier (LNA) options 
summary: Options for obtaining an LNA.
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Receiver electronics']
order: 1
keywords: ["cost", "price", "SAWbird", "Nooelec", "bias tee", "filter", "21 cm hydrogen line", "solder"]
meta_description: "Compare low-noise amplifier options for a DSPIRA horn telescope. Find ready-made hardware and instructions for building the DSPIRA amplifier."
equipment: "A browser to compare amplifier options. Building an amplifier requires the separate assembly parts and tools."
preparation: "Choose a ready-made amplifier or the construction route. Check power and cable requirements before connecting it to a receiver."
---


The low-noise amplifier (LNA) boosts the extremely weak radio signals detected by the antenna. It is a critical telescope component. Place this component as close to the antenna probe as possible. This reduces amplification of noise picked up along the signal path. It connects to the antenna probe at the can through a standard SMA connector.

Options:

+ [DSPIRA LNA]({{ site.baseurl }}/DetailedLNAInstructions) - designed by Professor Kevin Bandura at WVU to operate in urban environments. The total cost to build this LNA circuit is approximately $60. Details on ordering the parts and instructions on how to solder the circuit are in [the amplifier construction guide]({{ site.baseurl }}/DetailedLNAInstructions). The Gerber files for fabricating this circuit yourself are in [the amplifier hardware repository](https://github.com/WVURAIL/os_radio_astro_hw/tree/dspira-hardware).

+ [Nooelec SAWbird+ H1 - Premium SAW Filter & Cascaded Ultra-Low Noise Amplifier (LNA) Module for Hydrogen Line (21cm) Applications ($49.95 in December 2026)](https://www.nooelec.com/store/sdr/sdr-addons/sawbird-h1.html)

+ [Low Noise Amplifier Filtered Hydrogen Line 1420 MHz LNA *32 dB* Gain LNA with Bias Tee ($90 in December 2026)](https://gpio.com/products/hydrogen-line-lna-with-bias-tee)
