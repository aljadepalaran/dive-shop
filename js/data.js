/* All site content lives here. Change a price, date or opening time once and every page follows. */
const SITE = {
  name: 'The Dive Shop', town: 'Anytown', phone: '01632 960123', email: 'hello@example.com',
  address: ['1 Harbour Street', 'Anytown', 'AB1 2CD'],
  social: [['Facebook', '#'], ['Instagram', '#'], ['YouTube', '#']],
  // day: 0 = Sunday. Times are 24-hour UK time.
  hours: [
    { day: 1, status: 'closed', note: 'Out training' },
    { day: 2, status: 'appointment' },
    { day: 3, status: 'open', from: 10, to: 16, evening: [19, 20], note: 'Also 7pm to 8pm when there is a pool session' },
    { day: 4, status: 'open', from: 12, to: 16 },
    { day: 5, status: 'appointment' },
    { day: 6, status: 'open', from: 10, to: 17 },
    { day: 0, status: 'closed', note: 'Out diving' },
  ],
};

const LEVELS = { beginner: 'Learn to dive', next: 'Next steps', specialty: 'Specialties', pro: 'Go professional' };
const SITE_FEES = 'Dive site entry, paid on the day, and any boat fees';
const PRO_MATERIALS = 'Professional course materials, bought separately';

/* price in pence. req: certificate rank needed (0 none, 1 Open Water, 2 Adventure or Advanced, 3 Rescue, 4 Divemaster, 5 instructor).
   time: short (an evening or half a day), days (one or two days), long (several sessions). Missing values show as "Ask us". */
const COURSES = [
  { slug: 'scuba-experience', name: 'Scuba Experience', level: 'beginner', price: 4000, age: 10, time: 'short', req: 0, gift: true,
    duration: 'One evening, about 65 minutes', cert: 'No certificate',
    summary: 'Breathe underwater for the first time, in a pool, with an instructor beside you.',
    photo: 'First-timer surfacing in the pool, smiling, instructor alongside',
    needs: ['Nothing. This is where most people start.', 'Under 16s need a parent or guardian with them, who can stay dry.'],
    steps: [['7:55pm, arrive', 'Meet your instructor at The Community Pool.'], ['Briefing', 'We explain the kit and how to breathe, and you put everything on.'], ['In the water', 'You spend 30 to 40 minutes in the pool with your instructor.'], ['9:00pm, finish', 'Dry off and ask us anything.']],
    inc: ['All diving equipment', 'Briefing and pool session with an instructor'], bring: ['Swimwear', 'A towel'],
    notes: ['Your £40 comes off the price of the Open Water Course if you carry on.', 'Pool only. If you want an open water dive too, look at Discover Scuba Diving.', 'For 8 and 9 year olds, book Bubble Maker instead.', 'Sent to you as a voucher by email.'],
    next: ['open-water-course', 'discover-scuba-diving'] },
  { slug: 'bubble-maker', name: 'Bubble Maker', level: 'beginner', price: 4000, age: 8, time: 'short', req: 0, gift: true,
    duration: 'One pool session, about 2 hours', cert: 'No certificate',
    summary: 'First breaths underwater for children who are too young for open water.',
    photo: 'Child in mask at the pool edge with an instructor',
    needs: ['Your child must be confident in water.', 'A parent or guardian joins the briefing.'],
    steps: [['Briefing together', 'The instructor talks to you and your child first.'], ['Meet the equipment', 'Your child learns how to breathe, clear their ears and float.'], ['Underwater games', 'They play, explore and get used to being under the surface.']],
    inc: ['All diving equipment', 'Pool session with an instructor'], bring: ['Swimwear', 'A towel'],
    notes: ['Sent to you as a voucher by email.'], next: ['seal-team-mission', 'open-water-course'] },
  { slug: 'seal-team-mission', name: 'Seal Team Mission', level: 'beginner', price: 4000, unit: 'per session', age: 8, time: 'short', req: 0, gift: true,
    duration: 'About 1.5 hours per mission', cert: 'Seal Team member after 5 missions',
    summary: 'Pool missions for children who have done Bubble Maker and want more.',
    photo: 'Two children on an underwater mission in the pool',
    needs: ['Bubble Maker first.', 'Every mission takes place in a pool.'],
    steps: [['Missions 1 to 5', 'Your child learns the basics and earns Seal Team membership.'], ['Ten specialist missions', 'Creature identification, environment, inner space, navigation, night, safety, search and recovery, skin diving, photography and wreck.']],
    inc: ['All diving equipment', 'Pool session with an instructor'], bring: ['Swimwear', 'A towel'],
    notes: ['Sold one session at a time. Ask us about better-value blocks for missions 1 to 5, or all 10 specialist missions.', 'Sent to you as a voucher by email.'], next: ['open-water-course'] },
  { slug: 'discover-scuba-diving', name: 'Discover Scuba Diving', level: 'beginner', price: 12500, age: 10, time: 'days', req: 0,
    duration: 'Pool session plus one open water dive', cert: 'No certificate',
    summary: 'Practise in the pool, then make one real open water dive with an instructor.',
    photo: 'Instructor and beginner wading in for a first open water dive',
    needs: ['No experience needed.'],
    steps: [['Pool session', 'You practise the skills you need with an instructor.'], ['Open water dive', 'You make one dive outside the pool, with your instructor.']],
    inc: ['Equipment for the pool session', 'Pool session', 'One open water dive with an instructor'], exc: [SITE_FEES], bring: ['Swimwear', 'A towel'],
    notes: ['How this differs from Scuba Experience: £40 is pool only. £125 includes an open water dive.', 'It is an introduction, not a qualification.', 'The pool dive can count towards the Open Water Course.'], next: ['open-water-course', 'scuba-diver'] },
  { slug: 'scuba-diver', name: 'Scuba Diver', level: 'beginner', price: 39500, age: 10, time: 'long', req: 0,
    duration: '3 evenings and 1 day', cert: 'Basic certificate',
    summary: 'A basic licence in less time, for people who cannot fit in the full course yet.',
    photo: 'Small group getting ready beside the quarry',
    needs: ['No experience needed.', 'A medical form. Some people need a doctor to sign it.'],
    steps: [['Theory and pool', 'Three sessions of theory and pool practice.'], ['Open water', 'Two open water dives in one day.']],
    inc: ['Course manual', 'Pool sessions and teaching'], exc: [SITE_FEES], bring: ['Swimwear', 'A towel'],
    notes: ['Short of time? This suits you. If you can spare two more evenings and a day, the Open Water Course gives you the full licence.'], next: ['open-water-course'] },
  { slug: 'open-water-course', name: 'Open Water Course', level: 'beginner', price: 55000, deposit: 10000, age: 10, time: 'long', req: 0,
    duration: '5 evenings and 2 days', cert: 'Full certificate, recognised worldwide',
    summary: 'The full entry-level licence, recognised worldwide. This is the one that makes you a diver.',
    photo: 'New divers at Quarry Lake after their final dive',
    needs: ['Nearly anyone aged 10 or over who is fit to dive can join.', 'A medical form. Some people need a doctor to sign it.'],
    steps: [['Theory at home', 'Videos and quizzes online, at your own pace. We send the link as soon as your booking is processed.'], ['Five pool sessions', 'You learn each skill in a heated pool, usually in the evening.'], ['Four open water dives', 'A weekend at Quarry Lake, or on the coast if the weather allows.']],
    inc: ['Learning materials', 'Equipment hire', 'Pool sessions and teaching', 'Certification card'], exc: ['Entry to the dive site, paid on the day'], bring: ['Swimwear', 'A towel'],
    notes: ['Optional extra: a drysuit session in the pool before your open water dives.', 'If you have done Scuba Experience, we take your £40 off.'], next: ['advanced-open-water', 'drysuit-diver', 'enriched-air'] },
  { slug: 'open-water-referral', name: 'Open Water Referral', level: 'beginner', price: 39500, age: 10, time: 'long', req: 0,
    duration: '5 evenings and about 5 hours online', cert: 'Issued after open water dives done elsewhere',
    summary: 'Do the theory and pool here, then finish your open water dives on holiday.',
    photo: 'Student practising a skill underwater in the pool',
    needs: ['No experience needed.', 'A medical form. Some people need a doctor to sign it.'],
    steps: [['Theory online', 'About five hours, at your own pace.'], ['Pool sessions', 'Five evenings in the pool.'], ['Finish elsewhere', 'Make your open water dives on holiday, or add them with us later.']],
    inc: ['Course manual', 'Pool sessions and teaching'], exc: ['The open water dives', 'Your certificate, which is issued only after those dives'], bring: ['Swimwear', 'A towel'], next: ['advanced-open-water'] },

  { slug: 'adventure-dive', name: 'Adventure Dive', level: 'next', price: 7500, time: 'short', req: 1, duration: 'Half a day',
    summary: 'One dive with an instructor in something that interests you.', photo: 'Diver with a torch or camera just below the surface',
    needs: ['Open Water certificate'], steps: [['Pick a subject', 'Photography, night, deep, or search and recovery, for example.'], ['Make the dive', 'One dive with an instructor.']],
    inc: ['One dive with an instructor'], exc: [SITE_FEES], next: ['adventure-diver', 'advanced-open-water'] },
  { slug: 'adventure-diver', name: 'Adventure Diver', level: 'next', price: 21500, time: 'days', req: 1, duration: '3 dives in 1 day',
    summary: 'Three adventure dives of your choice in a single day.', photo: 'Buddy pair doing kit checks at the shore',
    needs: ['Open Water certificate'], steps: [['Choose three', 'Pick the three subjects you want to try.'], ['Dive all three', 'All in one day, with an instructor.']],
    inc: ['Three dives with an instructor'], exc: [SITE_FEES], next: ['advanced-open-water', 'rescue-diver'] },
  { slug: 'advanced-open-water', name: 'Advanced Open Water', level: 'next', price: 35000, age: 12, ageText: '15, or 12 for the junior version', time: 'days', req: 1, duration: '5 dives over 2 days',
    summary: 'Go deeper, navigate better and try three more kinds of diving.', photo: 'Diver checking a compass underwater at Quarry Lake',
    needs: ['Open Water certificate', 'A course pack and a logbook'],
    steps: [['Deep and Navigation', 'Everyone does these two dives.'], ['Three of your choice', 'Boat, multilevel, night, drysuit, buoyancy, search and recovery, naturalist, photography or video, fish identification, or wreck.'], ['About 15 hours in total', 'Five dives across two days, plus study.']],
    inc: ['Five dives with an instructor', 'Course manual'], exc: [SITE_FEES], notes: ['Leads on to Wreck Diver, Deep Diver and Rescue Diver.'], next: ['rescue-diver', 'deep-diver', 'wreck-diver'] },
  { slug: 'emergency-first-responder', name: 'Emergency First Responder', level: 'next', price: 12500, time: 'short', req: 0, duration: 'Half a day',
    summary: 'CPR and first aid for anyone. No diving and no experience needed.', photo: 'Person practising CPR on a training manikin in the classroom',
    needs: ['Nothing. You do not need to be a diver.'], steps: [['Primary care', 'CPR and what to do first.'], ['First aid', 'Caring for someone until help arrives.']],
    inc: ['Classroom teaching', 'Course manual'], notes: ['You need this for Rescue Diver. It is useful to everyone else too.'], next: ['rescue-diver'] },
  { slug: 'rescue-diver', name: 'Rescue Diver', level: 'next', price: 35500, age: 12, req: 2, time: 'long',
    options: [['Course only', 35500], ['With first aid', 41500]],
    summary: 'Learn to prevent problems, handle them and look after other divers.', photo: 'Rescue exercise at the surface, two divers and an instructor',
    needs: ['Adventure Diver certificate', 'First aid training within the last 24 months, or choose the version that includes it'],
    steps: [['Knowledge', 'Five knowledge reviews, an exam and an emergency plan.'], ['Ten exercises', 'Practised in a pool, then in open water. They include self-rescue, tired and panicked divers, a missing diver, surfacing and removing an unresponsive diver, and oxygen first aid.'], ['Two final scenarios', 'You put it all together.']],
    inc: ['Course manual', 'Teaching and practice sessions'], exc: [SITE_FEES], notes: ['It is demanding, and very rewarding.'], next: ['divemaster', 'enriched-air'] },

  { slug: 'enriched-air', name: 'Enriched Air (Nitrox)', level: 'specialty', price: 13000, deposit: 7500, age: 12, req: 1, time: 'short', duration: '2 practical exercises',
    summary: 'Stay longer at depth without decompression stops, using air with more oxygen in it.', photo: 'Hands analysing a cylinder with an oxygen meter',
    needs: ['Open Water certificate'], steps: [['Analyse a cylinder', 'Check exactly what you are breathing.'], ['Plan with it', 'Work out your maximum depth and set your dive computer.'], ['Fill in the log', 'Record your cylinder at a fill station.']],
    inc: ['Course manual', 'Two practical exercises'], next: ['deep-diver', 'wreck-diver'] },
  { slug: 'drysuit-diver', name: 'Drysuit Diver', level: 'specialty', price: 15500, deposit: 7500, req: 1, time: 'days', duration: '1 pool session and 2 open water dives',
    summary: 'Stay warm and dry, so you can enjoy UK diving all year round.', photo: 'Diver in a drysuit with a mug of tea',
    needs: ['Junior Open Water certificate or above'], steps: [['Choose and care for a suit', 'Suits, undersuits, basic care and repairs.'], ['Pool session', 'Buoyancy in a drysuit and how to handle problems.'], ['Open water', 'At least two dives.']],
    inc: ['Course manual', 'Pool session and dives with an instructor'], exc: [SITE_FEES], next: ['navigation', 'deep-diver'] },
  { slug: 'navigation', name: 'Navigation', level: 'specialty', price: 17500, deposit: 7500, req: 1, time: 'days', duration: '3 dives',
    summary: 'Find your way underwater by compass and by what you can see.', photo: 'Diver practising with a compass on land',
    needs: ['Junior Open Water certificate or above'], steps: [['Practise on land', 'Get used to the compass first.'], ['At least three dives', 'Use natural features and a compass to find your way.']],
    inc: ['Course manual', 'Dives with an instructor'], exc: [SITE_FEES], notes: ['You will be more confident, plan better, stay with your buddy and use less air.'], next: ['search-and-recovery', 'deep-diver'] },
  { slug: 'deep-diver', name: 'Deep Diver', level: 'specialty', price: 22500, deposit: 7500, age: 15, req: 2, time: 'days', duration: '4 dives',
    summary: 'Why depth appeals, what the real risks are, and where the limits lie.', photo: 'Two divers descending a line, seen from above',
    needs: ['Adventure Diver certificate'], steps: [['Understand depth', 'The appeal, the real risks and the limits.'], ['At least four deep dives', 'Every one with an instructor.']],
    inc: ['Course manual', 'Dives with an instructor'], exc: [SITE_FEES], next: ['wreck-diver', 'rescue-diver'] },
  { slug: 'search-and-recovery', name: 'Search & Recovery', level: 'specialty', price: 22500, deposit: 7500, age: 12, req: 2, time: 'days',
    summary: 'Find lost things on the bottom and bring them safely to the surface.', photo: 'Diver tying a knot to a lift bag',
    needs: ['Junior Advanced Open Water certificate or above'], steps: [['Practise on the surface', 'Knots, rigging and lift bags.'], ['Search and lift', 'Use search patterns to find an object, then raise it.']],
    inc: ['Course manual', 'Dives with an instructor'], exc: [SITE_FEES], next: ['wreck-diver', 'rescue-diver'] },
  { slug: 'wreck-diver', name: 'Wreck Diver', level: 'specialty', price: 22500, deposit: 7500, age: 15, req: 2, time: 'days', duration: '4 dives',
    summary: 'Explore wrecks safely, with the history and the law behind them.', photo: 'Diver beside the hull of a wreck',
    needs: ['Adventure Diver certificate'], steps: [['Before you dive', 'The history, law and safety of exploring wrecks.'], ['Four dives', 'On wrecks, with an instructor.']],
    inc: ['Course manual', 'Dives with an instructor'], exc: [SITE_FEES], next: ['deep-diver', 'rescue-diver'] },

  { slug: 'divemaster', name: 'Divemaster', level: 'pro', price: 52500, age: 18, req: 3, time: 'long', duration: 'Six months to two years',
    summary: 'The first professional level. Guide certified divers and help instructors teach.', photo: 'Divemaster briefing a small group beside the water',
    needs: ['Advanced Open Water and Rescue Diver', 'First aid within the last 24 months', 'A medical', '40 logged dives'],
    steps: [['Knowledge', 'Nine topics and two exams.'], ['Water skills and stamina', 'Build strong, demonstration-quality skills.'], ['Practical application', 'Dive planning, mapping and briefing, five workshops, and working beside instructors on real courses.']],
    inc: ['Free cylinder and air use while you are on the programme', 'Real students and a range of mentors', 'Preparation for instructor training'], exc: [PRO_MATERIALS, SITE_FEES], next: ['instructor-development', 'assistant-instructor'] },
  { slug: 'assistant-instructor', name: 'Assistant Instructor', level: 'pro', price: 44500, age: 18, req: 4, time: 'long',
    summary: 'The first half of instructor training. Teach some programmes and assist on others.', photo: 'Trainee instructor demonstrating a skill in the pool',
    needs: ['Divemaster', '60 logged dives', '6 months as a certified diver', 'A medical', 'First aid training'],
    steps: [['Seven curriculum parts', 'How people learn and how to teach them.'], ['Teaching presentations', 'At least two knowledge, two pool and one open water.'], ['Assessment', 'A rescue assessment and an open-book exam.']],
    inc: ['Teaching and assessment'], exc: [PRO_MATERIALS, SITE_FEES], next: ['open-water-instructor'] },
  { slug: 'open-water-instructor', name: 'Open Water Scuba Instructor', level: 'pro', price: 49500, age: 18, req: 5, time: 'long',
    summary: 'The second half of instructor training, ready for your Instructor Examination.', photo: 'Instructor teaching in open water, students watching',
    needs: ['Assistant Instructor', '100 logged dives', 'A medical within the last 12 months', 'Qualified to teach first aid'],
    steps: [['Curriculum', '18 presentations and teaching practice.'], ['Water', 'An untimed 800 m snorkel and a rescue assessment.'], ['Exams', 'A standards exam and five theory exams.'], ['Instructor Examination', 'A separate two-day exam in the UK, run by the training agency.']],
    inc: ['Teaching and preparation'], exc: [PRO_MATERIALS, SITE_FEES, 'Instructor Examination: ask us whether the fee is included'], next: ['specialty-instructor'] },
  { slug: 'instructor-development', name: 'Instructor Development Course', level: 'pro', price: 82500, age: 18, req: 4, time: 'long',
    summary: 'Both halves of instructor training together, in a small group led by John Doe.', photo: 'John Doe teaching a small instructor class in the shop',
    needs: ['Divemaster', '100 logged dives', '6 months qualified', 'A medical'],
    steps: [['Classroom', 'At the shop, in a small group.'], ['Pool', 'Wednesday evenings, with extra sessions as needed.'], ['Open water', 'At Quarry Lake. If you can teach in cold, low-visibility UK water, you can teach anywhere.'], ['Afterwards', 'New instructors can gain supervised experience with us.']],
    inc: ['Assistant Instructor and Open Water Scuba Instructor training', 'First-aid instructor training'], exc: [PRO_MATERIALS, SITE_FEES, 'Instructor Examination: ask us whether the fee is included'],
    notes: ['This is Assistant Instructor and Open Water Scuba Instructor combined. Together they cost £825. Taken separately they cost £940.'], next: ['specialty-instructor', 'staff-instructor'] },
  { slug: 'specialty-instructor', name: 'Specialty Instructor Training', level: 'pro', price: 5500, unit: 'per specialty', req: 5,
    summary: 'Add the right to teach one more specialty.', photo: 'Instructor preparing specialty equipment on a bench',
    needs: ['Current Assistant Instructor or above', 'Enriched air, photography, cave and rebreather have extra requirements'],
    steps: [['Knowledge', 'One knowledge presentation.'], ['Practice', 'One practice-teaching dive.']],
    inc: ['Training for one specialty'], exc: [PRO_MATERIALS, SITE_FEES], notes: ['Five of these ratings and 25 certified students lead to Master Scuba Diver Trainer.'], next: ['staff-instructor'] },
  { slug: 'staff-instructor', name: 'Staff Instructor', level: 'pro', price: 44500, age: 18, req: 5, time: 'long',
    summary: 'For experienced trainers who want to help teach new instructors.', photo: 'Two instructors reviewing a lesson plan',
    needs: ['Master Scuba Diver Trainer'],
    steps: [['Theory', 'Exams at 80% or above.'], ['Skills', 'Demonstration quality throughout.'], ['Audit', 'Sit in on a full instructor course.']],
    inc: ['Training and assessment'], exc: [PRO_MATERIALS, SITE_FEES], next: [] },
];

const BUNDLE = { name: 'UK Specialty Bundle', price: 74000, separate: 95500,
  items: ['Wreck Diver', 'Peak Performance Buoyancy', 'Drysuit Diver or Surface Marker Buoy', 'Navigation', 'Deep Diver', 'Enriched Air (Nitrox)'] };
const ON_REQUEST = ['Fish identification', 'Boat diver', 'Coastal diver', 'Coral reef conservation', 'Underwater scooter', 'Digital photography', 'Drift diver', 'Sidemount, including technical sidemount and pool taster sessions'];
const ROUTES = {
  kids: [['bubble-maker', '8+'], ['seal-team-mission', '8+'], ['open-water-course', '10+']],
  adult: [['scuba-experience'], ['open-water-course'], ['advanced-open-water'], ['rescue-diver']],
  pro: [['rescue-diver'], ['divemaster'], ['instructor-development'], ['specialty-instructor'], ['staff-instructor']],
};
const FAQS = [
  ["What if I don't like it?", 'Try the £40 pool session first. If you carry on, it comes off the price of the Open Water Course.'],
  ['Am I fit enough?', "Most people are. You'll fill in a medical form, and some people need a doctor's approval before they dive."],
  ['How young can my child start?', 'From 8 in the pool and from 10 in open water.'],
  ['What if I learn slowly?', "Take the time you need. We don't charge extra because someone learns more slowly. Extra sessions may cost more after missed classes or unfinished study."],
  ['Do I need my own equipment?', 'No. It is included in the Open Water Course and in the pool sessions.'],
  ['Is the certificate valid abroad?', 'Yes, it is recognised worldwide.'],
  ['What costs extra?', 'Dive site entry for the Open Water Course, paid on the day. Some courses also have boat fees.'],
  ['Do I have to be able to swim?', 'Ask us before you book and we will talk it through.', true],
  ['Can I dive with glasses or contact lenses?', 'Ask us and we will explain your options.', true],
  ['How cold is the water?', 'The pool is heated. Open water changes with the season, so ask us what to expect on your dates.', true],
];

const HIRE = [
  ['Full kit, no suit', 2500, 3750, 10000], ['Full kit with semi-dry suit', 3500, 5250, 14000], ['Full kit with drysuit', 4000, 6000, 20000],
  ['10 litre cylinder', 900, 1350, 3600], ['12 litre cylinder', 950, 1425, 3800], ['15 litre cylinder', 1000, 1500, 4000],
  ['Regulators', 1500, 2250, 6000], ['BCD (buoyancy jacket)', 1500, 2250, 6000], ['Semi-dry suit with boots, hood and gloves', 1500, 2250, 6000],
  ['Drysuit with undersuit and hose', 2000, 3000, 8000], ['Mask and snorkel', 350, 525, 1400], ['Fins', 500, 750, 2000],
  ['Weight belt', 750, 1125, 3000], ['Digital camera', 1750, 2625, 7000],
];
const SERVICES = [
  ['Air fill, 232 bar', 600], ['Air fill, 300 bar', 1100], ['Regulator service', 5200, 'Labour only. The service kit is extra.'], ['BCD service', 1550, 'Labour only. The service kit is extra.'],
  ['Drysuit repairs and seal replacement', 1500], ['Drysuit pressure test', 2499], ['Computer and watch battery change', 1995], ['Wetsuit repair', 1000],
];

/* Shop. Each line: name | price in pounds | options | flags (from, out, check). */
const DEPARTMENTS = [
  { slug: 'masks-fins-snorkels', name: 'Masks, fins & snorkels', groups: { 'Snorkelling': 'Check the fit in the shop before you head for the beach.' } },
  { slug: 'suits-clothing', name: 'Suits & clothing', groups: { 'Wetsuits': 'A wetsuit should feel snug all over. Try it on in the shop to be sure.', 'Gloves, shoes & rash vests': 'Rinse in fresh water after every use.' } },
  { slug: 'diving-equipment', name: 'Diving equipment', groups: { 'BCDs': 'A BCD is the jacket that controls your buoyancy. Try it on in the shop over the suit you dive in.', 'Regulators & computers': 'We can talk you through setup before you take it home.', 'Sidemount': 'Sidemount means carrying cylinders at your sides. Ask us about a pool taster session.', 'Weights': 'Not sure how much you need? Ask us for a weight check.' } },
  { slug: 'safety-accessories', name: 'Safety & accessories', groups: { 'Buoys & reels': 'Practise with your buoy in the pool before you need it.', 'Knife straps': 'Measure your leg over your suit before you choose a length.', 'Bags': 'Bring your kit in and see what fits.', 'Clips & lanyards': 'Handy for keeping kit close and tidy.', 'Care & repair': 'Read the label before you use it on your kit.' } },
  { slug: 'watersports', name: 'Watersports', groups: { 'Buoyancy aids & lifejackets': 'Ask us which type suits your sport and your weight. Demo details: confirm the safety rating before you buy.' } },
  { slug: 'spearfishing', name: 'Spearfishing', groups: { 'Spearguns': 'Talk to us before you buy. We can explain the options and local rules.' } },
  { slug: 'gifts', name: 'Gifts', groups: { 'Gifts': 'Collect it from the shop, or ask us about delivery.' } },
];
const SIZES = 'XS,S,M,L,XL';
const RAW_PRODUCTS = {
  'BCDs': `Travel BCD, weight-integrated|275|XX${SIZES},
Cold-water BCD, 6 kg ballast each side|349.95|XS,S,M,L/XL
Rugged recreational BCD|459
Lightweight travel BCD|399
Sidemount rig, streamlined|899.95||+Sidemount
BCD hanger|8.95|Black,Yellow
Low-pressure hose|15.95|26 inch,30 inch,34 inch`.replace(`XX${SIZES},`, `XXS,${SIZES}`),
  'Regulators & computers': `Emergency air supply, self-contained|209.75|85 litre,Other size (ask us)
Sidemount regulator set|1155.95||+Sidemount
Oxygen contents gauge|51.95`,
  'Sidemount': `Sidemount system, 21 lb lift|374.95
Buttplate and bungees|149.95
Travel stage straps|79.95
Sidemount weight plate|74.95
Ring bungee|33.95`,
  'Weights': `Weight belt, steel buckle|14.95
Quick-release weight belt, plastic buckle|10.95
Plastic belt buckle|2.95
Stainless steel buckle, standard|3.95
Stainless steel buckle, heavy duty|12.95
Weight retainers, pack of 4|3.95|Black,Blue,Yellow`,
  'Wetsuits': `Women's 5/3 mm wetsuit|175
Men's 5/3 mm wetsuit|99`,
  'Gloves, shoes & rash vests': `2 mm warm-water glove|18.95|${SIZES},2XL
Reinforced glove|19.95|${SIZES}
Aqua shoe|16.99|3,4,5,6,7,8,9,10,11|out
Children's rash vest|14.99|Blue,White|`,
  'Snorkelling': `Snorkelling vest|29.75|S/M,L`,
  'Buoyancy aids & lifejackets': `Recreational 50N buoyancy aid|55
High-cut 50N buoyancy aid|79.95||check
Impact vest|39.95||check
150N lifejacket, manual|54.95
150N lifejacket, manual, with harness|59.95
150N lifejacket, automatic|64.95
150N lifejacket, automatic, with harness|69.95
Performance 150N lifejacket|79.95
Performance 150N lifejacket, automatic|74.95
Professional 150N lifejacket|99.95
Professional 275N lifejacket with harness|119.95`,
  'Buoys & reels': `Surface marker tube, orally inflated|26.95
Delayed surface marker buoy, power inflator|99.95
Lift bag sleeve|24.95
45 kg lift bag|99.95
45 m reel, ratchet|34.95`,
  'Knife straps': `Knife straps, pair, 52 cm|4.95
Knife strap, 45 cm|4.95
Knife strap, 60 cm|5.95`,
  'Bags': `Mesh backpack|28.80
Padded mesh backpack|34.95|Black,Red,Royal,Yellow
Mesh duffel, 22 inch|12.95
Mesh duffel, 36 inch|23.95
Classic equipment bag|60
Large waterproof bag for long fins|80
Lightweight travel bag, 3.2 kg|114.95
Round regulator bag|32
Padded regulator bag|29.95`,
  'Clips & lanyards': `Stretch coil lanyard|14.95
Quick-release coiled lanyard|9.95
Wrist lanyard|2.95
Mini retractor|14.95
Double steel clips on coil|14.95
Brass clip on webbing|5.95
Snorkel clip|4.95
Accessory drying hanger|12.95|Black,Yellow`,
  'Care & repair': `Silicone grease, 7 ml|4.95
Silicone spray, 250 ml|7.50
Silicone pump, 250 ml|6.95
Talc for seals, 100 g|5.95
Seal conditioner, 37 ml|6.95
Zip wax stick|5.95
Zip lubricant, 14.2 g|7.95
Zip cleaner with brush, 60 ml|6.95
Wetsuit and drysuit shampoo, 250 ml|7.95
BCD cleaner, 250 ml|7.95
Odour remover, 250 ml|9.95
UV protector, 250 ml|13.95
Repair adhesive, 1/4 oz|7.95
Repair adhesive, 1 oz|7.95
Seam sealer, 1 oz|7.95
Adhesive accelerator, 15 ml|6.95
Neoprene glue, 1 oz|4.95
Iron-on wetsuit patch|10.95
Anti-fog gel, 37 ml|4.95
Anti-fog drops|4.95
Mask pre-cleaner, 37 ml|5.95
Mosquito spray, 60 ml|6.95
Mosquito repellent, 60 ml|7.95`,
  'Spearguns': `Pneumatic speargun, standard|130|Ask us for lengths|from
Pneumatic speargun, star|99|Ask us for lengths|from
Band speargun, classic|130|60 cm,75 cm,90 cm,Other length (ask us)|from
Band speargun, short|122|45 cm,55 cm,Other length (ask us)|from
Band speargun, entry level|47.80|50 cm,60 cm,75 cm,Other length (ask us)|from
Band speargun, competition|110|60 cm,110 cm,Other length (ask us)|from`,
  'Gifts': `Gift voucher|5|£5,£10,£20,£50,£100|from
Hand-painted ceramic crocodile egg cup, boxed|9.95`,
};
const PRODUCTS = Object.entries(RAW_PRODUCTS).flatMap(([group, text]) => text.split('\n').map(line => {
  const [name, price, opts = '', flags = ''] = line.split('|');
  const extra = flags.startsWith('+') ? [flags.slice(1)] : [];
  return {
    name, group, groups: [group, ...extra], price: Math.round(price * 100), options: opts ? opts.split(',') : [],
    from: flags === 'from', stock: ['out', 'check'].includes(flags) ? flags : 'in',
    slug: name.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    dept: DEPARTMENTS.find(d => group in d.groups).slug,
  };
}));
PRODUCTS.find(p => p.slug === 'childrens-rash-vest').extra = 'For ages 6 to 18.';
PRODUCTS.find(p => p.slug === 'ring-bungee').alsoDept = 'safety-accessories';
PRODUCTS.find(p => p.slug === 'gift-voucher').extra = 'Valid on courses, trips and shop purchases.';

const TEAM = [
  ['Course Director and technical instructor', 'Trains new instructors and teaches advanced technical diving. The highest teaching level here.', ['John Doe']],
  ['Master Instructor and technical instructor', 'A very experienced instructor who also teaches technical diving.', ['Sam Rivers']],
  ['Staff Instructor', 'Teaches divers and helps to train new instructors.', ['Alex Marsh']],
  ['Master Scuba Diver Trainer', 'An instructor who can teach at least five specialties.', ['Jo Fielding', 'Chris Holt', 'Robin Dale', 'Pat Lowe', 'Max Ferris', 'Kim Barlow', 'Lee Winters']],
  ['Open Water Instructor', 'Teaches people to dive, from first breath to full certificate.', ['Morgan Reed']],
  ['Assistant Instructor', 'Teaches some programmes and supports instructors on the rest.', ['Ash Turner', 'Casey Bloom', 'Drew Harper']],
  ['Divemaster', 'A professional who guides certified divers and helps on courses.', ['Jamie Stone', 'Taylor Finch', 'Riley Brook', 'Quinn Ashby', 'Noel Carter']],
  ['Trainee Divemaster', 'Training to become a divemaster by helping on real courses.', ['Skye Palmer', 'Reese Dalton', 'Blake Ellis', 'Rowan Pike', 'Jesse Lane', 'Frankie Moss']],
];

const SITES = [
  { name: 'Quarry Lake', type: 'Freshwater quarry, open all year', good: 'Training, and divers of all levels', what: 'A sunken airliner, a 42 ft motor cruiser and other attractions.', photo: 'Quarry Lake from the entry point, divers kitting up' },
  { name: 'Shingle Bay', type: 'Beach entry, calm in summer', good: 'First open water dives', what: 'A shallow, easy entry with cuttlefish and the occasional grey seal.', photo: 'Shingle Bay on a calm summer day' },
  { name: 'Seal Island', type: 'Boat trip, marine reserve', good: 'Certified divers', what: 'Pinnacles, gullies and caves. Grey seals live here, with occasional basking sharks and sunfish.', photo: 'Grey seal near the surface' },
  { name: 'Wreck Harbour', type: 'Boat trip', good: 'Wreck divers', what: 'Several well-known wrecks, including a warship sunk on purpose for divers.', photo: 'Dive boat leaving Wreck Harbour' },
  { name: 'Long Bay', type: 'Boat trip', good: 'Wreck divers', what: 'Historic wrecks including a submarine, plus reefs, ledges, scallop beds and sunset corals.', photo: 'Sunset corals or a reef ledge at Long Bay' },
];

const LIVEABOARD_PAY = [['Deposit, non-refundable', '£250'], ['Instalment', '£350'], ['Balance', 'The rest']];
const UK_PAY = [['Deposit', '50%'], ['Balance', 'Two weeks before the trip']];
/* Upcoming trips are samples. starts() keeps them in the future relative to today. */
const TRIPS = [
  { slug: 'coastal-weekend', title: 'Annual coastal weekend', place: 'UK coast', starts: 'coastal', nights: 1, sample: true, length: 'One weekend',
    intro: 'The club gets together for a weekend of diving by the sea around the end of June.', includes: ['Ask us'], excludes: ['Boat fees and site entry'], pay: UK_PAY, photo: 'Group of divers on the beach at the end of the day' },
  { slug: 'red-sea-week', title: 'Red Sea liveaboard week', place: 'Red Sea', starts: 200, nights: 7, sample: true, price: 121500, basis: 'per person sharing', length: '7 days, about 18 dives',
    intro: 'Seven days living on a boat, with up to four dives a day in warm, clear water. This sample uses the price of our last Red Sea trip.', includes: ['Meals and soft drinks', 'Dives and nitrox', 'Visa and reef taxes'], excludes: ['Flights'], pay: LIVEABOARD_PAY, photo: 'Divers on the back deck of our liveaboard' },
  { slug: 'malta-week', title: 'A week in Malta', place: 'Malta', starts: 130, nights: 7, sample: true, length: '7 nights',
    intro: 'Malta is one of our regular destinations. Tell us you are interested and we will share the details.', includes: ['Ask us'], excludes: ['Flights'], pay: [['Payment dates', 'Ask us']], photo: 'Divers entering the sea from rocks in Malta' },
  { slug: 'red-sea-liveaboard', title: 'Red Sea liveaboard', place: 'Red Sea', past: true, when: 'Past trip', price: 121500, basis: 'per person sharing', length: '7 days, about 18 dives',
    prices: [['Per person, sharing', 121500], ['Per person, premium double', 131500], ['Single occupancy', 201500]],
    intro: 'Seven days on a boat and about 18 dives.', includes: ['Meals and soft drinks', 'Dives and nitrox', 'Visa and reef taxes'], excludes: ['Flights'], pay: LIVEABOARD_PAY, photo: 'Red Sea reef just below the surface' },
  { slug: 'solomon-islands-liveaboard', title: 'Solomon Islands liveaboard', place: 'Solomon Islands', past: true, when: 'May 2025', price: 570000, basis: 'per person sharing', length: '10 days of diving',
    intro: 'Ten days of wartime wrecks, volcanic caverns and big shoals.', includes: ['Ask us'], excludes: ['Flights'],
    pay: [['Deposit', '£1,000'], ['Six months before', '£2,000'], ['Three months before', 'The balance']],
    highlights: ['Wartime wrecks, and an artificial reef of military vehicles', 'A canyon that cuts into a jungle island', 'Volcanic caverns and lava tubes', 'A point with schooling barracuda', 'A very large saltwater lagoon', 'Reef sharks near an active underwater volcano', 'A wreck standing upright from about 2 m down to nearly 100 m', 'A cave with a freshwater entry, for experienced divers', 'A guided cultural visit to an ancestral skull shrine'],
    life: ['Lobster', 'Eels', 'Rays', 'Reef sharks', 'Barracuda', 'Trevally', 'Anemonefish', 'Cuttlefish', 'Nudibranchs', 'Soft corals'], photo: 'Wreck in shallow tropical water' },
];

const ARTICLES = [
  { slug: 'getting-your-trim-right', title: 'Getting your trim right', cat: 'Advice', by: 'an instructor', link: ['advanced-open-water', 'Advanced Open Water'], sum: 'Better control saves air, protects reefs and keeps you safer.', photo: 'Diver hovering flat and level above the pool floor, side on',
    body: ['Trim is the angle of your body in the water. Buoyancy is whether you rise, sink or hover. Get both right and diving becomes much easier. Poor buoyancy control is behind many diving injuries, so this is worth your time.', 'Good trim also saves air, because you push less water out of the way. It protects the reef too, because your fins stay clear of it.', 'Change one small thing at a time. Move a weight, shift your cylinder a little, then hover and see what happens. The pool is the ideal place to practise.'] },
  { slug: 'weighting-and-buoyancy', title: 'Weighting and buoyancy for new divers', cat: 'Advice', by: 'an instructor', link: ['open-water-course', 'Open Water Course'], sum: 'Why 10% of your body weight is only a starting point.', photo: 'Lead weights, a weight belt and a logbook on the poolside',
    body: ['You may have heard that you need 10% of your body weight in lead. Treat that as a place to start, not an answer.', 'The right amount depends on your suit, on whether you are in salt or fresh water, and on the type of cylinder you use. Change any of those and your weighting changes too.', 'Check your weight often, and write the result in your logbook with the suit and cylinder you used. Next time you will have a much better first guess.'] },
  { slug: 'setting-up-your-equipment', title: 'Setting up your equipment', cat: 'Advice', video: true, by: 'an instructor', link: ['scuba-diver', 'Scuba Diver'], sum: 'A refresher for divers whose kit was always set up for them.', photo: 'Hands fitting a regulator to a cylinder',
    body: ['If you learned abroad, someone may have put your kit together before every dive. Here in the UK you will usually do it yourself.', 'This video goes through setup from start to finish, at a pace you can follow with your own equipment beside you.', 'Still unsure? Bring your kit to the shop and we will go through it with you.'] },
  { slug: 'knots-every-diver-should-know', title: 'Knots every diver should know', cat: 'Advice', video: true, by: 'an instructor', link: ['search-and-recovery', 'Search & Recovery'], sum: 'Three knots for search and recovery, and a few extras.', photo: 'Hands tying a bowline in thick rope, close up',
    body: ['Search and recovery relies on knots that hold when you need them to and come undone when you are finished.', 'The video shows the three knots used on our course, then some extras that are useful on boats.', 'Practise on dry land first. Then try it in gloves.'] },
  { slug: 'is-diving-expensive', title: 'Is diving an expensive hobby?', cat: 'Advice', by: 'the shop team', link: ['hire', 'Equipment hire prices'], sum: 'What it costs to start, and how to spread the rest.', photo: 'Full set of hire kit laid out on the shop floor',
    body: ['There is a cost to getting started, and it is fair to ask what it is. The course is the main one. Our equipment is included while you learn.', 'After that, hire before you buy. You will find out what you like, and a day of full kit hire costs far less than the wrong BCD.', 'When you do buy, build your kit gradually. Talk to people who can check the fit, and remember to allow for servicing.'] },
  { slug: 'introduction-to-sidemount', title: 'An introduction to sidemount', cat: 'Advice', by: 'an instructor', link: ['specialties', 'Specialty courses'], sum: 'Cylinders at your sides instead of on your back.', photo: 'Sidemount diver in the pool, side on, cylinder along the body',
    body: ['In sidemount diving, your cylinders sit along your sides. You are more streamlined, you can reach your valves easily, and you can carry your cylinders to the water one at a time.', 'The trade-off is that there is more to manage, before the dive and during it.', 'A pool taster session is the easiest way to find out whether you like it.'] },
  { slug: 'hood-and-glove-review', title: 'Hood and glove review', cat: 'Advice', by: 'a divemaster', link: ['shop/suits-clothing', 'Suits & clothing'], sum: 'Heat-reflecting neoprene, judged on warmth, fit and price.', photo: 'Hood and gloves side by side on a plain light background',
    body: ['Cold hands and a cold head can end a good UK dive early. Heat-reflecting neoprene promises to help.', 'We look at three things: how warm it is, how well it fits, and whether the price makes sense for how often you dive.', 'Fit matters most. Water moving through a loose glove will undo the work of any lining, so try them on first.'] },
  { slug: 'quarry-or-sea', title: 'Quarry or sea? Courses or experience?', cat: 'Stories', by: 'a club diver', link: ['dive-sites', 'Our dive sites'], sum: 'There is no such thing as proper diving.', photo: 'Half quarry, half sea: a diver in each, or one diver looking out over the water',
    body: ['Some divers will tell you the sea is real diving and quarries are not. Others collect certificates, and others never take another course.', 'None of them is doing it wrong. There is no proper way to enjoy being underwater.', 'Do what you like, with people you like, within your training. The important part is getting in.'] },
  { slug: 'my-first-liveaboard', title: 'My first liveaboard', cat: 'Trip reports', by: 'a club diver', link: ['trips', 'Upcoming trips'], sum: 'Up to four dives a day, and a bell that runs your life.', photo: 'Liveaboard at anchor over a reef, from the water',
    body: ['On a liveaboard, a bell tells you what to do. It rings for briefings, for diving and, happily, for food.', 'There can be up to four dives a day. Your kit stays set up on deck, so there is no carrying it to and from a car.', 'Reefs in the morning, a wreck in the afternoon, and asleep soon after dinner.'] },
  { slug: 'a-day-on-a-red-sea-boat', title: 'A day on a Red Sea boat', cat: 'Trip reports', by: 'a club diver', link: ['trips/red-sea-liveaboard', 'Red Sea liveaboard'], sum: 'From the early briefing to the last dive.', photo: 'Dive guide giving the morning briefing on deck',
    body: ['The day starts early with a briefing. The first dive of the trip is a check dive, to get your weights right and settle in.', 'Then you notice the water. It is warm, it is clear, and you can see much further than you are used to.', 'After that the day finds its rhythm: eat, dive, rest, and do it again.'] },
  { slug: 'trainee-divemaster-diary-1', title: 'Diary of a trainee divemaster, part 1', cat: 'Stories', by: 'a trainee divemaster', link: ['divemaster', 'Divemaster'], sum: 'Ten years from beginner to professional training, and why.', photo: 'Trainee divemaster carrying cylinders to the water',
    body: ['It took ten years to get from a first course to professional training. There was no plan. There was always one more dive.', 'What changed was seeing other people learn. Helping someone through a skill they were sure they could not do turned out to be better than any wreck.', 'So here we go: exams, stamina tests and a lot of carrying cylinders.'] },
  { slug: 'trainee-divemaster-diary-2', title: 'Diary of a trainee divemaster, part 2', cat: 'Stories', by: 'a trainee divemaster', link: ['divemaster', 'Divemaster'], sum: 'Staying ready when you are out of the water.', photo: 'Trainee studying at a table with kit and notes',
    body: ['A lot of divemaster training happens on dry land. You need to stay fit, keep your kit in order and keep up with the study.', 'Regular exercise helps with the stamina tests. Regular kit checks mean fewer surprises on a Wednesday night.', 'Planning is the other habit. Knowing what the next session needs is half the job.'] },
  { slug: 'why-trainee-divemasters-matter', title: 'Why trainee divemasters matter', cat: 'Stories', by: 'an instructor', link: ['courses/go-pro', 'Go professional'], sum: 'Real students teach what staged problems cannot.', photo: 'Trainee helping a nervous student in shallow water',
    body: ['You can practise a problem with a colleague who is pretending. It is useful, but you both know how it ends.', 'Real students are different. They are nervous in their own way, and they surprise you. Working beside an instructor with real learners teaches trainees to notice things early.', 'Students gain too, with another friendly pair of hands in the water.'] },
  { slug: 'news-from-the-club', title: 'News from the club', cat: 'News', by: 'the club', link: ['club', 'The Dive Shop Club'], sum: 'Trips, a coastal weekend and socials.', photo: 'Club night: a group laughing round a pub table',
    body: ['It has been a busy season, with UK day trips, a weekend away on the coast and plenty of evenings out of the water.', 'If you have just qualified, these are the easiest dives to join. Someone will be happy to buddy up with you.', 'See the calendar for what is coming next.'] },
  { slug: 'a-very-different-year', title: 'A very different year', cat: 'News', by: 'the shop team', link: ['open-water-course', 'Open Water Course'], sum: 'Running a dive centre through 2020.', photo: 'Student doing dive theory on a laptop at home',
    body: ['In 2020, dive centres had to stop doing the thing they exist to do.', 'Learning moved online. People worked through their theory at home, ready for the day the pools opened again.', 'We spent the time planning a safe return, and looking forward to seeing everyone back at the water.'] },
  { slug: 'welcome-to-our-blog', title: 'Welcome to our blog', cat: 'News', by: 'the shop team', link: ['about', 'About us'], sum: 'Why we have an articles section.', photo: 'Friendly face at the counter, chatting to a customer',
    body: ['We answer a lot of good questions over the counter. It made sense to write some of the answers down.', 'Here you will find advice, stories from the team, trip reports and news from the club.', 'If there is something you would like us to cover, tell us.'] },
];

const TERMS = [
  ['extra-costs', 'Extra costs', ['Course prices do not include dive site entry or boat fees.']],
  ['materials', 'Course materials', ['Recreational courses include the manual. Professional courses need separate materials.', 'Older courses offered a DVD at extra cost. Online learning has replaced it.']],
  ['safety-forms', 'Safety forms', ['Everyone signs medical and liability forms before diving.', "Under 16s need a parent or guardian's signature.", "Some people need a doctor's sign-off or a medical."]],
  ['belongings', 'Belongings and equipment', ['We are not responsible for lost personal items.', 'You pay for shop equipment that you lose or damage.']],
  ['we-cancel', 'If we cancel', ['Weather, equipment or illness can stop a session. We will rebook you for another date.', 'We are committed to helping you complete your qualification.']],
  ['you-cancel', 'If you cancel a course', ['Give us 72 hours’ notice to change dates or get a refund, less the deposit.', 'If you miss a booked boat place without that notice, we charge for it.']],
  ['trips', 'Trips', ['You pay a 50% deposit, then the full amount two weeks before.', 'With 72 hours’ notice you get a full refund if we fill your place. If we cannot fill it, you lose the deposit.', 'With less notice, you lose the full cost.', 'Large overseas trips have their own payment dates.']],
  ['deposits', 'Deposits', ['The deposit is £100 for Open Water and £75 for specialties. Deposits are non-refundable.', 'The balance is due one week before the start. There is no refund once a course has started.']],
  ['professional', 'Professional courses', ['These have individual terms, which we agree with you before you book.']],
  ['complaints', 'Complaints', ['Tell us on the day if you can. If not, write to us within 7 days.']],
  ['certification', 'Certification', ['We issue your certificate once your knowledge reviews, logbook checks, paperwork, photo and payment are complete.']],
  ['students', 'What we ask of you', ['Study beforehand, ask questions, be on time, follow instructions and dive safely.', 'Do not take alcohol or drugs before or during a course.']],
  ['instructors', 'What you can expect of us', ['We respect your pace, follow safety procedures, stay flexible, teach the full curriculum and answer your questions.']],
  ['extra-sessions', 'Extra sessions', ['Extra sessions may cost more after missed classes or unfinished study. They do not cost more because you learn more slowly.']],
  ['events', 'Events, dives and club nights', ['Events may be cancelled or changed. We give as much notice as we reasonably can.', 'If you do not turn up on the day, you lose the fee.', 'We do not give cash refunds. We may offer a credit note at our discretion.', 'If you cancel, you get a credit note only if your place is resold and minimum numbers are still met.']],
];
