#!/usr/bin/env python3
"""Check that titles and headings follow one style.

    python3 tools/check_headings.py               # a fraction of a second
    python3 tools/check_headings.py --self-test

Titles and headings use sentence case: capitalize the first word, the first
word after a colon or question mark, and names. They do not end in a colon,
or in a period unless they hold two full sentences. Names that keep their capitals are listed in tools/heading_names.txt.
"""
import glob
import re
import sys

NAMES = 'tools/heading_names.txt'
SOURCES = ('_posts/*.md', 'categories/*/*.md', 'pages/*', '*/index.md', 'index.html')


def problems(text, names):
    """Say what is wrong with one title or heading."""
    text = re.sub(r'\{[:#%{].*?\}+|`[^`]*`|\*|\]\([^)]*\)|\[', '', text).strip()
    sentences = re.search(r'[a-z]\. [A-Z]', text)
    if text.endswith((':', '.')) and not sentences:
        yield 'ends in "%s"' % text[-1]
    for name in sorted((name for name in names if ' ' in name), key=len, reverse=True):
        text = re.sub(r'\b%s\b' % re.escape(name), 'x', text)
    starts = True
    for word in text.split():
        bare = re.sub(r"['’]s$", '', word.strip('.,:;?!()"“”‘’'))
        capital = re.fullmatch(r"[A-Z][a-z'’]+", bare)
        if capital and not starts and bare not in names:
            yield '"%s" should be "%s"' % (bare, bare.lower())
        ends = word.rstrip('"”)').endswith((':', '?', '!'))
        if ends or re.search('[A-Za-z]', bare):
            starts = ends or word.endswith('.')


def headings(path):
    """Yield the line number and text of each title and heading in a file."""
    code = False
    with open(path, encoding='utf-8') as handle:
        for number, line in enumerate(handle, 1):
            if re.match(r'\s*(```|~~~)', line):
                code = not code
            if code:
                continue
            found = re.match(r'#{1,6}\s+(.+)', line) if path.endswith('.md') else None
            found = found or re.match(r'title:\s*(.+)', line)
            if found:
                yield number, found[1].strip().strip('"\'')
            for text in re.findall(r'<h[1-6][^>]*>([^<{]+)</h', line):
                yield number, text


def self_test():
    """Check the rules themselves."""
    names = {'Fourier', 'Milky Way', 'GNU Radio', 'Earth'}
    good = ['Fourier series', '3.2. A square wave', 'Filters: Two kinds', 'Observe the Milky Way',
            "Earth's motion", 'How fast? Measure it', '1.10. GNU Radio example', 'FIR and SDR filters',
            'Exercise 2: Extracting tones', 'Build a horn. Observe the Milky Way.']
    bad = ['Fourier Series', 'A sawtooth wave.', 'Some pointers:', 'Observe The Milky Way']
    assert not [text for text in good if list(problems(text, names))]
    assert not [text for text in bad if not list(problems(text, names))]
    print('Heading rules work.')


def main():
    """Check every page."""
    if '--self-test' in sys.argv:
        return self_test()
    with open(NAMES, encoding='utf-8') as handle:
        names = {line.strip() for line in handle if line.strip() and not line.startswith('#')}
    count = failed = 0
    for path in sorted({p for source in SOURCES for p in glob.glob(source) if p.endswith(('.md', '.html'))}):
        for number, text in headings(path):
            count += 1
            for problem in problems(text, names):
                failed += 1
                print('::error file=%s,line=%d::Heading "%s": %s.' % (path, number, text, problem))
    if failed:
        sys.exit('Use sentence case with no closing period or colon. Add real names to %s.' % NAMES)
    if count < 200:
        sys.exit('Only %d headings found; the check is not reading the pages.' % count)
    print('%d titles and headings follow one style.' % count)


if __name__ == '__main__':
    main()
