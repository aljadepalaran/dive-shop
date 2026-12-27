/* Sample pictures: drawn stand-ins that show what each photo should contain and how to frame it.
   Delete this file once every photo() call has a real photo.
   Every drawing is centred on 0,0 and 300 units tall. Keep subjects above y = 90, where the caption starts. */
const sampleArt = (() => {
const INK = '#0B2A3C', SKIN = ['#F2C9A5', '#C98E62', '#8A5A3C', '#E5B187'], HAIR = ['#3A2418', '#8C5A2B', '#1B1B1F', '#C9A24B', '#8E8E93'], KIT = ['#0B6E7F', '#D9572B', '#2B4C7E', '#E0A21B', '#4B5A63'];
const hash = s => [...s].reduce((n, c) => n + c.charCodeAt(0), 0);
const R = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const E = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
const P = (d, f) => `<path d="${d}" fill="${f}"/>`;
const L = (d, c = INK, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const T = (x, y, s, t, f = INK) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${f}">${t}</text>`;
const G = (x, y, s, body, turn = 0, flip = 1) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s * flip} ${s})">${body}</g>`;
const fade = (o, body) => `<g opacity="${o}">${body}</g>`;

/* ---------- Backgrounds ---------- */
const under = (top, low, floor) => R(-300, -150, 600, 300, top) + P('M-300 -30Q-150 -60 0 -30T300 -30V150H-300Z', low)
  + fade(.16, P('M-150 -150H-100L-150 150H-260ZM-20 -150H50L60 150H-70ZM150 -150H190L290 150H190Z', '#fff')) + P('M-300 92Q-180 72 -60 90T160 84T300 90V150H-300Z', floor);
const pool = () => under('#8EDCE3', '#62C6D2', '#A9E3E6') + fade(.5, L('M-300 110H300M-220 92L-280 150M-110 92L-140 150M0 92V150M110 92L140 150M220 92L280 150', '#fff', 2));
const quarry = () => under('#6FA99A', '#3F8078', '#5F6B52');
const sea = () => under('#4FA3BF', '#1F6F92', '#2D5A66');
const deep = () => under('#2F7FA6', '#123F61', '#0D2C44');
const reef = () => under('#5CCBE0', '#22A0C4', '#E8D3A0');
const coral = (x, c, s = 1) => G(x, 95, s, L('M0 0V-40M0 -18L-16 -36M0 -24L15 -44M-9 -27V-46', c, 8));
const fan = (x, c, s = 1) => G(x, 95, s, P('M0 0Q-42 -30 -26 -58Q0 -78 26 -58Q42 -30 0 0Z', c) + fade(.4, L('M0 0V-60M0 0L-20 -52M0 0L20 -52', '#fff', 2)));
const fish = (x, y, c, s = 1) => G(x, y, s, P('M-12 0Q0 -10 14 0Q0 10 -12 0ZM-9 0L-20 -8V8Z', c) + C(8, -1, 1.5, INK));
const land = (ground, back = '') => R(-300, -150, 600, 300, '#CFE6EC') + fade(.8, E(-120, -115, 40, 10, '#fff') + E(130, -98, 52, 11, '#fff')) + back + P('M-300 68Q-100 54 60 66T300 62V150H-300Z', ground);
const lake = P('M-300 0L-210 -48L-120 -30L-30 -62L80 -34L170 -58L300 -20V30H-300Z', '#8FA08C') + R(-300, 10, 600, 70, '#5B9A9A') + fade(.5, L('M-200 30H-130M-20 40H60M120 26H190', '#fff', 2));
const coast = P('M-300 0L-240 -50L-150 -40L-90 8H-300Z', '#9DB08A') + R(-300, 6, 600, 80, '#4C9DB8') + fade(.6, L('M-120 24H-40M30 34H110M150 20H210', '#fff', 2));
const beach = () => land('#E7D3A4', coast), shore = () => land('#B9AE94', lake);
const boatDeck = () => land('#C89F6C', R(-300, 0, 600, 90, '#2FA3C2')) + fade(.4, L('M-300 84H300M-300 104H300M-300 126H300', '#7A5632', 2)) + L('M-300 12H300M-200 12V66M-70 12V66M70 12V66M200 12V66', '#fff', 5);
const room = (wall = '#EFE4CB') => R(-300, -150, 600, 300, wall) + R(-300, 88, 600, 62, '#B98F62');
const shelf = (y = -70) => R(-280, y, 560, 6, '#A87C4F') + [-230, -170, -110, 110, 170, 230].map((x, i) => i % 2 ? R(x - 12, y - 34, 24, 34, KIT[i % 5], 4) : G(x, y - 14, .28, ITEM.mask('#0B6E7F'))).join('');
const counter = (y = 40) => R(-300, y, 600, 12, '#8A6238') + R(-300, y + 12, 600, 140, '#C79B69');
const waves = (y, c) => fade(.86, P(`M-300 ${y}q25 -10 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V150H-300Z`, c)) + fade(.55, L(`M-190 ${y + 28}h60M-30 ${y + 40}h70M120 ${y + 26}h60`, '#fff', 3));
const poolside = R(-300, -150, 600, 300, '#DDEFF0') + fade(.7, L('M-300 -100H300M-300 -60H300M-300 -20H300M-240 -150V10M-160 -150V10M-80 -150V10M0 -150V10M80 -150V10M160 -150V10M240 -150V10', '#fff', 2)) + R(-300, 4, 600, 14, '#C9B58C');

/* ---------- People ---------- */
const goggles = (y, s = 1) => G(0, y, s, R(-16, -8, 32, 16, INK, 6) + R(-12, -5, 11, 10, '#A9E6EC', 3) + R(1, -5, 11, 10, '#A9E6EC', 3));
const smile = '<path d="M-5 5Q0 11 5 5" fill="none" stroke="#0B2A3C" stroke-width="1.8" stroke-linecap="round"/>';
const headOf = (r, { skin = 0, hair = 0, hood, mask }) => G(0, 0, r / 12, (hood ? C(0, 0, 14.5, hood) : C(0, -2, 13.5, HAIR[hair])) + E(0, 2, 10.5, 11, SKIN[skin]) + (mask === 'on' ? goggles(-1, .68) : C(-4, 0, 1.4, INK) + C(4, 0, 1.4, INK)) + (mask === 'up' ? goggles(-13, .7) : '') + smile);
/* Standing on y = 95. l and r are where the hands go, measured from the feet. */
const person = (x, o = {}) => {
  const { s = 1.4, y = 95, c = INK, legs = c, l = [-24, -48], r = [24, -48], tank, skin = 0, front = '' } = o;
  return G(x, y, s, (tank ? R(-24, -98, 14, 52, '#E3B23C', 6) : '') + L('M-7 -48V-5M7 -48V-5', legs, 13) + R(-15, -6, 15, 7, INK, 3) + R(1, -6, 15, 7, INK, 3)
    + R(-4, -100, 8, 12, SKIN[skin]) + R(-17, -93, 34, 50, c, 12) + (tank ? R(-16, -91, 11, 38, '#24333D', 4) + R(5, -91, 11, 38, '#24333D', 4) + R(-16, -58, 32, 7, '#24333D') : '')
    + L(`M-14 -85Q-28 -68 ${l}`, c, 9) + L(`M14 -85Q28 -68 ${r}`, c, 9) + C(...l, 5, SKIN[skin]) + C(...r, 5, SKIN[skin]) + G(0, -109, 1, headOf(12, o)) + front);
};
/* Head and shoulders above the water, waterline at y. */
const bather = (x, y, o = {}) => G(x, y, o.s || 1.4, P('M-34 30Q-34 -8 0 -10T34 30Z', o.c || INK) + (o.wave ? L('M26 6Q46 -14 42 -44', o.c || INK, 10) + C(42, -48, 6, SKIN[o.skin || 0]) : '') + R(-6, -20, 12, 14, SKIN[o.skin || 0]) + G(0, -34, 1, headOf(18, o)));
/* Swimming to the right. hand is what they hold. */
const diver = (x, y, { s = 1, turn = 0, flip = 1, c = INK, fin = '#E0A21B', hand = '', side, tank = '#E3B23C' } = {}) => G(x, y, s,
  L('M-34 2L-72 10L-102 0', c, 13) + P('M-98 -7L-146 -16L-142 8L-100 7Z', fin) + L('M-34 -2L-70 -6L-98 -16', c, 12) + P('M-94 -23L-140 -36L-138 -12L-97 -10Z', fin)
  + (side ? '' : R(-34, -28, 58, 15, tank, 7) + R(22, -25, 9, 8, '#8B979D', 2)) + L('M-30 0H24', c, 26) + L('M-12 -8H20', '#24333D', 16) + (side ? R(-52, 2, 66, 15, tank, 7) + R(12, 5, 9, 8, '#8B979D', 2) : '')
  + C(48, -7, 15, c) + E(53, -5, 10, 11, SKIN[0]) + R(52, -15, 13, 12, INK, 4) + R(56, -12, 7, 7, '#A9E6EC', 2) + R(59, 0, 10, 8, '#24333D', 3) + L('M62 6Q44 22 26 -18', '#24333D', 3)
  + L('M20 4L38 28L66 24', c, 10) + C(68, 24, 6, c) + G(76, 22, 1, hand), turn, flip) + fade(.75, [[0, 0, 4], [8, -16, 6], [-3, -34, 8]].map(([a, b, r]) => C(x + (72 * flip + a) * s, y - 28 * s + b * s, r * s, '#fff')).join(''));

/* ---------- Kit. Each fits in about 200 by 180. ---------- */
const tubeOf = c => R(-24, -70, 48, 110, c, 8) + R(-28, -78, 56, 12, '#fff', 3) + R(-13, 40, 26, 22, INK, 4) + R(-24, -34, 48, 34, '#fff') + L('M-14 -22H14M-14 -12H6', INK, 3);
const suitOf = (c, legs = 1) => P(`M-22 -88H22L58 -68L76 10L56 14L38 -30L36 ${legs ? '10L42 88H8L0 26L-8 88H-42L-36 10' : '66H-36'}L-38 -30L-56 14L-76 10L-58 -68Z`, c) + P('M-14 -88Q0 -74 14 -88Z', '#fff');
const vestOf = (c, trim) => P('M-52 -80H-22L0 -36L22 -80H52L62 -20V74H-62V-20Z', c) + L('M0 -34V74', '#fff', 4) + R(-62, 22, 124, 12, trim) + R(-12, 18, 24, 20, INK, 4);
const coil = L('M-80 -30q14 -34 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0', '#24333D', 6);
const clipOf = (x, y, c = '#A8B3B8', turn = 0) => G(x, y, 1, L('M0 -26V-6M-12 8a12 16 0 1 0 24 0a12 16 0 1 0 -24 0', c, 7) + C(0, -28, 7, c), turn);
const ITEM = {
  mask: c => L('M-78 -14Q-100 0 -78 18M78 -14Q100 0 78 18', c, 12) + P('M-80 -40H80Q92 0 70 36H24L0 10L-24 36H-70Q-92 0 -80 -40Z', c) + P('M-66 -27H-8V4L-30 24H-62Q-74 0 -66 -27ZM66 -27H8V4L30 24H62Q74 0 66 -27Z', '#BDEBF0'),
  fins: c => [-1, 1].map(f => G(f * 42, 0, 1, P('M-16 80Q-20 40 -14 20L-32 -80Q0 -96 32 -80L14 20Q20 40 16 80Z', c) + L('M-12 -70L-5 14M12 -70L5 14', '#fff', 3) + R(-13, 36, 26, 30, INK, 10), f * 6)).join(''),
  wetsuit: c => suitOf('#24333D') + P('M-22 -88L-58 -68L-66 -28L-44 -40L-20 -30H20L44 -40L66 -28L58 -68L22 -88Q0 -70 -22 -88Z', c),
  rash: c => suitOf(c, 0) + L('M-20 -30Q0 -44 20 -30T44 -26', '#fff', 5),
  glove: c => [-1, 1].map(f => G(f * 48, 4, 1, L('M-20 -8V-54M-6 -10V-68M8 -10V-64M21 -6V-48M-26 26L-42 -4', '#24333D', 13) + R(-28, -18, 56, 62, '#24333D', 14) + R(-26, 44, 52, 26, c, 5), 0, f)).join(''),
  hood: c => P('M-40 70Q-60 -10 -46 -44Q-30 -84 0 -84T46 -44Q60 -10 40 70Q0 86 -40 70Z', '#24333D') + E(0, -22, 29, 35, '#F4EFE2') + L('M-38 50Q0 64 38 50', c, 6),
  shoe: c => [0, 1].map(i => G(i * 14 - 8, i * 58 - 24, 1, P('M-70 20V-20Q-50 -34 -34 -18Q10 -8 50 0Q76 8 70 20Z', c) + R(-72, 18, 144, 10, INK, 5) + L('M-30 -12L-20 12M-10 -8L0 14', '#fff', 3))).join(''),
  bcd: c => R(-20, -86, 40, 30, '#24333D', 8) + P('M-56 -72Q-30 -88 -16 -66L-6 10V66H-64Q-84 0 -56 -72ZM56 -72Q30 -88 16 -66L6 10V66H64Q84 0 56 -72Z', '#24333D') + P('M-60 10H-16V52H-62ZM60 10H16V52H62Z', c) + R(-62, 60, 124, 10, INK) + R(-10, 56, 20, 18, '#8B979D', 3) + L('M-40 -66Q-54 -20 -34 0', '#8B979D', 7),
  side: c => ITEM.bcd(c) + [-1, 1].map(f => R(f * 88 - 12, -50, 24, 120, '#E3B23C', 11) + R(f * 88 - 7, -64, 14, 16, '#8B979D', 3)).join(''),
  reg: c => R(-20, -84, 40, 24, '#8B979D', 6) + C(0, -88, 12, '#4B5A63') + L('M-18 -72Q-90 -50 -56 22M18 -72Q90 -50 58 10M8 -62Q14 10 0 44', '#24333D', 7) + C(-54, 40, 27, c) + C(-54, 40, 15, INK) + C(60, 30, 24, '#E0A21B') + C(60, 30, 13, INK) + R(-15, 42, 30, 40, INK, 8) + C(0, 58, 10, '#fff'),
  hose: () => L('M-80 40Q-90 -60 0 -50T60 10T-10 50', '#24333D', 12) + R(-90, 38, 20, 26, '#A8B3B8', 4) + R(-34, 40, 28, 20, '#A8B3B8', 4),
  hanger: c => L('M0 -40V-56Q0 -76 16 -72', '#4B5A63', 7) + L('M0 -40L-80 14V30M0 -40L80 14V30M-80 14H80', c, 14),
  gauge: () => L('M0 40Q0 90 60 70', '#24333D', 9) + C(0, -12, 60, INK) + C(0, -12, 49, '#fff') + L('M-34 6A36 36 0 0 1 -18 -42', '#C0392B', 8) + L('M-6 -46A36 36 0 0 1 32 6', '#17693A', 8) + L('M0 -12L22 -34', INK, 5) + C(0, -12, 6, INK),
  spare: () => R(-24, -40, 48, 120, '#E3B23C', 20) + R(-12, -58, 24, 20, '#8B979D', 4) + R(-30, -84, 60, 30, INK, 12) + R(24, -76, 20, 14, '#4B5A63', 4),
  cylinder: c => R(-28, -52, 56, 136, c || '#E3B23C', 24) + R(-9, -70, 18, 20, '#8B979D', 3) + R(-24, -84, 48, 14, INK, 6) + R(-28, 0, 56, 22, '#fff'),
  belt: c => L('M-90 20Q0 60 90 20', '#24333D', 20) + [-58, -16, 28].map(x => R(x - 4, 14, 32, 46, '#7D8990', 6)).join('') + R(-108, -4, 34, 32, c, 5),
  buckle: c => R(-58, -40, 116, 80, c, 14) + R(-40, -24, 34, 48, '#F4EFE2', 6) + R(6, -24, 34, 48, '#F4EFE2', 6) + L('M50 -32Q90 0 50 32', c, 12),
  retainers: c => [[-46, -40], [46, -40], [-46, 34], [46, 34]].map(([x, y]) => R(x - 34, y - 24, 68, 48, c, 10) + R(x - 22, y - 12, 44, 9, '#F4EFE2', 3) + R(x - 22, y + 4, 44, 9, '#F4EFE2', 3)).join(''),
  plate: () => R(-34, -80, 68, 160, '#8B979D', 12) + [-52, -18, 18, 52].map(y => C(0, y, 8, '#F4EFE2')).join(''),
  bungee: c => L('M-60 0a60 60 0 1 0 120 0a60 60 0 1 0 -120 0', '#24333D', 9) + clipOf(0, 66, '#A8B3B8'),
  strap: c => [-24, 24].map(y => L(`M-86 ${y}Q0 ${y - 22} 80 ${y}`, '#24333D', 16) + R(64, y - 14, 28, 28, c, 5)).join(''),
  buoy: () => R(-22, -88, 44, 150, '#F0562B', 16) + R(-22, -54, 44, 12, '#FFE27A') + T(0, 4, 13, 'DIVER', '#fff') + R(-7, 60, 14, 12, INK, 3) + L('M0 72Q30 92 60 66', INK, 3),
  lift: () => P('M-54 -30Q-54 -86 0 -86T54 -30Q50 20 14 44H-14Q-50 20 -54 -30Z', '#F0B429') + T(0, -26, 18, '45 KG') + L('M-14 44L0 76L14 44', INK, 4) + clipOf(0, 88, '#8B979D'),
  reel: c => R(-10, 20, 20, 66, INK, 8) + C(0, -16, 58, c) + C(0, -16, 44, '#F7F3E8') + L('M-34 -16a34 34 0 1 0 68 0a34 34 0 1 0 -68 0M-24 -16a24 24 0 1 0 48 0a24 24 0 1 0 -48 0', '#F0562B', 4) + C(0, -16, 12, INK) + L('M0 -16L36 -40', INK, 6) + C(38, -42, 9, INK),
  backpack: c => L('M-22 -70Q0 -100 22 -70', INK, 8) + R(-54, -72, 108, 152, c, 26) + fade(.35, L('M-50 -40L50 60M-50 0L20 70M-20 -68L50 0M50 -40L-50 60M50 0L-20 70M20 -68L-50 0', '#fff', 2)) + R(-38, 12, 76, 48, INK, 10) + L('M-28 26H28', '#A8B3B8', 4),
  duffel: c => L('M-40 -30Q-30 -80 0 -80T40 -30', INK, 8) + R(-96, -34, 192, 92, c, 34) + L('M-70 -16H70', '#fff', 4) + R(-52, -34, 12, 92, INK) + R(40, -34, 12, 92, INK),
  wheelie: c => L('M-26 -60V-88H26V-60', '#8B979D', 7) + R(-56, -62, 112, 132, c, 14) + R(-42, -8, 84, 58, INK, 8) + L('M-42 -36H42', '#fff', 4) + C(-38, 76, 11, INK) + C(38, 76, 11, INK),
  regbag: c => L('M-26 -64Q0 -96 26 -64', INK, 8) + C(0, 4, 74, c) + L('M-60 4a60 60 0 1 0 120 0a60 60 0 1 0 -120 0', '#fff', 3) + R(-26, -8, 52, 24, INK, 5),
  coil: () => coil + clipOf(-88, -6, '#A8B3B8', 40) + clipOf(90, 0, '#A8B3B8', -40),
  wrist: c => L('M-50 -20a40 40 0 1 0 80 0a40 40 0 1 0 -80 0M28 0L74 34', c, 9) + clipOf(80, 50),
  retractor: () => C(0, -40, 36, INK) + C(0, -40, 20, '#4B5A63') + L('M0 -4V30', '#A8B3B8', 4) + clipOf(0, 58),
  clip: () => R(-13, -84, 26, 84, '#24333D', 4) + clipOf(0, 34, '#C9992E'),
  snorkelclip: c => R(-46, -20, 92, 40, c, 18) + C(-24, 0, 12, '#F4EFE2') + C(24, 0, 12, '#F4EFE2'),
  tube: c => tubeOf(c), bottle: c => R(-14, -88, 28, 22, INK, 4) + R(-38, -68, 76, 148, c, 16) + R(-38, -30, 76, 66, '#fff') + L('M-22 -12H22M-22 4H14M-22 20H18', INK, 4),
  spray: c => P('M-16 -88H26L34 -76H12V-62H-16Z', INK) + R(-34, -62, 68, 142, c, 14) + R(-34, -26, 68, 62, '#fff') + L('M-20 -8H20M-20 8H12', INK, 4) + fade(.5, C(56, -80, 5, '#0B6E7F') + C(72, -90, 4, '#0B6E7F') + C(74, -70, 5, '#0B6E7F')),
  stick: c => R(-18, -76, 36, 60, '#F7E9B5', 14) + R(-22, -30, 44, 108, c, 6) + R(-22, 0, 44, 40, '#fff'),
  patch: () => [[-34, -20, -8], [30, 14, 10]].map(([x, y, t]) => G(x, y, 1, R(-46, -36, 92, 72, '#24333D', 12) + fade(.6, L('M-36 -26H36V26H-36Z', '#fff', 2)), t)).join(''),
  jacket: c => P('M-26 -84Q-66 -70 -58 60Q-38 78 -14 62L-8 -34Q0 -48 8 -34L14 62Q38 78 58 60Q66 -70 26 -84Q0 -100 -26 -84Z', c) + R(-60, 34, 120, 11, INK) + R(-12, 28, 24, 22, '#A8B3B8', 4) + L('M34 60V84', '#C0392B', 5) + C(34, 86, 6, '#C0392B'),
  aid: c => vestOf(c, '#E0A21B'),
  gun: c => G(0, 0, 1, R(-100, -8, 150, 15, c, 6) + L('M50 -2H108L98 -9M108 -2L98 5', '#8B979D', 4) + P('M-76 4H-48L-54 46H-78Z', INK) + L('M-44 8Q-30 22 -48 26', INK, 4) + L('M46 -8L-30 -14M46 6L-30 10', '#B5531F', 4), -20),
  voucher: () => G(0, 0, 1, R(-96, -52, 192, 104, '#fff', 8) + R(-96, -52, 50, 104, '#0B6E7F', 8) + L('M-71 -52V52', '#FFB627', 7) + T(26, -14, 15, 'GIFT VOUCHER') + T(26, 28, 34, '£50', '#0B6E7F'), -5),
  eggcup: () => E(-4, -44, 24, 32, '#F7E3C8') + P('M-44 -36H36Q30 20 0 24H-8Q-38 20 -44 -36Z', '#5E9A4B') + R(-14, 20, 20, 30, '#5E9A4B') + E(-4, 54, 36, 11, '#4C823B') + P('M34 -30L92 -20Q98 -6 88 -4L32 2Z', '#5E9A4B') + P('M44 -2l6 10l6 -11l6 9l6 -10l6 8l5 -9Z', '#fff') + C(42, -36, 9, '#5E9A4B') + C(43, -37, 4, INK),
  camera: () => R(-60, -40, 120, 84, '#24333D', 12) + C(4, 2, 32, INK) + C(4, 2, 20, '#7FD3DC') + L('M-60 0H-84V44M60 0H84V44', '#8B979D', 9),
  compass: () => C(0, 0, 60, INK) + C(0, 0, 48, '#EFF6F1') + P('M0 -40L10 0H-10Z', '#C0392B') + P('M0 40L10 0H-10Z', '#4B5A63') + T(-24, -20, 12, 'N'),
};
/* First match wins. Anything the shop sells must match a line here: tests/check.js makes sure. */
const PRODUCT_ART = [[/egg cup/, 'eggcup'], [/voucher/, 'voucher'], [/speargun/, 'gun'], [/patch/, 'patch'], [/drying hanger|BCD hanger/, 'hanger'], [/zip wax/i, 'stick'], [/spray|repellent/i, 'spray'],
  [/shampoo|cleaner, 250|remover|protector|pump|Talc/, 'bottle'], [/grease|conditioner|lubricant|cleaner|adhesive|sealer|glue|Anti-fog/i, 'tube'], [/^(?!.*glove).*regulator bag/i, 'regbag'], [/backpack/, 'backpack'], [/duffel|Classic equipment bag/, 'duffel'], [/fins|travel bag/, 'wheelie'],
  [/lifejacket/, 'jacket'], [/buoyancy aid|vest(?! )|Snorkelling vest/i, 'aid'], [/knife strap/i, 'strap'], [/reel/, 'reel'], [/lift bag/i, 'lift'], [/marker/, 'buoy'], [/retractor/, 'retractor'], [/Wrist/, 'wrist'], [/Snorkel clip/, 'snorkelclip'], [/webbing/, 'clip'], [/coil/, 'coil'],
  [/glove/, 'glove'], [/shoe/, 'shoe'], [/wetsuit/, 'wetsuit'], [/weight belt/i, 'belt'], [/buckle/, 'buckle'], [/retainers/, 'retainers'], [/weight plate/, 'plate'], [/Ring bungee|bungees/, 'bungee'], [/stage straps/, 'strap'],
  [/regulator set/, 'reg'], [/gauge/, 'gauge'], [/air supply/, 'spare'], [/hose/, 'hose'], [/Sidemount/, 'side'], [/BCD/, 'bcd']];
const productArt = name => { const k = /rash vest/.test(name) ? 'rash' : (PRODUCT_ART.find(([re]) => re.test(name)) || [])[1]; return k && ITEM[k](/^Stainless/.test(name) ? '#8B979D' : KIT[hash(name) % KIT.length]); };
const bench = () => R(-300, -150, 600, 300, '#F4EFE2') + fade(.08, E(0, 84, 130, 12, INK));
const hold = body => bench() + G(0, -26, .72, body) + [-1, 1].map(f => G(f * 74, 8, 1, L('M70 130L26 40', KIT[0], 38) + L('M24 38L4 6', SKIN[1], 26) + L('M2 8L-20 -8M0 0L-18 -20M8 12L-14 6', SKIN[1], 10), 0, f)).join('');
const layout = items => bench() + items.map(([k, x, y, s, t = 0, c = 0]) => G(x, y, s, ITEM[k](KIT[c]), t)).join('');

/* ---------- One scene for each photo subject. Keys match the text passed to photo(). ---------- */
const mug = G(24, -62, 1, R(-2, -8, 12, 13, '#fff', 2) + L('M10 -5q7 3 0 8', '#fff', 2.5)), clipboard = G(22, -60, 1, R(-9, -15, 20, 26, '#C79B69', 2) + R(-7, -11, 16, 20, '#fff'));
const boat = (x, y, s) => G(x, y, s, P('M-90 0H100L78 34H-74Z', '#fff') + R(-90, 0, 190, 8, '#D9572B') + R(-20, -40, 66, 40, '#EDF4F2', 5) + R(-12, -32, 22, 16, '#5BA3B5', 3) + R(16, -32, 22, 16, '#5BA3B5', 3) + L('M10 -40V-72', INK, 3) + P('M10 -72H38V-52H10Z', '#fff') + P('M10 -72L38 -56V-52H34L10 -67Z', '#C0392B'));
const wreck = (c = '#5A4A3C') => P('M-40 92L-20 -50Q60 -84 300 -70V96Z', c) + [40, 100, 160].map(x => C(x, -18, 13, '#0D2C38') + `<circle cx="${x}" cy="-18" r="15" fill="none" stroke="#8C745C" stroke-width="4"/>`).join('') + fade(.5, L('M-10 30H280M0 60H280', '#8C745C', 3)) + coral(210, '#D9785B', .8);
const drysuit = { c: '#A8332A', legs: '#24333D' }, line = L('M0 -150V150', '#F4EFE2', 3), instructor = { c: KIT[0], skin: 1, hair: 2 };
const lead = o => person(-105, { ...instructor, r: [40, -88], ...o }), group = (o = {}) => [20, 78, 136].map((x, i) => person(x, { s: 1.25, skin: [0, 2, 3][i], hair: i, c: KIT[(i + 1) % 5], ...o })).join('');
const table = R(-130, 30, 260, 10, '#8A6238') + R(-116, 40, 10, 60, '#8A6238') + R(106, 40, 10, 60, '#8A6238');
const seated = (x, o) => person(x, { y: 125, ...o });
const swimmers = back => back + bather(-62, 34, { c: KIT[0], skin: 1, hair: 2, s: 1.7 });
const tent = (x, c) => P(`M${x - 50} 66L${x} -14L${x + 50} 66Z`, c) + P(`M${x - 13} 66L${x} 18L${x + 13} 66Z`, INK);
const SCENES = {
  'First-timer at the pool surface, mask up, laughing with an instructor': () => swimmers(poolside) + bather(66, 38, { mask: 'up', s: 1.8, hair: 1 }) + waves(46, '#4DBBCB'),
  'First-timer surfacing in the pool, smiling, instructor alongside': () => swimmers(poolside) + bather(62, 38, { mask: 'up', wave: 1, s: 1.7, hair: 3, skin: 3 }) + waves(46, '#4DBBCB'),
  'Child in mask at the pool edge with an instructor': () => poolside + bather(-60, 40, { ...instructor, s: 1.8 }) + bather(56, 44, { mask: 'on', s: 1.35, c: KIT[1], hair: 1 }) + waves(48, '#4DBBCB'),
  'Two children on an underwater mission in the pool': () => pool() + diver(-86, -40, { s: .8, c: KIT[1], turn: 14 }) + diver(100, -10, { s: .8, c: KIT[0], flip: -1, turn: -14 }) + L('M-14 58a16 16 0 1 0 32 0a16 16 0 1 0 -32 0M40 74a14 14 0 1 0 28 0a14 14 0 1 0 -28 0', '#F0562B', 6),
  'Instructor and beginner wading in for a first open water dive': () => shore() + person(-45, { ...instructor, tank: 1, y: 105, hood: INK, r: [30, -60] }) + person(45, { tank: 1, y: 105, mask: 'up', l: [-32, -60] }) + waves(58, '#4F8F8F'),
  'Small group getting ready beside the quarry': () => shore() + person(-115, { tank: 1, hood: INK }) + person(-30, { ...instructor, r: [36, -70] }) + person(55, { tank: 1, skin: 2, hair: 2 }) + G(135, 58, .5, ITEM.cylinder()) + G(172, 66, .3, ITEM.fins(KIT[3])),
  'New divers at Quarry Lake after their final dive': () => shore() + [-120, -40, 40, 120].map((x, i) => person(x, { skin: i, hair: i, mask: i % 2 ? 'up' : '', l: [-26, -120], r: [26, i % 2 ? -120 : -60], c: i === 1 ? KIT[0] : INK })).join(''),
  'Student practising a skill underwater in the pool': () => pool() + diver(-70, 0, { s: 1.05, hand: G(6, 0, .16, ITEM.reg(KIT[1])) }) + diver(120, 10, { s: .95, flip: -1, c: KIT[0] }),
  'Diver with a torch or camera just below the surface': () => sea() + fade(.7, L('M-300 -122q25 -9 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0', '#fff', 4)) + diver(-20, -14, { s: 1.35, hand: P('M8 -4L110 -36V44Z', '#FFF3B055') + R(-6, -6, 22, 11, INK, 4) }),
  'Buddy pair doing kit checks at the shore': () => beach() + person(-38, { tank: 1, s: 1.55, r: [38, -72], hood: INK }) + person(42, { tank: 1, s: 1.55, l: [-34, -62], skin: 2, hair: 2 }),
  'Diver checking a compass underwater at Quarry Lake': () => quarry() + diver(-30, -10, { s: 1.4, hand: G(4, -4, .24, ITEM.compass()) }),
  'Person practising CPR on a training manikin in the classroom': () => room() + R(-150, -110, 120, 66, '#fff', 4) + L('M-130 -78H-104L-96 -96L-84 -62L-76 -78H-50', '#C0392B', 4) + R(-130, 76, 260, 14, '#2B6E9E', 6) + C(98, 58, 19, '#E5C3A5') + R(-50, 44, 130, 34, '#D6DEE2', 16) + L('M-46 62H-120', '#4B5A63', 20) + L('M-30 72L-66 74L-40 14', INK, 22) + L('M-38 6L6 -38', KIT[1], 34) + L('M10 -32L36 40', KIT[1], 12) + C(36, 44, 9, SKIN[1]) + G(28, -68, 1, headOf(19, { skin: 1, hair: 2 })),
  'Rescue exercise at the surface, two divers and an instructor': () => land('#4C9DB8', coast) + bather(-130, 26, { ...instructor, s: 1.2, hood: INK }) + L('M0 26H110', '#D9572B', 24) + bather(20, 34, { s: 1.4, hood: INK, wave: 1 }) + G(122, 8, 1, headOf(20, { hood: '#D9572B', skin: 3 })) + waves(36, '#3C8CA8'),
  'Hands analysing a cylinder with an oxygen meter': () => room() + G(-60, 30, 1.35, ITEM.cylinder()) + R(36, -70, 78, 104, '#24333D', 10) + R(46, -58, 58, 34, '#CFE8C8', 4) + T(75, -34, 21, '32.0') + C(75, 2, 14, '#E0A21B') + L('M36 -10Q0 0 -44 -66', INK, 6) + L('M210 110L124 24', KIT[0], 34) + L('M122 22L108 4M118 34L98 24', SKIN[1], 15) + L('M-200 60L-104 -56', KIT[0], 34) + L('M-104 -58L-80 -74', SKIN[1], 17),
  'Diver in a drysuit with a mug of tea': () => shore() + person(0, { ...drysuit, s: 1.75, r: [22, -62], hair: 1, front: mug }) + G(-110, 60, .45, ITEM.cylinder()) + G(110, 74, .4, ITEM.duffel(KIT[2])),
  'Diver practising with a compass on land': () => land('#8FAE74', lake) + person(0, { s: 1.65, l: [-6, -66], r: [8, -66], front: G(1, -72, .17, ITEM.compass()) }) + L('M60 88L190 40', '#fff', 3),
  'Two divers descending a line, seen from above': () => deep() + line + diver(-52, -44, { s: .95, turn: 52 }) + diver(66, 34, { s: .75, turn: -52, flip: -1, c: KIT[2] }),
  'Diver tying a knot to a lift bag': () => quarry() + G(92, -44, .95, ITEM.lift()) + R(66, 64, 54, 28, '#7D8990', 4) + diver(-46, 6, { s: 1.15, hand: L('M0 0Q20 -12 34 12', '#F4EFE2', 3) }),
  'Diver beside the hull of a wreck': () => deep() + wreck() + diver(-96, -26, { s: .95, hand: P('M4 -2L80 -28V26Z', '#FFF3B055') }),
  'Divemaster briefing a small group beside the water': () => shore() + lead({ front: G(42, -92, 1, R(-14, -18, 28, 30, '#fff', 2) + L('M-8 -8Q0 -14 8 -4L-4 4', KIT[0], 2)) }) + group({ c: INK }),
  'Trainee instructor demonstrating a skill in the pool': () => pool() + diver(-90, -26, { c: KIT[0], hand: G(4, -6, .2, ITEM.mask(KIT[1])) }) + diver(108, 0, { s: .75, flip: -1 }) + diver(130, 52, { s: .7, flip: -1 }),
  'Instructor teaching in open water, students watching': () => quarry() + diver(-90, -26, { c: KIT[0] }) + diver(108, -14, { s: .75, flip: -1 }) + diver(124, 42, { s: .7, flip: -1 }),
  'John Doe teaching a small instructor class in the shop': () => room() + shelf(-88) + R(-60, -70, 190, 84, '#fff', 4) + L('M-40 -48H40M-40 -30H70M-40 -12H20', KIT[0], 4) + person(-115, { c: KIT[0], hair: 4, r: [42, -84] }) + [0, 75, 150].map((x, i) => seated(x, { s: 1.1, skin: i, hair: i, c: KIT[i + 1] })).join(''),
  'Instructor preparing specialty equipment on a bench': () => room() + shelf(-88) + person(0, { ...instructor, y: 110, l: [-28, -62], r: [28, -62] }) + counter(34) + G(-96, 8, .42, ITEM.reel(KIT[1])) + G(96, 6, .46, ITEM.reg(KIT[0])) + G(-160, 6, .42, ITEM.camera()),
  'Two instructors reviewing a lesson plan': () => room() + shelf(-88) + seated(-46, { ...instructor, r: [22, -58] }) + seated(46, { c: KIT[0], hair: 3, l: [-22, -58] }) + table + R(-34, 22, 68, 9, '#fff', 1),
  'Quarry Lake from the entry point, divers kitting up': () => shore() + R(60, 58, 130, 10, '#8A6238') + R(80, 66, 8, 26, '#8A6238') + R(166, 66, 8, 26, '#8A6238') + person(-140, { s: 1, tank: 1 }) + person(-95, { s: 1, tank: 1, hood: INK }) + person(-50, { s: 1, ...instructor }),
  'Shingle Bay on a calm summer day': () => land('#D8C7A0', coast) + C(170, -100, 20, '#FFE27A') + fade(.6, [...Array(40)].map((_, i) => E((i * 47) % 440 - 220, 76 + (i * 13) % 70, 7, 4, i % 2 ? '#A89A7C' : '#F4EAD0')).join('')) + person(40, { s: .75, tank: 1, y: 80 }) + person(68, { s: .75, tank: 1, y: 80 }),
  'Grey seal near the surface': () => sea() + G(0, -16, 1.35, P('M-110 14Q-60 -34 30 -26Q70 -24 80 -2Q70 26 20 26Q-60 34 -110 14Z', '#8E9AA0') + P('M-106 14L-138 -6L-130 14L-140 32Z', '#76838A') + P('M0 20L-18 54L22 26Z', '#76838A') + C(62, -8, 5, INK) + C(81, 0, 4, INK) + L('M76 6L98 10M76 9L94 18', '#EDF4F2', 1.5) + fade(.4, C(-30, -8, 5, INK) + C(0, -14, 4, INK) + C(-56, 6, 4, INK) + C(14, 4, 4, INK))),
  'Dive boat leaving Wreck Harbour': () => land('#3C8CA8', coast) + R(-300, 14, 170, 30, '#8B8375') + R(-146, -36, 18, 60, '#fff') + R(-150, -48, 26, 14, '#C0392B') + boat(50, 24, 1.15) + waves(58, '#3C8CA8') + L('M-60 72Q-130 84 -200 78', '#fff', 4),
  'Sunset corals or a reef ledge at Long Bay': () => deep() + P('M-300 96L-250 -20Q-120 -44 10 6L60 96Z', '#38454A') + [-210, -160, -110, -60, -10, 30].map((x, i) => G(x, [-20, -28, -24, -12, 8, 40][i], 1, C(0, 0, 14, i % 2 ? '#F29A2E' : '#F2C12E') + L('M0 -10V-20M-9 -6L-18 -14M9 -6L18 -14', '#FFD98A', 4))).join('') + diver(120, -40, { s: .8, flip: -1, hand: P('M4 -2L80 -28V26Z', '#FFF3B055') }),
  'Group of divers on the beach at the end of the day': () => R(-300, -150, 600, 300, '#F6C79A') + C(100, -12, 34, '#FFE9A8') + R(-300, 4, 600, 80, '#C9826B') + P('M-300 66Q0 52 300 66V150H-300Z', '#D9BC8A') + [-130, -65, 0, 65, 130].map((x, i) => person(x, { s: 1.2, skin: i % 4, hair: i, hood: i === 3 ? INK : '', c: i % 2 ? KIT[0] : INK })).join(''),
  'Divers on the back deck of our liveaboard': () => boatDeck() + [-170, -138, 138, 170].map(x => G(x, 50, .45, ITEM.cylinder())).join('') + person(-60, { tank: 1, mask: 'up' }) + person(20, { tank: 1, skin: 2, hair: 2, c: KIT[0] }) + person(92, { c: KIT[1], skin: 1, s: 1.3, front: clipboard, r: [20, -58] }),
  'Divers entering the sea from rocks in Malta': () => land('#3DA5C4', R(-300, 0, 600, 90, '#3DA5C4')) + P('M-300 -40L-200 -50L-130 10L-40 30L0 96H-300Z', '#D9BC8A') + person(-85, { y: 22, s: 1, tank: 1 }) + G(50, 22, 1, person(0, { y: 40, s: 1.05, tank: 1, mask: 'on', r: [6, -104] }), 10) + bather(150, 66, { s: .9, hood: INK, mask: 'on' }) + waves(74, '#2F93B3'),
  'Red Sea reef just below the surface': () => reef() + [[-190, '#E4572E', 1.4], [-130, '#F29A2E', 1.1], [60, '#D94F8A', 1.2], [190, '#8B5FBF', 1.5]].map(a => coral(...a)).join('') + fan(-60, '#C94F7C', 1.3) + fan(125, '#F2B134', 1.2) + [...Array(12)].map((_, i) => fish((i * 71) % 380 - 190, (i * 37) % 110 - 110, i % 2 ? '#F58A3C' : '#FFE27A', 1.1)).join(''),
  'Wreck in shallow tropical water': () => reef() + wreck('#6E5B48') + coral(-10, '#F29A2E', .9) + diver(-120, -40, { s: .7 }) + fish(-60, 40, '#FFE27A') + fish(-90, 56, '#F58A3C') + fish(20, -96, '#FFE27A'),
  'Instructor and students talking kit through in the shop, mugs of tea': () => room() + shelf(-88) + person(-92, { ...instructor, r: [30, -66] }) + person(26, { c: KIT[1], hair: 1, front: mug, r: [22, -62] }) + person(106, { c: KIT[2], skin: 2, hair: 2, front: mug, r: [22, -62] }) + G(-34, 6, .42, ITEM.bcd(KIT[0])),
  'Kayakers in buoyancy aids on a calm sea': () => land('#4C9DB8', coast) + [[-82, 20, KIT[1], 1], [92, 40, KIT[3], 1.2]].map(([x, y, c, s]) => G(x, y, s, R(-15, -36, 30, 40, c, 9) + G(0, -52, 1, headOf(12, { hair: 1 })) + L('M-54 -34L52 6', '#8A6238', 4) + E(-58, -36, 13, 6, INK) + E(56, 8, 13, 6, INK) + P('M-86 4Q0 -8 86 4Q50 24 0 24T-86 4Z', c === KIT[1] ? '#F2C12E' : '#D9572B'))).join('') + waves(66, '#3C8CA8'),
  'Children and instructor in the pool, heads above water': () => poolside + bather(-120, 44, { c: KIT[1], mask: 'up', s: 1.15 }) + bather(0, 34, { ...instructor, s: 1.6 }) + bather(82, 44, { c: KIT[3], mask: 'up', s: 1.15, skin: 2, hair: 2 }) + bather(160, 46, { c: KIT[2], mask: 'on', s: 1.1, hair: 3 }) + waves(48, '#4DBBCB'),
  'Club members in drysuits sharing tea by the van': () => shore() + R(-150, -72, 210, 140, '#F4F6F5', 12) + R(-134, -56, 70, 46, '#5BA3B5', 5) + C(-86, 70, 20, INK) + C(24, 70, 20, INK) + person(-76, { ...drysuit, front: mug, r: [22, -62] }) + person(0, { c: KIT[2], legs: INK, hair: 3, front: mug, r: [22, -62] }) + person(76, { ...drysuit, c: KIT[0], skin: 2, hair: 2, front: mug, r: [22, -62] }),
  'Printed gift voucher on the shop counter, next to a mask': () => room() + shelf(-76) + R(-300, 10, 600, 140, '#C79B69') + G(-62, 14, .95, ITEM.voucher()) + G(98, 22, .75, ITEM.mask(KIT[0])),
  'Portable pool set up outdoors with a scout group': () => land('#8FAE74') + tent(-185, '#D9A441') + tent(190, '#6B8E5A') + bather(-46, 8, { mask: 'up', s: 1, c: KIT[1] }) + bather(36, 8, { ...instructor, s: 1.1 }) + R(-120, 14, 240, 66, '#2B8FB0', 10) + R(-124, 10, 248, 12, '#fff', 6) + [-150, 142, 176].map((x, i) => person(x, { s: .95, c: '#4F6B3A', legs: '#3A4A55', skin: i, hair: i })).join(''),
  'John Doe behind the shop counter': () => room() + shelf(-84) + person(0, { c: KIT[0], hair: 4, s: 1.7, y: 125, l: [-34, -52], r: [34, -52] }) + counter(38) + G(76, 22, .32, ITEM.mask(KIT[1])),
  'Map of Harbour Street, or the shop front in daylight': () => R(-300, -150, 600, 300, '#CFE6EC') + R(-160, -120, 320, 210, '#E9DFC9') + R(-160, -84, 320, 34, KIT[0]) + T(0, -60, 21, 'THE DIVE SHOP', '#fff') + R(-144, -36, 116, 100, '#8CC5CF', 3) + R(28, -36, 116, 100, '#8CC5CF', 3) + R(-20, -36, 40, 126, '#8A6238', 3) + C(12, 30, 3, '#FFE27A') + G(-86, 14, .5, ITEM.wetsuit(KIT[1])) + G(86, 16, .5, ITEM.fins(KIT[3])) + R(-300, 90, 600, 60, '#A7A79F'),
  'Map showing 1 Harbour Street': () => R(-300, -150, 600, 300, '#E6EBDD') + P('M-300 40Q-120 10 40 50T300 30V150H-300Z', '#8CC5CF') + L('M-300 -20Q-60 -50 300 -10', '#fff', 20) + L('M-110 -150L-90 -34M90 -150L70 -32', '#fff', 14) + [[-60, -110], [0, -112], [-210, -110], [130, -100], [-180, -66]].map(([x, y]) => R(x, y, 44, 36, '#CFC8B2', 3)).join('') + T(-160, -20, 13, 'Harbour Street') + P('M10 -30Q-22 -66 10 -84T10 -30Z', '#C0392B') + P('M10 -26C-26 -62 -12 -92 10 -92S46 -62 10 -26Z', '#C0392B') + C(10, -66, 9, '#fff'),

  'Diver hovering flat and level above the pool floor, side on': () => pool() + diver(0, 2, { s: 1.35 }) + L('M-190 62H170', '#fff', 3),
  'Lead weights, a weight belt and a logbook on the poolside': () => layout([['belt', -60, -40, 1], ['retainers', -120, 50, .5, 0, 4], ['plate', 140, -20, .7, 20]]) + G(50, 40, 1, R(-44, -30, 88, 60, KIT[0], 4) + R(-38, -25, 76, 50, '#fff', 2) + L('M-28 -10H28M-28 2H28M-28 14H10', INK, 2.5), -8),
  'Hands fitting a regulator to a cylinder': () => room() + G(-10, 46, 1.35, ITEM.cylinder()) + G(-10, -46, .8, ITEM.reg(KIT[0])) + L('M190 60L60 -92', KIT[2], 34) + L('M58 -94L20 -108', SKIN[1], 17) + L('M-210 60L-80 -84', KIT[2], 34) + L('M-78 -86L-40 -104', SKIN[1], 17),
  'Hands tying a bowline in thick rope, close up': () => room() + L('M-240 20H-30Q60 20 60 -40T0 -90T-50 -30T10 40T120 10H240', '#C79B3A', 20) + fade(.4, L('M-240 20H-30Q60 20 60 -40T0 -90T-50 -30', '#fff', 3)) + L('M-190 150L-120 50', KIT[0], 38) + L('M-120 48L-84 18M-108 56L-70 34', SKIN[1], 16) + L('M210 150L140 44', KIT[0], 38) + L('M138 42L104 8M126 50L90 26', SKIN[1], 16),
  'Full set of hire kit laid out on the shop floor': () => layout([['bcd', 0, -20, 1], ['mask', -150, -80, .6], ['fins', -148, 30, .7, 0, 3], ['reg', 130, -56, .75], ['belt', 140, 60, .65, 0, 1]]),
  'Sidemount diver in the pool, side on, cylinder along the body': () => pool() + diver(0, -6, { s: 1.45, side: 1 }),
  'Hood and gloves side by side on a plain light background': () => layout([['hood', -80, -20, 1.05, 0, 1], ['glove', 84, -14, .95, 0, 1]]),
  'Half quarry, half sea: a diver in each, or one diver looking out over the water': () => land('#B9AE94', lake) + `<svg x="0" y="-150" width="300" height="300" viewBox="0 -150 300 300">${beach()}</svg>` + R(-2, -150, 4, 300, '#fff') + person(-95, { tank: 1, hood: INK }) + person(95, { tank: 1, mask: 'up', skin: 2, hair: 2 }),
  'Liveaboard at anchor over a reef, from the water': () => land('#2FA3C2', R(-300, 0, 600, 90, '#2FA3C2')) + G(0, 14, 1.35, P('M-130 0H140L112 34H-112Z', '#fff') + R(-104, -28, 190, 28, '#F4F6F5', 4) + R(-80, -52, 130, 24, '#fff', 4) + [-90, -60, -30, 0, 30, 60].map(x => R(x, -20, 18, 10, '#4C8CA0', 2)).join('') + L('M-20 -52V-82', INK, 3)) + waves(56, '#2596B6'),
  'Dive guide giving the morning briefing on deck': () => boatDeck() + lead({ c: '#fff', legs: KIT[2], front: G(46, -92, 1, R(-18, -22, 36, 38, '#fff', 2) + P('M-12 6Q0 -20 12 6Z', KIT[0])) }) + group(),
  'Trainee divemaster carrying cylinders to the water': () => shore() + person(0, { s: 1.6, c: KIT[0], legs: INK, hair: 1, l: [-36, -44], r: [36, -44] }) + G(-58, 48, .62, ITEM.cylinder()) + G(58, 48, .62, ITEM.cylinder()),
  'Trainee studying at a table with kit and notes': () => room() + shelf(-88) + seated(0, { c: KIT[0], hair: 1, l: [-24, -60], r: [24, -60] }) + table + P('M-46 28L-4 22V30H-46ZM46 28L4 22V30H46Z', '#fff') + G(96, 14, .32, ITEM.mask(KIT[1])) + G(-96, 8, .3, ITEM.reel(KIT[1])),
  'Trainee helping a nervous student in shallow water': () => land('#5B9A9A', lake) + bather(-52, 38, { c: KIT[0], hair: 1, s: 1.6, wave: 1 }) + bather(62, 42, { mask: 'up', s: 1.6, skin: 2, hair: 2 }) + waves(48, '#4F8F8F'),
  'Club night: a group laughing round a pub table': () => room('#D8B98C') + C(-120, -100, 18, '#FFE9A8') + C(120, -100, 18, '#FFE9A8') + [-120, -40, 40, 120].map((x, i) => seated(x, { skin: i, hair: i, c: KIT[i], r: [22, -62] })).join('') + R(-190, 32, 380, 12, '#7A5632', 4) + [-88, -8, 72, 152].map(x => R(x, 10, 14, 22, '#E0A21B', 2) + R(x, 6, 14, 6, '#fff', 2)).join(''),
  'Student doing dive theory on a laptop at home': () => room() + R(80, -120, 90, 90, '#BFE3EC', 4) + L('M125 -120V-30M80 -75H170', '#fff', 5) + seated(-20, { c: KIT[1], hair: 1, l: [-24, -58], r: [24, -58] }) + table + G(-20, 30, .72, P('M-42 0L-34 -46H34L42 0Z', '#8B979D') + C(0, -22, 5, '#fff')) + R(80, 14, 18, 16, '#fff', 3),
  'Friendly face at the counter, chatting to a customer': () => room() + shelf(-88) + person(-70, { ...instructor, y: 115, r: [36, -66] }) + counter(38) + person(92, { c: KIT[1], hair: 3, y: 112, s: 1.5, l: [-26, -62] }),

  'masks-fins-snorkels': () => layout([['mask', -86, -26, .95], ['fins', 90, -14, .95, 0, 3]]) + L('M-6 70V-60Q-6 -84 8 -84', '#D9572B', 11),
  'suits-clothing': () => layout([['wetsuit', -100, -20, 1, 0, 0], ['glove', 10, -10, .7, 0, 1], ['hood', 116, -20, .8]]),
  'diving-equipment': () => layout([['bcd', -96, -16, 1], ['reg', 24, -14, .85], ['cylinder', 136, -16, 1]]),
  'safety-accessories': () => layout([['buoy', -140, -12, 1, -8], ['reel', -46, -12, .9, 0, 0], ['regbag', 62, -10, .75, 0, 2], ['clip', 152, -10, .9]]),
  watersports: () => layout([['aid', -80, -12, 1, 0, 1], ['jacket', 80, -12, 1, 0, 2]]),
  spearfishing: () => layout([['gun', 0, -46, 1.3, 0, 0], ['gun', 0, 44, 1.1, 0, 4]]),
  gifts: () => layout([['voucher', -70, -14, .95], ['eggcup', 104, 0, .85]]),
};
/* Prefixes: detail: and held: are the second and third product shots, face: is a team portrait. */
return key => {
  const [, kind, name] = key.match(/^(?:(detail|held|face):)?(.*)$/s), n = hash(name);
  if (kind === 'face') return R(-300, -150, 600, 300, ['#C9DEDF', '#E9DFC9', '#D5E3D6'][n % 3]) + P('M-105 150Q-105 44 0 40T105 150Z', KIT[0]) + R(-19, 6, 38, 50, SKIN[n % 4]) + G(0, -34, 1, headOf(56, { skin: n % 4, hair: n % 5 }));
  if (SCENES[name]) return SCENES[name]();
  const art = productArt(name);
  return art && (kind === 'held' ? hold(art) : bench() + (kind === 'detail' ? G(30, 50, 2.5, art) : G(0, -16, 1.15, art)));
};
})();
