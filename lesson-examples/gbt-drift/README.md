# A drift scan with the Green Bank Telescope

The 2017 DSPIRA cohort used an Airspy receiver and a GNU Radio spectrometer to record the Green Bank Telescope's intermediate-frequency signal. The 19,280 integrations contain 4,096 channels each. The first and last integration timestamps are 10.7044 hours apart.

## Read the saved observation

- [Open the worked example](https://rail.wvu.edu/dspira/notebooks/gbt-drift/) or download [the teaching notebook](gbt_drift_scan.ipynb). It preserves all ten plots from the later analysis.
- [Compare the earlier notebook](gbt_drift_2017_notes.ipynb). It starts with a check of the first 500 integrations. The later notebook shows two uncalibrated spectra before that check. Six PNG files match between versions. The other four differ in rendering, which can include labels and titles.

Pranav Sanghavi saved both notebooks on August 3, 2017. The earlier version retains all 19 original cells after a new introductory note. The ten PNGs come directly from the saved HTML outputs. The copy omits the interactive JavaScript. The teaching notebook uses inline plots. Neither download includes the original HDF5 recording.

## Interpret the calibration

The gain estimate uses rows 300 through 399 as a reference. The calculation assumes a 7 K sky and a 143.5 K system temperature. The spectrometer had no recorded noise-diode reference. Check how rows 400 through 499 compare with the reference before interpreting the full scan.

The start printed in the teaching notebook comes from the header. The end uses a timestamp corrected by 12 hours. Use the difference between the last and first integration timestamps from the same array for elapsed time.

## Adapt the example

The code uses Python, Jupyter, NumPy, Matplotlib and h5py. To work with another observation, change the HDF5 path and check the shapes of the spectrum and timestamp datasets. The recording name is `2017-08-01_09.25.56_GBTdrift.h5`.

Use your receiver's tuning and channel order. The frequency reversal around 1670.4 MHz, clock adjustment and row ranges are specific to this GBT observation. Choose a reference measurement appropriate for your instrument. For horn spectra, see the [observation lesson](https://rail.wvu.edu/dspira/Observations/).

## Source record

Both editions come from the `gbtdrift` directory in WVURAIL/dspira.

- **Earlier working copy.** The `.ipynb_checkpoints` folder contains `gbt-checkpoint.ipynb` at [commit 9bde5cf0](https://github.com/WVURAIL/dspira/blob/9bde5cf0ded9e83edff6822ebd9410e34d33a2d7/gbtdrift/.ipynb_checkpoints/gbt-checkpoint.ipynb).
- **Later analysis.** The file `gbt.ipynb` is at [commit a75ea3db](https://github.com/WVURAIL/dspira/blob/a75ea3dba1ef86857cde68afe9057badc6074c02/gbtdrift/gbt.ipynb).

See the [source notice](../../assets/lessons/lectures/SOURCE-NOTICE.txt) and [project license](../../assets/lessons/lectures/SOURCE-LICENSE.txt). The earlier file's metadata records the source SHA-256 digest. The ten images in the teaching notebook also match those in the later source notebook.
