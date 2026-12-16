#!/usr/bin/env python3
"""Keep old download addresses working after source files move."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
from urllib.parse import urlparse
from urllib.request import urlopen

from version_downloads import version_downloads
from publish_hardware import MANIFEST as HARDWARE_MANIFEST, publish_hardware
from publish_notebooks import MANIFEST as NOTEBOOK_MANIFEST, publish_notebooks

MANIFEST = Path(__file__).resolve().parents[1] / '_data/legacy_assets.json'


def inside(site, name):
    relative = PurePosixPath(name)
    if not name or relative.is_absolute() or '..' in relative.parts or '\\' in name:
        raise ValueError('Unsafe asset path: ' + name)
    target = (site / name).resolve()
    if site not in target.parents:
        raise ValueError('Asset path leaves the site: ' + name)
    return target


def download(url):
    with urlopen(url, timeout=60) as response:
        data = response.read(50_000_001)
    if len(data) > 50_000_000:
        raise ValueError('Compatibility asset exceeds 50 MB: ' + url)
    return data


SNAPSHOTS = Path(__file__).resolve().parent / 'compatibility'


def publish(site, manifest, fetch=download, snapshots=SNAPSHOTS):
    site = Path(site).resolve()
    entries = manifest['files']
    seen = set()
    for entry in entries:
        old = entry['legacy']
        inside(site, old)
        if old in seen:
            raise ValueError('Repeated legacy address: ' + old)
        seen.add(old)
        if sum(key in entry for key in ('source', 'snapshot', 'url')) != 1:
            raise ValueError('Expected one source per legacy asset: ' + old)
        if 'snapshot' in entry:
            file = inside(Path(snapshots).resolve(), entry['snapshot'])
            if file.suffix != '.payload' or not re.fullmatch(r'[0-9a-f]{64}', entry.get('sha256', '')):
                raise ValueError('Invalid frozen download: ' + old)
        elif 'source' in entry:
            if inside(site, entry['source']) == inside(site, old):
                raise ValueError('An asset cannot alias itself: ' + old)
        else:
            url = urlparse(entry['url'])
            if (url.scheme != 'https' or url.netloc != 'raw.githubusercontent.com'
                    or not re.match(r'^/WVURAIL/[^/]+/[0-9a-f]{40}/.+', url.path)
                    or url.query or url.fragment or not re.fullmatch(r'[0-9a-f]{64}', entry.get('sha256', ''))):
                raise ValueError('External assets require a pinned GitHub revision and SHA256: ' + old)

    for entry in entries:
        target = inside(site, entry['legacy'])
        if 'source' in entry:
            source = inside(site, entry['source'])
            if not source.is_file():
                raise ValueError('Missing published asset: ' + entry['source'])
            data = source.read_bytes()
        else:
            if 'snapshot' in entry:
                data = inside(Path(snapshots).resolve(), entry['snapshot']).read_bytes()
            else:
                data = fetch(entry['url'])
            if hashlib.sha256(data).hexdigest() != entry['sha256']:
                raise ValueError('Compatibility asset checksum mismatch: ' + entry['legacy'])
        if target.exists() and (not target.is_file() or target.read_bytes() != data):
            raise ValueError('An existing page or asset would be replaced: ' + entry['legacy'])
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
    return len(entries)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--site', type=Path, default=Path('_site'))
    parser.add_argument('--manifest', type=Path, default=MANIFEST)
    parser.add_argument('--hardware-revision', help='Hardware source commit; defaults to the current main revision')
    parser.add_argument('--notebook-revision', help='Research notebook source commit; defaults to the current main revision')
    args = parser.parse_args()
    count = publish(args.site, json.loads(args.manifest.read_text()))
    print(f'Preserved {count} legacy download addresses.')
    hardware = publish_hardware(args.site, json.loads(HARDWARE_MANIFEST.read_text()), args.hardware_revision)
    print(f"Published {len(hardware['files'])} hardware documents from {hardware['revision']}.")
    notebooks = publish_notebooks(args.site, json.loads(NOTEBOOK_MANIFEST.read_text()), args.notebook_revision)
    print(f"Published {len(notebooks['notebooks'])} notebook examples from their source files.")
    updated = version_downloads(args.site)
    print(f'Updated {updated} document links with file versions.')


if __name__ == '__main__':
    main()
