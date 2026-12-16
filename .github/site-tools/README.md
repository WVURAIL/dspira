# Lesson stylesheet checks

The stylesheet trimmer, tests and locked dependencies come from the WVU RAIL
lab site, commit ebaef70170bc770905f01e5f7bff1432d3a6a51f, under the original
.github/site-tools paths. This copy runs in the lesson checkout. The parent
lab build uses its own copy when processing both sites together.

Run npm ci and npm test in this directory. The lesson build passes the path
of its single stylesheet to scripts/trim_styles.mjs after Jekyll finishes.
