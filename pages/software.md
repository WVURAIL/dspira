---
layout: page
title: Set up telescope software
permalink: /software/
meta_description: "Set up gr-rail, the software for DSPIRA telescopes. Find installation steps, programs, receiver settings, and the folder for your observations."
lead: Check your computer and receiver before choosing an installation route or scheduling classroom observations.
---

## Before you install

The telescope programs are part of [gr-rail](https://github.com/WVURAIL/gr-radio_astro/tree/gr-rail), our package for GNU Radio. It also has the blocks they use.
You need GNU Radio 3.10 on Ubuntu 22.04, 24.04 or 26.04, and a compatible SDR receiver.

Check your computer, receiver model, and GNU Radio version together.
Installation success alone does not verify receiver operation or calibration. Test both with your own telescope before class.

Email [rail@wvu.edu](mailto:rail@wvu.edu) with your operating system, GNU Radio version, and receiver model for setup guidance.

## Prepare a single-horn spectrometer

1. Review [computer requirements]({{ '/HornOperation_computerSystems' | relative_url }}).
2. Choose [an installation route]({{ '/BuildingHorn_SoftwareInfo' | relative_url }}) appropriate for your computer.
3. [Install gr-rail]({{ '/install-software/' | relative_url }}) and the packages it needs.
4. Open `examples/dspira/spectrometry/calibrated-spectrometer.grc` from your `gr-rail` folder.
5. Set [your receiver source block]({{ '/Spectrometer_sourceblock_settings' | relative_url }}) and follow [the running instructions]({{ '/HornOperation_runningSpectrometer' | relative_url }}).

Older videos and bootable images call this program `spectrometer_w_cal.grc`. gr-rail also opens [older flowgraphs]({{ '/install-software/#older-packages' | relative_url }}).

Older instructions may target GNU Radio 3.8. Do not assume they apply unchanged to newer releases.

### Software download

[Download gr-rail (ZIP)](https://github.com/WVURAIL/gr-radio_astro/archive/refs/heads/gr-rail.zip){: .btn .btn-wvu-blue}

The [installation steps]({{ '/install-software/' | relative_url }}) download gr-rail with Git, so they do not need this file.
To install from the ZIP instead, extract it and open a terminal in its folder, `gr-radio_astro-gr-rail`. Then start at the first `cmake` command.

Install the receiver's GNU Radio plugin too. Osmocom and LimeSDR source blocks come from `gr-osmosdr` and `gr-limesdr`, respectively.
A PlutoSDR has [its own setup page]({{ '/PlutoSDR_installation' | relative_url }}).

### Choose where observations are saved

The spectrometers and interferometers save files in your home folder by default.
To choose another folder, create it and set `DSPIRA_OUTPUT_DIR` before launching GNU Radio Companion:

```bash
mkdir -p "$HOME/dspira-data"
export DSPIRA_OUTPUT_DIR="$HOME/dspira-data"
gnuradio-companion
```

The folder must exist and be writable. Older downloaded applications may still contain someone else's output path.
Check the [recording instructions]({{ '/HornOperation_runningSpectrometer' | relative_url }}) before collecting data.

## Process recorded observations

The [sky mapping page]({{ '/lesson-examples/sky-mapping/' | relative_url }}) has scripts for calibration, mapping, CSV export, and power plots.
Follow the [Observations lesson]({{ '/Observations/' | relative_url }}) for the analysis workflow.
These scripts can process saved HDF5 files without GNU Radio installed.

## Other programs

A first single-horn observation needs only the calibrated spectrometer. gr-rail has more programs:

| Folder | What it holds |
| --- | --- |
| `examples/dspira` | Spectrometers for other receivers, two [interferometers]({{ '/SettingUp2HornInterferometer' | relative_url }}), and [signal-processing exercises]({{ '/dsp-examples/' | relative_url }}) |
| `examples/nsf` | Glen Langston's programs, such as `NsfIntegrate24.py`. They record hydrogen spectra and detect events. Their [guide](https://github.com/WVURAIL/gr-radio_astro/blob/gr-rail/examples/nsf/README.md) shows which one fits your receiver |
| `examples/lightning` | Four experimental lightning detectors by Kevin Bandura |
| `examples/transient` | A search for pulsars by Andrew Dyck, with simulated data. It needs no receiver |

For more on pulsars and fast radio bursts, see the [research notebooks and data]({{ '/research-examples/' | relative_url }}).

## Contribute or find older files

Changes to programs and blocks belong in [gr-rail](https://github.com/WVURAIL/gr-radio_astro/tree/gr-rail).
Include software versions, receiver details, and test results.

The [repository map]({{ '/repository-map/' | relative_url }}) explains older addresses and releases.
For physical designs, use the [hardware guide]({{ '/hardware/' | relative_url }}).
