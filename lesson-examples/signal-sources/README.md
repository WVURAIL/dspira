# Sample timing across GNU Radio batches

GNU Radio can ask a source for several items at once.
To keep a sine wave continuous, each call must start at the sample after the last one.
These two exercises by John Makous show how to count samples in streams of samples and of vectors.

They need Python 3, GNU Radio 3.10 and NumPy, but no receiver.
They are not part of [gr-rail](https://github.com/WVURAIL/gr-radio_astro/tree/new-site). To record telescope spectra, use its [calibrated spectrometer](https://github.com/WVURAIL/gr-radio_astro/blob/new-site/examples/dspira/spectrometry/calibrated-spectrometer.grc).

## Trace the sample numbers

| Exercise | One output item | First call | Second call |
| --- | --- | --- | --- |
| [Sine wave](spectrometer_output.py) | One sample | Seven items, samples 1 to 7 | Five items, samples 8 to 12 |
| [Harmonics](harmonicgenerator.py) | Four samples on each port | Three items, samples 4 to 15 | Two items, samples 16 to 23 |

1. Read the [sine wave test](qa_spectrometer_output.py). The 1 Hz wave has 20 samples per second and amplitude 2, so sample 5 has the value 2.
2. Read the [harmonics test](qa_harmonicgenerator.py). The two ports carry 1 Hz and 3 Hz at 40 samples per second, with the same sample numbers.
3. Predict the first sample of each second call. Then change how many items each call asks for. The wave must stay the same.

Run the tests from the top folder of the repository:

```bash
python3 -m unittest discover -v -s lesson-examples/signal-sources -p 'qa_*.py'
```

They also check that an empty call leaves the sample number unchanged.

## Source

John Makous wrote the exercises in 2018 for `WVURAIL/gr-dspira`, in `gr-tutorial/python/` and `gr-spectrometer_output/python/`.
Dylan Gormley corrected the sample count and added the test cases in revision `0e30b479cb1dbabfe4b7d42bf285a099727d1d19`.
This copy drops unused code and runs with Python's own test tool.
The license is the GNU GPL, version 3 or later, in [LICENSE](LICENSE).
