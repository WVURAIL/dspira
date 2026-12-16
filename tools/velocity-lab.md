# Interactive Galactic Velocity Curve lesson

[The lesson](https://rail.wvu.edu/dspira/notebooks/velocity-curve/) provides a reader, the original notebook and a CSV. The **Run in browser** button opens JupyterLite in a separate tab. Use public or sample observations. A first run needs internet access to retrieve Pyodide and Python packages. A classroom network may need to allow cdn.jsdelivr.net, pypi.org and files.pythonhosted.org.

## How the site is built

The lesson and university builds pass `--config _config.yml,tools/velocity-lab.yml` to Jekyll. A regular Jekyll build retains the reader and downloads without a launch link. After the usual notebook publication, the editor build reads exactly the published notebook and CSV. It clears saved output, adds the browser instructions and imports, and changes the kernel metadata to use Pyodide. The source notebook and CSV stay unchanged.

Run the editor build in a fresh Python 3.12 virtual environment on Linux x86_64 after publishing the lesson assets. Use a new build directory each time.

```sh
python -m pip install --only-binary=:all: --require-hashes -r tools/velocity-lab-requirements.txt
python -m pip check
python tools/build_velocity_lab.py --site _site
```

Only the current lessons get the editor. The university build runs this step after creating compatibility pages and before checking the full site size and internal links. Its service worker lives under `/dspira/jupyterlite/` and uses separate named browser stores. This URL shares the university site's web origin. Do not put credentials or private observations in the notebook. Old-site work stays in the browser under the old origin. Download it there before importing it here.

## Check the lesson

In a new browser profile, open the lesson and choose **Run in browser**. Run all cells. The seven samples give a fitted amplitude near −74.077 km/s and a plot. Download the plot, then open the CSV with the editor and change 32.3 to 30.3 on the 160° row. Save and run all cells again. The fitted amplitude should change to about −74.376 km/s. Download the notebook and data and verify the change persists after a reload. Restore the original observation before using the sample again.

When upgrading, regenerate the Linux wheel hashes in a clean Python 3.12 environment and review the JupyterLite and kernel notices. Retest the browser exercise because the browser packages load separately from the static build.
