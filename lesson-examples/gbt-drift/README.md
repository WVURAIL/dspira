# A drift scan with the Green Bank Telescope

The 2017 DSPIRA cohort used an Airspy receiver and a GNU Radio spectrometer to record the Green Bank Telescope's intermediate-frequency signal. The 19,280 integrations contain 4,096 channels each. The first and last integration timestamps are 10.7044 hours apart.

## Read the saved observation

[Open the worked example](https://rail.wvu.edu/dspira/notebooks/gbt-drift/) or download [the notebook](gbt_drift_scan.ipynb). It has the ten plots of the original analysis.

Pranav Sanghavi saved this notebook on August 3, 2017. The recording is not included.

## Interpret the calibration

The gain estimate uses rows 300 through 399 as a reference. The calculation assumes a 7 K sky and a 143.5 K system temperature. The spectrometer had no recorded noise-diode reference. Check how rows 400 through 499 compare with the reference before interpreting the full scan.

The start printed in the notebook comes from the header. The end uses a timestamp corrected by 12 hours. Use the difference between the last and first integration timestamps from the same array for elapsed time.

## Adapt the example

The code uses Python, Jupyter, NumPy, Matplotlib and h5py. To work with another observation, change the HDF5 path and check the shapes of the spectrum and timestamp datasets. The recording name is `2017-08-01_09.25.56_GBTdrift.h5`.

Use your receiver's tuning and channel order. The frequency reversal around 1670.4 MHz, clock adjustment and row ranges are specific to this GBT observation. Choose a reference measurement appropriate for your instrument. For horn spectra, see the [observation lesson](https://rail.wvu.edu/dspira/observing-and-mapping-the-sky/).

## Source

The original notebook is [gbtdrift/gbt.ipynb](https://github.com/WVURAIL/dspira/blob/a75ea3dba1ef86857cde68afe9057badc6074c02/gbtdrift/gbt.ipynb). This copy adds explanations and keeps the ten plots as pictures.
