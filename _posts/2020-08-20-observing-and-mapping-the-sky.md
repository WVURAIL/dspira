---
layout: post
usemathjax: true
date:   2020-08-20
title: "Observations: Mapping the sky and measuring the rotation curve"
summary: Reduce the data your telescope produces - a drift map of the sky, and the rotation curve of the Milky Way.
tags: ['School-Teachers', 'Students', 'Hobbyists' ]
categories: ['Observing']
order: 7
keywords: ["drift scan", "Python", "Jupyter", "notebook", "spreadsheet", "21 cm hydrogen line", "Doppler", "map"]
permalink: /Observations/
meta_description: "Reduce data from a horn radio telescope. Follow DSPIRA examples to map the radio sky and measure the rotation curve of the Milky Way."
equipment: "Recorded telescope spectra and Python with Jupyter, NumPy, plotting tools, and h5py for the analysis examples."
preparation: "Review the data-reading examples and your file format. A working telescope is needed only when collecting new observations."
---

Let's use our telescopes.

Use this lab once the spectrometer works. It shows how to extract scientific results from saved observations. It was DSPIRA's Lab 7, written for the
summer workshop, and it is the command-line route through the data.

> Looking for the classroom version? The
> [Velocity curve of the Milky Way]({{ site.baseurl }}/Astronomy_VelocityCurve_Overview) lesson covers the same measurement.
> It uses student handouts and a spreadsheet instead of Python. Same physics, different audience. Read that one
> if you are teaching this to a class; read this one if you want the pipeline.

The [observation-processing scripts](https://github.com/WVURAIL/dspira-software/tree/main/data-processing) are maintained in DSPIRA software.
The [processing guide](https://github.com/WVURAIL/dspira-software/blob/main/data-processing/README.md) explains installation and each script's output.
[Download DSPIRA software (ZIP)](https://github.com/WVURAIL/dspira-software/archive/refs/heads/main.zip), then open its `data-processing` folder for the commands below.

---

## 1. Reading the data with Python

Install Python and Jupyter:

```bash
sudo apt install ipython3 jupyter python3-numpy python3-h5py python3-matplotlib python3-ephem
```

What you do next depends on which sink you used.
The current calibrated spectrometer saves two-column CSV files by default.
Open those directly in a spreadsheet, or load them with `np.loadtxt(filename, delimiter=",")`.
The HDF5 mapping commands below require raw, uncalibrated HDF5 spectra with frequency metadata and recorded pointing.
The [polyphase spectrometer examples](https://github.com/WVURAIL/dspira-software/tree/main/examples/spectrometry) include HDF5 recording.
Set their output folder, receiver settings, pointing, and notes before collecting data.
Do not feed already calibrated CSV spectra into the HDF5 calibration procedure.

### If you used the plain file sink

The data is `float32` in 4096-point vectors, packed end to end with nothing to
say so. Open IPython in the folder where the data is:

```bash
ipython3 --pylab
```

```python
##########################
## Read and reshape data
##########################

spec = np.fromfile("data", dtype=np.float32)  # read the whole file as one long array
spec.shape                                    # how many numbers is that?
spec = spec.reshape((-1, 4096))               # stack it into 4096-point spectra
spec.shape                                    # first number is now the count of integrations

###############################################
# save to a text file to open in a spreadsheet
###############################################

np.savetxt("reshapeddata.csv", np.transpose(spec), delimiter=',')

##############################################
# Plot
##############################################

plot(spec[0])   # the first integration
i = 0          # choose an integration from 0 to len(spec) - 1
plot(spec[i])   # the selected integration
```

### If you used the `hdf5_sink` out-of-tree module

The file carries its own metadata, which is why this is the better choice.

```python
##########################################
# Import h5py to read hdf5 files
##########################################

import h5py

###########################################
# read the file into a variable
###########################################

f = h5py.File('2017-07-19_16.12.50.h5', 'r')

list(f.attrs)          # what metadata is there
list(f.attrs.items())  # metadata and values
f.items()              # what datasets are in the file

#############################################
# extract the spectrum data
#############################################

spectrum = f['spectrum'][:]

###############################################
# save to a text file to open in a spreadsheet
###############################################

np.savetxt("reshapeddata.csv", np.transpose(spectrum), delimiter=',')

############################################
# plot it against real frequency
############################################

fstart = f.attrs['freq_start']    # first channel, in Hz
fstep = f.attrs['freq_step']      # channel width, in Hz
flength = spectrum.shape[1]      # number of channels recorded
freq = np.arange(flength)*fstep + fstart
rcParams['axes.formatter.useoffset'] = False
plot(freq, 10.0*np.log10(spectrum.mean(axis=0)))   # take the log here, for a dB display
```

`hdf5_to_csv.py` does that conversion for you if you would rather not type it.

---

## 2. A drift map of the sky

Calibrate first. Point at the ground for the hot load. Use an empty patch of sky for the cold load. That lets you put the data in
units of temperature, which is what makes separate observations combinable.

```bash
python3 convert_to_temperature.py -g gnd.h5 -s sky.h5 -o tsys.pdf
```

Then observe. Point the telescope at a fixed spot and record for as long as possible. South along the meridian works well. That is **drift scanning**: you
hold still and let the sky turn past you.

After 24 hours you have a full circle of sky at that elevation. Move up by 10
degrees, about half a beam width, and go again. A few weeks of that maps the
whole sky.

> **Write down the pointing** in the file, not only in a notebook. The `pointing` box in the `hdf5_sink` block is the only record of the telescope's aim.
> The map script needs this information. Write azimuth then elevation in degrees,
> like `A180E40`, **before** you start recording.
>
> The block ships with `AZ,EL` in that box. That is a placeholder. A file saved
> with it cannot be mapped.
>
> Everything else (your location, the telescope, the weather)
> goes in the `notes` box. You will not remember anything you did not write down.

### Turning the observations into a map

```bash
python3 map_hydrogen_drift.py -d ~/my_observation/ -n -79.872 -l 39.659 \
        -s airspy -g tsys_gain.csv -t tsys_Tsys.csv
```

`-n` is your longitude, negative if west. `-l` is your latitude. Both default to Green Bank. **`-s` selects your radio**: `airspy`, `airspy-mini`, `pluto`, `lime` or `rtlsdr`. Their recorded bandwidths differ, so this setting determines the script's frequency windows.
An incorrect setting produces an error instead of an empty map.
`-g` and `-t` specify the previous step's calibration files.
Without them, the map uses raw units instead of temperature.

> **If you use an RTL-SDR, check `freq` in the flowgraph before you observe.**
> It has to be `1420.5e6`, not the default `1419e6`. At a 2.4 MHz sample rate, the default records 1417.8 to 1420.2 MHz.
> The hydrogen line at 1420.4058 MHz lies outside that band.
> The telescope works but records no hydrogen. The
> [source block settings page]({{ site.baseurl }}/Spectrometer_sourceblock_settings)
> has the full list per radio.

`python3 map_hydrogen_drift.py --help` lists everything.

That writes two files into the directory you are standing in:

| File | What it holds |
|---|---|
| `h1map_drift.csv` | integrated hydrogen intensity per sky pixel (kelvin·km/s if you calibrated) |
| `hitmap_drift.csv` | how many samples landed in each pixel |

The map is **`h1map / hitmap`**: signal divided by exposure. Open both in a
spreadsheet and divide one by the other, or let Python do it:

```bash
mkdir ~/my_observation_map
cp h1map_drift.csv hitmap_drift.csv ~/my_observation_map/
python3 map_from_csv.py -d ~/my_observation_map/
```

That draws the map in galactic coordinates and saves `gal_map.pdf`. Put several
observations' CSV files, with distinct names, in the same directory and
they are combined into one map.

A warning about dividing by zero is expected. Pixels you have not looked at yet
have no hits, so they come out blank. A partial map is supposed to have holes.

---

## 3. The rotation curve of the Milky Way

Use Stellarium or similar to plan. **Stay in quadrant I (galactic longitude
between 0° and 90°).** The tangent point method requires a line of sight inside the Sun's orbit. This means \\(|l| < 90°\\).
(Quadrants II and III reveal galactic rotation, as shown in Part 1 of the classroom lesson. Their lines of sight have no tangent point. They cannot yield a rotation curve with this method.)

Point along the galactic equator, step by 10 degrees, and record 30 seconds to
5 minutes at each pointing. Record the pointing in the file, as above.

### From frequency to velocity

Neutral hydrogen emits at 1420.40575177 MHz. We see it at other frequencies
because it is moving relative to us. Non-relativistically:

$$ \frac{ \lambda_o - \lambda_e}{\lambda_e} = \frac{\Delta \lambda}{\lambda} = \frac{v}{c} $$

where \\(\lambda_e\\) is the wavelength emitted and \\(\lambda_o\\) the wavelength
observed. Using \\(c = \lambda f\\) to get to frequency:

$$ \frac{f_e - f_o}{f_o} c = v $$

with \\(f_e\\) the frequency emitted, \\(f_o\\) the frequency observed, and
\\(c\\) = 300,000 km/s.

You can now turn power against frequency into power against speed relative to
us. **Does it matter what units the frequency is in?**

![Frequency against radial velocity for neutral hydrogen]({{ site.baseurl }}/images/astronomy/frequency-versus-radial-velocity.png)

### From velocity relative to us, to velocity around the galaxy

What we want is how fast hydrogen orbits the galactic center, as a function of
how far out it is. What we measure is its speed along one line of sight.

For this classroom model, use the original lab values of 8 kpc and 200 km/s.
These are the Sun's distance from the galactic center and the assumed circular speed there.
Call them \\(R_0\\) and \\(V_0\\), respectively.
The diagram labels the same quantities \\(R_e\\) and \\(V_e\\).

![The tangent point method]({{ site.baseurl }}/images/astronomy/galactic-rotation.png)

Use the **tangent point method** in the galactic plane, assuming circular motion.
Use radial velocities relative to the local standard of rest (LSR).
The Doppler conversion above gives an observer-frame velocity.
Apply the LSR correction for your time and pointing once, unless the spectrum already uses that frame.

Write longitude \\(l\\) as a signed angle about the galactic center.
For example, 330° is −30°.
Use only directions with \\(0 < |l| < 90^\circ\\).
Choose the terminal velocity \\(v_{\rm t}\\) on the hydrogen emission profile.
Use the positive edge in quadrant I and the negative edge in quadrant IV.

At the tangent point the sightline is perpendicular to the radius.
The right triangle in the diagram gives the **distance** from the galactic center in either quadrant.

$$
R_l = R_0 |\sin l|
$$

The gas moves parallel to the sightline there, toward us or away from us.
For the terminal velocities with the signs specified above, the circular speed is

$$
V_l = |v_{\rm t}| + V_0 |\sin l|.
$$

**Check the signs with a model.** Try +30° with +100 km/s, then −30° with −100 km/s.
Both cases give a radius of 4 kpc and a circular speed of 200 km/s.
These pairs are practice values.

For the geometry and velocity conventions, see [Sofue, *Rotation and mass in the Milky Way and spiral galaxies*](https://doi.org/10.1093/pasj/psw103)
and [McClure-Griffiths and Dickey on fourth-quadrant measurements](https://doi.org/10.1086/522297).

Plot \\(V_l\\) against \\(R_l\\) and you have a rotation curve for the Milky Way.

**What did you expect it to look like? Compare it against what a galaxy with all
its mass in the visible disk would give you.**

---

## A worked example: The Green Bank Telescope

The 2017 DSPIRA cohort used a GNU Radio spectrometer at the **Green Bank Telescope**.
The 19,280 integrations span about 10.70 hours from the first integration timestamp to the last.

* [Read the GBT drift scan notebook]({{ '/notebooks/gbt-drift/' | relative_url }}){: .btn .btn-wvu-blue}

Start with the saved spectra. The team used a reference interval and assumed temperatures to estimate gain.
[Check the gain and the elapsed time]({{ '/institute/' | relative_url }}#read-the-drift-scan) without the original HDF5 recording.
Compare the reference interval with the next 100 integrations.
The frequency reversal, clock correction and integration ranges belong to this observation.

## Where this lab stops

The original lab had three empty sections: beam pattern measurement, horn improvements, and combining multiple horns. They were never written.

Two of the three are covered elsewhere on this site:

* Combining horns: [Setting up a two-horn interferometer]({{ site.baseurl }}/SettingUp2HornInterferometer)
  and [Interferometry]({{ site.baseurl }}/Interferometry)
* Horn variations: [Other horn designs]({{ site.baseurl }}/Other_Horn_Designs)

Beam pattern measurement is genuinely missing. If you have measured one, that
would be a good thing to contribute.
