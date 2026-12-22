/* Page templates and a small hash router. Content is in data.js, rules are in logic.js. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const NOW = ukNow(), TODAY = NOW.date, EVENTS = sampleEvents(TODAY);
const fmt = (d, o = { weekday: 'long', day: 'numeric', month: 'long' }) => d.toLocaleDateString('en-GB', o).replace(',', '');
const fmtYear = d => fmt(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const tel = 'tel:' + SITE.phone.replace(/\s/g, ''), mail = 'mailto:' + SITE.email;
const list = (items, cls = '') => `<ul class="${cls}">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
const btn = (href, text, cls = '') => `<a class="btn ${cls}" href="#/${href}">${text}</a>`;
const link = (href, text) => `<a href="#/${href}">${text}</a>`;
const icon = p => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const I = {
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 20 20', basket: 'M4 9h16l-1.6 10H5.6L4 9ZM8.5 9 11 4M15.5 9 13 4',
  menu: 'M4 7h16M4 12h16M4 17h16', chev: 'm7 10 5 5 5-5',
};

/* ---------- Building blocks ---------- */

/* Placeholder showing the size and subject of the photo to take. To use a real photo, replace the call with an <img>.
   kind: people, water or kit (sets the tint). */
function photo(w, h, subject, kind = 'water', cls = '') {
  const shape = w === h ? 'Square' : w > h ? 'Landscape' : 'Portrait';
  return `<div class="photo ${kind} ${cls}" style="aspect-ratio:${w}/${h}" role="img" aria-label="Photo to come: ${esc(subject)}"><div aria-hidden="true"><b>${w} × ${h} px</b><i>${shape}</i><span>${subject}</span></div></div>`;
}
/* Explicit roles keep table meaning when CSS stacks the rows on phones. */
function table(caption, heads, rows, cls = '') {
  return `<table class="data ${cls}" role="table"><caption>${caption}</caption><thead role="rowgroup"><tr role="row">${heads.map(h => `<th role="columnheader" scope="col">${h}</th>`).join('')}</tr></thead>
  <tbody role="rowgroup">${rows.map(r => `<tr role="row">${r.map((c, i) => i ? `<td role="cell" data-l="${heads[i]}"><span>${c}</span></td>` : `<th role="rowheader" scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
}
const WAVE = '<svg class="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34C240 4 430 4 700 28s500 34 740 2V64H0Z"/></svg>';
const head = (title, intro, { plain, extra = '', crumb } = {}) => `<div class="head ${plain ? 'plain' : ''}"><div class="wrap">${crumb ? `<nav aria-label="Breadcrumb" class="crumb">${link(...crumb)}</nav>` : ''}<h1 tabindex="-1">${title}</h1>${intro ? `<p class="lead">${intro}</p>` : ''}${extra}</div>${plain ? '' : WAVE}</div>`;
const section = (body, cls = '', id = '') => `<section class="sec ${cls}" ${id && `id="${id}"`}><div class="wrap">${body}</div></section>`;
const notice = html => `<div class="notice">${html}</div>`;
const price = c => money(c.price) + (c.unit ? ` <small>${c.unit}</small>` : '');
const ageText = c => c.ageText || (c.age ? `${c.age} and over` : 'Ask us');
const facts = pairs => `<dl class="facts">${pairs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const callUs = `<p>Would you rather talk? Call <a href="${tel}">${SITE.phone}</a> or email <a href="${mail}">${SITE.email}</a>.</p>`;

const courseRow = c => `<li class="row"><div><h3>${link('courses/' + c.slug, c.name)}</h3><p>${c.summary}</p></div>
  <dl><div><dt>Age</dt><dd>${ageText(c)}</dd></div><div><dt>Time</dt><dd>${c.duration || 'Ask us'}</dd></div></dl><strong>${price(c)}</strong></li>`;
const courseRows = cs => `<ul class="rows">${cs.map(courseRow).join('')}</ul>`;
const route = (stops, here) => `<ol class="route">${stops.map(([s, age]) => `<li ${s === here ? 'aria-current="step"' : ''}>${link('courses/' + s, course(s).name)}<span>${age ? `Age ${age}, ` : ''}${price(course(s))}</span></li>`).join('')}</ol>`;
const eventRow = e => `<li class="event"><div class="date"><b>${e.start.getDate()}</b><span>${fmt(e.start, { month: 'short' })}</span></div>
  <div><h3>${link(e.link, e.title)}</h3><p>${fmtYear(e.start)}${e.end ? ` to ${fmt(e.end)}` : ''}</p></div><span class="tag t-${e.type}">${EVENT_TYPES[e.type]}</span></li>`;
const sampleNote = '<p class="small">Sample dates, to show the layout. Call us for the real ones.</p>';
const faqs = fs => fs.map(([q, a, sample]) => `<details><summary>${q}</summary><p>${a}${sample ? ' <em class="small">(Sample answer, to be confirmed by the shop.)</em>' : ''}</p></details>`).join('');
const hoursList = () => `<ul class="hours">${SITE.hours.map(h => `<li ${h.day === NOW.day ? 'class="today"' : ''}><span>${DAYS[h.day]}${h.day === NOW.day ? ' (today)' : ''}</span><span>${h.status === 'open' ? `${clock(h.from)} to ${clock(h.to)}` : h.status === 'closed' ? 'Closed' : `By appointment, <a href="${tel}">call us</a>`}${h.note ? `<small>${h.note}</small>` : ''}</span></li>`).join('')}</ul>`;
const status = () => { const s = openStatus(NOW); return `<span class="status ${s.state}">${s.text}</span>`; };
const productCard = p => `<li class="product">${photo(800, 800, p.name, 'kit')}<h3>${link(`shop/${p.dept}/${p.slug}`, p.name)}</h3><p class="price">${p.from ? '<small>From</small> ' : ''}${money2(p.price)}</p>${stock(p)}</li>`;
const stock = p => ({ in: '<span class="stock in">In stock</span>', out: '<span class="stock out">Out of stock</span>', check: '<span class="stock check">Check before ordering</span>' })[p.stock];
const visit = () => `<div class="visit"><div><h2>Visit us</h2><p>${status()}</p><address>${SITE.address.join('<br>')}</address><p><a href="${tel}">${SITE.phone}</a><br><a href="${mail}">${SITE.email}</a></p></div><div>${hoursList()}</div>${photo(1200, 900, 'Map of Harbour Street, or the shop front in daylight', 'people')}</div>`;

/* ---------- Forms. Nothing is sent: a valid form shows its confirmation. ---------- */
/* field: [name, label, type, {req, opts, hint, auto}] */
const CONTACT = [['name', 'Your name', 'text', { req: 1, auto: 'name' }], ['email', 'Email', 'email', { auto: 'email', hint: 'Give us an email or a phone number, or both.' }], ['phone', 'Phone', 'tel', { auto: 'tel' }]];
function form(id, fields, button, done) {
  FORM_DONE[id] = done;
  const f = ([n, label, type, { req, opts, hint, auto, value = '' } = {}]) => {
    const i = `${id}-${n}`, attr = `id="${i}" name="${n}" aria-describedby="${i}-e ${i}-h" ${req ? 'required' : ''} ${auto ? `autocomplete="${auto}"` : ''}`;
    const lab = label + (req ? '' : ' <small>optional</small>');
    if (type === 'radio') return `<fieldset class="field"><legend>${label}</legend>${opts.map((o, k) => `<label class="radio"><input type="radio" name="${n}" value="${esc(o)}" ${k ? '' : 'checked'}><span>${o}</span></label>`).join('')}</fieldset>`;
    const input = type === 'select' ? `<select ${attr}>${opts.map(o => `<option>${o}</option>`).join('')}</select>` : type === 'textarea' ? `<textarea rows="4" ${attr}></textarea>` : `<input type="${type}" ${type === 'number' ? 'min="1" inputmode="numeric"' : ''} value="${esc(value)}" ${attr}>`;
    return `<div class="field"><label for="${i}">${hint && !req ? label : lab}</label>${hint ? `<p class="small" id="${i}-h">${hint}</p>` : ''}${input}<p class="error" id="${i}-e"></p></div>`;
  };
  return `<form id="${id}" class="form" novalidate>${fields.map(f).join('')}<button class="btn main">${button}</button><p class="small">Demo site: nothing is sent or stored.</p></form>`;
}
const FORM_DONE = {};
document.addEventListener('submit', e => {
  e.preventDefault();
  const el = e.target, v = Object.fromEntries(new FormData(el)), err = {};
  $$('[required]', el).forEach(i => { if (!i.value.trim()) err[i.name] = 'Fill this in so we can help you.'; });
  $$('input[type=number]', el).forEach(i => { if (i.value && !(+i.value >= 1)) err[i.name] = 'Enter a number, 1 or more.'; });
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) err.email = 'Check the email address. It should look like name@example.com.';
  if ('email' in v && 'phone' in v && !v.email.trim() && !v.phone.trim()) err.email = 'Give us an email or a phone number so we can reply.';
  const c = el.id === 'book' && course(location.hash.split('/')[2]), ages = (v.ages || '').match(/\d+/g) || [];
  if (c && v.ages && !ages.length) err.ages = 'Enter ages as numbers, for example 34, 12.';
  if (c?.age && ages.some(a => +a < c.age)) {
    const alt = Math.min(...ages) >= 8 && c.level === 'beginner' ? ' Bubble Maker takes children from 8.' : ' Call us and we will suggest something else.';
    err.ages = `The minimum age for ${c.name} is ${c.age}.${alt}`;
  }
  $$('.error', el).forEach(p => p.textContent = '');
  $$('[aria-invalid]', el).forEach(i => i.removeAttribute('aria-invalid'));
  Object.entries(err).forEach(([n, m]) => { $(`#${el.id}-${n}-e`).textContent = m; el.elements[n].setAttribute('aria-invalid', 'true'); });
  if (Object.keys(err).length) return $('[aria-invalid]', el).focus();
  const box = document.createElement('div');
  box.className = 'done'; box.tabIndex = -1; box.innerHTML = FORM_DONE[el.id](v);
  el.replaceWith(box); box.focus();
});

/* ---------- Basket (kept in this browser only) ---------- */
let basket = [];
try { basket = (JSON.parse(localStorage.getItem('basket')) || []).filter(l => product(l.slug)); } catch { }
const linePrice = l => l.slug === 'gift-voucher' ? +l.opt.slice(1) * 100 : product(l.slug).price;
const total = () => basket.reduce((s, l) => s + linePrice(l) * l.qty, 0);
function saveBasket() {
  try { localStorage.setItem('basket', JSON.stringify(basket)); } catch { }
  $('#count').textContent = basket.reduce((s, l) => s + l.qty, 0);
}
function addToBasket(slug, opt, qty) {
  const l = basket.find(l => l.slug === slug && l.opt === opt);
  l ? l.qty += qty : basket.push({ slug, opt, qty });
  saveBasket();
  $('#toast').innerHTML = `<span>Added to your basket: ${esc(product(slug).name)}</span> ${link('basket', 'View basket')}`;
  $('#toast').classList.add('on');
  clearTimeout(addToBasket.t); addToBasket.t = setTimeout(() => $('#toast').classList.remove('on'), 6000);
}
const buyBox = p => p.stock === 'out' ? `<p>${stock(p)}</p><p>Call us and we will tell you when it is back.</p>${btn('contact', 'Ask about this')}` :
  `<form class="buy" data-buy="${p.slug}">${p.options.length ? `<label class="field">${p.slug === 'gift-voucher' ? 'Value' : 'Option'}<select name="opt">${p.options.map(o => `<option>${o}</option>`).join('')}</select></label>` : ''}<label class="field qty">Quantity<input name="qty" type="number" min="1" max="99" value="1" required></label><button type="button" class="btn main" data-add>Add to basket</button></form>`;

/* ---------- Pages ---------- */
const bookTry = cls => btn('courses/scuba-experience', 'Book a try-dive', cls);

function home() {
  const what = [['Trips', 'UK day trips, weekends away and liveaboards.', 'trips'], ['Equipment hire', 'Full kit from £25 a day.', 'hire'], ['Servicing & air fills', 'Regulators, BCDs, drysuit seals and air.', 'servicing'], ['First aid', 'For divers, workplaces and schools.', 'courses/first-aid'], ['The shop', 'Masks to spearguns, with more in store than online.', 'shop']];
  return { t: 'Learn to scuba dive in Anytown', d: 'A friendly, independent UK dive centre. Try scuba for £40, learn to dive, hire kit, join a trip or visit the shop.', h: `
  <div class="hero"><div class="wrap hero-top"><div><h1 tabindex="-1">Take your first breath underwater</h1><p class="lead">We're the friendly, independent dive centre in ${SITE.town}. Start with one evening in a heated pool for £40. Go as far as instructor, if you like it that much.</p><p class="actions">${bookTry('main')}${btn('courses', 'See all courses')}</p></div>
  ${photo(1600, 1200, 'First-timer at the pool surface, mask up, laughing with an instructor', 'people', 'hero-photo')}</div>${WAVE}
  <div class="under"><div class="wrap"><h2>Your first evening, start to finish</h2><p>Every try-dive is on a Wednesday at The Community Pool.</p>
  <div class="profile"><svg viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true"><path class="fill" d="M250 12C340 12 380 130 480 130H620C690 130 700 12 750 12Z"/><path d="M0 12H250C340 12 380 130 480 130H620C690 130 700 12 750 12H1000"/></svg>
  <ol><li><b>7:55pm</b>Arrive and meet your instructor</li><li><b>Briefing</b>How the kit works, then put it on</li><li><b>30 to 40 minutes</b>In the water, breathing</li><li><b>9:00pm</b>Dry off, and tell everyone</li></ol></div>
  <p class="small">Bring a towel and swimwear. We bring everything else. If you carry on, your £40 comes off the Open Water Course.</p></div></div></div>
  ${section(`<h2>Pick your starting point</h2><ul class="starts">
    <li>${link('learn-to-dive', "I've never dived")}<span>Compare seven ways to start, from £40.</span></li><li>${link('courses', "I'm a certified diver")}<span>Find your next course, a trip or some kit.</span></li>
    <li>${link('learn-to-dive/kids', "It's for a child")}<span>From 8 in the pool and 10 in open water.</span></li><li>${link('gift-vouchers', "It's a gift")}<span>Vouchers from £5, or a whole experience.</span></li></ul>`)}
  ${section(`<div class="split-head"><h2>Popular courses</h2>${link('courses', 'All 24 courses')}</div><div class="popular">${['scuba-experience', 'open-water-course', 'advanced-open-water'].map((s, i) => { const c = course(s); return `<article>${photo(1200, 800, c.photo, i ? 'water' : 'people')}<div><h3>${link('courses/' + s, c.name)}</h3><p>${c.summary}</p><p class="meta"><strong>${price(c)}</strong><span>Age ${ageText(c)}</span><span>${c.duration}</span></p></div></article>`; }).join('')}</div>`, 'tint')}
  ${section(`<div class="two"><div><h2>Coming up</h2><ul class="events">${EVENTS.slice(0, 3).map(eventRow).join('')}</ul>${sampleNote}${link('calendar', 'See the full calendar')}</div>
  <div><h2>What else we do</h2><ul class="plain-links">${what.map(([a, b, c]) => `<li>${link(c, a)}<span>${b}</span></li>`).join('')}</ul></div></div>`)}
  ${section(`<div class="two wide-l">${photo(1500, 1000, 'Instructor and students talking kit through in the shop, mugs of tea', 'people')}<div><h2>Why learn here</h2>${list(['Over 20 years of teaching', 'Every level, from first try to instructor', 'A full team of instructors', 'Shop and servicing under one roof', 'Teaching that fits how you learn'], 'ticks')}${link('about', 'Meet the team')}</div></div>`, 'deep')}
  ${section(`<div class="two wide-r"><div><h2>More than diving</h2><p>The Watersports Shop has kit for people who prefer to stay on top of the water: snorkelling gear, wetsuits and buoyancy aids, plus equipment for kayaking, surfing, sailing and canoeing.</p>${btn('shop/watersports', 'Shop watersports')}</div>${photo(1500, 850, 'Kayakers in buoyancy aids on a calm sea', 'water')}</div>`)}
  ${section(visit(), 'sand')}` };
}

function learn() {
  const cs = COURSES.filter(c => c.level === 'beginner');
  return { t: 'Learn to dive', d: 'Compare seven ways to start scuba diving, from a £40 pool session to a full licence.', h: head('Learn to dive', "Nervous is normal. You start in a pool, an instructor stays with you, and you don't need to buy anything. Pick how far you want to go.") +
  section(table('Seven ways to start', ['Course', 'What you do', 'Age', 'Time', 'Certificate', 'Price'], cs.map(c => [link('courses/' + c.slug, c.name), c.summary, ageText(c), c.duration, c.cert, `<strong>${price(c)}</strong>`]), 'stack compare') + notice('<b>What costs extra:</b> entry to the dive site for the Open Water Course, paid on the day, and boat fees on some courses.')) +
  section(finder(), 'deep', 'finder') +
  section(`<div class="two wide-r"><div><h2>For children</h2><p>Children can start in the pool from 8 and in open water from 10. If your child is 8 or 9, begin with Bubble Maker. Under 16s need a parent or guardian with them at Scuba Experience. You can stay dry.</p>${route(ROUTES.kids)}<p>${link('gift-vouchers', 'Give it as a gift')}</p></div>${photo(1500, 1000, 'Children and instructor in the pool, heads above water', 'people')}</div>`, '', 'kids') +
  section(`<h2>The usual route for adults</h2>${route(ROUTES.adult)}`, 'tint') + section(`<div class="two"><h2>Questions people ask us</h2><div>${faqs(FAQS)}</div></div>`) };
}
const pick = (n, legend, opts) => `<fieldset><legend>${legend}</legend><div class="chips">${opts.map(([v, l], i) => `<label><input type="radio" name="${n}" value="${v}" ${i === (n === 'age' ? 4 : 0) ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div></fieldset>`;
const finder = () => `<h2>Which course is right for me?</h2><div class="two"><form id="finder-form">${pick('age', 'How old is the diver?', [[8, '8 or 9'], [10, '10 or 11'], [12, '12 to 14'], [15, '15 to 17'], [18, '18 or over']])}${pick('held', 'What certificate do they hold?', [[0, 'None'], [1, 'Open Water'], [2, 'Adventure or Advanced'], [3, 'Rescue']])}${pick('time', 'How much time do you have?', [['short', 'An evening or half a day'], ['days', 'A day or two'], ['long', 'A few weeks']])}</form><div id="result" class="result" aria-live="polite"></div></div>`;
function finderResult() {
  const v = Object.fromEntries(new FormData($('#finder-form'))), c = course(pickCourse(+v.age, +v.held, v.time));
  $('#result').innerHTML = `<h3>Try ${c.name}</h3><p>${c.summary}</p>${facts([['Price', price(c)], ['Age', ageText(c)], ['Time', c.duration || 'Ask us']])}${btn('courses/' + c.slug, `See ${c.name}`)}<p class="small">Not sure? Call <a href="${tel}">${SITE.phone}</a>.</p>`;
}

function courses() {
  const sel = (id, label, opts) => `<label>${label}<select id="${id}">${opts.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>`;
  return { t: 'All courses', d: 'All 24 scuba courses, with prices, ages and duration.', h: head('All courses', '24 courses, from a first try to teaching other people. Tell us what you already hold and we will show what you can do next.', { extra: `<p class="links">${link('learn-to-dive', 'Learn to dive')}${link('courses/next-steps', 'Next steps')}${link('courses/specialties', 'Specialties')}${link('courses/go-pro', 'Go professional')}${link('courses/first-aid', 'First aid')}</p>` }) +
  section(`<h2 class="vh">Course list</h2><div class="filters" id="course-filters">${sel('f-level', 'Level', [['', 'Any level'], ...Object.entries(LEVELS)])}${sel('f-held', 'I hold', [['', 'Any certificate'], [0, 'No certificate'], [1, 'Open Water'], [2, 'Adventure or Advanced'], [3, 'Rescue Diver'], [4, 'Divemaster'], [5, 'Assistant Instructor or above']])}${sel('f-age', "Diver's age", [['', 'Any age'], [8, '8 or 9'], [10, '10 or 11'], [12, '12 to 14'], [15, '15 to 17'], [18, '18 or over']])}${sel('f-time', 'Time', [['', 'Any length'], ['short', 'An evening or half a day'], ['days', 'A day or two'], ['long', 'Longer']])}</div><p id="course-count" role="status"></p><div id="course-list"></div>`),
  after() {
    const draw = () => {
      const [level, held, age, time] = ['level', 'held', 'age', 'time'].map(x => $('#f-' + x).value);
      const cs = COURSES.filter(c => (!level || c.level === level) && (held === '' || (c.req <= held && (held === '0' || c.level !== 'beginner'))) && (!age || !c.age || c.age <= age) && (!time || c.time === time));
      $('#course-count').textContent = cs.length === 1 ? '1 course' : `${cs.length} courses`;
      $('#course-list').innerHTML = cs.length ? courseRows(cs) : `<div class="empty"><h3>No course matches all of that</h3><p>Change one of the filters, or call us on <a href="${tel}">${SITE.phone}</a> and we'll find one for you.</p></div>`;
    };
    $('#course-filters').addEventListener('change', draw); draw();
  } };
}
const ofLevel = l => courseRows(COURSES.filter(c => c.level === l));
const COURSE_PAGES = {
  'next-steps': () => ({ t: 'Next steps for certified divers', d: 'Adventure dives, Advanced Open Water, first aid and Rescue Diver.', h: head('Next steps', "You've got your certificate. Here's how to get more comfortable, go further and look after the people you dive with.", { crumb: ['courses', 'All courses'] }) + section(`<h2 class="vh">Courses</h2>${ofLevel('next')}`) + section(`<h2>Where this can take you</h2>${route(ROUTES.adult)}`, 'tint') + section(bundle()) }),
  specialties: () => ({ t: 'Specialty courses', d: 'Nitrox, drysuit, navigation, deep, wreck and search and recovery.', h: head('Specialties', 'Get good at the kind of diving you like most. Each one is a short course on a single subject.', { crumb: ['courses', 'All courses'] }) + section(`<h2 class="vh">Courses</h2>${ofLevel('specialty')}${notice('Dive site entry and boat fees are extra. Specialties need a £75 deposit.')}`) + section(bundle(), 'tint') + section(`<div class="two"><div><h2>Also on request</h2><p>We don't run these on fixed dates. As a guide, they have cost between £65 and £210. Ask us for a current price.</p>${btn('contact', 'Ask about a specialty')}</div>${list(ON_REQUEST, 'cols')}</div>`) }),
  'go-pro': () => ({ t: 'Go professional', d: 'The route to divemaster and instructor, with full costs and requirements.', h: head('Go professional', 'Turn the thing you love into the thing you do. Train with real students, in real UK conditions, with people who do this every week.', { crumb: ['courses', 'All courses'] }) + section(`<h2>The route</h2>${route(ROUTES.pro)}`) + section(`<h2>Courses and costs</h2>${ofLevel('pro')}${notice('<b>One course or two?</b> The Instructor Development Course is Assistant Instructor and Open Water Scuba Instructor combined. Together it costs £825. Taken separately they cost £940.')}<p>Professional course materials, dive site entry and boat fees are extra. Ask us whether examination, certification and application fees are included.</p>`, 'tint') }),
  'first-aid': () => ({ t: 'First aid training', d: 'First aid courses for workplaces, schools, childcare and divers.', h: head('First aid', 'For divers, workplaces, schools and childcare. We teach at the shop or come to you.', { crumb: ['courses', 'All courses'] }) + section(`<div class="two"><div><h2>For groups</h2>${table('Group first aid courses', ['Course', 'For'], [['Emergency first aid, one day', 'Workplaces'], ['First aider, three days', 'Workplaces'], ['Primary care for schools', 'Schools'], ['Care for children, 12 hours', 'Schools and childcare']])}<p>We teach every level, from basic first aid to instructor.</p><h2>For yourself</h2>${courseRows([course('emergency-first-responder')])}</div><div class="panel"><h2>Request a quote</h2>${form('firstaid', [...CONTACT, ['course', 'Course', 'select', { req: 1, opts: ['Emergency first aid, one day', 'First aider, three days', 'Primary care for schools', 'Care for children, 12 hours', 'Not sure yet'] }], ['size', 'Group size', 'number', { req: 1 }], ['place', 'Where should we teach?', 'text', { req: 1 }]], 'Request a quote', v => `<h3>Thanks, ${esc(v.name)}</h3><p>We'd now reply with a price for ${esc(v.size)} people.</p>`)}</div></div>`) }),
};
const bundle = () => `<div class="bundle"><div><h2>${BUNDLE.name}</h2><p>Six courses chosen for diving in the UK.</p>${list(BUNDLE.items, 'ticks')}</div><div><p class="big">${money(BUNDLE.price)}</p><p>${money(BUNDLE.separate)} if you book them separately, so you save ${money(BUNDLE.separate - BUNDLE.price)}.</p>${btn('contact', 'Ask about the bundle')}</div></div>`;

function coursePage(slug) {
  const c = course(slug); if (!c) return notFound();
  const dates = EVENTS.filter(e => e.link === 'courses/' + slug).slice(0, 3), cta = dates.length ? 'Book a place' : 'Request a date';
  const hub = { beginner: ['learn-to-dive', 'Learn to dive'], next: ['courses/next-steps', 'Next steps'], specialty: ['courses/specialties', 'Specialties'], pro: ['courses/go-pro', 'Go professional'] }[c.level];
  const inRoute = Object.entries(ROUTES).find(([k, r]) => r.some(x => x[0] === slug) && (k !== 'kids' || slug !== 'open-water-course'));
  return { t: c.name, d: c.summary, bar: true, h: head(c.name, c.summary, { crumb: hub }) + `<div class="wrap course"><div>
    ${facts([['Price', price(c)], ['Minimum age', ageText(c)], ['Duration', c.duration || 'Ask us'], ['You get', c.cert || (c.level === 'pro' ? 'A professional rating' : slug === 'adventure-dive' ? 'One logged dive' : 'A certificate')]])}
    ${photo(1600, 900, c.photo, c.level === 'beginner' ? 'people' : 'water')}
    <h2>What you'll do</h2><ol class="steps">${c.steps.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
    ${c.notes ? `<h2>Good to know</h2>${list(c.notes)}` : ''}
    <div class="two tight"><div><h2>Included</h2>${list(c.inc, 'ticks')}</div><div><h2>Not included</h2>${c.exc ? list(c.exc, 'crosses') : '<p>No extra costs listed. Ask us if you are unsure.</p>'}</div></div>
    <div class="two tight"><div><h2>What you need first</h2>${list(c.needs)}</div>${c.bring ? `<div><h2>What to bring</h2>${list(c.bring)}</div>` : ''}</div>
    ${c.level === 'beginner' ? `<h2>Is it right for me?</h2><p>Most people are fit enough to dive. You'll fill in a medical form after booking, and some people need a doctor's approval. If you're nervous, tell us. We'll go at your pace, and we don't charge extra because someone learns more slowly.</p><h2>Questions</h2>${faqs(FAQS)}` : ''}
    ${inRoute ? `<h2>Where this fits</h2>${route(inRoute[1], slug)}` : ''}
    ${c.next.length ? `<h2>What comes next</h2>${courseRows(c.next.map(course))}` : ''}</div>
    <aside class="panel booking"><p class="big">${price(c)}</p>${c.options ? `<ul class="hours">${c.options.map(([a, b]) => `<li><span>${a}</span><span>${money(b)}</span></li>`).join('')}</ul>` : ''}${c.exc ? '<p class="small">Some costs are not included. See the list on this page.</p>' : ''}
    ${dates.length ? `<h2>Next dates</h2><ul class="dates">${dates.map(e => `<li>${fmt(e.start)}<span>Places: ask us</span></li>`).join('')}</ul><p class="small">Sample dates.</p>` : '<h2>Dates</h2><p>Courses start every week. Tell us when suits you.</p>'}
    ${c.deposit ? `<p>Deposit ${money(c.deposit)}. The balance is due a week before you start.</p>` : ''}${btn('book/' + slug, cta, 'main')}${c.gift ? btn('book/' + slug + '/gift', 'Give it as a gift') : ''}${callUs}</aside></div>
    <div class="bar"><strong>${price(c)}</strong>${btn('book/' + slug, cta, 'main')}</div>` };
}

function book(slug, gift) {
  const c = course(slug); if (!c) return notFound();
  const dates = EVENTS.filter(e => e.link === 'courses/' + slug).slice(0, 4).map(e => fmt(e.start) + ' (sample)');
  const when = [...(gift && c.gift ? ["It's a gift, send a voucher"] : []), ...dates, "I'm flexible", ...(!gift && c.gift ? ["It's a gift, send a voucher"] : [])];
  return { t: 'Book ' + c.name, d: c.summary, h: head('Book ' + c.name, `${money(c.price)}${c.unit ? ' ' + c.unit : ' per person'}. Minimum age: ${ageText(c)}. You won't pay anything yet.`, { plain: true, crumb: ['courses/' + slug, c.name] }) +
  section(`<div class="two wide-l"><div class="panel">${form('book', [...(c.options ? [['version', 'Which version?', 'radio', { opts: c.options.map(o => `${o[0]}, ${money(o[1])}`) }]] : []), ['when', 'When would you like to come?', 'radio', { opts: when }], ['people', 'Number of people', 'number', { req: 1, value: 1 }], ['ages', 'Ages', 'text', { req: 1, hint: 'For example: 34, 12' }], ...CONTACT, ['note', 'Anything you want us to know?', 'textarea', { hint: 'Please leave out medical details. We send a private medical form later.' }]], 'Request my place', v => `<h2>Request ready, ${esc(v.name)}</h2>${facts([['Course', c.name], ['When', esc(v.when)], ['People', esc(v.people)]])}<h3>What happens next</h3><ol><li>We check the date and confirm it with you.</li><li>You pay ${c.deposit ? `the ${money(c.deposit)} deposit` : 'for your place'}.</li><li>We send your medical form${slug === 'open-water-course' ? ' and your online learning link' : c.gift ? ' and your voucher by email' : ''}.</li></ol><p>This is a demo, so nothing has been booked.</p>`)}</div><div><h2>How it works</h2>${bookSteps()}${callUs}</div></div>`) };
}
const bookSteps = () => `<ol class="steps">${[['Choose', 'Pick a course, trip or session.'], ['Request a date', 'Choose one, or tell us you are flexible.'], ['We confirm', 'We check the date and get back to you.'], ['Pay the deposit', 'That holds your place.'], ['Start learning', 'For the Open Water Course we send your online learning link straight away. Then you arrange your first pool session.']].map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>`;

const tripWhen = t => t.past ? t.when : fmtYear(tripStart(t, TODAY));
const tripCard = t => `<article class="trip">${photo(1600, 1000, t.photo, 'water')}<div><span class="tag">${t.past ? 'Past trip' : 'Sample trip'}</span><h3>${link('trips/' + t.slug, t.title)}</h3><p>${tripWhen(t)}. ${t.length}.</p><p>${t.intro}</p><p><strong>${money(t.price)}</strong> ${t.basis || 'for the price'}</p><p class="small">${t.excludes.includes('Flights') ? 'Flights not included. ' : ''}Level needed: ask us.</p></div></article>`;
function trips() {
  return { t: 'Trips', d: 'Dive trips in the UK and overseas.', h: head('Trips', 'Day trips on the coast, weekends away, and weeks on a boat somewhere warm. Newly qualified divers are welcome to ask about any of them.') + section(`<h2>Coming up</h2>${notice('These upcoming trips are samples, to show how a trip will look. Ask us what is really planned.')}<div class="trips">${TRIPS.filter(t => !t.past).map(tripCard).join('')}</div>`) + section(`<h2>Where we've been</h2><div class="trips">${TRIPS.filter(t => t.past).map(tripCard).join('')}</div>`, 'tint') + section(`<div class="two"><div><h2>Paying for a trip</h2><p>You pay a 50% deposit, then the rest two weeks before. Large overseas trips have their own payment dates, shown on each trip.</p>${link('terms/trips', 'Read the trip terms')}</div><div><h2>Want a guide?</h2><p>We can arrange an instructor or dive guide for your own trip, for a day or the whole time.</p>${link('dive-on-wheels', 'See Dive On Wheels')}</div></div>`) };
}
function trip(slug) {
  const t = TRIPS.find(t => t.slug === slug); if (!t) return notFound();
  return { t: t.title, d: t.intro, h: head(t.title, t.intro, { crumb: ['trips', 'All trips'] }) + `<div class="wrap course"><div>${facts([['When', tripWhen(t)], ['Length', t.length], ['Place', t.place], ['Level needed', 'Ask us']])}${photo(1600, 900, t.photo)}
    ${t.highlights ? `<h2>Highlights</h2>${list(t.highlights)}` : ''}${t.life ? `<h2>Marine life</h2>${list(t.life, 'cols')}` : ''}<div class="two tight"><div><h2>Included</h2>${list(t.includes, 'ticks')}</div><div><h2>Not included</h2>${list(t.excludes, 'crosses')}</div></div>
    <h2>Payments</h2>${table('When payments are due', ['Payment', 'Amount'], t.pay)}<h2>Insurance and limits</h2><p>You are responsible for your own dive profile and insurance, and you must stay within your training.</p></div>
    <aside class="panel booking"><p class="big">${money(t.price)}</p><p>${t.basis || 'for the price of this trip'}</p>${t.prices ? `<ul class="hours">${t.prices.map(([a, b]) => `<li><span>${a}</span><span>${money(b)}</span></li>`).join('')}</ul>` : ''}${t.excludes.includes('Flights') ? '<p><b>Flights not included.</b></p>' : ''}
    ${t.past ? `<p>This trip has finished.</p>${btn('trips', 'See upcoming trips')}` : `<p class="small">Sample trip. Places left: ask us.</p>${form('trip', [...CONTACT, ['people', 'Number of people', 'number', { req: 1, value: 1 }]], 'Ask about this trip', v => `<h3>Thanks, ${esc(v.name)}</h3><p>We'd now reply with dates, the level you need and the places left.</p>`)}`}</aside></div>` };
}
const diveSites = () => ({ t: 'Dive sites', d: 'Where we dive in the UK and overseas.', h: head('Dive sites', 'We dive most weeks of the year: inland, from the shore and by boat.') + section(`<h2 class="vh">UK sites</h2>${SITES.map(s => `<article class="site">${photo(1600, 900, s.photo)}<div><h3>${s.name}</h3><p>${s.what}</p>${facts([['Type', s.type], ['Good for', s.good], ['Level needed', 'Ask us']])}</div></article>`).join('')}`) + section(`<h2>Overseas</h2><p>The Red Sea, Malta and Truk Lagoon are regular destinations. Our divers have also been to Bali, with a stop in Singapore, and on a liveaboard in Thailand.</p>${btn('trips', 'See trips')}`, 'tint') });

function calendar() {
  return { t: 'Calendar', d: 'Pool nights, courses, trips and socials by date.', h: head('Calendar', 'Pool nights every Wednesday, courses starting every week, and UK trips mainly from June to August.') + section(`<h2 class="vh">Events</h2><fieldset class="chips" id="cal"><legend>Show</legend>${[['', 'Everything'], ...Object.entries(EVENT_TYPES)].map(([v, l], i) => `<label><input type="radio" name="type" value="${v}" ${i ? '' : 'checked'}><span>${l}</span></label>`).join('')}</fieldset>${sampleNote}<div id="cal-list" aria-live="polite"></div>`),
  after() {
    const draw = () => {
      const type = $('#cal input:checked').value, months = {};
      EVENTS.filter(e => !type || e.type === type).forEach(e => (months[fmt(e.start, { month: 'long', year: 'numeric' })] ||= []).push(e));
      $('#cal-list').innerHTML = Object.entries(months).map(([m, es]) => `<h3 class="month">${m}</h3><ul class="events">${es.map(eventRow).join('')}</ul>`).join('');
    };
    $('#cal').addEventListener('change', draw); draw();
  } };
}
const club = () => ({ t: 'The Dive Shop Club', d: 'An open community of divers.', h: head('The Dive Shop Club', "People to dive with, and people to have dinner with after. There's no membership and no fee. Just come along.") + section(`<div class="two wide-r"><div><h2>What we get up to</h2>${list(['Regular club nights', 'Bowling, meals and a Christmas party', 'Conservation projects and fundraising', 'UK day trips', 'An annual diving weekend away'], 'ticks')}<h2>Just qualified?</h2><p>You won't be the only one. Club dives are a good way to get your next few dives done with people who remember being new.</p>${btn('contact', 'Say hello')}</div>${photo(1200, 1400, 'Club members in drysuits sharing tea by the van', 'people')}</div>`) + section(`<h2>Next up</h2><ul class="events">${EVENTS.filter(e => ['social', 'uk-dive'].includes(e.type)).slice(0, 3).map(eventRow).join('')}</ul>${sampleNote}`, 'tint') + section(`<h2>Before you book an event</h2>${list(TERMS.find(t => t[0] === 'events')[2])}`) });

const moreInStore = `<p class="ask">Looking for something else? ${link('contact', 'Ask us')}, we have more in store than online.</p>`;
const deptItems = d => PRODUCTS.filter(p => p.dept === d || p.alsoDept === d);
const shop = () => ({ t: 'Shop', d: 'Dive and watersports equipment.', h: head('Shop', 'Dive and watersports kit, chosen by people who use it. Come in and try things on.', { plain: true, extra: searchBox() }) + section(`<h2 class="vh">Departments</h2><ul class="depts">${DEPARTMENTS.map(d => `<li>${photo(1200, 800, d.name + ', laid out on a plain light background', 'kit')}<h3>${link('shop/' + d.slug, d.name)}</h3><p>${deptItems(d.slug).length === 1 ? '1 product' : deptItems(d.slug).length + ' products'}</p></li>`).join('')}<li class="gift"><h3>${link('gift-vouchers', 'Gift vouchers')}</h3><p>£5 to £100. Use them on courses, trips and shop purchases.</p></li></ul>${moreInStore}`) });
function dept(slug) {
  const d = DEPARTMENTS.find(d => d.slug === slug); if (!d) return notFound();
  const items = deptItems(slug), groups = Object.keys(d.groups);
  return { t: d.name, d: `${d.name} at The Dive Shop.`, h: head(d.name, slug === 'watersports' ? 'Kit for kayaking, surfing, sailing and canoeing from The Watersports Shop.' : '', { plain: true, crumb: ['shop', 'Shop'] }) + section(`<h2 class="vh">Products</h2><div class="filters" id="pf"><label>Type<select id="p-group"><option value="">Everything</option>${groups.length > 1 ? groups.map(g => `<option>${g}</option>`).join('') : ''}</select></label><label>Sort by<select id="p-sort"><option value="">Featured</option><option value="1">Price, low to high</option><option value="-1">Price, high to low</option></select></label><label class="check"><input type="checkbox" id="p-stock"> In stock only</label></div><p role="status" id="p-count"></p><ul class="products" id="plist"></ul>${moreInStore}`),
  after() {
    const draw = () => {
      const g = $('#p-group').value, s = +$('#p-sort').value;
      const ps = items.filter(p => (!g || p.groups.includes(g) || (p.alsoDept === slug && g === 'Clips & lanyards')) && (!$('#p-stock').checked || p.stock === 'in'));
      if (s) ps.sort((a, b) => s * (a.price - b.price));
      $('#p-count').textContent = ps.length === 1 ? '1 product' : `${ps.length} products`;
      $('#plist').innerHTML = ps.map(productCard).join('');
    };
    $('#pf').addEventListener('change', draw); draw();
  } };
}
function productPage(dslug, slug) {
  const p = product(slug), d = p && DEPARTMENTS.find(d => d.slug === p.dept); if (!p || (dslug !== p.dept && dslug !== p.alsoDept)) return notFound();
  const related = PRODUCTS.filter(x => x !== p && x.group === p.group).slice(0, 4);
  return { t: p.name, d: `${p.name} at The Dive Shop.`, h: `<div class="wrap product-page"><nav aria-label="Breadcrumb" class="crumb">${link('shop', 'Shop')}${link('shop/' + d.slug, d.name)}</nav><div class="two"><div class="shots">${photo(1600, 1600, p.name + ', whole product on a plain light background', 'kit')}${photo(800, 800, 'Close-up detail', 'kit')}${photo(800, 800, 'In use, or shown for scale', 'kit')}</div>
  <div><h1 tabindex="-1">${p.name}</h1><p class="big">${p.from ? '<small>From</small> ' : ''}${money2(p.price)}</p>${p.stock === 'out' ? '' : stock(p)}${p.stock === 'check' ? `<p>Call <a href="${tel}">${SITE.phone}</a> before you order, so we can check we have it.</p>` : ''}${buyBox(p)}<p>${p.extra || ''} ${d.groups[p.group]}</p>
  <details open><summary>Sizes and fit</summary><p>Not sure what you need? Try it on in the shop, or ${link('contact', 'ask us')} for sizing help.</p></details><details><summary>Delivery, collection and returns</summary><p>Ask us about delivery costs, collection and returns before you order.</p></details></div></div>${related.length ? `<h2>More like this</h2><ul class="products">${related.map(productCard).join('')}</ul>` : ''}</div>` };
}
const vouchers = () => ({ t: 'Gift vouchers', d: 'Gift vouchers from £5 to £100, or a diving experience.', h: head('Gift vouchers', 'Good for courses, trips and anything in the shop.') + section(`<div class="two"><div class="panel"><h2>Choose a value</h2>${buyBox(product('gift-voucher'))}<p class="small">Ask us about delivery time and expiry before you buy.</p></div>${photo(1500, 1000, 'Printed gift voucher on the shop counter, next to a mask', 'people')}</div>`) + section(`<h2>Or give an experience</h2><p>We send these as a voucher by email.</p>${courseRows(COURSES.filter(c => c.gift))}`, 'tint') });

const hire = () => ({ t: 'Equipment hire', d: 'Dive equipment hire prices by day, weekend and week.', h: head('Equipment hire', 'Hire a full set or just the part you need. Bring proof of your diving qualification when you collect.', { plain: true }) + section(`<div class="two wide-l top"><div>${table('Hire prices', ['Item', 'Day', 'Weekend', 'Week'], HIRE.map(([n, ...p]) => [n, ...p.map(money2)]), 'stack prices')}</div><div>${notice(`<h2>Leave 20 bar in the cylinder</h2><p>If a cylinder comes back with less than 20 bar, an inspection charge of <b>£35.50</b> applies.</p>`)}<h2>Full kit includes</h2>${list(['BCD (the jacket that controls your buoyancy)', 'Regulators', 'Full 12 litre cylinder', 'Mask, snorkel and fins', 'Weight belt with 12 kg', 'Gloves and hood', 'The suit, if you choose one'], 'ticks')}<h2>Before you hire</h2>${list(['Bring proof of a diving qualification. For a drysuit, bring your drysuit certification card too.', 'You pay for loss, or damage beyond normal wear.', 'Cylinders go out full. Refills during your hire are up to you.'])}${btn('contact', 'Ask about hire', 'main')}</div></div>`) });
const servicing = () => ({ t: 'Servicing and air fills', d: 'Prices for equipment servicing, repairs and air fills.', h: head('Servicing and air fills', 'Drop your kit in when we are open. We usually have air fills ready on our next open day.', { plain: true }) + section(`<div class="two top"><div>${table('Prices from', ['Service', 'From'], SERVICES.map(([n, p, note]) => [n + (note ? `<small>${note}</small>` : ''), money2(p)]), 'prices')}${notice('<b>We no longer service cylinders.</b> We can only service some regulators and equipment, so ask us first.')}<h2>How drop-off works</h2><p>Our compressor is off site. Drop your cylinder off one day and collect it on the next day we are open. We fill diving cylinders and air rifles.</p>${hoursList()}</div><div class="panel"><h2>Get a quote</h2>${form('quote', [...CONTACT, ['item', 'What is it?', 'text', { req: 1 }], ['make', 'Make and model', 'text'], ['last', 'Last service date', 'text'], ['problem', 'What is the problem?', 'textarea', { req: 1 }]], 'Get a quote', v => `<h3>Thanks, ${esc(v.name)}</h3><p>We'd now reply to say whether we can service it, and what it will cost.</p>`)}</div></div>`) });
const wheels = () => ({ t: 'Dive On Wheels', d: 'Dive training that travels to you.', h: head('Dive On Wheels', 'We bring the training, the equipment and the people. You bring the group.') + section(`<div class="two"><div>${photo(1500, 1000, 'Portable pool set up outdoors with a scout group', 'people')}<h2>What we can do</h2><h3>Your pool, our kit</h3><p>We teach at a private or public pool, with our equipment and staff.</p><h3>No pool? We bring one</h3><p>We can set up a portable pool for try-dives with larger groups. Scouts and guides have loved it.</p><h3>A guide for your trip</h3><p>Book an instructor or dive guide for a day, or for the whole trip.</p><h3>Instructor courses abroad</h3><p>We can run instructor training overseas.</p></div><div class="panel"><h2>Tell us about your group</h2>${form('wheels', [...CONTACT, ['size', 'Group size', 'number', { req: 1 }], ['ages', 'Ages', 'text', { req: 1 }], ['place', 'Place', 'text', { req: 1 }], ['pool', 'Is there a pool?', 'radio', { opts: ['Yes', 'No', 'Not sure'] }], ['dates', 'Preferred dates', 'text']], 'Send my enquiry', v => `<h3>Thanks, ${esc(v.name)}</h3><p>We'd now call or email to plan the day with you.</p>`)}</div></div>`) });

const about = () => ({ t: 'About us', d: 'Our story and our team of 25.', h: head('About us', 'We get people diving, and we keep divers diving. That has been the plan for over 20 years.') + section(`<div class="two wide-r"><div class="prose"><h2>Our story</h2><p>John Doe started The Dive Shop over 20 years ago, after a long career in diving. John holds the highest instructor-trainer rating there is.</p><p>A few years later we took over another local dive centre. It became Dive On Wheels, our training service that travels. Then we settled here in ${SITE.town}, with about 100 square metres of shop floor.</p><p>We are a 5-star instructor development centre <span class="small">(placeholder wording)</span>. That means we can train you all the way from your first breath to teaching other people. In 2020 we certified over 200 students across diving and first aid.</p><p>Along the way, a club grew up around the shop, with more than 70 members at its height. Today it is open to everyone.</p><p>${link('club', 'Join in with the club')}</p></div>${photo(1200, 1400, 'John Doe behind the shop counter', 'people')}</div>`) + section(`<h2>The team</h2><p>Twenty-five people, and what their job titles mean.</p>${TEAM.map(([role, what, names]) => `<div class="role"><div><h3>${role}</h3><p>${what}</p></div><ul class="team">${names.map(n => `<li>${photo(800, 1000, n.split(' ').map(w => w[0]).join(''), 'people', 'face')}${n}</li>`).join('')}</ul></div>`).join('')}`, 'tint') + section(visit()) });

const articles = () => ({ t: 'Articles', d: 'Advice, stories, trip reports and news.', h: head('Articles', 'Advice, stories, trip reports and news, from 2018 to 2020.') + section(`<h2 class="vh">All articles</h2><fieldset class="chips" id="acat"><legend>Show</legend>${['Everything', 'Advice', 'Trip reports', 'Stories', 'News'].map((c, i) => `<label><input type="radio" name="cat" value="${i ? c : ''}" ${i ? '' : 'checked'}><span>${c}</span></label>`).join('')}</fieldset><div class="articles" id="alist" aria-live="polite"></div>`),
  after() {
    const draw = () => { const c = $('#acat input:checked').value; $('#alist').innerHTML = ARTICLES.filter(a => !c || a.cat === c).map(a => `<article>${photo(1200, 800, a.title, a.cat === 'Advice' ? 'kit' : 'water')}<h3>${link('articles/' + a.slug, a.title)}</h3><p>${a.sum}</p><p class="small">${a.cat}${a.video ? ', with video' : ''}</p></article>`).join(''); };
    $('#acat').addEventListener('change', draw); draw();
  } });
function article(slug) {
  const a = ARTICLES.find(a => a.slug === slug); if (!a) return notFound();
  const more = ARTICLES.filter(x => x !== a && x.cat === a.cat).slice(0, 3);
  return { t: a.title, d: a.sum, h: head(a.title, a.sum, { crumb: ['articles', 'All articles'], extra: `<p class="small">${a.cat}, by ${a.by}</p>` }) + `<article class="wrap prose sec">${photo(1600, 900, a.video ? 'Video still. Record the video at 1920 × 1080, with captions' : a.title, a.cat === 'Advice' ? 'kit' : 'water')}${a.body.map(p => `<p>${p}</p>`).join('')}${a.cat === 'Advice' ? notice('This is general information. It does not replace training with an instructor.') : ''}<p>Related: ${link(course(a.link[0]) ? 'courses/' + a.link[0] : a.link[0] === 'specialties' ? 'courses/specialties' : a.link[0], a.link[1])}</p><h2>Read next</h2>${list(more.map(m => link('articles/' + m.slug, m.title)))}</article>` };
}

const contact = () => ({ t: 'Contact', d: 'Opening hours, address, phone and email.', h: head('Contact', 'Call, email or drop in. There is no such thing as a silly question.', { extra: `<p>${status()}</p>` }) + section(`<div class="two"><div><h2>Opening hours</h2>${hoursList()}<h2>Find us</h2><address>${SITE.address.join('<br>')}</address><p>Phone: <a href="${tel}">${SITE.phone}</a><br>Email: <a href="${mail}">${SITE.email}</a></p><p>Ask us about parking, public transport and step-free access.</p>${photo(1200, 800, 'Map showing 1 Harbour Street', 'people')}</div><div class="panel"><h2>Send us a message</h2>${form('contact', [['topic', 'What is it about?', 'select', { req: 1, opts: ['A course', 'A trip', 'Hire', 'Servicing', 'The shop', 'First aid', 'Something else'] }], ...CONTACT, ['message', 'Message', 'textarea', { req: 1 }]], 'Send message', v => `<h3>Thanks, ${esc(v.name)}</h3><p>On the real site we would now have your message. We'd reply by ${v.email ? 'email' : 'phone'} on our next open day.</p>`)}</div></div>`) });
const booking = () => ({ t: 'How booking works', d: 'How to book a course, trip or try-dive.', h: head('How booking works', 'Courses start every week, and we fit the teaching to how you learn.') + section(`<div class="two"><div><h2>The steps</h2>${bookSteps()}</div><div><h2>Ways to book</h2>${list([`Online: choose a course and request a date`, `Phone: <a href="${tel}">${SITE.phone}</a>`, `Email: <a href="${mail}">${SITE.email}</a>`, `In person: ${SITE.address.join(', ')}`])}<h2>Try-dives and children's sessions</h2><p>We send these to you as a voucher by email, so they work as a gift too.</p><p class="actions">${bookTry('main')}${btn('courses', 'See all courses')}</p></div></div>`) });

const basketPage = () => ({ t: 'Basket', d: 'Your basket.', h: head('Your basket', '', { plain: true }) + section(basket.length ? `<div class="two wide-l top"><ul class="lines">${basket.map((l, i) => { const p = product(l.slug); return `<li>${photo(800, 800, p.name, 'kit')}<div><h2>${link(`shop/${p.dept}/${p.slug}`, p.name)}</h2>${l.opt ? `<p>${esc(l.opt)}</p>` : ''}<label>Quantity <input type="number" min="1" max="99" value="${+l.qty}" data-qty="${i}"></label><button class="text" data-remove="${i}">Remove<span class="vh"> ${p.name}</span></button></div><strong>${money2(linePrice(l) * l.qty)}</strong></li>`; }).join('')}</ul><div class="panel"><h2>Total</h2><p class="big">${money2(total())}</p><p class="small">Delivery is not included. Ask us for a cost.</p>${btn('checkout', 'Go to checkout', 'main')}</div></div>` : `<div class="empty"><h2>Your basket is empty</h2><p>Have a look round the shop, or find a gift voucher.</p><p class="actions">${btn('shop', 'Go to the shop')}${btn('gift-vouchers', 'Gift vouchers')}</p></div>`),
  after() {
    const redraw = () => { saveBasket(); render(); };
    $$('[data-qty]').forEach(i => i.onchange = () => { basket[i.dataset.qty].qty = Math.min(99, Math.max(1, Math.floor(+i.value) || 1)); redraw(); });
    $$('[data-remove]').forEach(b => b.onclick = () => { basket.splice(b.dataset.remove, 1); redraw(); });
  } });
const checkout = () => basket.length ? ({ t: 'Checkout', d: 'Checkout.', h: head('Checkout', 'You are checking out as a guest. No account needed.', { plain: true, crumb: ['basket', 'Basket'] }) + section(`<div class="two wide-l top"><div class="panel">${notice('<b>Demo site: no payment is taken.</b> Never enter card details here.')}${form('checkout', [...CONTACT, ['how', 'How would you like it?', 'radio', { opts: ['Contact me about collection', 'Contact me about delivery'] }]], 'Place demo order', v => { basket = []; saveBasket(); return `<h2>Demo order complete</h2><p>Thanks, ${esc(v.name)}. No payment was taken and nothing will be sent.</p>${btn('shop', 'Back to the shop')}`; })}</div><div class="panel"><h2>Your order</h2><ul class="hours">${basket.map(l => `<li><span>${+l.qty} × ${product(l.slug).name}${l.opt ? ` (${esc(l.opt)})` : ''}</span><span>${money2(linePrice(l) * l.qty)}</span></li>`).join('')}</ul><p class="big">${money2(total())}</p></div></div>`) }) : basketPage();
const account = () => ({ t: 'Your account', d: 'Sign in.', h: head('Your account', 'See past orders and bookings. You can shop and book without one.', { plain: true }) + section(`<div class="two top"><div class="panel"><h2>Sign in</h2>${form('account', [['email', 'Email', 'email', { req: 1, auto: 'off', hint: 'This is a demo, so any email address will do.' }]], 'Sign in', () => `<h2>Your orders</h2>${table('Sample orders', ['Order', 'Status', 'Total'], [['Sample order: Mesh backpack', 'Collected', '£28.80'], ['Sample order: Anti-fog drops', 'Ready to collect', '£4.95']])}`)}</div><div><h2>No account?</h2><p>That's fine. Checkout works as a guest.</p>${btn('shop', 'Go to the shop')}</div></div>`) });

const terms = () => ({ t: 'Terms', d: 'Our terms in plain English.', h: head('Terms', 'The short version: give us 72 hours’ notice if you need to change something, deposits are not refundable, and site entry and boat fees are extra.', { plain: true }) + section(`<div class="legal"><nav aria-label="On this page"><h2>On this page</h2>${list(TERMS.map(t => link('terms/' + t[0], t[1])))}</nav><div class="prose">${notice('Placeholder terms, not legal advice. They must be checked before a real launch.')}${TERMS.map(([id, h, ps]) => `<section id="${id}"><h2 tabindex="-1">${h}</h2>${list(ps)}</section>`).join('')}</div></div>`) });
const privacy = () => ({ t: 'Privacy', d: 'How we handle your information.', h: head('Privacy', 'This is a demo site. Nothing you type in a form is sent or stored. Your basket is kept in your own browser.', { plain: true }) + section(`<div class="prose"><p>On the live site, this is how it would work.</p><h2>What we collect</h2><p>Your contact details, your booking details and your medical declaration.</p><h2>Why</h2><p>To run your booking and keep you safe in the water.</p><h2>Medical information</h2><p>It is sensitive, so we keep it confidential.</p><h2>Sharing</h2><p>We do not share your information without your consent.</p><h2>Marketing</h2><p>We only send you news if you ask for it.</p><h2>Deleting your information</h2><p>Email <a href="${mail}">${SITE.email}</a> and ask us to delete it.</p></div>`) });
const searchBox = (q = '') => `<form class="search" role="search" data-search><label for="q">Search courses, shop, trips and articles</label><div><input id="q" name="q" type="search" value="${esc(q)}"><button class="btn">Search</button></div></form>`;
function searchPage(q = '') {
  const r = search(q);
  return { t: 'Search', d: 'Search the site.', h: head('Search', '', { plain: true, extra: searchBox(q) }) + section(r.length ? r.map(([g, items]) => `<h2>${g}</h2><ul class="plain-links">${items.map(([n, h, note]) => `<li>${link(h, n)}<span>${note}</span></li>`).join('')}</ul>`).join('') : `<div class="empty"><h2>${q ? `Nothing found for “${esc(q)}”` : 'What are you looking for?'}</h2><p>Try “nitrox”, “first aid” or “regulator”, or call us on <a href="${tel}">${SITE.phone}</a>.</p></div>`) };
}
const notFound = () => ({ t: 'Page not found', d: 'Page not found.', h: head("There's nothing down here", 'That page has moved, or never existed. Try a search, or pick somewhere to go.', { extra: searchBox() }) + section(`<h2 class="vh">Main sections</h2><p class="actions">${btn('', 'Home')}${btn('learn-to-dive', 'Learn to dive')}${btn('courses', 'Courses')}${btn('trips', 'Trips')}${btn('shop', 'Shop')}${btn('contact', 'Contact')}</p>`) });

/* ---------- Header and footer ---------- */
const NAV = [
  ['Learn to dive', [['learn-to-dive', 'Compare beginner courses'], ['learn-to-dive/finder', 'Which course is right for me?'], ['learn-to-dive/kids', 'For children'], ['courses/scuba-experience', 'Scuba Experience'], ['courses/open-water-course', 'Open Water Course']]],
  ['Courses', [['courses', 'All courses'], ['courses/next-steps', 'Next steps'], ['courses/specialties', 'Specialties'], ['courses/go-pro', 'Go professional'], ['courses/first-aid', 'First aid']]],
  ['Trips & events', [['trips', 'Trips'], ['dive-sites', 'Dive sites'], ['calendar', 'Calendar'], ['club', 'Club']]],
  ['Shop', [['shop', 'All departments'], ...DEPARTMENTS.map(d => ['shop/' + d.slug, d.name]), ['gift-vouchers', 'Gift vouchers']]],
  ['Hire & servicing', [['hire', 'Equipment hire'], ['servicing', 'Servicing and air fills']]],
  ['About', [['about', 'Our story and team'], ['dive-on-wheels', 'Dive On Wheels'], ['articles', 'Articles'], ['booking', 'How booking works'], ['contact', 'Contact']]],
];
$('#header').innerHTML = `<div class="topbar"><div class="wrap">${status()}<span><a href="${tel}">${SITE.phone}</a><a class="mail" href="${mail}">${SITE.email}</a></span></div></div>
<div class="wrap nav"><a class="logo" href="#/"><svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="16"/><path d="M4 11h6c3 0 3 11 7 11s4-11 7-11h4"/></svg>${SITE.name}</a>
<nav id="nav" aria-label="Main"><ul>${NAV.map(([n, ls], i) => `<li><button aria-expanded="false" aria-controls="sub${i}">${n}${icon(I.chev)}</button><ul id="sub${i}" hidden>${ls.map(l => `<li>${link(...l)}</li>`).join('')}</ul></li>`).join('')}</ul>${bookTry('main')}</nav>
<div class="tools"><a href="#/search" aria-label="Search">${icon(I.search)}</a><a href="#/basket">${icon(I.basket)}<span class="vh">Basket, items: </span><span id="count">0</span></a><button id="menu" aria-expanded="false" aria-controls="nav">${icon(I.menu)}Menu</button></div></div>`;
$('#footer').innerHTML = `<div class="wrap"><div class="foot-top"><div><h2>${SITE.name}</h2><address>${SITE.address.join('<br>')}</address><p><a href="${tel}">${SITE.phone}</a><br><a href="${mail}">${SITE.email}</a></p></div><div><h2>Opening hours</h2>${hoursList()}</div><div><h2>Newsletter</h2><p>Course dates, trips and club news by email. Nothing else.</p>${form('news', [['email', 'Email', 'email', { req: 1, auto: 'email' }]], 'Sign up', () => '<p>Thanks. On the live site you would now be signed up.</p>')}</div></div>
<div class="foot-links">${NAV.map(([n, ls]) => `<div><h3>${n}</h3>${list(ls.map(l => link(...l)))}</div>`).join('')}</div>
<div class="legal-row">${link('terms', 'Terms')}${link('privacy', 'Privacy')}${link('account', 'Your account')}${SITE.social.map(([n, u]) => `<a href="${u}" data-dead>${n}</a>`).join('')}<span>Demo site. Nothing is booked, sent or charged.</span></div></div>`;

const closeSubs = except => $$('#nav [aria-expanded=true]').forEach(b => { if (b !== except) { b.setAttribute('aria-expanded', 'false'); b.nextElementSibling.hidden = true; } });
const closeMenu = () => { closeSubs(); $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
document.addEventListener('click', e => {
  const b = e.target.closest('#nav button');
  closeSubs(b);
  if (b) { const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', open); b.nextElementSibling.hidden = !open; }
  if (e.target.closest('#menu')) $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
  if (e.target.closest('#nav a')) closeMenu();
  if (e.target.closest('[data-dead]')) e.preventDefault();
  if (e.target.closest('[data-add]')) addBuy(e.target.closest('form'));
  // Same link as the current page: hashchange will not fire, so scroll again.
  const a = e.target.closest('a[href^="#/"]'); if (a && a.getAttribute('href') === location.hash) render();
});
function addBuy(f) { if (f.reportValidity()) addToBasket(f.dataset.buy, f.opt?.value || '', Math.floor(+f.qty.value)); }
// Search and basket forms never reach the shared form handler.
document.addEventListener('submit', e => {
  if ('buy' in e.target.dataset) { e.preventDefault(); e.stopImmediatePropagation(); addBuy(e.target); }
  if ('search' in e.target.dataset) { e.preventDefault(); e.stopImmediatePropagation(); location.hash = '#/search/' + encodeURIComponent(e.target.q.value.trim()); }
}, true);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = $('#nav [aria-expanded=true]');
  if (open) { closeSubs(); open.focus(); } else if ($('#nav').classList.contains('open')) { closeMenu(); $('#menu').focus(); }
});
$('#skip').onclick = () => $('h1').focus();

/* ---------- Router ---------- */
const PAGES = {
  '': home, courses: a => !a ? courses() : COURSE_PAGES[a] ? COURSE_PAGES[a]() : coursePage(a), book, trips: a => a ? trip(a) : trips(), 'learn-to-dive': learn, 'dive-sites': diveSites, calendar, club,
  shop: (a, b) => b ? productPage(a, b) : a ? dept(a) : shop(), 'gift-vouchers': vouchers, hire, servicing, 'dive-on-wheels': wheels, about, articles: a => a ? article(a) : articles(), contact, booking, basket: basketPage, checkout, account, terms, privacy, search: searchPage,
};
const ANCHORED = ['learn-to-dive', 'terms'];
let first = true;
function render() {
  const [key = '', ...rest] = location.hash.replace(/^#\/?/, '').split('/').map(s => { try { return decodeURIComponent(s); } catch { return s; } });
  const page = Object.hasOwn(PAGES, key) ? PAGES[key](...(key === 'search' ? [rest.join('/')] : rest)) : notFound();
  document.title = key ? `${page.t} | ${SITE.name}` : `${SITE.name} | ${page.t}`;
  $('meta[name=description]').content = page.d;
  $('#main').innerHTML = page.h;
  document.body.classList.toggle('has-bar', !!page.bar);
  page.after?.();
  if ($('#finder-form')) { $('#finder-form').addEventListener('change', finderResult); finderResult(); }
  const target = ANCHORED.includes(key) && rest[0] && document.getElementById(rest[0]);
  if (target) { target.scrollIntoView(); const h = $('h2', target); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  else { scrollTo(0, 0); if (!first) $('h1').focus({ preventScroll: true }); }
  first = false;
}
addEventListener('hashchange', render);
saveBasket(); render();
