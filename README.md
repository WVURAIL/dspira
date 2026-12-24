# The DSPIRA course

A course in signal processing and radio astronomy. Its seven labs go from simulated signals to a telescope that detects hydrogen in the Milky Way. Lecture recordings and slides go with them.

**Who it is for:** teachers, students and hobbyists who want to learn the subject. To plan a class, see [cra](https://github.com/WVURAIL/cra/tree/new-site).

**Where to read it:** [rail.wvu.edu/dspira/course](https://rail.wvu.edu/dspira/course/). Come here to change something, or to get the notebooks and analysis scripts.

**Related:** most of the labs use GNU Radio. Labs 6 and 7 use the telescope lessons in [dspira-lessons](https://github.com/WVURAIL/dspira-lessons/tree/new-site).

Pranav Sanghavi and Kevin Bandura wrote the labs in 2017 for DSPIRA (Digital Signal Processing in Radio Astronomy), a summer program for high school teachers at West Virginia University.

## What is here

| Path | What it is |
| --- | --- |
| [pages/course.md](pages/course.md) | The Course page, which puts everything in order |
| [_posts](_posts/) | The labs and the lecture pages |
| [assets/lessons/lectures](assets/lessons/lectures/) | The slides, as PDF and PowerPoint, with their credits |
| [lesson-examples](lesson-examples/) | Notebooks, analysis scripts and sample data |
| [pages/history.md](pages/history.md), [assets/history](assets/history/) | Earlier experiments and lab photographs |
| [images](images/) | Pictures, in one folder per lab |

## Which repository do you need?

Each part of the lab's telescope projects has a page on the website and a repository:

| You want to | On the website | Repository |
| --- | --- | --- |
| Teach a class with ready activities and worksheets | [For teachers](https://rail.wvu.edu/dspira/teach/) | [cra](https://github.com/WVURAIL/cra/tree/new-site) |
| Learn the subject, from signals to observations | [Course](https://rail.wvu.edu/dspira/course/) | **This one** |
| Build a horn telescope and observe with it | [Build a telescope](https://rail.wvu.edu/dspira/start/) | [dspira-lessons](https://github.com/WVURAIL/dspira-lessons/tree/new-site) |
| Run the telescope software, or use its GNU Radio blocks | [Telescope software](https://rail.wvu.edu/dspira/software/) | [gr-radio_astro](https://github.com/WVURAIL/gr-radio_astro/tree/new-site), where the package is called gr-rail |
| Make the telescope's amplifier | [Amplifier](https://rail.wvu.edu/dspira/hardware/) | [os_radio_astro_hw](https://github.com/WVURAIL/os_radio_astro_hw/tree/new-site) |
| Read what other telescope builders made and measured | [LightWork memos](https://rail.wvu.edu/lightwork/) | [lightwork](https://github.com/WVURAIL/lightwork/tree/new-site) |
| See how a search for pulsars works | [Pulsar search](https://rail.wvu.edu/dspira/research-examples/) | [gr-transient](https://github.com/WVURAIL/gr-transient/tree/new-site) |
| Change the website itself | [rail.wvu.edu](https://rail.wvu.edu/) | [rail.wvu.github.io](https://github.com/WVURAIL/rail.wvu.github.io) |

[This picture](https://github.com/WVURAIL/rail.wvu.github.io/blob/main/.github/REPOSITORIES.md) shows how they fit together.

## Two versions

- **`new-site`**, this branch, is the current version.
- **`main`** is the original site from 2017, online at [wvurail.org/dspira](https://wvurail.org/dspira/). Lesson plans, papers and other websites link to it, so it gets fixes only.

Never merge one into the other.

## Change something

1. Edit the file on this branch. For a pull request, choose `new-site` as the base; GitHub suggests `main`.
2. A check builds the whole website with your change.
3. After the merge, the page is online within a day.

You do not need a GitHub account for this. You can email a correction or a draft to rail@wvu.edu.

To work on your own computer, download only this branch:

```sh
git clone --branch new-site --single-branch https://github.com/WVURAIL/dspira.git
```

[The contributor guide](https://github.com/WVURAIL/rail.wvu.github.io/blob/main/dspira/CONTRIBUTING.md) explains how to add a lesson or slides.
[This page](https://github.com/WVURAIL/rail.wvu.github.io/blob/main/dspira/README.md#preview-the-site) shows how to preview the website with your copy of this branch: add `--course` and the name of its folder.

## License

MIT, see [LICENSE](LICENSE). [LICENSE.txt](LICENSE.txt) and the [slide credits](assets/lessons/lectures/README.md) list the parts that others wrote.
