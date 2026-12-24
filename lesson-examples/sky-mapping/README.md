# Sky maps from telescope recordings

These six scripts turn recorded spectra into calibration files, sky maps, spreadsheets and power plots.
The [observing lesson](https://rail.wvu.edu/dspira/observing-and-mapping-the-sky/) explains the method.
They read the HDF5 files of the `hdf5_sink` block in [gr-radio_astro](https://github.com/WVURAIL/gr-radio_astro/tree/new-site). They do not need GNU Radio.

## Get the scripts

On Ubuntu:

```bash
sudo apt-get install python3-numpy python3-h5py python3-matplotlib python3-ephem
mkdir -p ~/sky-mapping
cd ~/sky-mapping
wget https://rail.wvu.edu/dspira/lesson-examples/sky-mapping/{convert_to_temperature,map_hydrogen_drift,map_from_csv,plot_total_power,hdf5_to_csv,az_el_to_galactic}.py
```

## Before you observe

- **Pointing.** Type the telescope's direction in the `pointing` box of the `hdf5_sink` block. Give azimuth and elevation in degrees, such as `A180E40`. The mapping script skips files without it.
- **Tuning.** Use the [settings for your radio](https://rail.wvu.edu/dspira/spectrometer-source-settings/). An RTL-SDR needs both `samp_rate` 2.4e6 and `freq` 1420.5e6. At the usual 1419 MHz its band misses the hydrogen line.
- **Calibration.** Record the ground and an empty patch of sky, each in its own file. Use the same tuning and vector length as for the observation, because the scripts do not check them.

## Make a map

1. Calculate the gain and system temperature:

   ```bash
   python3 convert_to_temperature.py -g gnd.h5 -s sky.h5 -o tsys.pdf
   ```

   This writes `tsys_gain.csv` and `tsys_Tsys.csv`, with a plot of each.
   It takes 300 K for the ground and 10 K for the sky.
   If it warns about channels, ground and sky are equally strong there, and those values mean nothing.

2. Map the observation:

   ```bash
   python3 map_hydrogen_drift.py -d ~/my_observation/ -n -79.872 -l 39.659 \
           -s airspy -g tsys_gain.csv -t tsys_Tsys.csv
   ```

   | Option | Meaning |
   | --- | --- |
   | `-d` | Folder with the `.h5` files of the observation. Keep the calibration recordings out of it |
   | `-n`, `-l` | Longitude and latitude of the telescope. West is negative |
   | `-s` | Radio: `airspy`, `airspy-mini`, `lime`, `pluto` or `rtlsdr` |
   | `-g`, `-t` | Calibration files. Without them the map is not calibrated |

   This writes `h1map_drift.csv`, the summed signal, and `hitmap_drift.csv`, the number of samples in each pixel.

3. Draw the map:

   ```bash
   mkdir -p ~/my_maps
   cp h1map_drift.csv hitmap_drift.csv ~/my_maps/
   python3 map_from_csv.py -d ~/my_maps/
   ```

   This saves `gal_map.pdf`. Pixels without data stay blank.
   To combine observations, put all their files in one folder. Give them different names that begin with `h1` and `hit`.

## Other scripts

| Script | What it does |
| --- | --- |
| `plot_total_power.py` | Plots the average power of the whole band against time, to watch the system during a drift scan |
| `hdf5_to_csv.py` | Converts a recording to CSV, with the frequency in the first column |
| `az_el_to_galactic.py` | Converts azimuth, elevation and time to galactic longitude and latitude |

Add `--help` to a command to list its options.

## Limits

- The scripts were tested with simulated recordings, not with real telescope data. The maps show where the Milky Way is. Treat their numbers as indicative.
- The band of an RTL-SDR is too narrow for the whole line. The script also blanks a strip beside it. A simulated line came out 26% too weak. The comment on `DC_MASK_HALFWIDTH_HZ` in `map_hydrogen_drift.py` explains the choice.
- The LimeSDR spectrometer in gr-radio_astro records a 5 MHz band and complex values. The mapping script prints a note and a warning about this, and still makes the map.
- If a recording has several inputs, they are averaged together.

## Tests

From the top folder of the repository:

```bash
python3 lesson-examples/sky-mapping/tests/test_parse_pointing.py
MPLBACKEND=Agg python3 lesson-examples/sky-mapping/tests/test_pipeline.py
```

## Source

Kevin Bandura and Pranav Sanghavi wrote the scripts in 2017 for [WVURAIL/dspira](https://github.com/WVURAIL/dspira/tree/main/python). They have the [MIT license](https://github.com/WVURAIL/dspira/blob/new-site/LICENSE).
If you made maps with the copies there, make them again. Those copies read an elevation of 40 degrees as 4, and their numbers depend on the vector length.
