/* Rules with no page code in them, so tests/check.js can run them in Node. */
const course = slug => COURSES.find(c => c.slug === slug);
const product = slug => PRODUCTS.find(p => p.slug === slug);
const money = pence => pence == null ? 'Ask us' : '£' + (pence / 100).toLocaleString('en-GB', { minimumFractionDigits: pence % 100 ? 2 : 0, maximumFractionDigits: 2 });
const money2 = pence => '£' + (pence / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const clock = h => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`;

/* UK day and time, whatever the visitor's time zone. */
function ukNow(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(d).map(x => [x.type, +x.value]));
  const date = new Date(p.year, p.month - 1, p.day);
  return { date, day: date.getDay(), hour: p.hour + p.minute / 60 };
}

function openStatus({ day, hour }) {
  const at = d => SITE.hours.find(h => h.day === d % 7), today = at(day);
  if (today.status === 'open') {
    if (hour < today.from) return { state: 'closed', text: `Closed now, opens at ${clock(today.from)} today` };
    if (hour < today.to) return { state: 'open', text: `Open until ${clock(today.to)}` };
    if (today.evening && hour < today.evening[1]) return { state: 'appointment', text: `Open ${clock(today.evening[0])} to ${clock(today.evening[1])} on pool nights` };
  }
  if (today.status === 'appointment') return { state: 'appointment', text: 'By appointment today, call us' };
  for (let i = 1; i <= 7; i++) {
    const d = at(day + i);
    if (d.status === 'open') return { state: 'closed', text: `Closed, opens ${i === 1 ? 'tomorrow' : DAYS[d.day]} at ${clock(d.from)}` };
  }
}

/* "Which course is right for me?" age is the youngest age in the chosen band; held is a certificate rank. */
function pickCourse(age, held, time) {
  const by = (short, days, long) => ({ short, days, long })[time];
  if (age < 10) return time === 'short' ? 'bubble-maker' : 'seal-team-mission';
  if (held === 0) return by('scuba-experience', 'discover-scuba-diving', 'open-water-course');
  if (held === 1) return by(age < 12 ? 'adventure-dive' : 'enriched-air', 'adventure-diver', age < 12 ? 'adventure-diver' : 'advanced-open-water');
  if (age < 12) return 'navigation';
  if (held === 2) return by('emergency-first-responder', age < 15 ? 'search-and-recovery' : 'deep-diver', 'rescue-diver');
  return by('enriched-air', age < 15 ? 'search-and-recovery' : 'wreck-diver', age < 18 ? 'drysuit-diver' : 'divemaster');
}

const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const nextWeekday = (from, day) => addDays(from, (day - from.getDay() + 7) % 7);
/* Next occurrence of e.g. the 2nd Sunday in June. n = -1 means the last one. */
function yearly(today, month, day, n) {
  for (let y = today.getFullYear(); ; y++) {
    const last = new Date(y, month + 1, 0);
    const d = n < 0 ? addDays(last, -((last.getDay() - day + 7) % 7)) : addDays(nextWeekday(new Date(y, month, 1), day), 7 * (n - 1));
    if (d >= today) return d;
  }
}
function tripStart(t, today) { return t.starts === 'coastal' ? yearly(today, 5, 6, -1) : nextWeekday(addDays(today, t.starts), 6); }

/* Sample calendar, always relative to today. */
const EVENT_TYPES = { pool: 'Pool night', course: 'Course', 'uk-dive': 'UK dive day', overseas: 'Overseas trip', social: 'Social', closed: 'Shop closed' };
function sampleEvents(today) {
  const wed = nextWeekday(today, 3), sat = nextWeekday(today, 6), ev = [];
  const add = (start, type, title, link, end) => ev.push({ start, type, title, link, end });
  for (let i = 0; i < 6; i++) add(addDays(wed, i * 7), 'pool', 'Wednesday pool night', 'courses/scuba-experience');
  [[wed, 1, 'open-water-course'], [wed, 5, 'open-water-course'], [sat, 1, 'emergency-first-responder'], [sat, 2, 'advanced-open-water'], [sat, 3, 'discover-scuba-diving'], [sat, 4, 'drysuit-diver']]
    .forEach(([d, w, s]) => add(addDays(d, w * 7), 'course', course(s).name + ' starts', 'courses/' + s));
  [5, 6, 7].forEach(m => add(yearly(today, m, 0, 2), 'uk-dive', ['Shingle Bay', 'Seal Island', 'Long Bay'][m - 5] + ' dive day', 'dive-sites'));
  TRIPS.filter(t => !t.past).forEach(t => { const s = tripStart(t, today); add(s, t.starts === 'coastal' ? 'uk-dive' : 'overseas', t.title, 'trips/' + t.slug, addDays(s, t.nights)); });
  add(yearly(today, 11, 6, 2), 'social', 'Club Christmas party', 'club');
  add(today.getMonth() + today.getDate() === 1 ? today : new Date(today.getFullYear() + 1, 0, 1), 'closed', "Closed for New Year's Day", 'contact');
  return ev.sort((a, b) => a.start - b.start);
}

/* Search, with the words people actually use. */
const SYNONYMS = { nitrox: 'enriched air', 'try dive': 'scuba experience', 'try-dive': 'scuba experience', dsd: 'discover scuba diving', 'stab jacket': 'bcd', 'first aid': 'emergency first responder', cpr: 'emergency first responder', voucher: 'gift voucher', tank: 'cylinder' };
function search(q) {
  q = q.trim().toLowerCase();
  if (q.length < 2) return [];
  const terms = [q, SYNONYMS[q]].filter(Boolean);
  const hit = text => terms.some(t => t.split(/\s+/).every(w => text.toLowerCase().includes(w)));
  return [
    ['Courses', COURSES.filter(c => hit(c.name + ' ' + c.summary)).map(c => [c.name, 'courses/' + c.slug, money(c.price)])],
    ['Shop', PRODUCTS.filter(p => hit(p.name + ' ' + p.groups)).map(p => [p.name, `shop/${p.dept}/${p.slug}`, (p.from ? 'From ' : '') + money(p.price)])],
    ['Hire and servicing', [...HIRE.filter(h => hit(h[0])).map(h => [h[0] + ' hire', 'hire', money(h[1]) + ' a day']), ...SERVICES.filter(s => hit(s[0])).map(s => [s[0], 'servicing', 'From ' + money(s[1])])]],
    ['Trips and dive sites', [...TRIPS.filter(t => hit(t.title + ' ' + t.intro)).map(t => [t.title, 'trips/' + t.slug, t.past ? 'Past trip' : 'Sample trip']), ...SITES.filter(s => hit(s.name + ' ' + s.what)).map(s => [s.name, 'dive-sites', 'Dive site'])]],
    ['Articles', ARTICLES.filter(a => hit(a.title + ' ' + a.sum)).map(a => [a.title, 'articles/' + a.slug, a.cat])],
  ].filter(g => g[1].length);
}
