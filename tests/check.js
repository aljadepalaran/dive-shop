// Run with: node tests/check.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const app = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
const src = ['data', 'logic', 'samples'].map(f => fs.readFileSync(path.join(__dirname, '../js', f + '.js'), 'utf8')).join('\n');
new Function(src + '\n' + app); // the scripts share one scope, so this fails if two declare the same name
new Function('assert', 'app', src + `
  assert.equal(COURSES.length, 24); assert.equal(HIRE.length, 14); assert.equal(SERVICES.length, 8);
  assert.equal(PRODUCTS.length + product('gift-voucher').options.length - 1, 99);
  assert.equal(new Set(PRODUCTS.map(p => p.slug)).size, PRODUCTS.length);
  assert(PRODUCTS.every(p => p.price > 0));
  assert.equal(TEAM.flatMap(t => t[2]).length, 25); assert.equal(ARTICLES.length, 16); assert.equal(SITES.length, 5);
  COURSES.forEach(c => c.next.forEach(n => assert(course(n), n)));
  Object.values(ROUTES).flat().forEach(([s]) => assert(course(s), s));

  // The finder always gives a course the diver is old enough and qualified for.
  for (const age of [8, 10, 12, 15, 18]) for (const held of [0, 1, 2, 3]) for (const t of ['short', 'days', 'long']) {
    const c = course(pickCourse(age, held, t));
    assert(c && (!c.age || c.age <= age) && (age < 10 || c.req <= held), String([age, held, t]));
  }

  const st = (day, hour) => openStatus({ day, hour }).text;
  assert.equal(st(3, 11), 'Open until 4pm'); assert.equal(st(3, 17), 'Open 7pm to 8pm on pool nights');
  assert.equal(st(3, 20), 'Closed, opens tomorrow at 12pm'); assert.equal(st(2, 11), 'By appointment today, call us');
  assert.equal(st(6, 18), 'Closed, opens Wednesday at 10am'); assert.equal(st(4, 9), 'Closed now, opens at 12pm today');
  assert.equal(ukNow(new Date('2026-07-01T23:30:00Z')).day, 4); // British Summer Time

  for (let i = 0; i < 366; i++) { const d = new Date(2027, 0, 1 + i), ev = sampleEvents(d); assert(ev.length === 20 && ev.every(e => e.start >= d), String(d)); }
  for (const [q, name] of [['nitrox', 'Enriched Air (Nitrox)'], ['try dive', 'Scuba Experience'], ['DSD', 'Discover Scuba Diving'], ['first aid', 'Emergency First Responder']]) assert(search(q)[0][1].some(r => r[0] === name), q);
  assert(search('stab jacket').some(g => g[0] === 'Shop'));

  // Every photo on the site has a sample picture.
  const literal = [...app.matchAll(/photo\\(\\d+, \\d+, '([^']+)'(?:, undefined, '[^']+')?\\)/g)].map(m => m[1]);
  assert.equal(literal.length, 10);
  const art = [...literal, ...[COURSES, SITES, TRIPS, ARTICLES].flat().map(x => x.photo), ...DEPARTMENTS.map(d => d.slug), ...PRODUCTS.flatMap(p => [p.name, 'detail:' + p.name, 'held:' + p.name]), ...TEAM.flatMap(t => t[2]).map(n => 'face:' + n)];
  for (const key of art) { const svg = sampleArt(key); assert(svg && !/undefined|NaN/.test(svg), key); }
`)(assert, app);
console.log('All checks passed');
