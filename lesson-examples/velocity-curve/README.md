# Velocity Curve — analysis code

Code companion to the lesson
[*Determining a Velocity Curve of the Milky Way Galaxy*](https://rail.wvu.edu/dspira/Astronomy_VelocityCurve_Overview).

| File | What it does |
|---|---|
| `galactic_plane_sine_fit.ipynb` | Fits a sine curve to HI Doppler velocity vs. galactic longitude (Part 1, Quadrants II and III) |
| `quadrants_ii_iii_velocity_vs_longitude.csv` | Sample dataset — replace with your class's measurements |

## Using it with your own data

Open `quadrants_ii_iii_velocity_vs_longitude.csv` and replace its rows with your measurements. Each pointing needs galactic longitude in degrees and velocity in km/s. Rerun the notebook from the top. No code changes needed.

## Running it

```bash
pip install numpy scipy matplotlib jupyterlab
jupyter lab galactic_plane_sine_fit.ipynb
```

Verified against numpy 2.x / scipy 1.17 / matplotlib 3.10.

## Provenance

Pranav Sanghavi contributed the [original DSPIRA notebook and measurements](https://github.com/WVURAIL/dspira-site/tree/archive/dspira-jupyter/source-2022/content)
to the JupyterLite project in 2022. The teaching edition here reads the seven
measurements from a CSV file and uses the current Matplotlib grid argument.

The [2022 JupyterLite site files](https://github.com/WVURAIL/dspira-site/tree/archive/dspira-jupyter/published-2022)
are preserved separately for reference. Use the notebook and CSV in this
directory for the current lesson.
