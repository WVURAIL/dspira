const assert = require('node:assert/strict');
const { test } = require('node:test');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const LESSONS = ['How to Calibrate the Horn Telescope Observing browser',
  'Installing GNU Radio Software setup', 'Fourier analysis Digital signal processing browser worksheet'];
const PAGES = ['Telescope kits starter kit receiver', 'Teacher downloads PowerPoint slides'];

function fixture(query = '', browser = {}, lessons = LESSONS, otherPages = PAGES) {
  const element = () => ({ hidden: false, value: '', textContent: '', events: {},
    addEventListener(type, fn) { this.events[type] = fn; }, focus() {} });
  const related = element();
  const input = element(), count = element(), jump = element(), clear = element(), noTelescope = element();
  const controls = { '#lesson-filter': input, '.filter__count': count,
    '[data-results-link]': jump, '[data-clear-filter]': clear, '#no-telescope': noTelescope,
    '[data-related-pages]': related };
  const filter = { hidden: true, querySelector: selector => controls[selector] };
  const cards = lessons
    .map((text, i) => ({
      hidden: false, getAttribute: () => text, activity: i === 2 ? element() : null,
      querySelector(selector) { return selector === '[data-no-telescope]' ? this.activity : null; }
    }));
  const pages = otherPages.map(text => ({ ...element(), text, getAttribute: () => text }));
  const groups = cards.map(card => ({ hidden: false, querySelector: () => card.hidden ? null : card }));
  const intros = cards.map(element);
  const win = { ...browser, location: { href: 'https://example.test/dspira/all/' + query }, events: {},
    addEventListener(type, fn) { this.events[type] = fn; } };
  win.history = { state: null, replaceState(state, title, url) { win.location.href = url; } };
  const document = {
    querySelector: selector => selector === '[data-lesson-filter]' ? filter : null,
    querySelectorAll: selector => ({ '.lesson-card[data-search]': cards,
      '[data-module]': groups, '[data-module-intro]': intros,
      '[data-page-search]': pages }[selector] || [])
  };
  vm.runInNewContext(readFileSync(join(__dirname, '../assets/js/lessons.js'), 'utf8'),
    { window: win, document, navigator: {}, ...browser, URL, setTimeout, clearTimeout });
  return { input, count, jump, clear, cards, groups, intros, win, noTelescope, pages, related };
}

test('a lesson visit leaves sibling applications’ caches and workers untouched', async () => {
  const calls = [];
  const worker = { scope: 'https://example.test/lab/', unregister: () => calls.push('unregister') };
  const browser = {
    navigator: { serviceWorker: { getRegistrations: async () => [worker] } },
    caches: { keys: async () => ['other-lab'], delete: name => calls.push(name) }
  };
  fixture('', browser);
  fixture('', browser);
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(calls, []);
});

test('the equipment filter selects a real activity, even when a telescope guide also mentions a browser', () => {
  const f = fixture('?q=browser&from=class#lesson-results');
  assert.deepEqual(f.cards.map(c => c.hidden), [false, true, false]);
  assert.ok(f.cards[2].activity.hidden);
  f.noTelescope.checked = true;
  f.noTelescope.events.change();
  assert.equal(new URL(f.win.location.href).searchParams.get('no_telescope'), '1');
  assert.deepEqual(f.cards.map(c => c.hidden), [true, true, false]);
  assert.equal(f.cards[2].activity.hidden, false);
  f.input.value = 'calibration'; f.input.events.input();
  assert.ok(f.cards.every(c => c.hidden));
  f.clear.events.click();
  assert.ok(f.cards.every(c => !c.hidden));
  assert.equal(f.noTelescope.checked, false);
  assert.equal(f.win.location.href, 'https://example.test/dspira/all/?from=class#lesson-results');
});

test('the no-telescope link works without a search term and follows history changes', () => {
  const f = fixture('?no_telescope=1');
  assert.equal(f.noTelescope.checked, true);
  assert.equal(f.count.textContent, '1 of 3 lessons match');
  assert.equal(f.clear.hidden, false);
  assert.equal(f.jump.hidden, false);
  assert.ok(f.intros.every(i => i.hidden));
  f.win.location.href = 'https://example.test/dspira/all/?q=worksheet';
  f.win.events.popstate();
  assert.equal(f.noTelescope.checked, false);
  assert.equal(f.cards[2].activity.hidden, true);
  assert.equal(f.cards[2].hidden, false);
});

test('a natural calibration query finds its differently inflected title', () => {
  const f = fixture(); f.input.value = 'CALIBRATION'; f.input.events.input();
  assert.deepEqual(f.cards.map(c => c.hidden), [false, true, true]);
  assert.deepEqual(f.groups.map(c => c.hidden), [false, true, true]);
  assert.equal(f.count.textContent, '1 of 3 lessons match');
  assert.equal(f.jump.hidden, false);
  assert.ok(f.intros.every(i => i.hidden));
});

test('word variants and multiple terms work without depending on word order', () => {
  const f = fixture(); f.input.value = 'radio installation'; f.input.events.input();
  assert.deepEqual(f.cards.map(c => c.hidden), [true, false, true]);
});

test('a shared URL restores the query and results', () => {
  const f = fixture('?q=calibration');
  assert.equal(f.input.value, 'calibration');
  assert.equal(f.cards[0].hidden, false);
  assert.equal(f.cards[1].hidden, true);
});

test('Back and page restoration use the saved URL', () => {
  const f = fixture(); f.input.value = 'Fourier'; f.input.events.input();
  assert.equal(new URL(f.win.location.href).searchParams.get('q'), 'Fourier');
  f.input.value = ''; f.win.events.pageshow();
  assert.equal(f.input.value, 'Fourier');
  assert.deepEqual(f.cards.map(c => c.hidden), [true, true, false]);
});

test('no-match queries offer recovery and clear preserves other URL parameters', () => {
  const f = fixture('?from=class#lesson-results');
  f.input.value = 'not-a-real-topic'; f.input.events.input();
  assert.ok(f.cards.every(c => c.hidden));
  assert.equal(f.jump.hidden, true);
  assert.equal(f.clear.hidden, false);
  assert.match(f.count.textContent, /No lessons match/);
  f.clear.events.click();
  assert.ok(f.cards.every(c => !c.hidden));
  assert.equal(f.win.location.href, 'https://example.test/dspira/all/?from=class#lesson-results');
  assert.equal(f.count.textContent, '');
});

test('Escape clears both the field and its saved query', () => {
  const f = fixture('?q=calibration'); f.input.events.keydown({key:'Escape'});
  assert.equal(f.input.value, '');
  assert.equal(new URL(f.win.location.href).searchParams.has('q'), false);
});

test('plural and past-tense calibration variants resolve to the same lesson', () => {
  for (const word of ['calibrate', 'calibrated', 'calibrating', 'calibration', 'calibrations']) {
    const f = fixture(); f.input.value = word; f.input.events.input();
    assert.equal(f.cards[0].hidden, false, word);
    assert.equal(f.cards[1].hidden, true, word);
  }
});

const search = (f, words) => { f.input.value = words; f.input.events.input(); return f.cards.map(c => !c.hidden); };

test('joined words, plurals and filler words find the same lessons', () => {
  const f = fixture();
  for (const words of ['GNURadio', 'gnu radio', 'gnu-radio', 'install gnuradio', 'How do I install GNU Radio?']) {
    assert.deepEqual(search(f, words), [false, true, false], words);
  }
  for (const words of ['worksheet', 'worksheets', 'browsers worksheets']) {
    assert.deepEqual(search(f, words), [false, false, true], words);
  }
  const g = fixture('', {}, ['Hydrogen at 21 cm', 'RTL-SDR settings', 'Our galaxy', 'Soldering the boxes']);
  assert.deepEqual(search(g, '21cm'), [true, false, false, false]);
  assert.deepEqual(search(g, 'rtlsdr'), [false, true, false, false]);
  assert.deepEqual(search(g, 'galaxies'), [false, false, true, false]);
  assert.deepEqual(search(g, 'box'), [false, false, false, true]);
});

test('words that only meet across a gap do not match', () => {
  const f = fixture('', {}, ['lessons until noon']);
  assert.deepEqual(search(f, 'sun'), [false]);
});

test('other pages appear when they match, and all of them when nothing does', () => {
  const f = fixture();
  assert.equal(f.related.hidden, true);
  search(f, 'kits');
  assert.deepEqual(f.pages.map(p => p.hidden), [false, true]);
  assert.equal(f.related.hidden, false);
  assert.match(f.count.textContent, /these pages may help/);
  search(f, 'calibration');
  assert.equal(f.related.hidden, true);
  search(f, 'not-a-real-topic');
  assert.deepEqual(f.pages.map(p => p.hidden), [false, false]);
  f.clear.events.click();
  assert.equal(f.related.hidden, true);
});

// Searches that people type, checked against the built lesson list. Each row
// is a search, then addresses that must be among the results. A page that is
// not a lesson is written with its title.
const SEARCHES = [
  ['RTL-SDR', '/SDR', '/Spectrometer_sourceblock_settings'], ['rtl', '/SDR'], ['rtlsdr', '/SDR'],
  ['airspy', '/SDR', '/Spectrometer_sourceblock_settings'], ['pluto', '/PlutoSDR_installation'], ['limesdr', '/Spectrometer_sourceblock_settings'],
  ['GNURadio', '/GNURadio_Installation'], ['gnu radio', '/GNURadio_Installation'], ['What is Ubuntu?', '/Ubuntu_Installation'],
  ['linux cheat sheet', '/CommandLine_and_Git/'], ['raspberry pi', '/RaspberryPi'], ['mac', '/RaspberryPi-OsInstall'],
  ['chromebook', '/HowFastAreWeMoving', '/MakingWavesFourier', 'Wave explorer'], ['middle school', '/HowFastAreWeMoving', '/ObserveTools'],
  ['high school', '/EarthAroundSun', '/Astro_MWG'], ['college', '/Astronomy_VelocityCurve_Overview'],
  ['worksheets', '/HowFastAreWeMoving', 'Teacher downloads'], ['answer key', 'Teacher downloads'], ['powerpoint', 'Teacher downloads'],
  ['kit', 'Telescope kits'], ['kits', 'Telescope kits'], ['cost', '/Horn_Construction_Information', '/LNA', 'Telescope kits'], ['price', '/LNA'],
  ['dark matter', '/Astronomy_VelocityCurve_Overview', '/Astronomy_Lecture_Recordings/'], ['rotation curves', '/Astronomy_VelocityCurve_Overview'],
  ['doppler', '/ObserveTools', '/EarthAroundSun'], ['doppler effect', '/ObserveTools', '/EarthAroundSun'], ['redshift', '/EarthAroundSun'],
  ['light', '/ObserveTools'], ['21 cm', '/HornOperation_Intro', '/Observations/'], ['21cm', '/HornOperation_Intro'], ['hydrogen line', '/HornOperation_Intro'],
  ['drift scan', '/Observations/', 'Institute labs and drift scan'], ['notebooks', '/Observations/', 'Notebooks'], ['pulsar', 'Notebooks'],
  ['memo', 'LightWork memos'], ['soldering', '/DetailedLNAInstructions', '/assemblingcan', '/LNA'], ['cradle assembly', '/cradle-and-stand/'],
  ['intro video', '/HornTelescope_IntroVideo'], ['stellarium', '/ObserveTools'], ['spreadsheets', '/EarthAroundSun', '/Astro_MWG'],
  ['fourier transform', '/MakingWavesFourier'], ['interferometer', '/SettingUp2HornInterferometer', '/Interferometry'],
  ['how do I build a telescope', '/BuildingHornTelescope_Overview'], ['calibrating', '/HornOperation_Calibration'],
];
const built = join(__dirname, '../_site/all/index.html');
test('everyday searches find their lessons', { skip: !process.env.CI && !existsSync(built) && 'build the site first' }, () => {
  const text = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const html = readFileSync(built, 'utf8');
  const read = pattern => [...html.matchAll(pattern)].map(m => [text(m[1]), text(m[2])]);
  const lessons = read(/class="lesson-card" data-search="([^"]*)"[\s\S]*?<h3[^>]*><a[^>]*href="\/dspira([^"]*)"/g);
  const pages = read(/data-page-search="([^"]*)"><a[^>]*>([^<]*)<\/a>/g);
  assert.ok(lessons.length >= 40 && pages.length >= 8, `${lessons.length} lessons and ${pages.length} pages read`);
  const f = fixture('', {}, lessons.map(x => x[0]), pages.map(x => x[0]));
  const missing = [];
  for (const [words, ...wanted] of SEARCHES) {
    search(f, words);
    const found = lessons.filter((x, i) => !f.cards[i].hidden).map(x => x[1])
      .concat(pages.filter((x, i) => !f.pages[i].hidden).map(x => x[1]));
    if (process.env.SHOW_SEARCHES) console.log(`${words}: ${f.count.textContent}: ${found.join(' ')}`);
    for (const want of wanted) if (!found.includes(want)) missing.push(`"${words}" does not find ${want}`);
    if (lessons.length === f.cards.filter(c => !c.hidden).length) missing.push(`"${words}" finds every lesson`);
  }
  assert.deepEqual(missing, []);
});
