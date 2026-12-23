// Reading the chat: header, vitals, place, floor, people. Pure functions, no page access.
import { CAST, LOOKS, PLACES, FLOORS, TOWER, ZONES } from './data.js';

export const byId = new Map(CAST.map((c) => [c.id, c]));
export const placeById = new Map(PLACES.map((p) => [p.id, p]));
export const norm = (s) => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[‘’`´]/g, "'").replace(/[‐-―]/g, '-').toLowerCase().replace(/\s+/g, ' ').trim();

// ---------------------------------------------------------------- people
const ALIAS = new Map();
for (const c of CAST) {
  for (const a of [...c.al, ...norm(c.f).split(' ')]) {
    const k = norm(a);
    if (!ALIAS.has(k)) ALIAS.set(k, new Set());
    ALIAS.get(k).add(c.id);
  }
}
const GIVEN = new Map(CAST.map((c) => [c.id, new Set([norm(c.n), ...c.al.map(norm)])]));
const FULL = new Map(CAST.map((c) => [norm(c.f), c.id]));
const SMALL = new Set(['the', 'of', 'king', 'first', 'miss', 'lady', 'lord', 'captain', 'goddess', 'god']);
/** "Lyu Leon (hooded)" -> "lyu_leon". A shared family name alone never decides. */
export function whoIs(name) {
  const plain = norm(String(name || '').replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')).replace(/'s\b/g, '').replace(/["“”.:*_]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (FULL.has(plain)) return FULL.get(plain);
  const words = plain.split(' ').filter((w) => w && !SMALL.has(w));
  const score = new Map();
  words.forEach((w, i) => {
    const ids = ALIAS.get(w);
    if (!ids) return;
    for (const id of ids) {
      const given = GIVEN.get(id).has(w);
      if (!given && ids.size > 1 && words.length === 1) continue;
      score.set(id, (score.get(id) || 0) + (given ? 3 : 1) - i * 0.1);
    }
  });
  let best = null;
  for (const [id, s] of score) if (!best || s > best.s) best = { id, s };
  if (!best) return null;
  // two names, only the family name known: somebody else of that family
  if (words.length > 1 && best.s < 2) return null;
  return best.id;
}

// ---------------------------------------------------------------- header
const field = (h, label) => {
  const m = h.match(new RegExp('^[ \\t>*_]*(?:' + label + ')[ \\t*_]*(?::|—)[ \\t*_]*(.+)$', 'im'));
  return m ? m[1].trim() : '';
};
const part = (line, label) => {          // one "Label: value" inside a line that is cut by long dashes
  const m = String(line || '').match(new RegExp('(?:^|—|\\|)\\s*(?:' + label + ')\\s*:\\s*([^—]+)', 'i'));
  return m ? m[1].trim() : '';
};
const pct = (s) => { const n = Math.round(Number(s)); return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : null; };

const GRADE = { I: 0, H: 100, G: 200, F: 300, E: 400, D: 500, C: 600, B: 700, A: 800, S: 900, SS: 1000, SSS: 1100 };
const STATS = [['str', 'str(?:ength)?'], ['end', 'end(?:urance)?'], ['dex', 'dex(?:terity)?'], ['agi', 'agi(?:lity)?'], ['mag', 'mag(?:ic)?']];
export function readStats(line) {
  const out = {};
  for (const [k, rx] of STATS) {
    const m = String(line).match(new RegExp('\\b' + rx + '\\b\\s*:?\\s*\\[?(SSS|SS|[A-IS])\\s?-?\\s?(\\d{1,4})?\\b', 'i'));
    if (!m) continue;
    const g = m[1].toUpperCase();
    out[k] = { g, v: m[2] != null ? Number(m[2]) : null, at: m[2] != null ? Number(m[2]) : GRADE[g] + 50 };
  }
  return out;
}
const readLevel = (s) => { const m = String(s).match(/\b(?:lv\.?|level)\s*\.?\s*(\d{1,2})\b/i); return m ? Number(m[1]) : null; };

function readParty(text) {
  const out = [];
  for (const raw of String(text || '').split(/\s*[;\n]\s*/)) {
    const m = raw.match(/^[\s*_\[-]*([^\d%:|]+?)[\s:,|]+(?=(?:lv|level|hp)\b)(.+)$/i);
    if (!m) continue;
    const name = m[1].replace(/[*_]+/g, '').trim();
    if (!name || name.length > 40) continue;
    const hp = m[2].match(/hp\s*:?\s*(\d{1,3})/i), mind = m[2].match(/(?:mind|mp)\s*:?\s*(\d{1,3})/i);
    out.push({ id: whoIs(name), name, lv: readLevel(m[2]), hp: hp ? pct(hp[1]) : null, mind: mind ? pct(mind[1]) : null });
  }
  return out;
}

/** HP when there is no Vitals line: worked out from the injury tags. */
export function guessHealth(cond) {
  const c = norm(cond);
  if (!c) return null;
  if (/near death|dying|critical/.test(c)) return 12;
  let hp = 100;
  for (const m of c.matchAll(/\[injury:([^\]]*)\]/g)) hp -= /raw/.test(m[1]) ? (/deep|broken|severe|grave|shatter|pierc|stab/.test(m[1]) ? 38 : 22) : /treated/.test(m[1]) ? 10 : /permanent/.test(m[1]) ? 4 : 2;
  if (hp === 100) {
    if (/severe|grave|badly (?:hurt|wounded)|heavily (?:injured|wounded)/.test(c)) hp = 35;
    else if (/injur|wound|bleed|broken/.test(c) && !/uninjured|no (?:injur|wound)|unhurt|not injured/.test(c)) hp = 65;
    else if (/bruis|scrape|scratch|sore/.test(c)) hp = 85;
  }
  return Math.max(5, hp);
}
export function guessMind(cond) {
  const c = norm(cond);
  if (/mind(?: |-)?(?:down|zero|empty|depleted|exhausted)|mind: ?(?:down|empty|zero|depleted|exhausted)/.test(c)) return 4;
  const n = c.match(/mind[: ]+(\d{1,3}) ?%/);
  if (n) return pct(n[1]);
  if (/mind: ?(?:low|critical)|low mind/.test(c)) return 25;
  if (/mind: ?(?:half|moderate|spent|reduced|strained)/.test(c)) return 55;
  return c ? 100 : null;
}
/** The rule in the card: best ability 0 to 500 is 0 to 80%, the last fifth waits for a great feat. */
export function excFromStats(stats) {
  const v = Object.values(stats || {}).map((s) => s.at);
  return v.length ? Math.min(80, Math.round(Math.max(...v) / 500 * 80)) : null;
}

const FLOORWORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth'];
const TENS = { twent: 20, thirt: 30, fort: 40, fift: 50, sixt: 60, sevent: 70 };
export function readFloor(line) {
  const s = norm(line);
  const tail = s.lastIndexOf('->') >= 0 ? s : s;
  const hits = [];
  for (const m of tail.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)?[ -]*(?:floor|fl\b)|\b(?:floor|level|b)\s?-?(\d{1,2})f?\b/g)) hits.push([m.index, Number(m[1] || m[2])]);
  for (const m of tail.matchAll(/\b(?:(twent|thirt|fort|fift|sixt|sevent)(?:ieth|y[ -](first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)))[ -]floor/g)) hits.push([m.index, TENS[m[1]] + (m[2] ? FLOORWORD.indexOf(m[2]) : 0)]);
  for (let i = 1; i < 20; i++) { const at = tail.search(new RegExp('(?<![a-z]y[ -])\\b' + FLOORWORD[i] + '[ -]floor\\b')); if (at >= 0) hits.push([at, i]); }
  hits.sort((a, b) => a[0] - b[0]);
  return hits.length ? hits[hits.length - 1][1] : null;
}

/** Which arc of the story: the controller code first, then the volume. */
export function readArc(chrono, tracks = '') {
  const t = String(chrono || '');
  const code = t.match(/\b(MS|SO|AR|FC)-(?:ARC|INTERLUDE)-(\d{1,2})/i);
  if (code) {
    const n = Number(code[2]);
    if (/interlude/i.test(code[0])) return 'M8';
    if (/^MS/i.test(code[1])) return n === 0 ? 'M0' : n <= 7 ? 'M' + n : 'M' + Math.min(11, n + 1);
    if (/^SO/i.test(code[1])) return 'S' + Math.min(6, Math.max(1, n));
    return /^AR/i.test(code[1]) ? 'H1' : 'H2';
  }
  const all = norm(t + ' ' + tracks);
  if (/astr[a]?ea record/.test(all)) return 'H1';
  const v = t.match(/(sword oratoria|\bso\b|main|danmachi|\bms\b)?[^|\d]{0,24}?\bv(?:ol(?:ume|\.)?)?\s*\.?\s*(\d{1,2})\b/i);
  if (v) return arcOfVolume((/sword|so/i.test(v[1] || '') || (!v[1] && /sword oratoria/i.test(t.slice(0, 60))) ? 'S' : 'M') + Number(v[2]));
  if (/familia chronicle|episode (?:freya|lyu|ryu)/.test(all)) return 'H2';
  return null;
}
export function arcOfVolume(code) {
  const m = String(code).match(/^([MS])(\d+)$/);
  if (!m) return null;
  const n = Number(m[2]), cut = m[1] === 'S' ? [3, 6, 9, 13, 14, 99] : [3, 5, 6, 7, 8, 11, 14, 15, 18, 20, 99];
  return m[1] + (cut.findIndex((x) => n <= x) + 1);
}
// the order in which the arcs happen
export const WHEN = { H1: 0, H2: 1, M0: 2, M1: 3, S1: 3.2, M2: 4, S2: 4.3, M3: 5, M4: 6, S3: 6.4, M5: 7, M6: 8, S4: 8.5, M7: 9, S5: 9.3, M8: 9.6, M9: 10, M10: 11, S6: 11.6, M11: 12 };

/** Everything one message says about the world. */
export function readMessage(text) {
  const t = String(text || '').replace(/\r\n?/g, '\n');
  const out = { hasHeader: false, cast: [], party: [] };
  const at = t.search(/###\s*WORLD\s*STATE\s*###(?![\s\S]*###\s*WORLD\s*STATE\s*###)/i);
  let h = '';
  if (at >= 0) h = t.slice(at).split(/\n[ \t]*\*{3,}[ \t]*(?:\n|$)/)[0].slice(0, 7000);
  else if (/^[ \t>*_]*◆/m.test(t) && /^[ \t>*_]*(?:Vitals|Identity|Condition|Campaign Arc)[ \t*_]*:/im.test(t)) h = t.slice(0, 7000);
  if (!h) return out;
  const pl = h.match(/^[ \t>*_]*◆\uFE0F?[ \t]*(?:Location[ \t]*:[ \t]*)?(.+)$/im);
  out.place = pl ? pl[1].replace(/[*_`]+/g, '').trim() : '';
  // the day line is the first line of the block
  const first = h.replace(/^.*WORLD\s*STATE.*$/im, '').split('\n').map((l) => l.replace(/^[ \t>*_]+|[*_]+/g, '').trim()).find(Boolean) || '';
  out.day = first && !/^(?:◆|Campaign|Tracks|Chronology|Identity)/.test(first) ? first : '';
  const bits = out.day.split('|');
  out.date = bits[0].trim();
  out.period = bits.slice(1).join('|').trim();
  out.hasHeader = !!(out.place || out.day);
  if (/^\[?world\]? *(?:→|->) *\[?region/i.test(out.place)) out.hasHeader = false;       // the empty form on a title page
  if (!out.hasHeader) return out;
  out.chrono = field(h, 'Chronology(?:\\s*—\\s*Source Window)?') || (h.match(/^[ \t>*_]*Chronology.*$/im) || [''])[0];
  out.tracks = (h.match(/^[ \t>*_]*Tracks.*$/im) || [''])[0];
  out.arc = readArc(out.chrono, out.tracks + ' ' + ((h.match(/^[ \t>*_]*Campaign Arc.*$/im) || [''])[0]));
  out.objective = field(h, 'Campaign Objective');
  const ident = field(h, 'Identity');
  out.identity = ident;
  out.name = ident.split('|')[0].split('—')[0].replace(/[*_\[\]]+/g, '').trim();
  out.player = whoIs(out.name);
  out.familia = part('Identity: ' + ident, 'Familia').split('|')[0].trim();
  out.falna = part('Identity: ' + ident, 'Falna');
  const cond = field(h, 'Condition');
  out.condition = cond.split(/\s—\s(?=Equipment|Party|Resources)/i)[0].trim();
  out.gear = part('Condition: ' + cond, 'Equipment(?: ?/ ?Resources)?|Resources');
  out.tags = [...out.condition.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1].trim());
  const vit = field(h, 'Vitals');
  out.hasVitals = !!vit;
  const own = vit.split(/\s—\s*Party\s*:/i)[0];
  const hp = own.match(/\bHP\s*:?\s*\[?(\d{1,3})/i), mind = own.match(/\b(?:Mind|MP)\s*:?\s*\[?(\d{1,3})/i), ex = own.match(/\bExcelia\s*:?\s*\[?(\d{1,3})/i);
  out.stats = readStats(vit ? own : h.match(/^[ \t>*_]*(?:Status|Abilities|Falna)[ \t*_]*:.*$/im)?.[0] || '');
  out.lv = readLevel(own) ?? readLevel(out.falna) ?? readLevel(ident);
  out.hp = hp ? pct(hp[1]) : guessHealth(out.condition);
  out.mind = mind ? pct(mind[1]) : guessMind(out.condition);
  out.guess = !hp;
  out.ex = ex ? pct(ex[1]) : null;
  const feat = own.match(/feat\s*:?\s*([^)|\]—]+)/i);
  out.feat = feat ? (/earned|done|yes|complete/i.test(feat[1]) && !/not|un/i.test(feat[1]) ? 'earned' : 'needed') : null;
  out.party = readParty((vit.match(/—\s*Party\s*:\s*(.+)$/i) || [])[1]);
  const thr = (h.match(/^[ \t>*_]*Threads.*$/im) || [''])[0];
  out.threads = thr.replace(/^[ \t>*_]*Threads\s*(?:—|:)?\s*/i, '');
  const push = (raw) => {
    const name = raw.replace(/\([^)]*\)?/g, '').replace(/[*_.\[\]]+/g, ' ').trim();
    if (!name || name.length > 40 || /^(none|you|player|nobody|no one|others?|crowd)$/i.test(name) || norm(name) === norm(out.name) || (out.name && norm(out.name).split(' ').includes(norm(name)))) return;
    const id = whoIs(name);
    if (id && id === out.player) return;
    if (!out.cast.some((c) => (id ? c.id === id : norm(c.name) === norm(name)))) out.cast.push({ id, name });
  };
  for (const p of out.party) push(p.name);
  const list = h.match(/(?:Cast present|Scene Cast|Present|Cast)\s*:\s*([^;\n|]+)/i);
  if (list) list[1].split(/\.\s|\s—\s/)[0].split(/\s*(?:,|、|&|\band\b|\+)\s*/).forEach(push);
  const pair = field(h, 'Pair interaction');
  if (pair) pair.split(/\s*\/\s*/).slice(0, 3).forEach(push);
  // names of known people inside the scene line; only unmistakable ones
  for (const c of namesIn(out.threads)) if (c !== out.player && !out.cast.some((x) => x.id === c)) out.cast.push({ id: c, name: byId.get(c).n });
  return out;
}
const SCAN = CAST.filter((c) => c.n.length > 3 && !/^(Argonaut|Rose|Enoch|Four|Ford|Love|Lucia|Hero|King|Spirit|Dine|Luke|Laura|Marco|Emma|Silva|Mari|Gran|Noel)$/.test(c.n)).map((c) => [c.id, new RegExp('(?<![A-Za-z])(?:' + [c.n, c.f].map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ")(?![A-Za-z]|'s? Familia|’s? Familia| Familia)", '')]);
export function namesIn(text) {
  let t = String(text || '');
  if (!t) return [];
  const found = new Map();
  // full names first, then blanked out, so "Lyu Leon" is never also "Leon"
  for (const c of CAST) if (c.f.includes(' ')) { const at = t.indexOf(c.f); if (at >= 0) { found.set(c.id, at); t = t.split(c.f).join('_'.repeat(c.f.length)); } }
  for (const [id, re] of SCAN) if (!found.has(id)) { const at = t.search(re); if (at >= 0) found.set(id, at); }
  return [...found].sort((x, y) => x[1] - y[1]).map((x) => x[0]).slice(0, 8);
}

const seen = new WeakMap();
const cachedRead = (m) => {
  const c = seen.get(m);
  if (c && c.text === m.mes) return c.info;
  const info = readMessage(m.mes);
  seen.set(m, { text: m.mes, info });
  return info;
};

/**
 * The state of the story up to message `upto`. Worked out from the messages every time,
 * so swipes, edits and deletes are always right. A line the model forgets keeps its last value.
 */
export function readChat(chat, upto = chat.length - 1) {
  let head = null, headAt = -1, prev = null;
  const v = { hp: null, mind: null, lv: null, ex: null, feat: null, stats: {}, guess: true, d: {} };
  const log = [];
  const met = new Map();
  for (let i = 0; i <= upto && i < chat.length; i++) {
    const m = chat[i];
    if (!m || typeof m.mes !== 'string') continue;
    const r = cachedRead(m);
    if (!r.hasHeader) continue;
    if (prev && prev.name && r.name && norm(prev.name) !== norm(r.name)) { v.lv = v.ex = v.feat = null; v.stats = {}; log.length = 0; }   // another campaign in the same chat
    const old = { hp: v.hp, mind: v.mind, ex: v.ex, lv: v.lv };
    if (r.hp != null) { v.hp = r.hp; v.guess = r.guess; }
    if (r.mind != null) v.mind = r.mind;
    if (r.lv != null) v.lv = r.lv;
    if (Object.keys(r.stats).length) v.stats = { ...(r.lv != null && old.lv != null && r.lv > old.lv ? {} : v.stats), ...r.stats };
    if (r.feat) v.feat = r.feat;
    if (old.lv != null && v.lv > old.lv && !r.feat) v.feat = 'needed';
    if (r.ex != null) v.ex = r.ex;
    else if (!r.hasVitals || v.ex == null) v.ex = excFromStats(v.stats) ?? v.ex;
    v.d = headAt < 0 ? {} : { hp: diff(v.hp, old.hp), mind: diff(v.mind, old.mind), ex: v.lv === old.lv ? diff(v.ex, old.ex) : 0, lv: diff(v.lv, old.lv) };
    if (headAt < 0 || v.d.ex || v.d.lv || log.length === 0) log.push({ i, day: r.date, lv: v.lv, ex: v.ex, hp: v.hp });
    for (const c of r.cast) if (c.id) met.set(c.id, i);
    for (const p of r.party) if (p.id && p.lv != null) met.set(p.id, i);
    head = r; headAt = i; prev = r.name ? r : prev;
  }
  return { head, headAt, vitals: v, log, met };
}
const diff = (a, b) => (a == null || b == null ? 0 : a - b);

// ---------------------------------------------------------------- places
const matchers = PLACES.filter((p) => p.a !== '\\0').map((p) => ({ p, re: new RegExp("(?<![a-z0-9'])(?:" + p.a + ")(?![a-z0-9])", 'g') }));
function longest(re, seg) { let n = 0; for (const m of seg.matchAll(re)) n = Math.max(n, m[0].length); return n; }
const UNDER = /dungeon(?!s? (?:entrance|gate))|labyrinth(?! (?:district|city|street))|rivira|under ?resort|under ?garden|water (?:city|capital)|white palace|pantry|sand land|ice garden|moytura|safe (?:floor|zone)|monster rex/;

export const zoneOf = (f) => ZONES.find((z) => f >= z[0] && f <= z[1]) || null;
const floorPlace = (f) => PLACES.find((p) => p.fl && f >= p.fl[0] && f <= p.fl[1] && !['d17', 'rivira', 'col37'].includes(p.id)) || null;
const BROAD = new Set(['orario', 'dungeon', 'country', 'tavern', 'alley', 'babel', 'daedalus', 'pleasure', 'd18', 'park']);

/** Find the place a location line talks about, finest part first. */
export function findPlace(line) {
  const segs = String(line || '').split(/\s*(?:->|→|=>|»|›|\||;|,|\(|\)|\[|\]|—)\s*/).map((x) => norm(x).replace(/(.) (?:near|next to|across from|not far from|in front of|overlooking) .*$/, '$1')).filter(Boolean);
  const whole = segs.join(' > ');
  const down = UNDER.test(whole) && !/knossos/.test(whole);
  for (let i = segs.length - 1; i >= 0; i--) {
    let best = null;
    for (const { p, re } of matchers) {
      const n = longest(re, segs[i]);
      if (!n) continue;
      if (down && p.m === 'city' && p.id !== 'entrance') continue;            // "wall", "park", "inn" below ground are not the city's
      const score = n * 2 + (n === segs[i].length ? 4 : 0) - (BROAD.has(p.id) ? 5 : 0) - (p.id === 'orario' ? 6 : 0) - (p.st ? 1 : 0);
      if (!best || score > best.score) best = { p, score };
    }
    if (best && !(best.p.any && best.p.id === 'dungeon' && readFloor(whole) != null)) return best.p;
    if (best) break;
  }
  return null;
}

export function locate(line) {
  let p = findPlace(line);
  const s = norm(line), n = readFloor(line);
  const down = UNDER.test(s) && !/dungeon (?:entrance|gate)/.test(s.split(/->|→/).pop());
  let floor = null, storey = null;
  if (n != null && /babel/.test(s) && !/dungeon/.test(s)) { storey = n; if (!p || p.id === 'orario') p = placeById.get('babel'); else if (p.id === 'hephshop') p = placeById.get('babelshop'); }
  else if (n != null && n < 100 && (down || p?.m === 'dungeon' || (!p && !/inn|manor|house|tavern|hotel|guild/.test(s)))) floor = n;
  if (floor != null) {
    const z = floorPlace(floor);
    if (!p || p.m !== 'dungeon' || (p.fl && (floor < p.fl[0] || floor > p.fl[1])) || p.id === 'dungeon') p = z || p;
  } else if (p?.fl && p.m === 'dungeon') floor = p.fl[0] === p.fl[1] ? p.fl[0] : null;
  if (p?.id === 'knossos') floor = null;
  return { place: p, floor, storey };
}
/** Where the marker stands: map, x and y. */
export function spot(loc, map) {
  if (!loc || !loc.place) return null;
  const p = loc.place;
  if (map === 'dungeon') {
    if (loc.storey != null) return { x: TOWER.x, y: TOWER.bottom - Math.min(loc.storey, TOWER.storeys) * (TOWER.bottom - TOWER.top) / TOWER.storeys + 6 };
    if (loc.floor != null && p.id !== 'knossos') { const f = FLOORS[Math.min(71, Math.max(1, loc.floor))]; const side = p.id === 'rivira' ? -150 : p.id === 'col37' ? 265 : 0; return { x: f[0] + side, y: f[1] }; }
    if (p.m === 'dungeon') return p;
    if (p.id === 'freyafloor') return { x: TOWER.x, y: TOWER.top + 14 };
    if (p.id === 'babelshop') return { x: TOWER.x, y: TOWER.bottom - 60 };
    if (p.id === 'entrance') return { x: TOWER.x, y: TOWER.bottom + 34 };
    if (p.id === 'babel' || p.id === 'denatus' || p.id === 'park') return { x: TOWER.x, y: p.id === 'denatus' ? TOWER.bottom - 342 : TOWER.bottom - 20 };
    return null;
  }
  if (p.m === map) return p.id === 'orario' ? null : p;
  if (map === 'city') { if (p.id === 'knossos') return placeById.get('daedalus'); if (p.m === 'dungeon') return placeById.get('babel'); return null; }
  if (map === 'region') return { x: 860, y: 715 };
  return null;
}
export function readPlace(line) {
  const tr = String(line || '').match(/in[ -]transit\s*:?\s*(.+?)\s*(?:->|→|=>|\bto\b)\s*([^\]\n]+)/i);
  if (tr) {
    const from = locate(tr[1]), to = locate(tr[2]);
    return { loc: from.place ? from : to, transit: { from, to, fromText: tr[1].trim(), toText: tr[2].trim() } };
  }
  return { loc: locate(line), transit: null };
}

/** d = day, e = sunset, n = night */
export function lightOf(period) {
  const p = norm(period);
  const clock = p.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/);
  if (/midnight|late night|\bnight|before dawn/.test(p)) return 'n';
  if (/evening|sunset|dusk|twilight|golden/.test(p)) return 'e';
  if (/morning|noon|lunch|midday|day|dawn/.test(p)) return 'd';
  if (clock && (clock[2] || clock[3])) {
    const h = clock[3] ? Number(clock[1]) % 12 + (clock[3] === 'pm' ? 12 : 0) : Number(clock[1]);
    return h >= 19 || h < 5 ? 'n' : h >= 17 ? 'e' : 'd';
  }
  return 'd';
}
export function picturesFor(place, light) {
  const rank = (t) => (t === light ? 0 : t === '' ? 1 : 2);
  return place ? place.img.map((im, i) => ({ f: im[0], t: im[1], i })).sort((a, b) => rank(a.t) - rank(b.t) || a.i - b.i) : [];
}

// ---------------------------------------------------------------- portraits
export function chooseLook(charId, head, pages = true, seed = 0) {
  const list = LOOKS[charId];
  if (!list || !list.length) return null;
  const arc = head && head.arc, now = WHEN[arc] ?? 3;
  let best = null;
  const colour = list.filter((l) => !l.g);
  const use = !pages && colour.length ? colour : list;
  use.forEach((l, i) => {
    const arcs = l.a.filter((x) => x in WHEN);
    let s;
    if (arc && l.a.includes(arc)) s = 20 + 3 / l.a.length;
    else if (l.a.includes('D')) s = 10;
    else if (l.a.includes('D2')) s = 2;
    else s = 6 - Math.min(...arcs.map((a) => Math.abs(WHEN[a] - now) + (WHEN[a] > now ? 1.5 : 0)));
    if (l.g) s -= 2.5;
    s -= i * 0.01;
    if (!best || s > best.s) best = { l, s };
  });
  return best.l;
}
