---
layout: post
date: 2021-07-01
title: Installing gr-rail, the telescope software
summary: Install the telescope programs and their GNU Radio blocks.
permalink: /install-software/
tags: ['School-Teachers', 'Students', 'Hobbyists']
categories: ['Software setup']
order: 7
keywords: ["GNU Radio", "Python", "blocks", "update", "gr-radio_astro", "dspira-software"]
meta_description: "Install gr-rail, the GNU Radio programs and blocks for DSPIRA telescopes. Follow the Ubuntu commands, checks, and update steps for GNU Radio 3.10."
equipment: "An Ubuntu computer with internet access, installation permissions, and a receiver for live observations."
preparation: "Identify your receiver first. Before an update, save copies of the settings and flowgraphs you changed."
---

[gr-rail](https://github.com/WVURAIL/gr-rail) is our package for GNU Radio. It holds the telescope programs and the blocks they use.
These steps are for GNU Radio 3.10 on Ubuntu 22.04, 24.04 or 26.04.
If you have `dspira-software` or `lightwork-software`, [uninstall it first](#older-packages).

## Install the packages it needs

Open a terminal and run:

```sh
sudo apt-get update
sudo apt-get install gnuradio-dev gr-osmosdr airspy cmake build-essential git python3-ephem python3-h5py python3-matplotlib python3-yaml
```

LimeSDR, PlutoSDR and SDRplay receivers need [their own drivers](https://github.com/WVURAIL/gr-rail/blob/main/docs/receivers.md) as well.

## Install gr-rail

Download, build, test and install it:

```sh
git clone https://github.com/WVURAIL/gr-rail.git
cd gr-rail
cmake -S . -B build -DPYTHON_EXECUTABLE=/usr/bin/python3
cmake --build build
ctest --test-dir build --output-on-failure
sudo cmake --install build
sudo ldconfig
python3 -c "from gnuradio import rail; print(rail.__file__)"
```

The last command prints where the package was installed.
If GNU Radio Companion is open, restart it.

## Find the programs and blocks

The programs are in your `gr-rail` folder:

| Folder | What it holds |
| --- | --- |
| `examples/dspira/spectrometry` | `calibrated-spectrometer.grc`, which the lessons use, and other spectrometers |
| `examples/dspira/interferometry` | Programs for [two horns]({{ '/SettingUp2HornInterferometer' | relative_url }}) |
| The other folders in `examples/dspira` | [Signal-processing exercises]({{ '/dsp-examples/' | relative_url }}) |
| `examples/nsf` | [Glen Langston's programs](#nsf-programs) |

Open a `.grc` file in GNU Radio Companion.
Companion lists our blocks under **RAIL**, in the groups Averaging, Calibration, Detection, Math and Recording.
The [block guide](https://github.com/WVURAIL/gr-rail/blob/main/docs/blocks.md) says what each block does.

Before you observe, set up [your receiver]({{ '/Spectrometer_sourceblock_settings' | relative_url }}) and [the folder for your data]({{ '/HornOperation_runningSpectrometer' | relative_url }}).

## Glen Langston's programs {#nsf-programs}

The [LightWork memos]({{ site.lab_url }}/lightwork/) describe Glen Langston's programs, such as `NsfIntegrate24.py`.
They record hydrogen spectra and detect events such as cosmic rays.
Their [guide](https://github.com/WVURAIL/gr-rail/blob/main/examples/nsf/README.md) shows which one fits your receiver and how to start it.

## Update gr-rail

1. Save copies of flowgraphs you changed.
2. In the `gr-rail` folder, run `git pull --ff-only`.
3. Repeat the `apt-get install` command above. A new version can need more packages.
4. Repeat the commands above from the first `cmake` to the end.

If you use Glen Langston's programs, [update your copy of them](https://github.com/WVURAIL/gr-rail/blob/main/examples/nsf/README.md#update-your-copy) as well.

## Older packages

- **gr-radio_astro** can stay installed. Its programs and flowgraphs keep using its own blocks.
  You can also open those flowgraphs with gr-rail alone. Companion then adds "(old name)" to their blocks, and they work like the new ones.
- **dspira-software** and **lightwork-software** are now part of gr-rail. To uninstall them, run `sudo cmake --build build --target uninstall` in the folder of each.

If Companion still shows blocks of a package you removed, close it, delete its cache and start it again.
The cache is `~/.cache/grc_gnuradio`, or `~/.cache/gnuradio/grc` on Ubuntu 26.04.

For GNU Radio 3.8, use the [historical guide]({{ '/gr_radio_astro_Installation_Ubuntu20' | relative_url }}).
If a step fails, email the message you see to [rail@wvu.edu](mailto:rail@wvu.edu).
