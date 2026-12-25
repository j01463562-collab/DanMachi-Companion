// DanMachi Companion for SillyTavern.
// Reads the WORLD STATE header that is already in the chat. It never calls a model,
// never adds anything to the prompt and loads every picture from its own folder.
import { CAST, LOOKS, OUTFITS, POWERS, PLACES, MAPS, ARCS } from './data.js';
import { byId, placeById, readChat, readMessage, readPlace, spot, lightOf, picturesFor, chooseLook, arcOfVolume, WHEN, norm } from './core.js';

import { makeWindow } from './win.js';

const HERE = new URL('.', import.meta.url).href;
const PLACE_PIC = (f) => `${HERE}images/places/${f}.webp`;
const FACE_PIC = (id, look) => `${HERE}images/portraits/${id}_${look}.webp`;
const MAP_PIC = (id, small) => `${HERE}images/maps/${id}${small ? '_s' : ''}.webp`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ------------------------------------------------------------------ settings
const KEY = 'danmachi_companion';
const DEFAULTS = { open: true, fold: false, strip: true, pages: true, tower: true, pos: null, map: null, pins: {}, places: {}, others: false, wear: false, powers: true, floor: true };
let S = { ...DEFAULTS };
try { S = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* first run */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage full or blocked */ } };

// ------------------------------------------------------------------ state
const ctx = () => window.SillyTavern?.getContext?.();
let view = null;          // what the panel is showing
let viewAt = null;        // message index when looking back, null = now
let picAt = 0, picFor = '', shownPic;
let person = null;        // open character sheet
let panel = 'scene';      // scene | settings
let find = '';            // search text in the character list
let card, mapBox;

const chatId = () => { const c = ctx(); return String(c?.getCurrentChatId?.() ?? c?.chatId ?? ''); };
/** Only speak up in chats of this world; other cards stay untouched. */
const ours = () => { const c = ctx(); return /danmachi|orario|familia/i.test(`${c?.name2 || ''} ${c?.characters?.[c?.characterId]?.name || ''}`) || (view?.headAt >= 0 && /orario|familia|falna/i.test(String(c?.chat?.[view.headAt]?.mes || '').slice(0, 3000))); };

function compute(upto) {
  const chat = ctx()?.chat || [];
  const st = readChat(chat, upto ?? chat.length - 1);
  const found = st.head ? readPlace(st.head.place) : { loc: { place: null, floor: null, storey: null }, transit: null };
  const fix = st.head && S.places[st.head.place];
  if (fix && placeById.has(fix)) { found.loc = { ...found.loc, place: placeById.get(fix) }; found.transit = null; found.fixed = true; }
  return { ...st, ...found, place: found.loc.place, light: lightOf(st.head?.period) };
}

function lookOf(id, v = view) {
  const pin = S.pins[chatId()]?.[id];
  return (LOOKS[id] || []).find((l) => l.id === pin) || chooseLook(id, v?.head, S.pages);
}
function face(id, name, cls = '', look = lookOf(id)) {
  const c = byId.get(id);
  const tint = `style="--c:${c?.c || '#d9c08a'}"`;
  if (look) return `<span class="dc-face ${cls}" ${tint}><img src="${FACE_PIC(id, look.id)}" alt="${esc(c?.f || name)}" loading="lazy" draggable="false"></span>`;
  return `<span class="dc-face dc-noart ${cls}" ${tint} role="img" aria-label="${esc(c?.f || name)}">${esc((name || c?.n || '?').trim()[0]?.toUpperCase() || '?')}</span>`;
}

// ------------------------------------------------------------------ vitals
const delta = (d, unit = '') => (d ? `<b class="dc-d ${d > 0 ? 'up' : 'down'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}${unit}</b>` : '');
const healthWord = (v) => (v == null ? '' : v >= 95 ? 'Unhurt' : v >= 75 ? 'Bruised' : v >= 50 ? 'Wounded' : v >= 25 ? 'Badly wounded' : v > 0 ? 'Near death' : 'Down');
const mindWord = (v) => (v == null ? '' : v >= 90 ? 'Clear' : v >= 60 ? 'Steady' : v >= 30 ? 'Strained' : v > 5 ? 'Nearly empty' : 'Mind down');
function bar(kind, label, v, right, mark) {
  return `<div class="dc-vital ${kind}"><span class="dc-line"><span class="dc-lab">${label}</span>${right}</span>
    <span class="dc-bar" role="meter" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" ${v == null ? '' : `aria-valuenow="${v}"`}>${v == null ? '' : `<i style="width:${v}%"></i>`}${mark || ''}</span></div>`;
}
const STATNAMES = [['str', 'Strength'], ['end', 'Endurance'], ['dex', 'Dexterity'], ['agi', 'Agility'], ['mag', 'Magic']];
function userFace() {
  const img = ctx()?.lumi ? ctx().lumi.userPic() : document.querySelector('#chat .mes[is_user="true"] .avatar img');
  return img ? `<span class="dc-face big" style="--c:#f0c96a"><img src="${esc(img.src)}" alt="You" draggable="false"></span>` : '';
}
function excNote() {
  const v = view.vitals, next = (v.lv ?? 0) + 1;
  if (v.lv === 0) return 'No Falna. A god has to write one first.';
  if (v.ex == null) return 'Shows after the first reply with a Vitals line.';
  if (v.ex >= 100) return `Ready. The next Status update can raise you to Level ${next}.`;
  if (v.feat === 'earned') return `Great feat done. ${100 - v.ex}% to Level ${next}.`;
  if (v.ex >= 80) return `Abilities are ready for Level ${next}. Only a great feat is missing.`;
  return `${80 - v.ex}% until an ability reaches D, then a great feat, then Level ${next}.`;
}
function me() {
  const h = view.head, v = view.vitals;
  if (!h) return '<p class="dc-empty">Your level, HP, Mind and Excelia appear here after the first reply that carries the WORLD STATE header.</p>';
  const stats = STATNAMES.filter(([k]) => v.stats[k]);
  const who = h.player ? `<button class="dc-mebtn" data-person="${h.player}" aria-label="Open ${esc(h.name)}">${face(h.player, h.name, 'big')}</button>` : userFace() || face(null, h.name, 'big');
  return `<section class="dc-me">
    <div class="dc-who">${who}
      <div class="dc-id"><div class="dc-title">${esc(h.name || 'You')}</div><div class="dc-sub">${esc(h.familia && !/^(none|unaffiliated)/i.test(h.familia) ? h.familia : 'No Familia yet')}</div></div>
      <div class="dc-lv" title="Level"><small>LEVEL</small><b>${v.lv ?? '?'}</b>${v.d.lv > 0 ? '<em>Level up</em>' : ''}</div></div>
    ${bar('hp', 'HP', v.hp, `<span class="dc-word">${healthWord(v.hp)}${v.guess && v.hp != null && v.hp < 100 ? ' (from injuries)' : ''}</span>${delta(v.d.hp)}<b class="dc-num">${v.hp ?? '?'}%</b>`)}
    ${bar('mind', 'Mind', v.mind, `<span class="dc-word">${mindWord(v.mind)}</span>${delta(v.d.mind)}<b class="dc-num">${v.mind ?? '?'}%</b>`)}
    ${bar('ex', 'Excelia', v.lv === 0 ? 0 : v.ex, `${delta(v.d.ex, '%')}<b class="dc-num">${v.ex == null ? '?' : v.ex + '%'}</b>`, `<u class="${v.feat === 'earned' ? 'on' : ''}" title="${v.feat === 'earned' ? 'Great feat done' : 'From here a great feat is needed'}"></u>`)}
    <p class="dc-note">${esc(excNote())}</p>
    ${stats.length ? `<div class="dc-stats">${stats.map(([k, n]) => { const s = v.stats[k]; return `<div title="${n}"><span>${n}</span><b class="g${esc(s.g[0])}">${esc(s.g)}</b><i><i style="width:${Math.min(100, s.at / 9.99)}%"></i></i><small>${s.v ?? ''}</small></div>`; }).join('')}</div>` : ''}
    ${h.tags.length ? `<div class="dc-tags">${h.tags.map((t) => `<span class="${/raw|critical|deep|broken|down|empty/i.test(t) ? 'bad' : /treated|low|fatigue/i.test(t) ? 'mid' : ''}">${esc(t.replace(/^injury:\s*/i, ''))}</span>`).join('')}</div>` : ''}
    ${h.gear ? `<div class="dc-gear">${h.gear.split(/\s*\|\s*/).filter(Boolean).slice(0, 8).map((g) => `<span>${esc(g)}</span>`).join('')}</div>` : ''}
  </section>`;
}
function party() {
  const p = view.head?.party || [];
  if (!p.length) return '';
  const mini = (k, v) => (v == null ? '' : `<span class="dc-mini-bar ${k}" title="${k === 'hp' ? 'HP' : 'Mind'} ${v}%"><i style="width:${v}%"></i></span>`);
  return `<h4>Party <span>${p.length}</span></h4><div class="dc-party">${p.map((m) => `<button class="dc-row" ${m.id ? `data-person="${m.id}"` : 'disabled'} style="--c:${byId.get(m.id)?.c || '#d9c08a'}">${face(m.id, m.name)}<span class="dc-rowtext"><span class="dc-line"><span class="dc-name" title="${esc(m.name)}">${esc(byId.get(m.id)?.n || m.name)}</span>${m.lv != null ? `<span class="dc-lvs">Lv.${m.lv}</span>` : ''}</span>${mini('hp', m.hp)}${mini('mind', m.mind)}</span></button>`).join('')}</div>`;
}

// ------------------------------------------------------------------ maps and place
function pinCss(p, map) { return `left:${(p.x / MAPS[map].w * 100).toFixed(2)}%;top:${(p.y / MAPS[map].h * 100).toFixed(2)}%`; }
function route(map) {
  const t = view.transit;
  const a = t && spot(t.from, map), b = t && spot(t.to, map);
  if (!a || !b || (a.x === b.x && a.y === b.y)) return null;
  return { a, b, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}
const routeSvg = (r, map) => `<svg class="dc-route" viewBox="0 0 ${MAPS[map].w} ${MAPS[map].h}" preserveAspectRatio="none"><line x1="${r.a.x}" y1="${r.a.y}" x2="${r.b.x}" y2="${r.b.y}"/></svg><i class="dc-end" style="${pinCss(r.a, map)}"></i><i class="dc-end" style="${pinCss(r.b, map)}"></i>`;
function homeMap() {
  const t = view.transit, a = t?.from.place, b = t?.to.place;
  if (a && b) return a.m === b.m ? a.m : (a.m === 'dungeon' || b.m === 'dungeon') ? 'dungeon' : 'region';
  if (view.loc?.storey != null && S.tower) return 'dungeon';
  return view.place?.m || 'city';
}
const floorText = () => (view.loc?.floor != null ? `Floor ${view.loc.floor}` : view.loc?.storey != null ? `Babel, storey ${view.loc.storey}` : '');

function miniMap() {
  const map = homeMap(), M = MAPS[map], z = M.z;
  const r = route(map), p = r || spot(view.loc, map);
  const px = p ? p.x / M.w : 0.5, py = p ? p.y / M.h : map === 'dungeon' ? 0.13 : 0.5;
  const hPct = z * 100 * (M.h / M.w);
  // keep the marker in the middle of the little window without showing past the map edge
  const left = Math.min(0, Math.max(100 - z * 100, 50 - px * z * 100)), top = Math.min(0, Math.max(100 - hPct, 50 - py * hPct));
  const tag = view.loc?.floor != null ? `${view.loc.floor}F` : view.loc?.storey != null ? `${view.loc.storey}` : '';
  return `<button class="dc-mini ${map === 'dungeon' ? '' : view.light}" data-act="map" title="Open the map" aria-label="Open the map">
    <span class="dc-mini-in" style="width:${z * 100}%;height:${hPct}%;left:${left}%;top:${top}%"><img src="${MAP_PIC(map, true)}" alt="" draggable="false">${r ? routeSvg(r, map) : ''}${p ? `<i class="dc-dot" style="${pinCss(p, map)}"></i>` : ''}</span>${tag ? `<span class="dc-minitag">${tag}</span>` : ''}</button>`;
}

const arcName = (h) => (h?.arc ? (ARCS[h.arc] || 'Before Bell').replace(/\s*\(.*\)/, '') : '');
function hero() {
  const h = view.head, p = view.place;
  const pics = picturesFor(p, view.light);
  const key = `${p?.id}|${view.light}|${view.headAt}`;
  if (key !== picFor) { picFor = key; picAt = 0; }
  if (pics.length) picAt = (picAt + pics.length) % pics.length;
  const pic = pics[picAt];
  const tint = pic && p.m !== 'dungeon' && !p.city && view.light === 'n' && !pic.t && !/^c_(casino|belit|stardust|tavern|library|room)/.test(pic.f) ? 'dim' : '';
  const fresh = pic?.f !== shownPic;
  shownPic = pic?.f;
  const parts = String(h?.place || '').replace(/^\[|\]$/g, '').split(/\s*(?:->|→|›|>)\s*/);
  const title = view.transit ? `On the way to ${view.transit.toText}` : (parts[parts.length - 1] || 'Orario');
  const crumb = view.transit ? `from ${view.transit.fromText}` : parts.slice(0, -1).slice(-3).join(' › ');
  const ft = floorText();
  return `<div class="dc-hero">
    <img class="dc-pic ${tint} ${fresh ? 'new' : ''}" src="${pic ? PLACE_PIC(pic.f) : PLACE_PIC('orario')}" alt="${esc(p?.n || 'Orario')}" draggable="false">
    <div class="dc-shade"></div>
    <div class="dc-top" data-drag><span class="dc-chip">${esc(h?.date || 'Waiting for the first scene')}${h?.period ? ` · ${esc(h.period)}` : ''}</span>
      <span class="dc-btns"><button data-act="fold" title="Fold" aria-label="Fold">–</button><button data-act="settings" title="Settings" aria-label="Settings">⚙</button><button data-act="close" title="Close" aria-label="Close">×</button></span></div>
    ${pics.length > 1 ? `<button class="dc-nav l" data-act="prev" aria-label="Previous picture">‹</button><button class="dc-nav r" data-act="next" aria-label="Next picture">›</button>` : ''}
    <div class="dc-where"><div class="dc-title">${esc(title)}</div><div class="dc-crumb">${ft && !/floor/.test(norm(title)) ? `<b>${esc(ft)}</b> · ` : ''}${esc(crumb)}</div>${arcName(h) ? `<div class="dc-arc">${esc(arcName(h))}</div>` : ''}</div>
    ${miniMap()}</div>`;
}

const DEPTH = (f) => (f <= 12 ? 'Upper floors' : f <= 24 ? 'Middle floors' : f <= 36 ? 'Lower floors' : 'Deep floors');
function placeNote() {
  const p = view.place, f = view.loc?.floor;
  if (!p || (!p.i && !p.d)) return '';
  const z = f != null ? placeById.get(PLACES.find((x) => x.fl && f >= x.fl[0] && f <= x.fl[1] && x.i)?.id) : null;
  const i = p.i || z?.i;
  const rows = i ? [['Look', i[0]], ['Monsters', i[1]], ['Who can stand here', i[2]], ['Remember', i[3]]].filter((x) => x[1]).map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('') : `<dd>${esc(p.d)}</dd>`;
  return `<details class="dc-others" data-keep="floor" ${S.floor ? 'open' : ''}><summary>${esc(p.n)}${f != null ? ` <span>${DEPTH(f)}</span>` : ''}</summary><dl class="dc-info">${rows}</dl></details>`;
}

// ------------------------------------------------------------------ people
const chip = (id, name) => `<button class="dc-person" ${id ? `data-person="${id}"` : 'disabled'}>${face(id, name)}<span>${esc(byId.get(id)?.n || name)}</span></button>`;
function listOthers() {
  const q = norm(find), here = new Set((view.head?.cast || []).map((c) => c.id));
  const list = CAST.filter((c) => !here.has(c.id) && (!q || norm(`${c.f} ${c.al.join(' ')} ${c.fam} ${c.r}`).includes(q)));
  list.sort((a, b) => (view.met.get(b.id) ?? -1) - (view.met.get(a.id) ?? -1));
  return list.map((c) => chip(c.id, c.n)).join('') || '<p class="dc-empty">Nobody by that name.</p>';
}
function people() {
  const inParty = new Set((view.head?.party || []).map((p) => p.id || p.name));
  const cast = (view.head?.cast || []).filter((c) => !inParty.has(c.id || c.name));
  return `
    ${viewAt != null ? '<button class="dc-back" data-act="now">You are looking at an earlier scene. Back to now</button>' : ''}
    ${me()}${party()}
    ${cast.length ? `<h4>In this scene</h4><div class="dc-people here">${cast.map((c) => chip(c.id, c.name)).join('')}</div>` : ''}
    ${placeNote()}
    <details class="dc-others" data-keep="others" ${S.others ? 'open' : ''}><summary>Everyone <span>${CAST.length}</span></summary><input type="search" class="dc-find" data-find placeholder="Name, Familia or race" value="${esc(find)}" aria-label="Search characters"><div class="dc-people" data-list>${S.others ? listOthers() : ''}</div></details>`;
}

const arcList = (a) => a.map((x) => ARCS[x] || x).join(', ');
/** What this person wears, arc by arc. The current arc comes first. */
function wardrobe(id) {
  const all = OUTFITS[id] || [];
  if (!all.length) return '';
  const arc = view.head?.arc;
  const line = (o, now) => {
    const look = (LOOKS[id] || []).filter((l) => l.a.includes(o.a) && (S.pages || !l.g))[0];
    return `<li class="${now ? 'now' : ''}">${look ? face(id, '', '', look) : ''}<span><b>${esc(ARCS[o.a] || o.a)}</b>${esc(o.t)}</span></li>`;
  };
  const now = all.filter((o) => o.a === arc), usual = all.filter((o) => o.a === 'D' || o.a === 'D2'), rest = all.filter((o) => !now.includes(o) && !usual.includes(o));
  const top = now.length ? now : usual, more = now.length ? [...usual, ...rest] : rest;
  return `<h4>Outfits by arc</h4><ul class="dc-wear">${top.map((o) => line(o, now.length > 0)).join('')}</ul>
    ${more.length ? `<details class="dc-others" data-keep="wear" ${S.wear ? 'open' : ''}><summary>Other arcs <span>${more.length}</span></summary><ul class="dc-wear">${more.map((o) => line(o)).join('')}</ul></details>` : ''}`;
}
function powers(id) {
  const all = POWERS[id] || [];
  if (!all.length) return '';
  const now = WHEN[view.head?.arc];
  const later = (q) => now != null && q[3] && (WHEN[arcOfVolume(q[3])] ?? 0) > now + 0.5;
  const list = all.filter((q) => !later(q)), hid = all.length - list.length;
  const kind = { S: 'Magic', K: 'Skill', C: 'Curse' };
  return `<details class="dc-others" data-keep="powers" ${S.powers ? 'open' : ''}><summary>Magic and Skills <span>${list.length}</span></summary><ul class="dc-powers">${list.map((q) => `<li><b>${esc(q[1])}</b><small class="${q[0]}">${kind[q[0]]}</small><span>${esc(q[2])}</span></li>`).join('')}</ul>${hid ? `<p class="dc-empty">${hid} more ${hid === 1 ? 'comes' : 'come'} later in the story.</p>` : ''}</details>`;
}
function chart() {
  const pts = view.log.filter((p) => p.ex != null).slice(-24);
  if (pts.length < 2) return '';
  const W = 300, H = 74, xy = pts.map((p, i) => [8 + i * (W - 16) / (pts.length - 1), H - 8 - p.ex / 100 * (H - 16)]);
  const line = xy.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');
  return `<h4>Your Excelia so far</h4><svg class="dc-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Excelia from ${pts[0].ex}% to ${pts[pts.length - 1].ex}%"><polygon points="8,${H - 8} ${line} ${W - 8},${H - 8}"/><polyline points="${line}"/>${xy.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i === xy.length - 1 ? 4 : 2.2}"><title>${esc(pts[i].day)}: Level ${pts[i].lv ?? '?'}, ${pts[i].ex}%</title></circle>`).join('')}</svg>
    <ul class="dc-moves">${pts.slice(-6).reverse().map((e, i, a) => { const b = a[i + 1]; return `<li><button data-goto="${e.i}"><span>${esc(e.day || `Message ${e.i}`)}</span><b>${b && b.lv != null && e.lv > b.lv ? `Level ${b.lv} → ${e.lv}` : b ? `${b.ex}% → ${e.ex}%` : `${e.ex}%`}</b></button></li>`; }).join('')}</ul>`;
}

function sheet(id) {
  const c = byId.get(id), list = LOOKS[id] || [], auto = chooseLook(id, view.head, S.pages), now = lookOf(id);
  const pinned = !!S.pins[chatId()]?.[id];
  const mate = (view.head?.party || []).find((p) => p.id === id), own = view.head?.player === id;
  const lv = own ? view.vitals.lv : mate?.lv;
  const facts = [c.r, c.fam, lv != null ? `Level ${lv} now` : c.lv ? `Level ${c.lv} at the latest volume` : ''].filter(Boolean);
  return `<div class="dc-sheet" style="--c:${c.c}"><button class="dc-back" data-act="people">‹ Back</button>
    <div class="dc-big">${face(id, c.f, 'xl')}${list.length > 1 ? `<button class="dc-nav l" data-act="look-prev" aria-label="Previous look">‹</button><button class="dc-nav r" data-act="look-next" aria-label="Next look">›</button><span class="dc-count">${list.indexOf(now) + 1}/${list.length}</span>` : ''}</div>
    <div class="dc-title">${esc(c.f)}</div><div class="dc-facts">${facts.map((f) => `<span>${esc(f)}</span>`).join('')}</div>
    <div class="dc-crumb">${esc(now.l)}${now.a.filter((a) => a[0] !== 'D').length ? ` · ${esc(arcList(now.a.filter((a) => a[0] !== 'D')))}` : ''}${pinned ? ' · pinned' : now === auto ? ' · picked for this arc' : ''}</div>
    ${pinned ? '<button class="dc-link" data-act="unpin">Let the story choose again</button>' : ''}
    ${mate ? `<div class="dc-left">${bar('hp', 'HP', mate.hp, `<b class="dc-num">${mate.hp ?? '?'}%</b>`)}${mate.mind != null ? bar('mind', 'Mind', mate.mind, `<b class="dc-num">${mate.mind}%</b>`) : ''}</div>` : ''}
    ${own ? chart() : ''}${wardrobe(id)}${powers(id)}</div>`;
}

function settings() {
  const box = (k, label, hint) => `<label><input type="checkbox" data-set="${k}" ${S[k] ? 'checked' : ''}><span>${label}<small>${hint}</small></span></label>`;
  const line = view.head?.place || '';
  return `<div class="dc-settings"><button class="dc-back" data-act="people">‹ Back</button>
    ${chart()}
    <h4>Settings</h4>
    ${box('strip', 'Small scene strip above replies', 'Place picture, HP and faces. Tap one to look back at that scene.')}
    ${box('pages', 'Use black and white novel pages', 'They match some arcs best. Turn off to use colour art only.')}
    ${box('tower', 'Show the tower for Babel storeys', 'When the header names a storey of Babel, the small map shows the tower.')}
    ${line ? `<h4>Wrong place?</h4><p class="dc-empty">The header says “${esc(line)}”. Pick what it should show from now on.</p>
      <select data-act-place aria-label="Place"><option value="">${view.fixed ? 'Choose automatically' : `Automatic (${esc(view.place?.n || 'nothing found')})`}</option>${PLACES.map((p) => `<option value="${p.id}" ${view.fixed && view.place === p ? 'selected' : ''}>${esc(p.n)}</option>`).join('')}</select>` : ''}
    <button class="dc-link" data-act="resetpos">Put the panel back in its corner</button></div>`;
}

// ------------------------------------------------------------------ drawing
let cardWin, mapWin;
/** The picture grows with the panel. */
const grow = (el, size) => { if (size?.w) el.style.setProperty('--hero', `${Math.round(Math.max(120, Math.min(Math.max(206, size.w * 0.52), (size.h || innerHeight) * 0.5)))}px`); else el.style.removeProperty('--hero'); };
const place = () => cardWin?.place();
function draw() {
  view = compute(viewAt ?? undefined);
  card.hidden = !S.open || !ours();
  if (card.hidden) return;
  const old = card.querySelector('.dc-body'), scroll = old?.scrollTop || 0;
  const mode = person || panel;
  card.className = `dc-card ${S.fold ? 'folded' : ''}`;
  const v = view.vitals;
  if (S.fold) {
    const pic = picturesFor(view.place, view.light)[0];
    card.innerHTML = `<div class="dc-pill" data-drag><img src="${PLACE_PIC(pic?.f || 'orario')}" alt="" draggable="false"><span class="dc-pilltext">${esc(floorText() || view.place?.n || 'DanMachi Companion')}</span>${v.lv != null ? `<b class="dc-lvs">Lv.${v.lv}</b>` : ''}<span class="dc-pillbars"><span class="dc-mini-bar hp" title="HP ${v.hp ?? '?'}%"><i style="width:${v.hp ?? 0}%"></i></span><span class="dc-mini-bar mind" title="Mind ${v.mind ?? '?'}%"><i style="width:${v.mind ?? 0}%"></i></span><span class="dc-mini-bar ex" title="Excelia ${v.ex ?? '?'}%"><i style="width:${v.ex ?? 0}%"></i></span></span><button data-act="fold" title="Open" aria-label="Open the panel">+</button></div>`;
  } else {
    card.innerHTML = `${hero()}<div class="dc-body">${person ? sheet(person) : panel === 'settings' ? settings() : people()}</div>`;
    if (mode === draw.mode) card.querySelector('.dc-body').scrollTop = scroll;
  }
  draw.mode = mode;
  place();
}

let queued = false;
function refresh() {           // many chat events arrive together: one redraw is enough
  if (queued) return;
  queued = true;
  setTimeout(() => { queued = false; try { draw(); decorate(); if (mapBox) drawMap(); } catch (e) { console.error('[DanMachi Companion]', e); } }, 60);
}

// ------------------------------------------------------------------ chat messages
/** The messages on the page, each with the spot for its strip: in SillyTavern, and in Lumiverse. */
const messagesShown = () => ctx()?.lumi?.slots() || [...document.querySelectorAll('#chat .mes')].map((el) => {
  const box = el.querySelector('.mes_text');
  return { i: Number(el.getAttribute('mesid')), box, get node() { return el.querySelector('.dc-strip'); }, put(n) { el.querySelector('.dc-strip')?.remove(); if (n) box.before(n); } };
});
function decorate() {
  const chat = ctx()?.chat || [];
  for (const at of messagesShown()) {
    const { i, box } = at, m = chat[i];
    if (!m || box === null) continue;
    const old = at.node;
    const info = S.strip && !m.is_user && ours() ? readMessage(m.mes) : null;
    if (!info?.hasHeader || !info.place) { if (old) at.put(null); continue; }
    const key = JSON.stringify([info.place, info.period, info.arc, info.hp, info.lv, info.cast.map((c) => c.id), S.pins[chatId()], S.places[info.place], S.pages]);
    if (old?.dataset.key === key) continue;
    const spotAt = S.places[info.place] ? { loc: { place: placeById.get(S.places[info.place]) } } : readPlace(info.place);
    const pic = picturesFor(spotAt.loc.place, lightOf(info.period))[0];
    const strip = document.createElement('button');
    strip.className = 'dc-strip'; strip.dataset.key = key; strip.dataset.at = i; strip.title = 'Look at this scene in the companion';
    const f = spotAt.loc.floor, name = f != null ? `Floor ${f}` : spotAt.loc.place?.n || info.place.split(/→|->/).pop().trim();
    strip.innerHTML = `<img src="${PLACE_PIC(pic?.f || 'orario')}" alt="" loading="lazy"><span class="dc-striptext"><b>${esc(name)}</b>${info.hp != null ? `<span class="dc-mini-bar hp" title="HP ${info.hp}%"><i style="width:${info.hp}%"></i></span>` : ''}</span><span class="dc-faces">${info.cast.map((c) => c.id).filter(Boolean).slice(0, 6).map((id) => face(id, '', '', lookOf(id, { head: info }))).join('')}</span>`;
    at.put(strip);
  }
}

// ------------------------------------------------------------------ map
let mapAt = 'city', mapPick = null, zoom = null;
function openMap() {
  mapAt = homeMap(); mapPick = null; zoom = null;
  mapBox = document.createElement('div');
  mapBox.className = 'dc-overlay';
  mapBox.setAttribute('role', 'dialog');
  mapBox.setAttribute('aria-label', 'Map');
  document.body.append(mapBox);
  mapBox.addEventListener('click', onMapClick);
  mapBox.addEventListener('wheel', onWheel, { passive: false });
  mapBox.addEventListener('pointerdown', onPan);
  mapWin = makeWindow({ host: mapBox, el: () => mapBox?.querySelector('.dc-mapcard'), drag: '.dc-maphead', min: [320, 300], get: () => S.map, set: (g, done) => { S.map = g; if (done) save(); }, off: () => innerWidth <= 700, changed: () => { if (zoom) applyZoom(); } });
  document.addEventListener('keydown', onKey, true);
  drawMap();
}
function closeMap() { mapBox?.remove(); mapBox = mapWin = null; document.removeEventListener('keydown', onKey, true); }
const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); closeMap(); } };
const KEY_PINS = new Set(['babel', 'guild', 'hostess', 'hearth', 'twilight', 'folkvangr', 'daedalus', 'colosseum', 'pleasure', 'market', 'workshops', 'graveyard', 'ganesha', 'church', 'meren', 'school', 'edas', 'seoro', 'shreme', 'stardust', 'library', 'wall']);

function drawMap() {
  const M = MAPS[mapAt], r = route(mapAt), here = r || spot(view.loc, mapAt);
  const spots = new Map();              // places that share a spot are shown as one pin
  for (const p of PLACES) {
    if (p.m !== mapAt || p.any || p.id === 'orario' || p.id === 'country' || p.id === 'alley' || p.id === 'tavern') continue;
    const at = mapAt === 'dungeon' && p.fl ? { x: 650 + (p.id === 'rivira' ? -260 : p.id === 'col37' ? 265 : 150 + Math.min(1, ((Math.min(p.fl[0], 41) - 1) / 40) ** 0.75) * 400), y: p.y + (p.id === 'd17' ? 8 : 0) } : p;
    const k = `${Math.round(at.x)},${Math.round(at.y)}`;
    if (!spots.has(k)) spots.set(k, { at, ps: [] });
    spots.get(k).ps.push(p);
  }
  const nowId = !view.transit && view.place?.id;
  const pin = ({ at, ps }) => {
    const now = ps.some((p) => p.id === nowId);
    return `<button class="dc-pin ${mapAt === 'dungeon' ? 'lft key' : ''} ${ps[0].st ? 'street' : ''} ${ps.some((p) => KEY_PINS.has(p.id)) ? 'key' : ''} ${now && mapAt !== 'dungeon' ? 'now' : ''} ${ps.some((p) => p.id === mapPick) ? 'on' : ''}" data-pin="${(now ? view.place : ps[0]).id}" style="${pinCss(at, mapAt)}"><i></i><span>${esc(ps[0].n.replace(/, floors? [\d to]+$/, ''))}</span></button>`;
  };
  const sel = placeById.get(mapPick) || view.place;
  const pics = sel ? picturesFor(sel, view.light) : [];
  const same = sel ? PLACES.filter((p) => p.m === sel.m && p.x === sel.x && p.y === sel.y && !p.any) : [];
  const where = view.transit ? `On the way: ${view.transit.fromText} → ${view.transit.toText}` : view.head?.place ? `You are here: ${view.head.place}` : 'No scene yet';
  mapBox.innerHTML = `<div class="dc-mapcard"><div class="dc-maphead"><div class="dc-tabs">${Object.entries(MAPS).map(([id, m]) => `<button data-map="${id}" class="${id === mapAt ? 'on' : ''}">${m.n}</button>`).join('')}</div><button class="dc-x" data-act="closemap" aria-label="Close map">×</button></div>
    <div class="dc-stagebox"><div class="dc-stagein" style="aspect-ratio:${M.w}/${M.h}"><img class="${mapAt === 'dungeon' ? '' : view.light}" src="${MAP_PIC(mapAt)}" alt="${esc(M.n)} map" draggable="false">${r ? routeSvg(r, mapAt) : ''}${[...spots.values()].map(pin).join('')}${here ? `<i class="dc-dot big" style="${pinCss(here, mapAt)}"><b>${esc(floorText() || 'You')}</b></i>` : ''}</div>
      <div class="dc-zoom"><button data-z="in" aria-label="Zoom in">+</button><button data-z="out" aria-label="Zoom out">−</button><button data-z="all" aria-label="Whole map" title="Whole map">▣</button><button data-z="me" aria-label="Zoom to me" title="Zoom to me">◎</button></div></div>
    <div class="dc-mapfoot">${sel ? `<div class="dc-gal">${pics.map((p) => `<img src="${PLACE_PIC(p.f)}" alt="${esc(sel.n)}" loading="lazy">`).join('')}</div><div class="dc-seltext"><b>${esc(sel.n)}</b>${same.length > 1 ? `<div class="dc-same">${same.map((p) => `<button data-pin="${p.id}" class="${p === sel ? 'on' : ''}">${esc(p.n)}</button>`).join('')}</div>` : ''}<p>${esc(sel.d || (sel.i ? [sel.i[0], sel.i[1]].filter(Boolean).join('. ') + '.' : ''))}</p></div>` : ''}<p class="dc-here">${esc(where)}</p></div></div>`;
  mapWin?.place();
  if (!zoom) {
    zoom = { k: 1, x: 0, y: 0 };
    if (mapAt === 'dungeon' && here) centre(here, 1); else zoom.k = least();
  }
  applyZoom();
}
const stage = () => { const el = mapBox?.querySelector('.dc-stagein'), b = el?.parentElement; return el && { el, W: el.offsetWidth, H: el.offsetHeight, BW: b.clientWidth, BH: b.clientHeight }; };
const least = () => { const s = stage(); return s ? Math.min(1, s.BH / s.H) : 1; };
function centre(p, k) { const s = stage(), M = MAPS[mapAt]; zoom.k = k; zoom.x = s.BW / 2 - p.x / M.w * s.W * k; zoom.y = s.BH / 2 - p.y / M.h * s.H * k; applyZoom(); }
function applyZoom() {
  const s = stage();
  if (!s || !zoom) return;
  zoom.k = Math.min(6, Math.max(least(), zoom.k));
  const w = s.W * zoom.k, h = s.H * zoom.k;
  zoom.x = w <= s.BW ? (s.BW - w) / 2 : Math.min(0, Math.max(s.BW - w, zoom.x));
  zoom.y = h <= s.BH ? (s.BH - h) / 2 : Math.min(0, Math.max(s.BH - h, zoom.y));
  s.el.style.transform = `translate(${zoom.x}px,${zoom.y}px) scale(${zoom.k})`;
  s.el.style.setProperty('--k', zoom.k);
  const wide = w / (mapAt === 'dungeon' ? 420 : 1150);
  s.el.classList.toggle('near', wide > 1.25);
  s.el.classList.toggle('far', wide < 0.42 || (mapAt === 'dungeon' && wide < 1));
}
function zoomAt(k, cx, cy) { const n = Math.min(6, Math.max(least(), k)); zoom.x = cx - (cx - zoom.x) * n / zoom.k; zoom.y = cy - (cy - zoom.y) * n / zoom.k; zoom.k = n; applyZoom(); }
function onWheel(e) {
  const box = e.target.closest?.('.dc-stagebox');
  if (!box) return;
  e.preventDefault();
  const b = box.getBoundingClientRect();
  zoomAt(zoom.k * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX - b.left, e.clientY - b.top);
}
const fingers = new Map();
let panned = false;
function onPan(e) {
  const box = e.target.closest('.dc-stagebox');
  if (!box || e.target.closest('.dc-zoom')) return;
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  panned = false;
  const move = (ev) => {
    const was = fingers.get(ev.pointerId);
    if (!was) return;
    if (fingers.size === 2) {
      const other = [...fingers].find(([id]) => id !== ev.pointerId)[1], b = box.getBoundingClientRect();
      const d0 = Math.hypot(was.x - other.x, was.y - other.y), d1 = Math.hypot(ev.clientX - other.x, ev.clientY - other.y);
      zoomAt(zoom.k * d1 / (d0 || 1), (ev.clientX + other.x) / 2 - b.left, (ev.clientY + other.y) / 2 - b.top);
      panned = true;
    } else {
      const dx = ev.clientX - was.x, dy = ev.clientY - was.y;
      if (!panned && Math.hypot(dx, dy) < 5) return;        // a tap, not a drag
      panned = true; zoom.x += dx; zoom.y += dy; applyZoom();
    }
    fingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  };
  const up = (ev) => { if (ev.pointerId !== e.pointerId) return; fingers.delete(ev.pointerId); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
function onMapClick(e) {
  if (e.target === mapBox || e.target.closest('[data-act="closemap"]')) return closeMap();
  if (panned) { panned = false; return; }
  const tab = e.target.closest('[data-map]'), p = e.target.closest('[data-pin]'), z = e.target.closest('[data-z]');
  if (tab) { mapAt = tab.dataset.map; mapPick = null; zoom = null; drawMap(); }
  else if (p) { mapPick = p.dataset.pin; drawMap(); }
  else if (z) {
    const s = stage();
    if (z.dataset.z === 'all') { zoom.k = least(); applyZoom(); }
    else if (z.dataset.z === 'me') {
      if (!spot(view.loc, mapAt) && !route(mapAt)) { mapAt = homeMap(); mapPick = null; zoom = null; drawMap(); }
      const at = route(mapAt) || spot(view.loc, mapAt);
      if (at) centre(at, mapAt === 'dungeon' ? 1.5 : 2.6);
    } else zoomAt(zoom.k * (z.dataset.z === 'in' ? 1.5 : 1 / 1.5), s.BW / 2, s.BH / 2);
  }
}

// ------------------------------------------------------------------ input
function stepLook(by) {
  const list = LOOKS[person], at = list.indexOf(lookOf(person)), id = chatId();
  S.pins[id] = { ...S.pins[id], [person]: list[(at + by + list.length) % list.length].id };
  save(); refresh(); draw();
}
const actions = {
  fold() { S.fold = !S.fold; save(); },
  close() { S.open = false; save(); },
  settings() { person = null; panel = panel === 'settings' ? 'scene' : 'settings'; },
  people() { person = null; panel = 'scene'; },
  now() { viewAt = null; },
  prev() { picAt--; }, next() { picAt++; },
  map() { openMap(); },
  'look-prev'() { stepLook(-1); }, 'look-next'() { stepLook(1); },
  unpin() { const p = S.pins[chatId()]; delete p[person]; if (!Object.keys(p).length) delete S.pins[chatId()]; save(); refresh(); },
  resetpos() { S.pos = S.map = null; save(); },
};
function onCardClick(e) {
  const act = e.target.closest('[data-act]'), who = e.target.closest('[data-person]'), go = e.target.closest('[data-goto]');
  if (act) actions[act.dataset.act]?.();
  else if (go) {
    const mes = document.querySelector(`#chat .mes[mesid="${go.dataset.goto}"]`);
    if (ctx()?.lumi?.scrollTo(Number(go.dataset.goto))) { /* Lumiverse went there */ }
    else if (mes) mes.scrollIntoView({ block: 'center' });
    else { viewAt = Number(go.dataset.goto); person = null; }                       // SillyTavern has not loaded that far back
  }
  else if (who) { person = who.dataset.person; panel = 'scene'; }
  else return;
  draw();
}
function onCardChange(e) {
  const k = e.target.dataset.set;
  if (k) { S[k] = e.target.checked; save(); }
  else if (e.target.matches('[data-act-place]')) { const line = view.head.place; if (e.target.value) S.places[line] = e.target.value; else delete S.places[line]; save(); }
  else return;
  refresh();
}
function onCardInput(e) {
  if (!e.target.matches('[data-find]')) return;
  find = e.target.value;
  card.querySelector('[data-list]').innerHTML = listOthers();
}
function toggle() { S.open = !S.open; if (S.open) S.fold = false; save(); draw(); }
function menuItem(icon, label, fn) {
  if (ctx()?.lumi) { ctx().lumi.menu(label, fn); return; }
  const menu = document.getElementById('extensionsMenu');
  if (!menu) return;
  const el = document.createElement('div');
  el.className = 'list-group-item flex-container flexGap5 interactable'; el.tabIndex = 0;
  el.innerHTML = `<div class="fa-solid ${icon} extensionsMenuExtensionButton"></div><span>${label}</span>`;
  el.addEventListener('click', fn);
  menu.append(el);
}
function start(c) {
  if (localStorage.getItem(KEY) == null && innerWidth < 700) S.fold = true;      // phones start with the small bar
  card = document.createElement('div');
  card.id = 'danmachi-companion';
  document.body.append(card);
  card.addEventListener('click', onCardClick);
  card.addEventListener('change', onCardChange);
  card.addEventListener('input', onCardInput);
  cardWin = makeWindow({ host: card, el: () => card, drag: '.dc-hero, [data-drag]', get: () => S.pos, set: (g, done) => { S.pos = g; if (done) save(); }, small: () => S.fold, changed: grow });
  card.addEventListener('toggle', (e) => {
    const k = e.target.dataset?.keep;
    if (!k || S[k] === e.target.open) return;
    S[k] = e.target.open; save();
    if (k === 'others' && S[k]) card.querySelector('[data-list]').innerHTML = listOthers();
  }, true);
  document.addEventListener('click', (e) => {
    const s = e.target.closest?.('.dc-strip');
    if (!s) return;
    const at = Number(s.dataset.at);
    viewAt = readChat(ctx()?.chat || []).headAt === at ? null : at;
    person = null; panel = 'scene'; S.open = true; S.fold = false; save(); draw();
  });
  addEventListener('resize', () => { place(); mapWin?.place(); applyZoom(); });
  menuItem('fa-dungeon', 'DanMachi Companion', toggle);
  menuItem('fa-map-location-dot', 'DanMachi map', () => { view = compute(); if (!mapBox) openMap(); });
  const E = c.eventTypes || c.event_types || {};
  const fresh = () => { viewAt = null; refresh(); };
  for (const n of ['CHARACTER_MESSAGE_RENDERED', 'USER_MESSAGE_RENDERED', 'MESSAGE_SWIPED', 'MESSAGE_DELETED']) if (E[n]) c.eventSource.on(E[n], fresh);
  for (const n of ['MESSAGE_EDITED', 'MESSAGE_UPDATED', 'MORE_MESSAGES_LOADED']) if (E[n]) c.eventSource.on(E[n], refresh);
  if (E.CHAT_CHANGED) c.eventSource.on(E.CHAT_CHANGED, () => { person = null; panel = 'scene'; find = ''; fresh(); });
  refresh();
}

(function boot(n = 0) {
  const c = ctx();
  if (c?.eventSource && document.body) start(c);
  else if (n < 240) setTimeout(() => boot(n + 1), 250);
})();
