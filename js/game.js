// ===== NGÀY XỬA NGÀY XƯA — lõi game =====
const VW = 960, VH = 600;
const SAVE_KEY = 'onceupon_save_v1', GAL_KEY = 'onceupon_endings_v1';
const TIME_SPEED = 3; // phút trong game mỗi giây thực khi đi trên bản đồ
const SPEED = 150; // px/giây
const cv = document.getElementById('game'), ctx = cv.getContext('2d');
const $ = (id) => document.getElementById(id);

let S = null;            // trạng thái lưu được
let mode = 'title';      // title | play | busy | ending
let keys = {};
let camX = 0, camY = 0, tNow = 0, lastFrame = 0;
let moving = false, lastRegion = '', regionToast = 0, regionName = '';
let busyDepth = 0;
const DARK = document.createElement('canvas'); DARK.width = VW; DARK.height = VH; const dctx = DARK.getContext('2d');
const PETALS = [];

// ---------- tiện ích ----------
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function fmt(text, X) {
  let t = text.replace(/\{P\}/g, S ? S.name : 'cậu').replace(/\{X\}/g, X ? GIRLS[X].name : 'người khác');
  if (S && S.g) for (const id of GIRL_IDS) if (S.g[id] && S.g[id].nameKnown) t = t.split(GIRLS[id].nick).join(REAL_NAMES[id]);
  return t;
}
function revealName(id, how, teller) {
  const g = S.g[id]; if (g.nameKnown) return;
  const nick = GIRLS[id].nick; g.nameKnown = true;
  if (teller) g.nameSurprise = teller;
  toast(`Bạn đã biết tên thật của ${nick}: ${REAL_NAMES[id]}${how ? ' (' + how + ')' : ''}.`, 4000); AUDIO.sfx('heart');
}
function hhmm(m) { m = Math.floor(m); return String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
function weekday() { return (S.day - 1) % 7; }
function season() { return S ? seasonOfDay(S.day).id : 'summer'; }
function wet() { return S && (S.weather === 'rain' || S.weather === 'snow'); }
// đồng bộ đồ họa theo mùa
let BASE_SEASON = null;
function syncSeason() { const sea = season(); CUR_SEASON = sea; if (BASE_SEASON !== sea) { renderBase(sea); BASE_SEASON = sea; } }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---------- trạng thái ----------
function girlState() {
  return { aff: 0, extra: 0, status: 'none', met: false, talked: 0, gifted: 0, dated: 0, confessCD: 0, dates: 0, giftCount: 0,
    heartGiven: false, eventDone: false, herConfessed: false, rejectedHer: false, obsession: 0, reacts: [], hiddenUntil: 0,
    jealousConfess: null, letter: false, lastQ: -1, knownGifts: {}, summoned: false, lore: 0, bdKnown: false, placesTried: {}, seenAt: [], asked: 0 };
}
function newState(name) {
  const g = {}; for (const id of GIRL_IDS) g[id] = girlState();
  return { name, day: 1, time: 7 * 60, money: 60, energy: 100, stats: { duyen: 10, tri: 10, suc: 10 }, items: { banh_tao: 1, keo: 2 },
    g, events: [], evSeq: 1, exposed: false, bakeShifts: 0, gatePass: false, found: {}, keepHolder: {}, px: 39 * T + 16, py: 29 * T + 20, dir: 'down',
    news: [], gossipLog: [], danced: false, started: Date.now(), weather: 'sun', reqs: [], banterDone: {}, knownRel: [], pickups: [] };
}
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } }
function loadSave() { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.day) { s.weather = s.weather || 'sun'; s.reqs = s.reqs || []; s.banterDone = s.banterDone || {}; s.knownRel = s.knownRel || []; s.pickups = s.pickups || []; s.keepHolder = s.keepHolder || {}; for (const id in s.g) { const g = s.g[id]; g.lore = g.lore || 0; g.placesTried = g.placesTried || {}; g.seenAt = g.seenAt || []; } return s; } return null; } catch (e) { return null; } }
function gallery() { try { return JSON.parse(localStorage.getItem(GAL_KEY)) || []; } catch (e) { return []; } }
function unlock(id) { const g = gallery(); if (!g.includes(id)) { g.push(id); try { localStorage.setItem(GAL_KEY, JSON.stringify(g)); } catch (e) { } } }

// ---------- hệ thống thiện cảm ----------
function total(id) { const g = S.g[id]; return Math.min(100, Math.round(g.aff + g.extra)); }
function loveCap(g) { return 8 + (g.heartGiven ? 6 : 0) + (g.eventDone ? 6 : 0); }
function statusText(id) {
  const g = S.g[id];
  if (g.status === 'lover') return total(id) >= 100 ? 'Người yêu (trọn vẹn)' : 'Người yêu';
  if (g.status === 'bestfriend') return 'Tri kỷ (friend zone)';
  if (g.status === 'broken') return 'Đã chia tay';
  if (g.extra > 0) return 'Friend zone ' + total(id) + '/100';
  const t = total(id); return t >= 80 ? 'Có thể tỏ tình' : t >= 60 ? 'Thân thiết' : t >= 35 ? 'Bạn bè' : t >= 10 ? 'Quen biết' : 'Người lạ';
}
function gain(id, n, src = 'normal', quiet = false) {
  const g = S.g[id], before = total(id);
  if (n < 0) {
    let d = -n; const fe = Math.min(g.extra, d); g.extra -= fe; d -= fe; g.aff = Math.max(0, g.aff - d);
    if (g.status === 'lover' && total(id) < 55) breakUp(id, 'cold');
  } else if (g.status === 'broken') {
    g.aff = Math.min(45, g.aff + Math.ceil(n / 2));
  } else {
    if (g.aff < 80) { const use = Math.min(80 - g.aff, n); g.aff += use; n -= use; }
    if (n > 0) {
      if (g.status === 'lover') {
        if (src === 'normal') n = Math.random() < 0.25 ? 1 : 0;
        g.extra = Math.min(loveCap(g), g.extra + n);
      } else {
        g.extra = Math.min(20, g.extra + Math.max(1, Math.ceil(n / 2)));
        if (g.extra >= 20 && g.status === 'none') { g.status = 'bestfriend'; S.news.push(`${GIRLS[id].name} đã coi bạn là tri kỷ. Từ giờ cô ấy sẽ không nghĩ tới chuyện yêu đương với bạn nữa.`); }
      }
    }
  }
  const d = total(id) - before;
  if (!quiet && d !== 0) { heartPop(d); AUDIO.sfx(d > 0 ? 'heart' : 'down'); }
  return d;
}
// ---------- Ám ảnh của Táo Ngọt theo giai đoạn quan hệ ----------
// stranger: chưa đủ thân, không ám ảnh · friend: bạn bè chưa tỏ tình, tối đa 59, không thể dẫn tới kết xấu
// bound: đã tỏ tình (người yêu, chia tay, hoặc bị từ chối thẳng), tối đa 100 · soul: tri kỷ, không tăng và tự giảm
const OBS_CAP = { stranger: 0, friend: 59, bound: 100, soul: 0 };
const OBS_NOTE = {
  stranger: 'Hai người còn xa lạ. Táo Ngọt chưa để tâm bạn đi với ai.',
  friend: 'Giai đoạn bạn bè: cô ấy chỉ ghen khi tận mắt thấy bạn với người khác. Ám ảnh tối đa 59, không thể dẫn tới kết cục xấu.',
  bound: 'Đã qua lời tỏ tình: cô ấy để ý mọi tin đồn về bạn. Ám ảnh chạm 100 sẽ dẫn tới kết cục xấu.',
  soul: 'Tri kỷ: ám ảnh không tăng nữa và tự giảm mỗi ngày.',
};
function tuyetPhase() {
  const g = S.g.tuyet;
  if (g.status === 'bestfriend') return 'soul';
  if (g.status === 'lover' || g.status === 'broken' || (g.rejectedHer && g.rejectKind !== 'friend')) return 'bound';
  return total('tuyet') >= 30 || g.obsession > 0 ? 'friend' : 'stranger';
}
function addObs(n) {
  const g = S.g.tuyet;
  if (n <= 0) { g.obsession = Math.max(0, g.obsession + n); return; }
  const cap = OBS_CAP[tuyetPhase()];
  if (g.obsession < cap) g.obsession = Math.min(cap, g.obsession + n);
}
// ---------- Tóc Mây mang dòng máu thần mây: tâm trạng của cô ấy đổi thời tiết hôm sau ----------
function skyMood(m) {
  if (!S.g.ngan.met) return;
  if (m === 'rain' || S.skyMood !== 'rain') S.skyMood = m;
}
function breakUp(id, why, other) {
  const g = S.g[id];
  if (id === 'ngan') skyMood('rain');
  g.status = 'broken'; g.extra = 0; g.aff = Math.min(g.aff, 45);
  S.news.push(`${GIRLS[id].name} đã chia tay bạn${other ? ' vì biết chuyện của bạn với ' + GIRLS[other].name : ''}.`);
}
function becomeLover(id) {
  const g = S.g[id];
  if (!g.nameKnown) revealName(id, 'cô ấy thì thầm khi nhận lời');
  if (id === 'tuyet') g.friendOnly = false;
  g.status = 'lover'; g.aff = Math.max(g.aff, 80); g.extra = Math.min(loveCap(g), Math.floor(g.extra / 2));
  logEvent('lover', id, regionAt(Math.floor(S.px / T), Math.floor(S.py / T)));
}
function relKey(a, b) { return [a, b].sort().join('|'); }
function knowRel(a, b) {
  const k = relKey(a, b);
  if (!RELATIONS.some(r => relKey(r[0], r[1]) === k) || S.knownRel.includes(k)) return;
  S.knownRel.push(k); toast(`Sổ tay: biết thêm quan hệ giữa ${GIRLS[a].name} và ${GIRLS[b].name}.`);
}
function relKnown(r) { return S.knownRel.includes(relKey(r[0], r[1])); }
// ---------- Vật phẩm mọc ngẫu nhiên mỗi sáng ----------
const PICKUP_RULES = {
  spring: [['hoa_dai', 'hill', 9], ['hoa_dai', 'meadow', 3], ['nam', 'forest', 3], ['mat_ong', 'forest', 2], ['long_vu', 'forest', 2]],
  summer: [['hoa_dai', 'hill', 7], ['hoa_dai', 'meadow', 2], ['nam', 'forest', 3], ['mat_ong', 'forest', 3], ['long_vu', 'forest', 2]],
  autumn: [['hoa_dai', 'hill', 4], ['nam', 'forest', 8], ['mat_ong', 'forest', 1], ['long_vu', 'forest', 3]],
  winter: [['nam', 'forest', 2], ['mat_ong', 'forest', 1], ['long_vu', 'forest', 2]],
};
function spawnPickups() {
  S.pickups = [];
  const used = new Set();
  for (const [item, zone, n] of [...PICKUP_RULES[season()], ...((typeof EXTRA_PICKUPS !== 'undefined' && EXTRA_PICKUPS[season()]) || [])]) {
    const tiles = PICK_TILES[zone]; if (!tiles.length) continue;
    for (let k = 0; k < n; k++) {
      for (let tries = 0; tries < 20; tries++) {
        const [x, y] = pick(tiles); const key = x + ',' + y;
        if (used.has(key)) continue; used.add(key);
        S.pickups.push({ item, x, y, ox: Math.round(rnd(-6, 6)), oy: Math.round(rnd(-4, 4)) });
        break;
      }
    }
  }
}
function loversOf(except) { return GIRL_IDS.filter(i => i !== except && S.g[i].status === 'lover'); }

// ---------- tin đồn ----------
const EV_W = { gift: 0.5, date: 1, festival: 1.4, lover: 1.6, heart: 0.8, visit: 0.9 };
const EV_TXT = { gift: 'tặng quà cho', date: 'hẹn hò với', festival: 'khiêu vũ ở lễ hội với', lover: 'thành người yêu của', heart: 'trao kỷ vật cho', visit: 'đến nhà' };
// Không phải chuyện gì cũng thành tin đồn: chỉ khi có người để ý
const RUMOR_CHANCE = { gift: 0.2, date: 0.4, visit: 0.3, heart: 0.35, lover: 0.6, festival: 0.85 };
const RUMOR_PLACE = { lang: 0.15, laudai: 0.1, ho: 0, dong: -0.05, doi: -0.1, rung: -0.15, remarket: -0.2 };
function rumorChance(type, region) {
  let p = (RUMOR_CHANCE[type] ?? 0.3) + (RUMOR_PLACE[region] || 0);
  if (wet() && type !== 'festival') p -= 0.1; // trời mưa, ít người ra đường
  if (S.time >= 21 * 60 && type !== 'festival') p -= 0.1; // đêm khuya
  return Math.max(0.05, Math.min(0.95, p));
}
function logEvent(type, girl, region) {
  if (Math.random() >= rumorChance(type, region)) return; // không ai để ý: chuyện riêng của hai người
  const e = { id: S.evSeq++, type, girl, day: S.day, knownBy: [girl] };
  S.events.push(e);
  if (S.events.length > 80) S.events.shift();
  // người đang có mặt cùng khu vực có thể thấy tận mắt
  for (const b of GIRL_IDS) {
    if (b === girl) continue;
    const w = girlWhere(b);
    if (w && regionAt(w.pos[0], w.pos[1]) === region && Math.random() < (type === 'festival' ? 0.85 : 0.5)) learn(b, e, girl, true);
  }
}
function learn(b, e, teller, saw) {
  if (e.knownBy.includes(b)) return;
  e.knownBy.push(b);
  const A = e.girl, gb = S.g[b], tb = total(b);
  const how = saw ? `${GIRLS[b].name} tận mắt thấy bạn ${EV_TXT[e.type]} ${GIRLS[A].name}.` : `${GIRLS[teller].name} kể với ${GIRLS[b].name} chuyện bạn ${EV_TXT[e.type]} ${GIRLS[A].name}.`;
  const base = { gift: 3, date: 6, festival: 7, lover: 10, heart: 5, visit: 5 }[e.type] || 3;
  if (b === 'ngan' && gb.status !== 'broken' && (gb.status === 'lover' || tb >= 30) && e.type !== 'gift') skyMood('rain');
  const mult = { ha: 1.2, ngan: 0.8, tuyet: 0.4, suong: 0.5, thuy: 0.9, cuc: 0.7, kieu: 1.3 }[b];
  if (gb.status === 'lover') {
    S.gossipLog.push(S.day + ': ' + how);
    if (e.type === 'lover' || S.g[A].status === 'lover') {
      S.exposed = true;
      if (b === 'tuyet') { addObs(50); gain(b, -10, 'normal', true); }
      else breakUp(b, 'cheat', A);
      gb.reacts.push({ A, type: e.type, hurt: true });
    } else {
      gain(b, -Math.round(base * mult * 2), 'normal', true);
      if (b === 'tuyet') addObs(base * 4);
      gb.reacts.push({ A, type: e.type, hurt: false });
    }
    return;
  }
  if (gb.status === 'broken') return;
  // tin đồn: nghe kể thì báo vào sáng hôm sau, tận mắt thấy thì báo ngay
  if (gb.met && tb >= 10) { if (saw) toast('👀 ' + how, 4000); else S.news.push('🗣 Tin đồn: ' + how); }
  if (tb >= 30) S.gossipLog.push(S.day + ': ' + how);
  // Táo Ngọt chưa là gì của bạn: chỉ ghen khi tận mắt thấy, và không ghen nếu bạn đã tự kể trước
  if (b === 'tuyet' && tb >= 30 && !(gb.toldLover || []).includes(A)) {
    if (tuyetPhase() === 'bound') addObs(base * 3);
    else if (saw) addObs(base);
  }
  // chưa yêu: có ghen hay không tùy tính cách, độ thân và loại chuyện
  const J = JEALOUSY[b];
  const cares = gb.status === 'none' && tb >= J.min && (e.type !== 'gift' || J.gift) && Math.random() < J.chance;
  if (cares) {
    gain(b, -Math.round(base * mult), 'normal', true);
    gb.reacts.push({ A, type: e.type, saw });
    if (b === 'ha' && tb >= 75 && ['date', 'lover', 'festival'].includes(e.type)) gb.jealousConfess = A;
  } else if (relOf(A, b) >= 0.6 && Math.random() < 0.5) {
    gain(A, 2, 'normal', true); // bạn thân khen bạn với cô ấy
  }
}
function nightGossip() {
  for (const e of S.events) {
    if (S.day - e.day > 6) continue;
    for (const k of e.knownBy.slice()) for (const b of GIRL_IDS) {
      if (e.knownBy.includes(b)) continue;
      const p = relOf(k, b) * GIRLS[k].talkative * EV_W[e.type] * 0.45 * Math.pow(0.75, S.day - e.day); // chuyện càng cũ càng ít người nhắc
      if (Math.random() < p) learn(b, e, k, false);
    }
  }
}

// ---------- vị trí các cô gái ----------
function girlWhere(id) {
  const g = S.g[id];
  if (g.hiddenUntil > S.day) return null;
  if (festivalOf(S.day) && S.time >= 18 * 60 && S.time < 23 * 60) return { pos: FESTIVAL_POS[id], loc: 'festival' };
  const wd = weekday();
  for (const e of SCHEDULE[id]) {
    if (S.time >= e.f && S.time < e.t && (!e.days || e.days.includes(wd))) { if (wet() && e.p === 'doihoa') return null; return { pos: GIRL_POS[id][e.p], loc: e.p }; }
  }
  return null;
}
function girlPx(id) { const w = girlWhere(id); return w ? { x: w.pos[0] * T + 16, y: w.pos[1] * T + 26, w } : null; }

// ================== GIAO DIỆN (DOM) ==================
const UI = { sceneOn: false, place: 'lang', tod: 'day', girl: null, expr: 'normal', fade: 0, parts: [], speaking: null };
function busy(on) { busyDepth += on ? 1 : -1; if (busyDepth < 0) busyDepth = 0; }
function sceneOn(place, girl, expr = 'normal', tod) {
  UI.sceneOn = true; UI.place = place; UI.girl = girl; UI.girl2 = null; UI.expr2 = 'normal'; UI.expr = expr; UI.tod = tod || todOf(S.time); UI.fade = 0; UI.parts = [];
  $('scene').style.display = 'block'; $('wrap').classList.add('cut');
  AUDIO.setTheme(girl && S.g[girl] && S.g[girl].status === 'lover' ? 'love' : (UI.tod === 'night' ? 'night' : 'day'));
}
function sceneOff() { UI.sceneOn = false; UI.girl = null; UI.cg = null; $('scene').style.display = 'none'; $('wrap').classList.remove('cut'); AUDIO.setTheme(todOf(S.time) === 'night' ? 'night' : 'day'); }
function setExpr(e) { UI.expr = e; }
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
// Cutscene: { fx: 'dance'|'love'|'confess'|'keepsake'|'birthday', girl, item, title, lines, X, place, tod, expr, theme }
async function cutscene(o) {
  const prev = { on: UI.sceneOn, place: UI.place, girl: UI.girl, expr: UI.expr, tod: UI.tod, girl2: UI.girl2 };
  if (!UI.sceneOn) sceneOn(o.place || 'lang', o.fx === 'dance' ? null : o.girl, o.expr || 'blush', o.tod);
  else { if (o.place) UI.place = o.place; if (o.tod) UI.tod = o.tod; UI.girl = o.fx === 'dance' ? null : o.girl; UI.girl2 = null; UI.expr = o.expr || 'blush'; }
  UI.fx = { kind: o.fx, t0: tNow, season: season(), girl: o.girl, item: o.item, title: o.title };
  AUDIO.setTheme(o.theme || (o.fx === 'dance' ? 'waltz' : 'love'));
  AUDIO.sfx(o.fx === 'birthday' ? 'chime' : 'magic');
  busy(true);
  await sleep(1300);
  busy(false);
  if (o.lines) await sayLines(o.lines, o.X);
  UI.fx = null;
  if (!prev.on) sceneOff();
  else { UI.place = prev.place; UI.girl = prev.girl; UI.expr = prev.expr; UI.tod = prev.tod; UI.girl2 = prev.girl2; AUDIO.setTheme('love'); }
}

let advanceFn = null;
function say(who, text, expr) {
  if (who === 'kieu' && S && kieuDisguised() && /vương miện/i.test(text)) text = pick(KIEU_DISGUISE.swap);
  return new Promise(res => {
    busy(true);
    const box = $('dlg'), nm = $('dlgName'), tx = $('dlgText');
    box.style.display = 'block'; box.classList.toggle('narr', who === 'n'); box.classList.toggle('rm', UI.sceneOn && UI.place === 'remarket');
    if (GIRLS[who] || NPCS[who]) { nm.textContent = (GIRLS[who] || NPCS[who]).name; nm.style.display = 'block'; if (expr) { if (who === UI.girl2) UI.expr2 = expr; else UI.expr = expr; } UI.speaking = who; }
    else if (who === 'p') { nm.textContent = S.name; nm.style.display = 'block'; UI.speaking = 'p'; }
    else if (who === 'n') { nm.style.display = 'none'; UI.speaking = null; }
    else { nm.textContent = who; nm.style.display = 'block'; UI.speaking = null; }
    const full = fmt(text, UI.curX);
    let i = 0, done = false;
    tx.textContent = '';
    const iv = setInterval(() => {
      i += 2; tx.textContent = full.slice(0, i);
      if (i % 6 === 0 && who !== 'n') AUDIO.sfx('blip');
      if (i >= full.length) { clearInterval(iv); done = true; $('dlgNext').style.visibility = 'visible'; }
    }, 22);
    $('dlgNext').style.visibility = 'hidden';
    advanceFn = () => {
      if (!done) { clearInterval(iv); tx.textContent = full; done = true; $('dlgNext').style.visibility = 'visible'; return; }
      advanceFn = null; box.style.display = 'none'; busy(false); res();
    };
  });
}
async function sayLines(lines, X) {
  const prev = UI.curX; UI.curX = X;
  for (const [w, e, t] of lines) await say(w, t, e || undefined);
  UI.curX = prev;
}
let chooseFn = null;
let tabNav = null; // hàm đổi tab/trang bằng mũi tên trái phải
const CHOICE_PER_PAGE = 6;
let lastChoosePage = 0;
function choose(options, prompt, cancelable = true, startPage = 0) {
  return new Promise(res => {
    busy(true);
    const box = $('choices'); box.style.display = 'flex';
    box.classList.toggle('withscene', UI.sceneOn);
    box.classList.toggle('rm', UI.sceneOn && UI.place === 'remarket');
    // lựa chọn thoát (Thôi / Xong / Tạm biệt) luôn hiện ở mọi trang
    const last = options[options.length - 1];
    const pinned = options.length > CHOICE_PER_PAGE && last && /^(Thôi|Xong|Tạm biệt|Chỉ đứng xem)/.test(last.label) ? last : null;
    const body = pinned ? options.slice(0, -1) : options;
    let per = pinned ? CHOICE_PER_PAGE - 1 : CHOICE_PER_PAGE;
    let pages = Math.max(1, Math.ceil(body.length / per));
    let page = Math.min(startPage, pages - 1), shown = [];
    const finish = (v) => { lastChoosePage = page; chooseFn = null; tabNav = null; box.style.display = 'none'; box.innerHTML = ''; busy(false); AUDIO.sfx('select'); res(v); };
    const valOf = (o) => o.value !== undefined ? o.value : options.indexOf(o);
    const draw = () => {
      box.innerHTML = '';
      if (prompt) { const p = document.createElement('div'); p.className = 'cprompt'; p.textContent = fmt(prompt, UI.curX); box.appendChild(p); }
      shown = body.slice(page * per, page * per + per);
      if (pinned) shown.push(pinned);
      shown.forEach((o, k) => {
        const b = document.createElement('button');
        b.className = 'choice' + (o.disabled ? ' dis' : '');
        b.innerHTML = `<span class="ck">${k + 1}</span><span class="cl">${fmt(o.label, UI.curX)}</span>${o.note ? `<span class="cn">${fmt(o.note, UI.curX)}</span>` : ''}`;
        if (!o.disabled) b.onclick = () => finish(valOf(o));
        box.appendChild(b);
      });
      if (pages > 1) {
        const nav = document.createElement('div'); nav.className = 'cnav';
        nav.innerHTML = `<button class="tarrow">◀</button><span>Trang ${page + 1}/${pages}</span><button class="tarrow">▶</button>`;
        const [l, r] = nav.querySelectorAll('button');
        l.onclick = () => tabNav(-1); r.onclick = () => tabNav(1);
        box.appendChild(nav);
      }
    };
    const nav = (d) => { if (pages < 2) return; page = (page + d + pages) % pages; AUDIO.sfx('page'); draw(); };
    draw();
    // tự giảm số lựa chọn mỗi trang cho vừa khung, không cần thanh cuộn
    while (box.scrollHeight > box.clientHeight + 1 && per > 2) {
      per--; pages = Math.max(1, Math.ceil(body.length / per)); page = Math.min(page, pages - 1); draw();
    }
    tabNav = pages > 1 ? nav : null;
    chooseFn = (key) => {
      const n = parseInt(key, 10);
      if (n >= 1 && n <= shown.length && !shown[n - 1].disabled) finish(valOf(shown[n - 1]));
      if (key === 'Escape' && cancelable) finish(null);
    };
  });
}
function toast(msg, ms = 2600) {
  const t = $('toast'); const d = document.createElement('div'); d.className = 'tmsg'; d.textContent = msg; t.appendChild(d);
  setTimeout(() => d.classList.add('out'), ms); setTimeout(() => d.remove(), ms + 600);
}
function heartPop(d) {
  const t = $('toast'); const el = document.createElement('div'); el.className = 'heartpop ' + (d > 0 ? 'up' : 'dn');
  el.textContent = (d > 0 ? '♥ +' : '♡ ') + d; t.appendChild(el); setTimeout(() => el.remove(), 1800);
}
function panel(html, cls = '') {
  const p = $('panel'); p.className = 'panel ' + cls; p.innerHTML = html; p.style.display = 'block'; return p;
}
function closePanel() { $('panel').style.display = 'none'; $('panel').innerHTML = ''; }
function waitPanelClose(p) {
  busy(true);
  return new Promise(res => { const done = () => { closePanel(); busy(false); panelClose = null; res(); }; panelClose = done; p.querySelectorAll('[data-close]').forEach(b => b.onclick = done); });
}
let panelClose = null;
// Bảng nhiều tab: pages = [{ tab, html, after(panelEl) }]. Mũi tên ◀ ▶ (hoặc phím ← →) để đổi tab.
// Trả về { close: true } hoặc { action, data, index } khi bấm vào phần tử có data-act.
function tabbedPanel(pages, { title = '', cls = 'pagepanel wide', start = 0, footer = '<button data-close>Đóng</button>' } = {}) {
  busy(true);
  return new Promise(res => {
    let i = Math.max(0, Math.min(pages.length - 1, start));
    const p = panel('', cls + ' tabbed');
    const groups = [];
    pages.forEach((pg, k) => { const g = groups[groups.length - 1]; if (g && g.name === pg.tab) g.idx.push(k); else groups.push({ name: pg.tab, idx: [k] }); });
    const done = (r) => { tabNav = null; panelClose = null; closePanel(); busy(false); res(r); };
    const draw = () => {
      const multi = pages.length > 1;
      const strip = groups.length > 1 ? `<div class="jtabs">${groups.map(g => { const on = g.idx.includes(i); return `<button class="${on ? 'on' : ''}" data-goto="${g.idx[0]}">${g.name}${g.idx.length > 1 && on ? ` <small>${g.idx.indexOf(i) + 1}/${g.idx.length}</small>` : ''}</button>`; }).join('')}</div>` : (multi ? `<div class="tabsub">${pages[i].tab} · ${i + 1}/${pages.length}</div>` : '');
      p.innerHTML = `${title ? `<h2>${title}</h2>` : ''}${strip}
        <div class="tabarea">${multi ? '<button class="tarrow side l" aria-label="Tab trước">◀</button>' : ''}<div class="tabbody">${pages[i].html}</div>${multi ? '<button class="tarrow side r" aria-label="Tab sau">▶</button>' : ''}</div>
        <div class="pbtns">${typeof footer === 'function' ? footer(i) : footer}</div>`;
      p.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => { i = +b.dataset.goto; AUDIO.sfx('page'); draw(); });
      const l = p.querySelector('.tarrow.l'), r = p.querySelector('.tarrow.r');
      if (l) l.onclick = () => tabNav(-1); if (r) r.onclick = () => tabNav(1);
      p.querySelectorAll('[data-close]').forEach(b => b.onclick = () => done({ close: true }));
      p.querySelectorAll('[data-act]').forEach(b => b.onclick = () => done({ action: b.dataset.act, data: b.dataset.v, index: i }));
      if (pages[i].after) pages[i].after(p);
    };
    tabNav = pages.length > 1 ? (d) => { i = (i + d + pages.length) % pages.length; AUDIO.sfx('page'); draw(); } : null;
    panelClose = () => done({ close: true });
    draw();
  });
}
function chunk(arr, n) { const out = []; for (let k = 0; k < arr.length; k += n) out.push(arr.slice(k, k + n)); return out.length ? out : [[]]; }

// Vẽ khung cảnh hội thoại
function renderScene(dt) {
  const sc = $('scene'), c = sc.getContext('2d');
  UI.fade = Math.min(1, UI.fade + dt * 3);
  c.globalAlpha = 1;
  const fx = UI.fx, ft = fx ? tNow - fx.t0 : 0, dance = fx && fx.kind === 'dance';
  const cg = (fx && IMG[{ dance: `cg_dance_${fx.season}`, love: `cg_event_${fx.girl}`, confess: `cg_confess_${fx.girl}`, keepsake: `cg_keepsake_${fx.girl}`, birthday: `cg_birthday_${fx.girl}` }[fx.kind]]) || UI.cg;
  if (cg) drawCover(c, cg, VW, VH, fx ? ft : tNow - (UI.cgT0 || 0), true);
  else if (dance) drawDanceScene(c, VW, VH, ft, fx.season, GIRLS[fx.girl].art);
  else c.drawImage(makeScene(UI.place, UI.tod), 0, 0);
  if (fx && !dance && !cg) drawFXBack(c, VW, VH, fx, ft);
  // hạt bay
  if (!dance && UI.parts.length < 40 && Math.random() < 0.5) {
    const sea = season();
    const kind = sea === 'winter' ? 'snow' : sea === 'autumn' ? 'leaf' : UI.tod === 'night' ? 'fly' : sea === 'summer' ? (UI.place === 'dong' ? 'fluff' : 'fly') : 'petal';
    UI.parts.push({ x: rnd(-50, VW), y: kind === 'fly' ? rnd(200, 600) : -20, vx: rnd(10, 40), vy: kind === 'fly' ? rnd(-10, 10) : rnd(20, 50), r: rnd(0, 6), k: kind, ph: rnd(0, 6) });
  }
  for (const p of UI.parts) {
    p.x += p.vx * dt + Math.sin(tNow * 2 + p.ph) * 0.4; p.y += p.vy * dt; p.r += dt;
    if (p.k === 'fly') { const a = 0.5 + Math.sin(tNow * 3 + p.ph) * 0.5; const gg = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, 10); gg.addColorStop(0, `rgba(255,240,150,${a})`); gg.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = gg; blob(c, p.x, p.y, 10); }
    else if (p.k === 'leaf') { c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = ['#c8642e', '#e08a3a', '#b9a052', '#b8402e'][Math.floor(p.ph) % 4]; ell(c, 0, 0, 7, 3.5); c.restore(); }
    else if (p.k === 'snow') { c.fillStyle = 'rgba(255,255,255,0.9)'; blob(c, p.x, p.y, 1.5 + (p.ph % 2)); }
    else if (p.k === 'fluff') { c.fillStyle = 'rgba(255,250,230,0.8)'; blob(c, p.x, p.y, 2.5); }
    else { c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = 'rgba(240,170,185,0.85)'; ell(c, 0, 0, 6, 3.5); c.restore(); }
  }
  UI.parts = UI.parts.filter(p => p.y < VH + 30 && p.x < VW + 60 && p.y > -40);
  // chân dung
  const drawPor = (id, expr, cx, flip) => {
    const pc = makePortrait(id, expr);
    const bob = Math.sin(tNow * 1.6 + (flip ? 1.3 : 0)) * 3;
    const dim = UI.girl2 && UI.speaking && UI.speaking !== id && UI.speaking !== 'p';
    c.save(); c.globalAlpha = UI.fade;
    if (dim) c.filter = 'brightness(0.72) saturate(0.85)';
    c.fillStyle = 'rgba(60,40,20,0.25)'; ell(c, cx, VH - 10, 150, 20);
    c.translate(cx, 0); if (flip) c.scale(-1, 1);
    c.drawImage(pc, -pc.width / 2 + (1 - UI.fade) * -40, VH - pc.height + 50 + bob);
    c.restore();
  };
  if (!dance && !cg) {
    if (UI.girl && UI.girl2) { drawPor(UI.girl, UI.expr, 250, false); drawPor(UI.girl2, UI.expr2, 700, true); }
    else if (UI.girl) drawPor(UI.girl, UI.expr, 290, false);
  }
  if (fx && !dance && !cg) drawFXFront(c, VW, VH, fx, ft);
  if (fx && cg) sparkleField(c, VW, VH, ft, 45);
  if (dance && Math.floor(ft / 2.2) !== fx.lastBoom && fx.season !== 'autumn') { fx.lastBoom = Math.floor(ft / 2.2); AUDIO.sfx('firework'); }
  if (fx) {
    vintageWash(c, VW, VH, 0.35, false);
    // khung điện ảnh và tiêu đề mạ vàng
    const lb = Math.min(1, ft * 2) * 46;
    c.fillStyle = '#0b0608'; c.fillRect(0, 0, VW, lb); c.fillRect(0, VH - lb, VW, lb);
    if (fx.title && ft < 4.5) {
      const a = Math.min(1, ft * 1.5) * Math.min(1, (4.5 - ft) * 1.2);
      c.save(); c.globalAlpha = a; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = 'italic 40px "Palatino Linotype", "Book Antiqua", Georgia, serif';
      const gg = c.createLinearGradient(0, 90, 0, 140); gg.addColorStop(0, '#fff6d0'); gg.addColorStop(0.5, '#f0cf7a'); gg.addColorStop(1, '#b0802c');
      c.shadowColor = 'rgba(40,20,0,0.9)'; c.shadowBlur = 10; c.fillStyle = gg; c.fillText('❦ ' + fx.title + ' ❦', VW / 2, 115);
      c.restore();
    }
    return;
  }
  // mưa
  if (S && S.weather === 'rain' && !['home', 'inn', 'remarket'].includes(UI.place) && !UI.place.startsWith('home_')) drawRain(c, 0.8);
  if (S && S.weather === 'snow' && !['home', 'inn', 'remarket'].includes(UI.place) && !UI.place.startsWith('home_')) drawSnow(c, 1);
  vintageWash(c, VW, VH, UI.place === 'remarket' ? 0.4 : 1, UI.tod === 'night' && UI.place !== 'remarket');
}

// ================== BẢN ĐỒ ==================
function canWalk(px, py) {
  const pts = [[px - 9, py - 6], [px + 9, py - 6], [px - 9, py + 4], [px + 9, py + 4]];
  for (const [x, y] of pts) if (isSolidTile(Math.floor(x / T), Math.floor(y / T))) return false;
  return true;
}
function update(dt) {
  syncSeason();
  if (busyDepth > 0 || mode !== 'play') { moving = false; return; }
  let dx = 0, dy = 0;
  if (keys.ArrowLeft || keys.KeyA) dx -= 1;
  if (keys.ArrowRight || keys.KeyD) dx += 1;
  if (keys.ArrowUp || keys.KeyW) dy -= 1;
  if (keys.ArrowDown || keys.KeyS) dy += 1;
  moving = !!(dx || dy);
  if (moving) {
    const l = Math.hypot(dx, dy); dx /= l; dy /= l;
    const sp = SPEED * (keys.ShiftLeft || keys.ShiftRight ? 1.5 : 1) * dt;
    if (canWalk(S.px + dx * sp, S.py)) S.px += dx * sp;
    if (canWalk(S.px, S.py + dy * sp)) S.py += dy * sp;
    S.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
  }
  S.time += dt * TIME_SPEED;
  const reg = regionAt(Math.floor(S.px / T), Math.floor(S.py / T));
  if (reg !== lastRegion) { lastRegion = reg; regionName = REGION_NAMES[reg]; regionToast = 3; }
  regionToast = Math.max(0, regionToast - dt);
  AUDIO.setTheme(todOf(S.time) === 'night' ? 'night' : 'day');
  if (S.time >= 24 * 60) { endDay(true); }
}
function nearest() {
  let best = null, bd = 50;
  for (const id of GIRL_IDS) { const p = girlPx(id); if (!p) continue; const d = Math.hypot(p.x - S.px, p.y - S.py); if (d < bd) { bd = d; best = { kind: 'girl', id }; } }
  if (best) return best;
  if (xHere()) { const d = Math.hypot(X_POS[0] * T + 16 - S.px, X_POS[1] * T + 26 - S.py); if (d < 50) return { kind: 'npc', id: 'x' }; }
  { const c = catNow(); if (c && Math.hypot(c.pos[0] * T + 16 - S.px, c.pos[1] * T + 26 - S.py) < 44) return { kind: 'cat' }; }
  for (const pk of S.pickups) { const d = Math.hypot(pk.x * T + 16 + pk.ox - S.px, pk.y * T + 24 + pk.oy - S.py); if (d < 34) return { kind: 'pick', pk }; }
  bd = 42;
  for (const sp of SPOTS) {
    if (sp.id === 'merchant' && !MERCHANT_DAYS.includes(S.day)) continue;
    if (sp.id === 'festival' && !festivalOf(S.day)) continue;
    if (sp.id === 'gate' && S.gatePass) continue;
    const d = Math.hypot(sp.tx * T + 16 - S.px, sp.ty * T + 16 - S.py);
    if (d < bd) { bd = d; best = { kind: 'spot', sp }; }
  }
  return best;
}
function pickUp(pk) {
  S.pickups = S.pickups.filter(p => p !== pk);
  addItem(pk.item); S.time += 5; AUDIO.sfx('select');
  toast(`Nhặt được ${itemIcon(pk.item)} ${ITEMS[pk.item].name}`);
}
async function interact() {
  if (busyDepth > 0 || mode !== 'play') return;
  const n = nearest(); if (!n) return;
  if (n.kind === 'girl') await meetGirl(n.id); else if (n.kind === 'npc') await meetX(); else if (n.kind === 'cat') await meetCat(); else if (n.kind === 'pick') pickUp(n.pk); else await spotMenu(n.sp);
}

// ---------- vẽ bản đồ ----------
let smoke = [];
function nightAlpha() {
  const m = S.time;
  if (m < 6.5 * 60) return 0.35 - (m - 360) / 30 * 0.35 * 0.8;
  if (m < 17 * 60) return 0;
  if (m < 19 * 60) return (m - 1020) / 120 * 0.3;
  if (m < 20 * 60) return 0.3 + (m - 1140) / 60 * 0.3;
  return 0.6;
}
function render(dt) {
  camX = clamp(S.px - VW / 2, 0, MW * T - VW); camY = clamp(S.py - VH / 2, 0, MH * T - VH);
  const cx = Math.round(camX), cy = Math.round(camY);
  ctx.drawImage(BASE_CV, cx, cy, VW, VH, 0, 0, VW, VH);
  ctx.save(); ctx.translate(-cx, -cy);
  // lấp lánh mặt nước
  for (let i = 0; i < 14; i++) {
    const x = 42 * T + ((i * 137 + Math.floor(tNow * 0.5 + i) * 53) % (20 * T)), y = 53 * T + ((i * 71 + Math.floor(tNow * 0.5 + i) * 29) % (12 * T));
    if (MAP[Math.floor(y / T)] && MAP[Math.floor(y / T)][Math.floor(x / T)] === TL.WATER) { const a = Math.sin(tNow * 2 + i) * 0.5 + 0.5; ctx.strokeStyle = `rgba(255,255,255,${a * 0.8})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y); ctx.stroke(); }
  }
  const night = nightAlpha() > 0.2;
  const inRM = regionAt(Math.floor(S.px / T), Math.floor(S.py / T)) === 'remarket';
  const lights = [];
  // danh sách vật thể theo chiều sâu
  const list = [];
  const inView = (x, y, m = 140) => x > cx - m && x < cx + VW + m && y > cy - m && y < cy + VH + m * 2;
  for (const s of STATICS) {
    const x = s.x * T + 16, y = s.y * T + 32;
    if (!inView(x, y)) continue;
    if (s.kind === 'tree') list.push({ y: y - 4, draw: () => { const tr = makeTree(s.tk, Math.round(s.s * 10) / 10); ctx.drawImage(tr.cv, x - tr.ax, y - 4 - tr.ay); } });
    else list.push({ y: s.kind === 'wall' ? y - 6 : y, draw: () => drawStatic(ctx, s, tNow, night, lights) });
  }
  if (festivalOf(S.day)) list.push({ y: 37 * T + 32, draw: () => drawStatic(ctx, { kind: 'maypole', x: 51, y: 37 }, tNow, night, lights) });
  for (const b of BUILDINGS) {
    const o = makeBuilding(b);
    if (o.x > cx + VW || o.x + o.cv.width < cx || o.y > cy + VH || o.y + o.cv.height < cy) continue;
    list.push({ y: o.footY, draw: () => {
      if (b.kind === 'mstall' && !MERCHANT_DAYS.includes(S.day)) { ctx.globalAlpha = 0.6; ctx.drawImage(o.cv, o.x, o.y); ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(140,110,80,0.85)'; ctx.beginPath(); ctx.roundRect(b.x * T, b.y * T - 4, b.w * T, b.h * T, 8); ctx.fill(); return; }
      ctx.drawImage(o.cv, o.x, o.y);
      if (b.kind === 'windmill' && b.hub) { ctx.save(); ctx.translate(b.hub.x, b.hub.y); ctx.rotate(tNow * 0.8); for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.fillStyle = '#8a5a3a'; ctx.fillRect(-2, 0, 4, 62); ctx.fillStyle = 'rgba(250,240,220,0.95)'; ctx.fillRect(3, 14, 14, 46); ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 1; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(3, 18 + k * 11); ctx.lineTo(17, 18 + k * 11); ctx.stroke(); } } ctx.restore(); ctx.fillStyle = '#6b4a33'; blob(ctx, b.hub.x, b.hub.y, 5); }
      if (b.wins) for (const w of b.wins) if (night || (w.neon && inRM)) lights.push(w);
    } });
  }
  for (const id of GIRL_IDS) {
    const p = girlPx(id); if (!p || !inView(p.x, p.y)) continue;
    list.push({ y: p.y, draw: () => { drawChibi(ctx, p.x, p.y, GIRLS[id].art, 'down', tNow + id.length, false, false); nameTag(id, p.x, p.y - 62); } });
  }
  for (const pk of S.pickups) { const py = pk.y * T + 24 + pk.oy; if (inView(pk.x * T + 16, py)) list.push({ y: py - 2, draw: () => drawPickup(ctx, pk, tNow) }); }
  if (xHere() && inView(X_POS[0] * T + 16, X_POS[1] * T + 26)) { const xx = X_POS[0] * T + 16, xy = X_POS[1] * T + 26; list.push({ y: xy, draw: () => { drawChibi(ctx, xx, xy, NPCS.x.art, 'down', tNow * 0.7, false, false); npcTag('Phù thủy X', xx, xy - 62); } }); }
  { const c = catNow(); if (c) { const cx = c.pos[0] * T + 16, cy = c.pos[1] * T + 26; if (inView(cx, cy)) list.push({ y: cy, draw: () => { drawCat(ctx, cx, cy, tNow); catTag(cx, cy - 34); } }); } }
  list.push({ y: S.py + 2, draw: () => drawChibi(ctx, S.px, S.py + 2, PLAYER_ART, S.dir, tNow, moving, true) });
  list.sort((a, b) => a.y - b.y);
  for (const o of list) o.draw();
  // khói ống khói
  if (Math.random() < 0.15) for (const b of BUILDINGS) if (['home', 'bakery', 'inn'].includes(b.kind)) { const o = makeBuilding(b); smoke.push({ x: o.x + 12 + b.w * T - 27, y: o.y + 2, life: 0 }); }
  for (const s of smoke) { s.life += dt; s.y -= 14 * dt; s.x += Math.sin(s.life * 2) * 0.3 + 6 * dt; ctx.fillStyle = `rgba(245,240,235,${0.45 * (1 - s.life / 3)})`; blob(ctx, s.x, s.y, 4 + s.life * 4); }
  smoke = smoke.filter(s => s.life < 3);
  // gợi ý tương tác
  const n = nearest();
  ctx.restore();
  // bóng đêm + ánh đèn
  const na = Math.max(nightAlpha(), inRM ? 0.22 : 0);
  if (na > 0) {
    dctx.globalCompositeOperation = 'source-over'; dctx.clearRect(0, 0, VW, VH);
    dctx.fillStyle = inRM ? `rgba(16,8,36,${na})` : S.time < 7 * 60 ? `rgba(70,50,90,${na})` : S.time < 19 * 60 ? `rgba(110,60,80,${na})` : `rgba(18,20,60,${na})`; dctx.fillRect(0, 0, VW, VH);
    dctx.globalCompositeOperation = 'destination-out';
    const hole = (x, y, r, a) => { const g = dctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); dctx.fillStyle = g; dctx.fillRect(x - r, y - r, r * 2, r * 2); };
    hole(S.px - cx, S.py - cy - 16, 150, 0.85);
    for (const l of lights) hole(l.x - cx, l.y - cy, (l.r || 20) * (l.neon ? 1.8 : 3), 0.9);
    ctx.drawImage(DARK, 0, 0);
    // ánh vàng ấm của đèn
    ctx.globalCompositeOperation = 'lighter';
    for (const l of lights) { const x = l.x - cx, y = l.y - cy; if (x < -100 || x > VW + 100 || y < -100 || y > VH + 100) continue; const r2 = l.neon ? Math.min(56, (l.r || 20) * 1.3) : Math.min(90, (l.r || 20) * 2); const g = ctx.createRadialGradient(x, y, 0, x, y, r2); const lc = l.neon || '255,190,90'; g.addColorStop(0, `rgba(${lc},${l.neon ? 0.2 : 0.32})`); g.addColorStop(1, `rgba(${lc},0)`); ctx.fillStyle = g; ctx.fillRect(x - r2, y - r2, r2 * 2, r2 * 2); }
    // đom đóm
    if (nightAlpha() > 0.2) for (let i = 0; i < 18; i++) { const x = (i * 211 + Math.sin(tNow * 0.3 + i) * 80) % VW, y = (i * 97 + Math.cos(tNow * 0.4 + i * 2) * 60 + 300) % VH; const a = (Math.sin(tNow * 3 + i) + 1) / 2 * na; const g = ctx.createRadialGradient(x, y, 0, x, y, 8); g.addColorStop(0, `rgba(255,240,140,${a})`); g.addColorStop(1, 'rgba(255,240,140,0)'); ctx.fillStyle = g; ctx.fillRect(x - 8, y - 8, 16, 16); }
    ctx.globalCompositeOperation = 'source-over';
  }
  // cánh hoa bay
  const sea = season(), pmax = sea === 'winter' ? 40 : sea === 'summer' ? 4 : 16;
  if (PETALS.length < pmax && Math.random() < (sea === 'winter' ? 0.25 : 0.06)) PETALS.push({ x: rnd(0, VW), y: -10, vx: rnd(8, 25), vy: rnd(15, 30) * (sea === 'winter' ? 1.3 : 1), r: rnd(0, 6), c: Math.floor(rnd(0, 4)) });
  for (const p of PETALS) {
    p.x += p.vx * dt + (sea === 'winter' ? Math.sin(tNow + p.r) * 0.3 : 0); p.y += p.vy * dt; p.r += dt;
    if (sea === 'winter') { ctx.fillStyle = 'rgba(255,255,255,0.9)'; blob(ctx, p.x, p.y, 1.6 + (p.c % 2)); continue; }
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
    ctx.fillStyle = sea === 'autumn' ? ['#c8642e', '#e08a3a', '#b8402e', '#e6b04a'][p.c] : sea === 'summer' ? 'rgba(255,255,240,0.8)' : 'rgba(240,180,190,0.8)';
    ell(ctx, 0, 0, sea === 'autumn' ? 6 : 5, sea === 'autumn' ? 3.2 : 2.8); ctx.restore();
  }
  for (let i = PETALS.length - 1; i >= 0; i--) if (PETALS[i].y > VH + 10) PETALS.splice(i, 1);
  if (S.weather === 'rain' && !inRM) { ctx.fillStyle = 'rgba(70,90,120,0.18)'; ctx.fillRect(0, 0, VW, VH); drawRain(ctx, 1); }
  if (S.weather === 'snow' && !inRM) { ctx.fillStyle = 'rgba(200,210,230,0.15)'; ctx.fillRect(0, 0, VW, VH); drawSnow(ctx, 1); }
  vintageWash(ctx, VW, VH, inRM ? 0.45 : 0.85, na > 0.4 && !inRM);
  drawHUD(n);
}
function drawRain(c, k) {
  c.save(); c.strokeStyle = 'rgba(210,225,245,0.55)'; c.lineWidth = 1.2;
  for (let i = 0; i < 110 * k; i++) {
    const x = (i * 97.3 + tNow * 260 * (0.8 + (i % 5) * 0.08)) % (VW + 100) - 50, y = (i * 53.1 + tNow * 620 * (0.9 + (i % 7) * 0.05)) % (VH + 40) - 20;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4, y + 14); c.stroke();
  }
  c.restore();
}
function drawSnow(c, k) {
  c.save(); c.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 140 * k; i++) {
    const x = (i * 97.3 + tNow * 30 * (0.6 + (i % 5) * 0.1) + Math.sin(tNow + i) * 14) % (VW + 40) - 20, y = (i * 53.1 + tNow * 70 * (0.7 + (i % 7) * 0.06)) % (VH + 20) - 10;
    c.beginPath(); c.arc(x, y, 1.2 + (i % 3) * 0.7, 0, PI2); c.fill();
  }
  c.restore();
}
function nameTag(id, x, y) {
  const g = S.g[id], G = GIRLS[id];
  const label = g.met ? G.name : '???';
  ctx.font = 'bold 13px "Palatino Linotype", "Book Antiqua", Georgia, serif';
  const w = ctx.measureText(label).width + 30;
  ctx.fillStyle = 'rgba(250,240,215,0.92)'; ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - 10, w, 20, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4a3222'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, x + 7, y + 1);
  const st = g.status; ctx.fillStyle = st === 'lover' ? '#c8324a' : st === 'bestfriend' ? '#3f8f8a' : st === 'broken' ? '#777' : '#d98aa0';
  ctx.font = '13px serif'; ctx.fillText(st === 'broken' ? '♡' : '♥', x - w / 2 + 11, y + 1);
  if (g.reacts.length || (g.status === 'none' && total(id) >= 80)) { ctx.fillStyle = '#c8324a'; ctx.font = 'bold 15px serif'; ctx.fillText(g.reacts.length ? '!' : '♥', x, y - 18 + Math.sin(tNow * 4) * 2); }
}
function plaque(x, y, w, h) {
  ctx.fillStyle = 'rgba(246,234,206,0.94)'; ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(176,138,60,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(x + 4, y + 4, w - 8, h - 8, 7); ctx.stroke();
}
function drawHUD(n) {
  const F = '"Palatino Linotype", "Book Antiqua", Georgia, serif';
  plaque(10, 10, 290, 84);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#5a3a22'; ctx.font = `bold 17px ${F}`; ctx.fillText(`Ngày ${S.day}/${DAYS_TOTAL} · ${WEEKDAYS[weekday()]} · ${seasonOfDay(S.day).name}`, 24, 36);
  const tod = todOf(S.time);
  ctx.font = `15px ${F}`; ctx.fillText(`${S.weather === 'rain' ? '☂' : S.weather === 'snow' ? '❄' : tod === 'night' ? '☾' : '☀'}  ${hhmm(S.time)}`, 24, 60);
  ctx.fillText(`✦ ${S.money} xu`, 120, 60);
  ctx.fillStyle = '#d9c9a5'; ctx.beginPath(); ctx.roundRect(24, 70, 160, 10, 5); ctx.fill();
  ctx.fillStyle = S.energy > 30 ? '#7a9a5a' : '#c0503c'; ctx.beginPath(); ctx.roundRect(24, 70, 160 * S.energy / 100, 10, 5); ctx.fill();
  ctx.fillStyle = '#5a3a22'; ctx.font = `12px ${F}`; ctx.fillText(`Thể lực ${Math.round(S.energy)}`, 190, 80);
  plaque(VW - 240, 10, 230, 58);
  ctx.font = `14px ${F}`; ctx.fillStyle = '#5a3a22'; ctx.textAlign = 'center';
  ctx.fillText(`Duyên ${S.stats.duyen} · Trí ${S.stats.tri} · Sức ${S.stats.suc}`, VW - 125, 34);
  ctx.font = `12px ${F}`; ctx.fillStyle = 'rgba(90,58,34,0.8)';
  ctx.fillText('[J] Sổ tay · [M] Bản đồ · [N] Nhạc', VW - 125, 55);
  if (n) {
    const lbl = n.kind === 'girl' ? (S.g[n.id].met ? `Gặp ${GIRLS[n.id].name}` : 'Bắt chuyện với cô gái lạ') : n.kind === 'npc' ? 'Nói chuyện với Phù thủy X' : n.kind === 'cat' ? (catState().met ? 'Chơi với Mèo Mun' : 'Lại gần con mèo đen') : n.kind === 'pick' ? `Nhặt ${ITEMS[n.pk.item].name}` : n.sp.id === 'festival' ? festivalOf(S.day) : n.sp.label;
    const txt = `[E]  ${lbl}`;
    ctx.font = `bold 16px ${F}`; const w = ctx.measureText(txt).width + 50;
    plaque(VW / 2 - w / 2, VH - 64, w, 40);
    ctx.fillStyle = '#5a3a22'; ctx.textAlign = 'center'; ctx.fillText(txt, VW / 2, VH - 38);
  }
  if (regionToast > 0) {
    ctx.globalAlpha = Math.min(1, regionToast);
    ctx.font = `italic 30px ${F}`; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,246,225,0.95)';
    ctx.strokeStyle = 'rgba(70,45,25,0.8)'; ctx.lineWidth = 4; ctx.strokeText('❦ ' + regionName + ' ❦', VW / 2, 120); ctx.fillText('❦ ' + regionName + ' ❦', VW / 2, 120);
    ctx.globalAlpha = 1;
  }
  if (S.time >= 22.5 * 60) { ctx.font = `bold 15px ${F}`; ctx.fillStyle = '#ffe6c8'; ctx.textAlign = 'center'; ctx.fillText('Đã khuya rồi... hãy về nhà ngủ trước nửa đêm!', VW / 2, VH - 80); }
}

function npcTag(label, x, y) {
  ctx.font = 'bold 13px "Chakra Petch", "Palatino Linotype", Georgia, serif';
  const w = ctx.measureText(label).width + 22;
  ctx.fillStyle = 'rgba(7,7,13,0.88)'; ctx.strokeStyle = '#ff2e93'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - 10, w, 20, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#eeedff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, x, y + 1);
}
function xHere() { return S.time >= 6 * 60; }
function kieuDisguised() { const w = girlWhere('kieu'); return !!(w && w.loc === 'quangtruong'); }
// ---------- Mèo Mun ----------
function catNow() { if (festivalOf(S.day) && S.time >= 18 * 60) return null; return CAT_SCHEDULE.find(c => S.time >= c.f && S.time < c.t) || null; }
function catState() { if (!S.cat) S.cat = { met: false, fed: 0, gifted: false, talked: 0, petted: 0 }; return S.cat; }
function drawCat(c, x, y, t) {
  const bob = Math.sin(t * 2) * 1.2, tail = Math.sin(t * 2.4) * 0.5, blink = (t % 4) < 0.15;
  c.save(); c.translate(x, y);
  c.fillStyle = 'rgba(40,25,10,0.25)'; c.beginPath(); c.ellipse(0, 2, 14, 4, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#1a1622'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(9, -4); c.quadraticCurveTo(20, -8 + tail * 6, 16 + tail * 4, -22); c.stroke();
  c.fillStyle = '#1f1a28'; c.beginPath(); c.ellipse(2, -6 + bob * 0.3, 11, 8, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(-6, -15 + bob, 7.5, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(-12, -18 + bob); c.lineTo(-11, -27 + bob); c.lineTo(-6, -21 + bob); c.fill();
  c.beginPath(); c.moveTo(-1, -21 + bob); c.lineTo(0, -27 + bob); c.lineTo(2, -18 + bob); c.fill();
  c.fillStyle = '#e6c43a';
  if (blink) { c.fillRect(-10, -16 + bob, 3, 1); c.fillRect(-4, -16 + bob, 3, 1); }
  else { c.beginPath(); c.arc(-8.5, -16 + bob, 1.8, 0, Math.PI * 2); c.arc(-2.5, -16 + bob, 1.8, 0, Math.PI * 2); c.fill(); }
  c.restore();
}
function catTag(x, y) {
  ctx.font = 'bold 12px "Palatino Linotype", Georgia, serif';
  const w = ctx.measureText('Mèo Mun').width + 18;
  ctx.fillStyle = 'rgba(31,26,40,0.85)'; ctx.strokeStyle = '#e6c43a'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - 9, w, 18, 9); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f6e9b8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Mèo Mun', x, y + 1);
}
// Bí mật đổi bằng một con cá
function catSecret() {
  const met = GIRL_IDS.filter(i => S.g[i].met), out = [];
  for (const i of met) {
    const unk = GIRLS[i].gifts.love.filter(k => !S.g[i].knownGifts[k] && ITEMS[k]);
    if (unk.length) out.push(() => { const k = pick(unk); S.g[i].knownGifts[k] = 'love'; return `${GIRLS[i].name} mê ${ITEMS[k].name} lắm. Ta thấy cô ấy nhìn món đó mãi ở chợ. Ghi vào sổ đi.`; });
    const dis = GIRLS[i].gifts.dislike.filter(k => !S.g[i].knownGifts[k] && ITEMS[k]);
    if (dis.length) out.push(() => { const k = pick(dis); S.g[i].knownGifts[k] = 'dislike'; return `Đừng bao giờ tặng ${ITEMS[k].name} cho ${GIRLS[i].name}. Tin ta. Ta từng thấy cô ấy ném món đó xuống hồ.`; });
    if (!S.g[i].bdKnown) out.push(() => { S.g[i].bdKnown = true; return `Sinh nhật ${GIRLS[i].name} là ngày ${BIRTHDAYS[i]}. Năm ngoái chẳng ai nhớ. Cô ấy ngồi một mình cả buổi tối.`; });
    const w = girlWhere(i);
    if (w) out.push(() => `Giờ này ${GIRLS[i].name} đang ở ${LOC_NAMES[w.loc] || 'đâu đó'}. Đi nhanh thì kịp.`);
  }
  const rels = RELATIONS.filter(r => S.g[r[0]].met && S.g[r[1]].met && !relKnown(r));
  if (rels.length) out.push(() => { const r = pick(rels); knowRel(r[0], r[1]); return `Ngươi biết ${GIRLS[r[0]].name} và ${GIRLS[r[1]].name} quen nhau thế nào không? ${fmt(r[3])}. Mèo biết hết.`; });
  const who = GIRL_IDS.filter(i => S.events.some(e => e.knownBy.includes(i) && e.girl !== i));
  if (who.length) out.push(() => { const i = pick(who); return `${GIRLS[i].name} biết chuyện ngươi đi với người khác rồi đấy. Mặt cô ấy lúc nghe kể... ta không tả nổi. Liệu mà ăn nói.`; });
  return out.length ? pick(out)() : null;
}
async function meetCat() {
  const c = catNow(), cs = catState();
  if (!c) return;
  busy(true);
  sceneOn(c.place, null, 'normal');
  // ảnh chân dung Mèo Mun (nếu có): đổi theo tình huống
  const catExpr = (e) => { if (IMG.por_meo_normal) { UI.girl = 'meo'; UI.expr = e; UI.fade = Math.min(UI.fade, 1); } };
  catExpr('normal');
  try {
    if (c.place === 'remarket' && S.x && S.x.met) {
      if (!cs.xReveal) {
        cs.xReveal = true; UI.girl2 = 'x'; UI.expr2 = 'normal';
        for (const [w, e, t] of CAT_X.reveal) await say(w, t, e || undefined);
        const sec = catSecret(); if (sec) await say('Mèo Mun', sec);
        UI.girl2 = null; UI.speaking = null;
        toast('Sổ tay: Mèo Mun và Phù thủy X là bạn thân từ ba trăm năm trước.', 4500);
      } else { const l = pick(CAT_X.night); await say(l.startsWith('(') ? 'n' : 'Mèo Mun', l); }
    }
    if (!cs.met) { cs.met = true; for (const l of CAT.first) await say(l.startsWith('(') ? 'n' : 'Mèo Mun', l); }
    while (true) {
      const opts = [
        { label: 'Trò chuyện', value: 'talk', disabled: cs.talked === S.day, note: cs.talked === S.day ? 'Hôm nay nó nói đủ rồi' : '' },
        { label: 'Vuốt ve', value: 'pet', disabled: cs.petted === S.day, note: cs.petted === S.day ? 'Một ngày một lần thôi' : 'Mèo thì khó đoán' },
        { label: 'Cho ăn cá (đổi một tin mật)', value: 'fish', disabled: !has('ca'), note: has('ca') ? `Đã cho ăn ${cs.fed} lần` : 'Cần Cá hồ' },
        { label: 'Tạm biệt', value: null },
      ];
      const k = await choose(opts, `Mèo Mun · đang ở ${c.where}`);
      if (!k) break;
      if (k === 'talk') { catExpr('normal'); cs.talked = S.day; S.time += 15; const l = pick([...CAT.talk, ...(S.x && S.x.met ? CAT_X.talk : [])]); await say(l.startsWith('(') ? 'n' : 'Mèo Mun', l); }
      if (k === 'pet') {
        cs.petted = S.day; S.time += 10;
        if (Math.random() < 0.55 + Math.min(0.3, cs.fed * 0.05)) { catExpr('happy'); const l = pick(CAT.petGood); await say(l.startsWith('(') ? 'n' : 'Mèo Mun', l); addStat('duyen', 1); gainReport(['Duyên +1']); AUDIO.sfx('heart'); }
        else { catExpr('angry'); const l = pick(CAT.petBad); await say(l.startsWith('(') ? 'n' : 'Mèo Mun', l); S.energy = Math.max(0, S.energy - 5); toast('Bị cào một phát. Thể lực -5'); }
      }
      if (k === 'fish') {
        addItem('ca', -1); cs.fed++; S.time += 10; catExpr('fish');
        const l = pick(CAT.fishThanks); await say(l.startsWith('(') ? 'n' : 'Mèo Mun', l);
        catExpr('normal'); const sec = catSecret();
        await say('Mèo Mun', sec || CAT.noSecret);
        if (cs.fed >= 5 && !cs.gifted) { cs.gifted = true; await say('Mèo Mun', CAT.gift); addItem('long_meo'); toast('Nhận được: Sợi lông mèo đen. Có thể chế tác thành Bùa mèo đen.', 4000); }
        if (girlWhere('suong') && regionAt(girlWhere('suong').pos[0], girlWhere('suong').pos[1]) === regionAt(c.pos[0], c.pos[1])) { gain('suong', 2, 'normal', true); }
      }
    }
  } finally { sceneOff(); busy(false); }
}
function xState() { if (!S.x) S.x = { met: false, stage: 0, lastDay: 0, secret: false }; return S.x; }
const SECRET_KEY = 'onceupon_secret_x';
function secretFound() { try { return localStorage.getItem(SECRET_KEY) === '1'; } catch (e) { return false; } }
async function meetX() {
  busy(true);
  const X = xState();
  sceneOn('remarket', 'x', 'normal', todOf(S.time));
  AUDIO.setTheme('night');
  try {
    if (!X.met) { X.met = true; await sayLines(X_INTRO); }
    else if ((S.rmBuys || 0) >= 20 && GIRL_IDS.every(i => total(i) < 40)) await say('x', 'Cậu mua nhiều đến mức ta nghĩ cậu nên về làm cho ReMarket luôn đấy. ...Ta nói thật đấy, cứ suy nghĩ đi.', 'happy');
    else await say('x', X.secret ? 'Bí mật của ta vẫn an toàn với cậu chứ? ...Tốt. Hôm nay mua gì nào?' : pick(X_GREET), 'happy');
    while (true) {
      const opts = [{ label: 'Xem hàng đồ cũ', value: 'shop', note: 'Rẻ hơn một nửa. Mỗi cô gái phản ứng khác nhau với đồ cũ' }, { label: 'Ký gửi, bán đồ', value: 'sell', note: '0đ hoa hồng, giá tốt hơn chợ làng' }];
      opts.push({ label: 'Hỏi về kỷ vật của một cô gái', value: 'heartask', note: 'Phí: toàn bộ tiền tiết kiệm · cần ít nhất 500 xu', disabled: S.money < 500 });
      if (S.reqs.length) opts.unshift({ label: 'Hỏi về món đồ được nhờ', value: 'reqask', note: 'Tư vấn: ½ số xu · Lấy hộ: toàn bộ số xu · cần ít nhất 60 xu' });
      if (X.stage >= 2) opts.push({ label: 'Quầy thời không', value: 'curio', note: 'Kỳ vật từ thế giới khác, chỉ để sưu tầm' });
      if (S.cat && S.cat.met) opts.push({ label: 'Hỏi về Mèo Mun', value: 'cat' });
      if (GIRL_IDS.some(i => S.g[i].met)) opts.push({ label: 'Hỏi về các cô gái trong làng', value: 'girls' });
      opts.push({ label: 'Hỏi về ReMarket', value: 'about' }, { label: 'Hỏi về con cóc', value: 'toad' }, { label: 'Hỏi về bà', value: 'her', note: X.secret ? 'Đã biết bí mật' : '' }, { label: 'Tạm biệt', value: 'bye' });
      const c = await choose(opts, 'Phù thủy X · ReMarket');
      if (c === null || c === 'bye') { await say('x', 'Đi đường cẩn thận. Đồ cũ thì quý, người mới thì càng quý.', 'happy'); return; }
      if (c === 'reqask') await xRequest();
      if (c === 'heartask') await xHeart();
      if (c === 'shop') await shop('remarket');
      if (c === 'sell') await sellMenu(true);
      if (c === 'curio') await shop('curio');
      if (c === 'about') {
        await say('x', 'ReMarket là chợ đồ cũ. Mua, bán, trao đổi, cho tặng. Hẹn gặp xem hàng rồi mới trả tiền. Ta chỉ làm trung gian, không giữ tiền của ai, không lấy hoa hồng.', 'normal');
        await say('x', 'Bảng tin bên kia có địa chỉ chi nhánh gốc. Ở một thời không khác. Có lẽ là thời không của cậu.', 'happy');
        await rmBoard();
      }
      if (c === 'toad') await say('x', TOAD_LINES[X.secret ? 4 : Math.min(3, X.stage)].replace('Ộp.', 'Cóc Hết Tiền bảo: "Ộp."'), 'normal');
      if (c === 'her') await xStory();
      if (c === 'cat') { X.catTalk = X.catTalk || 0; await say('x', CAT_X.xAsk[Math.min(X.catTalk, CAT_X.xAsk.length - 1)], X.catTalk >= 4 ? 'normal' : 'happy'); X.catTalk++; }
      if (c === 'girls') {
        const gid = await choose([...GIRL_IDS.filter(i => S.g[i].met).map(i => ({ label: GIRLS[i].name, value: i })), { label: 'Thôi', value: null }], 'Hỏi Phù thủy X về ai?');
        if (gid) await say('x', X_TIES[gid].x, 'normal');
      }
    }
  } finally { sceneOff(); busy(false); }
}
async function xRequest() {
  const list = S.reqs.map(r => ({ label: `${ITEMS[r.item].name} cho ${GIRLS[r.girl].name}`, value: r, note: `Hạn hết ngày ${r.due}${has(r.item) ? ' · bạn đã có trong túi' : ''}${r.hint ? ' · đã hỏi chỗ tìm' : ''}` }));
  list.push({ label: 'Thôi', value: null });
  const r = await choose(list, 'Món đồ nào?');
  if (!r) return;
  const poor = S.money < 60;
  const half = Math.floor(S.money / 2), all = S.money;
  const c = await choose([
    { label: 'Hỏi chỗ tìm', value: 'ask', disabled: poor || !!r.hint, note: poor ? 'Cần ít nhất 60 xu' : r.hint ? 'Đã hỏi rồi, xem lại trong sổ tay' : `Phí: ${half} xu (một nửa số xu đang có)` },
    { label: 'Nhờ X lấy giúp luôn', value: 'supply', disabled: poor, note: poor ? 'Cần ít nhất 60 xu' : `Phí: ${all} xu (toàn bộ số xu đang có)` },
    { label: 'Thôi', value: null },
  ], `${ITEMS[r.item].name} · Bạn có ${S.money} xu`);
  if (!c) { if (poor) await say('x', X_REQ_LINES.poor, 'normal'); return; }
  if (c === 'ask') {
    await say('x', pick(X_REQ_LINES.ask), 'normal');
    S.money -= half; AUDIO.sfx('coin');
    r.hint = ITEM_SOURCES[r.item] || 'Cứ đi khắp làng mà tìm. Thứ gì rồi cũng có chỗ của nó.';
    await say('x', r.hint, 'happy');
    toast(`Đã trả ${half} xu. Lời chỉ dẫn được ghi vào sổ tay (tab Lịch).`, 3500);
  } else {
    await say('x', pick(X_REQ_LINES.supply), 'normal');
    const ok = await choose([{ label: `Trả hết ${all} xu`, value: 1 }, { label: 'Thôi, để tự tìm', value: 0 }], 'Chắc chưa?', true);
    if (ok !== 1) return;
    S.money = 0; AUDIO.sfx('magic');
    await sayLines(X_REQ_LINES.done.map((t, i) => [i ? 'x' : 'n', 'happy', t]));
    addItem(r.item); S.rmBuys = (S.rmBuys || 0) + 1;
    toast(`Nhận được: ${ITEMS[r.item].name}. Túi tiền trống rỗng.`, 3500);
  }
}
async function xHeart() {
  const cand = GIRL_IDS.filter(i => S.g[i].met && !S.g[i].wishKnown && !S.g[i].heartGiven);
  if (!cand.length) { await say('x', 'Cậu đã biết hết những gì các cô bé ấy mong rồi. Ta không bán thứ cậu đã có.', 'happy'); return; }
  const id = await choose([...cand.map(i => ({ label: GIRLS[i].name, value: i })), { label: 'Thôi', value: null }], `Hỏi về kỷ vật của ai? (Phí: toàn bộ ${S.money} xu)`);
  if (!id) return;
  await say('x', pick(X_HEART_LINES), 'normal');
  const ok = await choose([{ label: `Trả hết ${S.money} xu`, value: 1 }, { label: 'Thôi', value: 0 }], 'Chắc chưa?');
  if (ok !== 1) return;
  S.money = 0; AUDIO.sfx('magic');
  const hk = Object.keys(ITEMS).find(k => ITEMS[k].heart === id);
  await say('x', `Trái tim của ${GIRLS[id].name} mong một món: ${ITEMS[hk].name}. ${HEART_HOW[id]} Nhưng nhớ, kỷ vật chỉ có ý nghĩa khi cậu đã là người cô ấy thương.`, 'happy');
  S.g[id].wishKnown = true;
  toast(`Sổ tay: đã biết kỷ vật của ${GIRLS[id].name}.`, 3500);
}
async function xStory() {
  const X = xState();
  if (X.secret) { await say('x', 'Cậu biết hết rồi còn gì. Giờ ta chỉ là một bà phù thủy bán đồ cũ, với một con cóc lười.', 'blush'); return; }
  if (X.lastDay === S.day) { await say('x', 'Hôm nay kể vậy đủ rồi. Mai ghé nữa nhé, khách quen.', 'normal'); return; }
  if (X.stage < 3) { await sayLines(X_STAGES[X.stage]); X.stage++; X.lastDay = S.day; return; }
  if (S.time < 20 * 60) { await say('x', 'Ta đã nói rồi: có những chuyện chỉ kể được khi trời tối. Quay lại sau 20 giờ nhé.', 'normal'); return; }
  UI.tod = 'night';
  AUDIO.sfx('magic');
  await sayLines(X_REVEAL);
  X.secret = true; X.lastDay = S.day; addItem('the_ktx');
  try { localStorage.setItem(SECRET_KEY, '1'); } catch (e) { }
  toast('Bạn nhận được: Thẻ ký túc xá (kỳ vật thời không)', 4000);
}
function toadSvg(size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="rmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2e93"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#rmg)"/><ellipse cx="32" cy="43" rx="23" ry="15" fill="#7cc243" stroke="#15300d" stroke-width="2.5"/><ellipse cx="32" cy="48" rx="13" ry="7" fill="#b8e27c"/><circle cx="20" cy="27" r="9.5" fill="#7cc243" stroke="#15300d" stroke-width="2.5"/><circle cx="44" cy="27" r="9.5" fill="#7cc243" stroke="#15300d" stroke-width="2.5"/><circle cx="20" cy="28" r="6" fill="#fff"/><circle cx="44" cy="28" r="6" fill="#fff"/><circle cx="21" cy="30.5" r="2.6" fill="#15300d"/><circle cx="43" cy="30.5" r="2.6" fill="#15300d"/><path d="M13.6 28.5 a6.4 6.4 0 0 1 12.8 0 z" fill="#6aae35" stroke="#15300d" stroke-width="1.8"/><path d="M37.6 28.5 a6.4 6.4 0 0 1 12.8 0 z" fill="#6aae35" stroke="#15300d" stroke-width="1.8"/><path d="M21 44.5 Q32 38.5 43 44.5" fill="none" stroke="#15300d" stroke-width="2.4" stroke-linecap="round"/></svg>`;
}
async function rmBoard() {
  const head = `<div class="rmhead">${toadSvg(40)}<b>ReMarket</b><span class="rmtag">Chi nhánh làng Cổ Tích</span></div>`;
  const link = `<a class="rmbtn" href="${REMARKET_URL}" target="_blank" rel="noopener">Ghé ReMarket ở thời không của bạn → remarketvn.work</a><div class="rmfoot">Mở trong tab mới. Liên kết dẫn ra trang web thật, nằm ngoài câu chuyện.</div>`;
  const pages = [
    { tab: 'Giới thiệu', html: `<div class="rm">${head}<h2 class="rmh">ReMarket – Chợ đồ cũ Hòa Lạc</h2>
      <p class="rmlead">Tờ bảng tin này được dán lên từ một thời không khác. Bên lề có nét chữ nghiêng của Phù thủy X: <i>"Chi nhánh gốc ở đây. Nếu cậu tìm được đường về, ghé thăm nhé."</i></p>${link}</div>` },
    { tab: 'Dịch vụ', html: `<div class="rm">${head}<div class="rmcards">
      <div class="rmcard c1"><h3>Mua đồ cũ gần bạn</h3><p>Ở làng Cổ Tích: hộp nhạc, gương bạc, tập thơ, ruy băng... rẻ hơn một nửa.</p></div>
      <div class="rmcard c2"><h3>Bán, trao đổi, cho tặng đồ cũ</h3><p>Ký gửi tại quầy Phù thủy X. <b class="lime">0đ hoa hồng.</b></p></div>
      <div class="rmcard c3"><h3>Giao dịch an toàn</h3><p>Hẹn gặp, xem hàng rồi mới trả tiền. Cóc Hết Tiền giám sát.</p></div>
    </div>${link}</div>` },
  ];
  await tabbedPanel(pages, { cls: 'rmpanel wide', footer: '<button data-close class="rmclose">Đóng</button>' });
}

// ================== HÀNH ĐỘNG ==================
function spend(mins, energy, money = 0) {
  if (S.energy < energy) { toast('Bạn mệt quá rồi. Hãy nghỉ ngơi hoặc uống thuốc tăng lực.'); return false; }
  if (S.time + mins > 24 * 60) { toast('Không đủ thời gian trong ngày.'); return false; }
  if (money < 0 && S.money < -money) { toast('Không đủ xu.'); return false; }
  S.time += mins; S.energy -= energy; S.money += money;
  if (money > 0) AUDIO.sfx('coin');
  return true;
}
function addStat(k, v) { S.stats[k] = clamp(S.stats[k] + v, 0, 100); }
function addItem(k, n = 1) { S.items[k] = (S.items[k] || 0) + n; if (S.items[k] <= 0) delete S.items[k]; }
function has(k, n = 1) { return (S.items[k] || 0) >= n; }
function openNow(f, t) { return S.time >= f * 60 && S.time < t * 60; }
function gainReport(parts) { toast(parts.filter(Boolean).join(' · ')); }

async function spotMenu(sp) {
  busy(true);
  try {
    switch (sp.id) {
      case 'home': await homeMenu(); break;
      case 'bakery': await bakeryMenu(); break;
      case 'inn': {
        if (!openNow(16, 23)) { toast('Quán trọ mở cửa từ 16:00 đến 23:00.'); break; }
        const c = await choose([{ label: 'Hát rong cho khách (2 giờ)', note: '+Duyên 3, +15 xu, -20 thể lực' }, { label: 'Phụ bưng bê (3 giờ)', note: '+35 xu, +Sức 1, -25 thể lực' }, { label: 'Ăn tối (1 giờ)', note: '-15 xu, +30 thể lực' }, { label: 'Thôi' }], 'Quán trọ Ấm Áp rộn tiếng đàn.');
        if (c === 0 && spend(120, 20, 15)) { addStat('duyen', 3); gainReport(['Duyên +3', '+15 xu']); }
        if (c === 1 && spend(180, 25, 35)) { addStat('suc', 1); gainReport(['Sức +1', '+35 xu']); }
        if (c === 2 && S.money >= 15 && spend(60, 0, -15)) { S.energy = Math.min(100, S.energy + 30); gainReport(['Thể lực +30']); }
        break;
      }
      case 'library': {
        if (!openNow(8, 18)) { toast('Thư viện mở cửa từ 8:00 đến 18:00.'); break; }
        const c = await choose([{ label: 'Đọc sách (2 giờ)', note: '+Trí 3, -15 thể lực' }, { label: 'Chép thơ cổ (2 giờ)', note: '+Duyên 2, +Trí 1, -15 thể lực' }, { label: 'Thôi' }], 'Thư viện nhà nguyện thơm mùi giấy cũ.');
        if (c === 0 && spend(120, 15)) {
          addStat('tri', 3); gainReport(['Trí +3']);
          if (S.stats.tri >= 60 && !S.found.sach_phep && Math.random() < 0.5) {
            S.found.sach_phep = true; addItem('sach_phep');
            sceneOn('home', null, 'normal');
            await say('n', 'Trên giá sách cao nhất có một cuốn sách bìa da xanh, phủ băng giá dù chẳng phải mùa đông. Bìa sách ghi: "Tim băng và cách hóa giải".');
            await say('n', `Bạn nhận được: Sách phép cổ${heartNote('sach_phep')}.`); AUDIO.sfx('magic');
            sceneOff();
          }
        }
        if (c === 1 && spend(120, 15)) { addStat('duyen', 2); addStat('tri', 1); gainReport(['Duyên +2', 'Trí +1']); }
        break;
      }
      case 'market':
        if (!openNow(7, 18)) { toast('Chợ họp từ 7:00 đến 18:00.'); break; }
        { const c = await choose([{ label: 'Mua đồ' }, { label: 'Bán đồ' }, { label: 'Thôi' }], 'Sạp chợ làng đầy hoa quả và đồ thủ công.');
          if (c === 0) await shop('market'); if (c === 1) await sellMenu(); }
        break;
      case 'merchant':
        if (!openNow(8, 18)) { toast('Lái buôn chỉ bán từ 8:00 đến 18:00.'); break; }
        await say('Lái buôn', 'Hàng từ bảy phương trời đây! Chỉ có hôm nay thôi nhé, chàng trai.');
        await shop('merchant'); break;
      case 'festival': await festival(); break;
      case 'gate': {
        if (S.stats.duyen >= 30 || total('kieu') >= 25) {
          await say('Lính gác', 'Phong thái của ngài... được rồi, ngài được phép ra vào vườn lâu đài.');
          S.gatePass = true; toast('Bạn đã có quyền vào vườn lâu đài.');
        } else await say('Lính gác', 'Dừng lại! Thường dân không được vào vườn lâu đài. (Cần Duyên 30, hoặc quen biết công chúa. Cuối tuần, công chúa hay cải trang xuống quảng trường làng.)');
        break;
      }
      case 'witch': {
        { const c0 = await choose([{ label: 'Mua đồ ở quầy', value: 'shop', disabled: !openNow(8, 20), note: openNow(8, 20) ? '' : 'Quầy mở từ 8:00 đến 20:00' }, { label: 'Gõ cửa vào chòi', value: 'home', note: S.g.suong.met ? '' : 'Bạn chưa quen chủ chòi' }, { label: 'Thôi', value: null }], 'Chòi phù thủy');
          if (c0 === 'home') { await visitHome('suong'); break; } if (c0 !== 'shop') break; }
        if (!openNow(8, 20)) { toast('Chòi phù thủy mở cửa từ 8:00 đến 20:00.'); break; }
        const here = girlWhere('suong') && girlWhere('suong').loc === 'choi';
        await say(here ? 'Mèo Mun' : 'Mèo Mun', here ? 'Meo. (Con mèo đen ngồi trên quầy. Mũ Nhọn đang bận pha thuốc.)' : 'Meo. Chủ đi vắng. Ta bán thay. Đừng có trả giá.');
        await shop('witch'); break;
      }
      case 'woodcut':
        if (!openNow(6, 19)) { toast('Trời tối rồi, đốn củi nguy hiểm lắm.'); break; }
        if ((await choose([{ label: 'Đốn củi (2 giờ)', note: '+Sức 3, +20 xu, -25 thể lực' }, { label: 'Thôi' }])) === 0 && spend(120, 25, 20)) { addStat('suc', 3); gainReport(['Sức +3', '+20 xu']); }
        break;
      case 'hunt': {
        if (!openNow(6, 18)) { toast('Không đi săn vào ban đêm.'); break; }
        if ((await choose([{ label: 'Đi săn (2 giờ)', note: '+Sức 2, có thể được thịt khô, lông chim. -25 thể lực' }, { label: 'Thôi' }], S.time < 9 * 60 ? 'Bình minh trong rừng. Người ta nói mũi tên vàng chỉ hiện ra lúc rạng sáng, với người đủ khỏe.' : null)) === 0) {
          const early = S.time < 9 * 60;
          if (!spend(120, 25)) break;
          addStat('suc', 2); const got = ['Sức +2'];
          if (Math.random() < 0.6) { addItem('thit_kho'); got.push('Thịt khô'); }
          if (Math.random() < 0.35) { addItem('long_vu'); got.push('Lông chim trĩ'); }
          gainReport(got);
          if (early && S.stats.suc >= 40 && !S.found.mui_ten_vang && Math.random() < 0.45) {
            S.found.mui_ten_vang = true; addItem('mui_ten_vang');
            sceneOn('rung', null, 'normal', 'dawn');
            await say('n', 'Một vệt sáng vàng lướt qua tán cây. Con chim lửa trong truyền thuyết! Nó rũ lại một chiếc lông vũ vàng, cắm thẳng vào gốc cây như một mũi tên.');
            await say('n', `Bạn nhận được: Mũi tên lông vũ vàng${heartNote('mui_ten_vang')}.`); AUDIO.sfx('magic');
            sceneOff();
          }
        }
        break;
      }
      case 'forage':
        if (!openNow(6, 19)) { toast('Trời tối, khó tìm thấy gì.'); break; }
        if ((await choose([{ label: 'Hái nấm, tìm mật (1 giờ)', note: '-10 thể lực' }, { label: 'Thôi' }])) === 0 && spend(60, 10)) {
          const r = Math.random(); const sea = season(); const k = sea === 'winter' ? (r < 0.7 ? 'nam' : 'mat_ong') : sea === 'autumn' ? (r < 0.6 ? 'nam' : r < 0.75 ? 'hoa_dai' : 'mat_ong') : (r < 0.45 ? 'nam' : r < 0.7 ? 'hoa_dai' : 'mat_ong'); addItem(k); gainReport(['Nhặt được ' + ITEMS[k].name]);
        }
        break;
      case 'farm':
        if (season() === 'winter') { toast('Ruộng phủ tuyết trắng. Mùa đông không có việc đồng áng.'); break; }
        if (!openNow(6, 17)) { toast('Đồng ruộng nghỉ rồi.'); break; }
        if ((await choose([{ label: { spring: 'Cấy mạ thuê (3 giờ)', summer: 'Làm cỏ, tát nước (3 giờ)', autumn: 'Gặt lúa thuê (3 giờ)' }[season()], note: '+35 xu, +Sức 2, -30 thể lực' }, { label: 'Thôi' }])) === 0 && spend(180, 30, 35)) { addStat('suc', 2); gainReport(['Sức +2', '+35 xu']); }
        break;
      case 'fish':
        if (!openNow(5, 23)) { toast('Khuya rồi.'); break; }
        if ((await choose([{ label: season() === 'winter' ? 'Khoét băng câu cá (1 giờ)' : 'Câu cá (1 giờ)', note: '-10 thể lực' }, { label: 'Thôi' }])) === 0 && spend(60, 10)) {
          const r = Math.random();
          if (r < 0.08 && !S.found.vo_oc) {
            S.found.vo_oc = true; addItem('vo_oc');
            sceneOn('ho', null, 'normal');
            await say('n', 'Lưỡi câu kéo lên một vỏ ốc xoắn màu ngọc trai. Bạn áp nó vào tai, và nghe thấy một giọng hát dịu dàng như nước.');
            await say('n', `Bạn nhận được: Vỏ ốc biết hát${heartNote('vo_oc')}.`); AUDIO.sfx('magic');
            sceneOff();
          } else if (r < (wet() ? 0.3 : 0.2)) { addItem('ngoc_trai'); gainReport(['Câu được ngọc trai!' + (wet() ? ' (cá cắn câu nhiều hơn khi trời xấu)' : '')]); }
          else if (r < 0.7) { addItem('ca'); gainReport(['Câu được cá hồ']); }
          else toast('Cá cắn câu rồi chạy mất...');
        }
        break;
      case 'stars': {
        if (S.time < 19 * 60) { toast('Đợi trời tối mới ngắm sao được.'); break; }
        if ((await choose([{ label: 'Ngắm sao (1 giờ)', note: '+Trí 1, +Duyên 1' }, { label: 'Thôi' }], METEOR_DAYS.includes(S.day) ? 'Đêm nay có mưa sao băng!' : null)) === 0 && spend(60, 0)) {
          addStat('tri', 1); addStat('duyen', 1); gainReport(['Trí +1', 'Duyên +1']);
          if (S.day >= 10 && !S.found.manh_sao && (METEOR_DAYS.includes(S.day) || Math.random() < 0.25)) {
            S.found.manh_sao = true; addItem('manh_sao');
            sceneOn('doi', null, 'normal', 'night');
            await say('n', 'Một ngôi sao băng vạch ngang bầu trời, rơi xuống ngay sau tảng đá. Bạn chạy lại. Một mảnh sao nhỏ, còn ấm, phát ra ánh sáng tím nhạt.');
            await say('n', `Bạn nhận được: Mảnh sao băng${heartNote('manh_sao')}.`); AUDIO.sfx('magic');
            sceneOff();
          }
        }
        break;
      }
      case 'flowers':
        if (season() === 'winter') { toast('Đồi hoa phủ tuyết. Phải đợi mùa xuân hoa mới nở lại.'); break; }
        if (!openNow(6, 19)) { toast('Hoa đã khép cánh.'); break; }
        if ((await choose([{ label: 'Hái hoa dại (30 phút)', note: '-5 thể lực' }, { label: 'Thôi' }])) === 0 && spend(30, 5)) { const n = Math.random() < 0.5 ? 2 : 1; addItem('hoa_dai', n); gainReport([`Hoa dại ×${n}`]); }
        break;
      case 'rmshop': {
        const c = await choose([{ label: 'Mua đồ cũ', note: 'Rẻ hơn một nửa. Mỗi cô gái phản ứng khác nhau với đồ cũ' }, { label: 'Ký gửi, bán đồ', note: '0đ hoa hồng' }, { label: 'Thôi' }], 'ReMarket · Đồ cũ giữa các thời không');
        if (c === 0) await shop('remarket'); if (c === 1) await sellMenu(true);
        break;
      }
      case 'rmcurio':
        if (xState().stage < 2) { await say('n', 'Quầy hàng phủ một tấm vải tím, dán tờ giấy: "Sắp mở. Hỏi chủ chợ." Bên dưới tấm vải có thứ gì đó kêu "bíp" một tiếng.'); break; }
        await shop('curio'); break;
      case 'rmboard': await rmBoard(); break;
      case 'rmtoad': AUDIO.sfx('blip'); await say('Cóc Hết Tiền', TOAD_LINES[xState().secret ? 4 : Math.min(3, xState().stage)]); break;
      case 'toadstatue': await say('n', 'Tượng Cóc Hết Tiền. Dưới chân tượng có khắc: "Linh thú của ReMarket. Mệt mỏi vì hết tiền, nhưng chưa bao giờ hết hy vọng."'); break;
      case 'orchard': await visitHome('tuyet'); break;
      case 'house_ha': await visitHome('ha'); break;
      case 'house_ngan': await visitHome('ngan'); break;
      case 'house_thuy': await visitHome('thuy'); break;
      case 'house_kieu': await visitHome('kieu'); break;
    }
  } finally { busy(false); }
}
// ---------- Vào nhà các cô gái ----------
function atHome(id) { const w = girlWhere(id); return S.g[id].hiddenUntil > S.day ? false : (!w || (HOME_LOCS[id] || []).includes(w.loc)); }
// giờ gần nhất trong ngày mà cô ấy có ở nhà (để báo cho người chơi)
function nextHomeTime(id) {
  const t0 = S.time; let found = null;
  for (let t = Math.ceil(t0 / 30) * 30; t < 23 * 60; t += 30) { S.time = t; if (atHome(id)) { found = t; break; } }
  S.time = t0; return found;
}
async function visitHome(id) {
  const H = HOMES[id], g = S.g[id], G = GIRLS[id];
  busy(true);
  sceneOn(H.place, null, 'normal');
  try {
    if (!g.met) { await say('n', `${H.name}. Bạn chưa quen chủ nhà, gõ cửa thì kỳ quá.`); return; }
    if (id === 'tuyet' && g.obsession >= 60) { await say('n', 'Cửa khép hờ. Trên tường dán kín những mẩu giấy... tất cả đều viết tên bạn. Bạn lặng lẽ lùi ra.'); return; }
    if (!atHome(id)) {
      await say('n', H.away);
      const nt = nextHomeTime(id);
      toast(nt !== null ? `${G.name} thường có ở nhà khoảng ${hhmm(nt)}. Quay lại lúc đó nhé.` : `Hôm nay ${G.name} không về nhà nữa. Thử lại vào sáng mai.`, 4500);
      return;
    }
    const late = S.time >= 23 * 60 || S.time < 6 * 60;
    if (late && g.status !== 'lover') { await say(id === 'kieu' ? 'n' : id, H.late, 'normal'); return; }
    if (g.status === 'broken') { await say('n', `${G.name} hé cửa, nhìn thấy bạn, rồi lặng lẽ đóng lại.`); return; }
    if (g.visitDay === S.day) { await say('n', `Bạn vừa ghé nhà ${G.name} hôm nay rồi. Để cô ấy nghỉ ngơi đã.`); return; }
    if (total(id) < 40 && g.status !== 'lover') { await say(id, H.refuse, id === 'kieu' || id === 'ha' ? 'angry' : id === 'suong' ? 'cold' : 'blush'); return; }
    if (!spend(30, 0)) return;
    g.visitDay = S.day; g.visits = (g.visits || 0) + 1;
    UI.girl = id; UI.expr = 'normal'; UI.place = IMG[`bg_home_${id}`] ? `home_${id}` : (H.place === 'laudai' ? 'laudai' : 'home');
    for (const l of H.enter) await say(id, l, 'happy');
    if (g.visits === 1) await say('n', H.desc);
    gain(id, 2);
    logEvent('visit', id, regionAt(Math.floor(S.px / T), Math.floor(S.py / T)));
    let chatted = false, looked = 0, chored = false, touched = false;
    while (true) {
      const opts = [
        { label: 'Ngồi chơi, uống trà (1 giờ)', value: 'chat', disabled: chatted, note: chatted ? 'Đã ngồi chơi rồi' : 'Thiện cảm +4' },
        { label: 'Ngắm căn phòng', value: 'look', disabled: looked >= 2, note: looked >= 2 ? 'Nhìn ngó nhiều quá thì bất lịch sự' : 'Có khi phát hiện ra điều cô ấy thích' },
        ...(id === 'suong' ? [{ label: 'Chạm vào vạc thuốc đang sôi', value: 'cauldron', disabled: touched, note: touched ? 'Một lần là đủ rồi' : 'Mũ Nhọn chắc chắn sẽ không vui' }] : []),
        { label: 'Giúp việc nhà (1 giờ)', value: 'chore', disabled: chored || S.energy < 10, note: chored ? 'Đã giúp rồi' : '-10 thể lực, thiện cảm +5' },
        { label: 'Tạm biệt', value: null },
      ];
      const c = await choose(opts, `${H.name}`);
      if (!c) break;
      if (c === 'chat') { if (!spend(60, 0)) continue; chatted = true; await say(id, pick(H.chat), g.status === 'lover' ? 'blush' : 'happy'); gain(id, 4); }
      if (c === 'look') {
        looked++; S.time += 10;
        const seen = g.homeSeen = g.homeSeen || [];
        const pool = H.look.map((x, i) => i).filter(i => !seen.includes(i));
        const i = pool.length ? pick(pool) : pick(H.look.map((x, j) => j)); if (!seen.includes(i)) seen.push(i);
        const L = H.look[i]; await say('n', L.t);
        if (L.gift && g.knownGifts[L.gift] !== 'love' && ITEMS[L.gift]) { g.knownGifts[L.gift] = 'love'; toast(`Sổ tay: ${G.name} rất thích ${itemIcon(L.gift)} ${ITEMS[L.gift].name}.`, 4000); }
      }
      if (c === 'cauldron') {
        touched = true;
        if (g.cauldronDay === S.day) { await say(id, CAULDRON.again, 'cold'); continue; }
        for (const [w, e, t] of CAULDRON.warn) await say(w, t, e || undefined);
        const go = await choose([{ label: 'Vẫn chạm thử', value: 1, note: 'Không ai biết chuyện gì sẽ xảy ra' }, { label: 'Thôi, nghe lời cô ấy', value: 0 }], null, false);
        if (!go) { await say(id, 'Lựa chọn khôn ngoan. Ghi nhận.', 'normal'); gain(id, 1); continue; }
        g.cauldronDay = S.day;
        let r = Math.random() * 100, O = CAULDRON.outcomes[0];
        for (const o of CAULDRON.outcomes) { if (r < o.w) { O = o; break; } r -= o.w; }
        for (const [w, e, t] of O.lines) await say(w, t, e || undefined);
        gain(id, O.d);
        if (O.energy) S.energy = Math.max(0, S.energy + O.energy);
        if (O.tri) { addStat('tri', O.tri); gainReport([`Trí +${O.tri}`]); }
        if (O.item) addItem(O.item);
        if (O.key === 'hair') { S.purpleHair = S.day; g.cauldronHair = true; toast('Tóc bạn hóa tím đến hết ngày. Ai gặp bạn hôm nay cũng sẽ thấy.', 4500); }
        if (O.leave) break;
      }
      if (c === 'chore') { if (!spend(60, 10)) continue; chored = true; await say('n', H.chore); gain(id, 5); }
    }
    await say(id, pick(BYE_LINES[id][g.status === 'lover' ? 'lover' : 'normal']), g.status === 'lover' ? 'blush' : 'normal');
  } finally { sceneOff(); busy(false); }
}
async function bakeryMenu() {
  if (!openNow(6, 14)) {
    const c0 = await choose([{ label: 'Lên gác gõ cửa nhà Bánh Mật', value: 'home', note: S.g.cuc.met ? '' : 'Bạn chưa quen Bánh Mật' }, { label: 'Thôi', value: null }], 'Tiệm bánh đã đóng cửa (mở từ 6:00 đến 14:00).');
    if (c0 === 'home') await visitHome('cuc');
    return;
  }
  const opts = [{ label: 'Làm thêm (3 giờ)', note: '+30 xu, +Duyên 1, -25 thể lực' }, { label: 'Mua bánh' }];
  const canHeart = S.bakeShifts >= 5 && !has('banh_tim') && !S.g.cuc.heartGiven;
  opts.push({ label: 'Nướng bánh tim mật ong (2 giờ)', disabled: !(canHeart && has('mat_ong')), note: S.bakeShifts < 5 ? `Cần làm thêm ${5 - S.bakeShifts} lần nữa` : (has('mat_ong') ? (S.g.cuc.wishKnown ? 'Kỷ vật dành cho Bánh Mật' : 'Một chiếc bánh đặc biệt') : 'Cần Mật ong rừng') });
  opts.push({ label: 'Lên gác thăm nhà Bánh Mật', note: S.g.cuc.met ? HOMES.cuc.name : 'Bạn chưa quen Bánh Mật' });
  opts.push({ label: 'Thôi' });
  const c = await choose(opts, `Tiệm bánh Hoa Cúc thơm lừng. (Đã làm thêm ${S.bakeShifts} lần)`);
  if (c === 3) { await visitHome('cuc'); return; }
  if (c === 0 && spend(180, 25, 30)) { addStat('duyen', 1); S.bakeShifts++; gainReport(['Duyên +1', '+30 xu']); if (girlWhere('cuc') && girlWhere('cuc').loc === 'tiem') gain('cuc', 2); }
  if (c === 1) await shop('bakery');
  if (c === 2 && spend(120, 15)) {
    addItem('mat_ong', -1); addItem('banh_tim');
    sceneOn('home', null, 'normal');
    await say('n', 'Bạn nhào bột, phết mật ong rừng, nặn thành hình trái tim. Bánh ra lò hơi cháy một góc, nhưng thơm đến lạ.');
    await say('n', `Bạn nhận được: Bánh tim mật ong${heartNote('banh_tim')}.`); AUDIO.sfx('magic');
    sceneOff();
  }
}
async function homeMenu() {
  const opts = [
    { label: 'Đi ngủ (sang ngày mới)', note: S.day === DAYS_TOTAL ? 'Đêm cuối cùng: tổng kết và kết cục' : '' },
    { label: 'Nghỉ ngơi (2 giờ)', note: '+35 thể lực' },
    { label: 'Chế tác' },
    { label: 'Uống thuốc tăng lực', disabled: !has('thuoc_luc'), note: '+50 thể lực' },
    { label: 'Lưu game' },
    { label: 'Thôi' },
  ];
  const c = await choose(opts, 'Căn nhà nhỏ bà để lại. Ấm cúng và thơm mùi gỗ.');
  if (c === 0) {
    if (S.time < 18 * 60 && (await choose([{ label: 'Ngủ luôn', value: 1 }, { label: 'Thôi', value: 0 }], 'Trời còn sáng. Đi ngủ sớm vậy sao?')) !== 1) return;
    await endDay(false);
  }
  if (c === 1 && spend(120, 0)) { S.energy = Math.min(100, S.energy + 35); toast('Thể lực +35'); }
  if (c === 2) await craftMenu();
  if (c === 3) { addItem('thuoc_luc', -1); S.energy = Math.min(100, S.energy + 50); toast('Thể lực +50'); }
  if (c === 4) { save(); toast('Đã lưu game.'); }
}
async function craftMenu() {
  const opts = RECIPES.map(r => {
    const need = Object.entries(r.need).map(([k, n]) => `${ITEMS[k].name} ×${n}`).join(' + ');
    const ok = Object.entries(r.need).every(([k, n]) => has(k, n)) && (!r.stat || S.stats[r.stat[0]] >= r.stat[1]) && (r.repeat || !has(r.out));
    return { label: `${itemIcon(r.out)} ${ITEMS[r.out].name}`, note: need + (r.stat ? ` · cần ${STAT_NAMES[r.stat[0]]} ${r.stat[1]}` : ''), disabled: !ok };
  });
  opts.push({ label: 'Thôi' });
  const c = await choose(opts, 'Bàn chế tác của bà.');
  if (c === null || c >= RECIPES.length) return;
  const r = RECIPES[c];
  if (!spend(60, 10)) return;
  for (const [k, n] of Object.entries(r.need)) addItem(k, -n);
  addItem(r.out); AUDIO.sfx('magic');
  toast(`${r.text} Nhận được: ${ITEMS[r.out].name}!`, 4000);
}
async function shop(id) {
  const sh = SHOPS[id];
  let keepPage = 0;
  while (true) {
    const opts = sh.items.map(k => ({ label: `${itemIcon(k)} ${ITEMS[k].name} · ${ITEMS[k].price} xu`, note: ITEMS[k].desc + (S.items[k] ? ` (đang có ${S.items[k]})` : ''), disabled: S.money < ITEMS[k].price, value: k }));
    opts.push({ label: 'Xong', value: null });
    const k = await choose(opts, `${sh.name} · Bạn có ${S.money} xu`, true, keepPage);
    keepPage = lastChoosePage;
    if (!k) return;
    S.money -= ITEMS[k].price; addItem(k); AUDIO.sfx('coin');
    if (id === 'remarket' || id === 'curio') S.rmBuys = (S.rmBuys || 0) + 1;
    toast(`Đã mua ${ITEMS[k].name}`);
  }
}
function sellPrice(k, rm) {
  const it = ITEMS[k];
  if (it.heart || it.curio || it.use) return 0;
  if (!rm) return it.sell || 0;
  return it.sell ? Math.round(it.sell * 1.5) : Math.max(1, Math.round((it.price || 0) * 0.4));
}
async function sellMenu(rm) {
  let keepPage = 0;
  while (true) {
    const sell = Object.keys(S.items).filter(k => sellPrice(k, rm) > 0);
    if (!sell.length) { toast('Bạn không có gì để bán.'); return; }
    const opts = sell.map(k => ({ label: `${ITEMS[k].name} ×${S.items[k]} · ${sellPrice(k, rm)} xu`, value: k }));
    opts.push({ label: 'Xong', value: null });
    const k = await choose(opts, rm ? 'Ký gửi ở ReMarket (0đ hoa hồng). Bán món gì?' : 'Bán món gì?', true, keepPage);
    keepPage = lastChoosePage;
    if (!k) return;
    S.money += sellPrice(k, rm); addItem(k, -1); AUDIO.sfx('coin');
    if (rm) S.rmSells = (S.rmSells || 0) + 1;
  }
}

// ================== GẶP GỠ CÁC CÔ GÁI ==================
function placeOfGirl(id) { const w = girlWhere(id); const r = w ? regionAt(w.pos[0], w.pos[1]) : 'lang'; if (w && (w.loc === 'quan')) return 'inn'; return r; }
async function meetGirl(id) {
  const G = GIRLS[id], g = S.g[id];
  busy(true);
  sceneOn(placeOfGirl(id), id, 'normal');
  if (id === 'kieu' && kieuDisguised()) g.metDisguised = true;
  { const w = girlWhere(id); if (w && w.loc !== 'festival' && !g.seenAt.includes(w.loc)) g.seenAt.push(w.loc); }
  try {
    if (!g.met) {
      g.met = true;
      await say('n', id === 'kieu' && kieuDisguised() ? KIEU_DISGUISE.look : LOOK[id]);
      await say('n', `Cô ấy tự giới thiệu tên là ${G.name}.`);
      await say(id, pick(G.greet.low), id === 'ha' || id === 'kieu' ? 'angry' : id === 'suong' ? 'cold' : id === 'thuy' ? 'blush' : 'normal');
      if (id === 'kieu' && kieuDisguised()) await say('kieu', pick(KIEU_DISGUISE.meet), 'blush');
    }
    // phản ứng với tin đồn
    if (g.reacts.length) {
      const r = g.reacts[g.reacts.length - 1]; g.reacts = [];
      UI.curX = r.A;
      if (r.hurt || g.status === 'broken') await say(id, G.loverHurt, id === 'tuyet' ? 'yan' : 'sad');
      else await say(id, pick(G.jealous), id === 'tuyet' ? 'yan' : (id === 'ha' || id === 'kieu') ? 'angry' : id === 'suong' ? 'cold' : 'sad');
      UI.curX = null;
      if (g.status !== 'broken') toast(`${G.name} có vẻ khó chịu vì ${r.saw ? 'đã tận mắt thấy' : 'nghe chuyện'} bạn ${EV_TXT[r.type]} ${GIRLS[r.A].name}.`, 5000);
      if (g.status === 'broken') { await say('n', `${G.name} quay đi. Có lẽ phải rất lâu nữa cô ấy mới chịu nói chuyện lại với bạn.`); return; }
    }
    if (g.keepNews && g.status !== 'broken' && total(id) >= 15) {
      const N = g.keepNews; g.keepNews = null;
      const f = t => fmt(t.replace(/\{I\}/g, ITEMS[N.k].name).replace(/\{X\}/g, GIRLS[N.to].name));
      if (N.knew) {
        const H = KEEP_HURT[id]; await say(id, f(H.line), H.expr); gain(id, H.d);
        if (id === 'tuyet') addObs(10); if (id === 'ngan') skyMood('rain');
        toast(KEEP_REASON_KNEW(G.name, ITEMS[N.k].name, GIRLS[N.to].name), 6000);
      } else {
        const H = KEEP_HINT[id];
        for (const [w, e, t] of H.lines) await say(w, f(t), e || undefined);
        if (H.d) gain(id, H.d); if (H.obs) addObs(H.obs);
        toast(KEEP_REASON_HINT(G.name, ITEMS[N.k].name, GIRLS[N.to].name), 6000);
      }
    }
    if (await herConfession(id)) { }
    else if (g.status === 'lover' && !g.eventDone && G.event.cond(S)) {
      await cutscene({ fx: 'love', girl: id, title: G.event.name, lines: G.event.lines });
      g.eventDone = true; gain(id, 6, 'heart');
      toast(`${G.name}: đã mở khóa thêm 6 điểm trên cây tình yêu.`);
    } else {
      const tier = g.status === 'lover' ? 'lover' : total(id) >= 60 ? 'high' : total(id) >= 25 ? 'mid' : 'low';
      if (g.status === 'broken') await say(id, '...', 'sad');
      else {
        g.seasonSeen = g.seasonSeen || '';
        const firstSeason = g.seasonSeen !== season() && total(id) >= 5; g.seasonSeen = season();
        const sit = wet() && !['home', 'inn'].includes(UI.place) ? 'rain' : S.time < 8 * 60 ? 'morning' : S.time >= 20 * 60 ? 'night' : null;
        const again = g.lastMet === S.day, recall = !again && g.dated > 0 && g.dated === S.day - 1;
        g.lastMet = S.day;
        g.said = g.said || {};
        const fest = festivalOf(S.day), endDays = S.day >= DAYS_TOTAL - 2;
        const statOk = ['duyen', 'tri', 'suc'].filter(k => S.stats[k] >= 50 && !g.said['stat_' + k]);
        if (fest && S.time < 18 * 60 && !g.said['fest' + S.day] && total(id) >= 10) { g.said['fest' + S.day] = 1; await say(id, FEST_TALK[S.day][id], 'happy'); }
        else if (endDays && !g.said['end' + S.day] && !again) { g.said['end' + S.day] = 1; await say(id, END_TALK[id][tier === 'lover' ? 'lover' : total(id) >= 50 ? 'high' : 'low'], tier === 'lover' ? 'blush' : 'sad'); }
        else if (firstSeason) await say(id, SEASON_GREET[id][season()], tier === 'lover' ? 'blush' : 'happy');
        else if (statOk.length && total(id) >= 15 && Math.random() < 0.4) { const k = pick(statOk); g.said['stat_' + k] = 1; await say(id, STAT_COMMENT[id][k], 'happy'); }
        else if (again && total(id) >= 10) await say(id, STATE_LINES[id].again, 'happy');
        else if (recall) await say(id, DATE_RECALL[id], 'blush');
        else if (S.energy < 30 && total(id) >= 15 && Math.random() < 0.6) await say(id, STATE_LINES[id].tired, 'sad');
        else if (S.time >= 22 * 60 && total(id) >= 15 && Math.random() < 0.6) await say(id, STATE_LINES[id].late, 'normal');
        else if (sit && total(id) >= 10 && Math.random() < 0.5) await say(id, (S.weather === 'snow' && sit === 'rain') ? SEASON_GREET[id].winter : SITUATION_GREET[id][sit], tier === 'lover' ? 'blush' : 'normal');
        else await say(id, pick(id === 'kieu' && kieuDisguised() ? KIEU_DISGUISE.greet[tier] : G.greet[tier]), tier === 'lover' ? 'blush' : tier === 'high' ? 'happy' : (id === 'suong' ? 'cold' : 'normal'));
        // kể chuyện về người quen
        const others = Object.keys(CHATTER[id] || {}).filter(o => o === 'x' ? (S.x && S.x.met) : S.g[o].met);
        { const w = girlWhere(id); if (w && LOC_TALK[id][w.loc] && total(id) >= 10 && Math.random() < 0.3) await say(id, LOC_TALK[id][w.loc], 'normal'); }
        if (others.length && total(id) >= 20 && Math.random() < 0.3) { const o = pick(others); await say(id, CHATTER[id][o], 'normal'); if (o !== 'x') knowRel(id, o); }
      }
    }
    if (g.status === 'lover') {
      g.said = g.said || {};
      for (const m of [90, 100]) if (total(id) >= m && !g.said['ms' + m]) { g.said['ms' + m] = 1; await say(id, MILESTONE[id][m], 'blush'); AUDIO.sfx('heart'); }
    }
    if (S.purpleHair === S.day && g.status !== 'broken') { g.said = g.said || {}; if (!g.said['hair' + S.day]) { g.said['hair' + S.day] = 1; await say(id, PURPLE_HAIR[id], id === 'kieu' ? 'normal' : 'happy'); } }
    if (g.nameSurprise && g.nameKnown && g.status !== 'broken') { const NS = NAME_SURPRISE[id]; UI.curX = g.nameSurprise; await say(id, NS.line, NS.expr); UI.curX = null; g.nameSurprise = null; }
    if (!g.nameKnown && total(id) >= 35 && g.status !== 'broken') { await say(id, NAME_REVEAL[id], 'blush'); revealName(id); }
    if (g.missed && g.status !== 'broken') await reqMissed(id);
    { const r = S.reqs.find(r => r.girl === id && r.due === S.day); if (r && r.reminded !== S.day && !has(r.item) && g.status !== 'broken') { r.reminded = S.day; const R = REQ_REMIND[id]; await say(id, R.line.replace('{I}', ITEMS[r.item].name), R.expr); } }
    if (g.bdForgot && g.status !== 'broken') { g.bdForgot = false; const F = BDAY_FORGOT[id]; await say(id, F.line, F.expr); gain(id, F.d); if (F.obs) addObs(F.obs); if (id === 'ngan') skyMood('rain'); }
    if (BIRTHDAYS[id] === S.day && g.status !== 'broken' && g.bdGreet !== S.day) {
      g.bdGreet = S.day;
      if (!g.bdKnown && total(id) >= 10) { await say(id, BDAY_HINT[id], 'blush'); g.bdKnown = true; toast(`Hôm nay là sinh nhật ${G.name}! Quà hôm nay được nhân đôi.`); }
      else if (g.bdKnown) await say(id, BDAY_GREET[id][g.status === 'lover' ? 'lover' : total(id) >= 50 ? 'high' : 'low'], 'blush');
    }
    if (!g.wishKnown && !g.heartGiven && total(id) >= 70 && g.status !== 'broken') { await say(id, HEART_WISH[id], 'blush'); g.wishKnown = true; toast(`Sổ tay: ${G.name} đã kể kỷ vật cô ấy mong muốn.`, 3500); { const hk2 = Object.keys(ITEMS).find(k => ITEMS[k].heart === id); if (has(hk2)) toast(`${ITEMS[hk2].name} trong túi của bạn chính là thứ ${G.name} mong!`, 4500); else if (S.keepHolder[hk2]) toast(`Bạn đã lỡ tặng ${ITEMS[hk2].name} cho ${GIRLS[S.keepHolder[hk2]].name}. Có thể thử đòi lại.`, 5000); } }
    await maybeKeepsake(id);
    await maybeBanter(id);
    await girlMenu(id);
  } finally { sceneOff(); busy(false); }
}
async function maybeBanter(id) {
  for (const key in BANTER) {
    const [a, b] = key.split('|');
    if (a !== id && b !== id) continue;
    const other = a === id ? b : a;
    if (S.banterDone[key] || !S.g[other].met) continue;
    const w1 = girlWhere(id), w2 = girlWhere(other);
    if (!w1 || !w2 || regionAt(w1.pos[0], w1.pos[1]) !== regionAt(w2.pos[0], w2.pos[1])) continue;
    if (Math.hypot(w1.pos[0] - w2.pos[0], w1.pos[1] - w2.pos[1]) > 14 || Math.random() > 0.75) continue;
    S.banterDone[key] = S.day;
    UI.girl2 = other; UI.expr2 = 'normal';
    await say('n', `${GIRLS[other].name} cũng đang ở gần đây.`);
    await sayLines(BANTER[key]);
    knowRel(id, other);
    gain(id, 1, 'normal', true); gain(other, 1, 'normal', true);
    UI.girl2 = null; UI.speaking = null;
    return;
  }
}
function giftables(withHeart) { return Object.keys(S.items).filter(k => (withHeart || !ITEMS[k].heart) && !ITEMS[k].use && !ITEMS[k].curio); }
// ---------- Kỷ vật: chỉ biết dành cho ai khi cô ấy đã kể ----------
function heartKnown(k) { const o = ITEMS[k].heart; return o && S.g[o].wishKnown; }
function itemDesc(k) {
  const it = ITEMS[k];
  if (it.heart && !heartKnown(k)) return it.desc.replace(/\s*Kỷ vật dành cho [^.]*\./, '') + ' Một món đồ rất đặc biệt, hình như có ý nghĩa với ai đó.';
  return it.desc;
}
function heartNote(k) { return heartKnown(k) ? ` (kỷ vật dành cho ${GIRLS[ITEMS[k].heart].name})` : ' (một món đồ rất đặc biệt)'; }
async function girlMenu(id) {
  const G = GIRLS[id], g = S.g[id];
  while (true) {
    const t = total(id);
    const opts = [];
    opts.push({ label: 'Trò chuyện', value: 'talk', disabled: g.talked === S.day, note: g.talked === S.day ? 'Hôm nay đã nói chuyện rồi' : '' });
    opts.push({ label: 'Hỏi chuyện', value: 'ask', disabled: g.asked === S.day || g.status === 'broken', note: g.asked === S.day ? 'Hôm nay đã hỏi rồi' : 'Về cô ấy, về người quen, về ngôi làng' });
    opts.push({ label: 'Tặng quà', value: 'gift', disabled: g.gifted === S.day || !giftables(true).length, note: g.gifted === S.day ? 'Hôm nay đã tặng rồi' : (!giftables().length ? 'Không có quà trong túi' : '') });
    const dateBlock = t < 35 ? 'Cần thiện cảm 35' : g.dated === S.day ? 'Hôm nay đã đi chơi rồi' : S.time > 20.5 * 60 ? 'Đã quá muộn' : S.energy < 20 ? 'Cần 20 thể lực' : S.money < 15 ? 'Cần 15 xu' : g.status === 'broken' ? 'Cô ấy không muốn' : '';
    opts.push({ label: 'Rủ đi chơi (3 giờ)', value: 'date', disabled: !!dateBlock, note: dateBlock || '-15 xu, -20 thể lực' });
    const hk = Object.keys(ITEMS).find(k => ITEMS[k].heart === id);
    if (g.status === 'lover' && !g.heartGiven) opts.push({ label: has(hk) ? 'Trao kỷ vật: ' + ITEMS[hk].name : 'Trao kỷ vật', value: 'heart', disabled: !has(hk), note: has(hk) ? 'Mở khóa 6 điểm trên cây tình yêu' : S.keepHolder[hk] ? `Bạn đã tặng nó cho ${GIRLS[S.keepHolder[hk]].name}. Hãy thử đòi lại` : 'Bạn chưa có kỷ vật dành cho cô ấy' });
    const rq = S.reqs.find(r => r.girl === id);
    if (rq) opts.unshift({ label: `Giao đồ được nhờ: ${ITEMS[rq.item].name}`, value: 'req', disabled: !has(rq.item), note: has(rq.item) ? `Hạn ngày ${rq.due}` : `Chưa có trong túi · hạn ngày ${rq.due}` });
    if (g.status === 'none' || g.status === 'bestfriend') {
      const cb = g.status === 'bestfriend' ? 'Cô ấy chỉ coi bạn là tri kỷ' : t < 80 ? `Cần thiện cảm 80 (hiện ${t})` : g.confessCD > S.day ? 'Đợi vài ngày rồi thử lại' : !giftables().length ? 'Cần có một món quà trong túi để trao kèm' : '';
      opts.push({ label: 'Tỏ tình ♥', value: 'confess', disabled: !!cb, note: cb || ('Phải trao kèm một món quà. Quà cô ấy ghét có thể làm mất sạch thiện cảm' + (g.extra > 0 ? ' · Đang ở friend zone: càng để lâu càng khó' : '')) });
    }
    // cô ấy đang ở ngay nhà mình (cối xay gió, tiệm bánh, chòi phù thủy...): có thể xin vào nhà
    if (HOMES[id] && atHome(id) && g.status !== 'broken') opts.push({ label: 'Xin vào nhà chơi', value: 'home', disabled: g.visitDay === S.day, note: g.visitDay === S.day ? 'Hôm nay đã ghé nhà rồi' : (total(id) < 40 && g.status !== 'lover' ? 'Cần thiện cảm 40 mới được mời vào' : HOMES[id].name) });
    if (id === 'tuyet') opts.push(...tuyetFriendOpts());
    for (const hk3 of Object.keys(S.keepHolder).filter(k => S.keepHolder[k] === id))
      opts.push({ label: `Đòi lại ${ITEMS[hk3].name}`, value: 'reclaim_' + hk3, disabled: g.reclaimDay === S.day || g.status === 'broken', note: g.reclaimDay === S.day ? 'Hôm nay đã đòi rồi' : 'Mỗi người phản ứng một kiểu khi bị đòi quà' });
    opts.push({ label: 'Xem hồ sơ', value: 'info' });
    opts.push({ label: 'Tạm biệt', value: 'bye' });
    const c = await choose(opts, `${G.name} · ${statusText(id)} · ♥ ${t}`);
    if (c === null || c === 'bye') { if (g.status !== 'broken') await say(id, pick(BYE_LINES[id][g.status === 'lover' ? 'lover' : 'normal']), g.status === 'lover' ? 'blush' : 'normal'); return; }
    if (c === 'req') {
      const r = S.reqs.find(r => r.girl === id); addItem(r.item, -1); S.reqs = S.reqs.filter(x => x !== r);
      if (BIRTHDAYS[id] === S.day) { await cutscene({ fx: 'birthday', girl: id, title: 'Món quà đúng ngày sinh nhật', lines: [[id, 'blush', REQ_BDAY_THANKS[id]]] }); gain(id, 14); toast('Hoàn thành lời nhờ đúng ngày sinh nhật: thiện cảm +14!', 3500); }
      else { await say(id, REQUESTS[id].thanks, id === 'suong' ? 'cold' : id === 'tuyet' ? 'yan' : 'happy'); gain(id, 8); toast('Hoàn thành lời nhờ: thiện cảm +8'); }
      if (id === 'tuyet') addObs(-4);
    }
    if (c === 'ask') await doAsk(id);
    if (c === 'talk') await doTalk(id);
    if (c === 'gift') await doGift(id);
    if (c === 'date') { await doDate(id); return; }
    if (c === 'heart') await doHeart(id, hk);
    if (c === 'home') { await visitHome(id); return; }
    if (c === 'tu_clear') await tuyetClear();
    if (typeof c === 'string' && c.startsWith('reclaim_')) await reclaimKeepsake(id, c.slice(8));
    if (typeof c === 'string' && c.startsWith('tu_tell_')) await tuyetTell(c.slice(8));
    if (typeof c === 'string' && c.startsWith('tu_tea_')) { await tuyetTea(c.slice(7)); return; }
    if (c === 'confess') { await doConfess(id); }
    if (c === 'info') await showProfile(id);
  }
}
async function doTalk(id) {
  const G = GIRLS[id], g = S.g[id];
  if (!spend(60, 0)) return;
  g.talked = S.day;
  if (g.status === 'broken') { await say(id, '...Tớ không muốn nói chuyện.', 'sad'); return; }
  if (!g.bdKnown && total(id) >= 20 && Math.random() < 0.5) { await say(id, BDAY_TELL[id].replace('{D}', BIRTHDAYS[id]), 'blush'); g.bdKnown = true; toast(`Sổ tay: sinh nhật ${G.name} là ngày ${BIRTHDAYS[id]}.`); }
  const rr = Math.random();
  let pool = (g.status === 'lover' && rr < 0.35) ? LOVER_TALK[id] : rr < 0.65 ? SEASON_TALK[id][season()] : G.talk;
  if (id === 'kieu' && kieuDisguised()) pool = rr < 0.7 ? KIEU_DISGUISE.talk : pool.filter(q => !/vương miện|ngai vàng|lâu đài của ta/i.test(q.q + q.a.map(a => a[0]).join(' ')));
  g.recentQ = g.recentQ || [];
  let cand = pool.filter(q => !g.recentQ.includes(q.q));
  if (!cand.length) cand = pool;
  const q = pick(cand);
  g.recentQ.push(q.q); if (g.recentQ.length > 8) g.recentQ.shift();
  await say(id, q.q, 'normal');
  const ans = shuffle(q.a);
  const k = await choose(ans.map(a => ({ label: a[0], value: q.a.indexOf(a) })), null, false);
  const A = q.a[k], sc = A[1];
  // phản ứng theo hoàn cảnh: cùng một câu trả lời, nhưng độ thân, ám ảnh, kỷ niệm khác nhau thì phản ứng khác
  const V = (A[2] || []).find(v => { try { return v.when(g, S); } catch (e) { return false; } });
  if (V) {
    await say(id, typeof V.line === 'function' ? V.line(g, S) : V.line, V.expr || (V.sc >= 1 ? 'happy' : V.sc === 0 ? 'normal' : 'sad'));
    gain(id, { 2: 5, 1: 2, 0: 0, '-1': -3 }[V.sc] ?? 0);
    if (V.fx) V.fx(g, S);
    if (id === 'tuyet' && V.sc >= 2) addObs(-4);
    return;
  }
  if (sc === 2) { await say(id, pick(G.react.good), id === 'suong' ? 'blush' : (id === 'ha' || id === 'kieu') ? 'blush' : 'happy'); gain(id, BIRTHDAYS[id] === S.day ? 10 : 5); if (BIRTHDAYS[id] === S.day && g.bdKnown) await say(id, BDAY_TALK_GOOD[id], 'blush'); if (id === 'tuyet') addObs(-4); }
  else if (sc === 1) { await say(id, pick(G.react.ok), 'normal'); gain(id, BIRTHDAYS[id] === S.day ? 3 : 2); }
  else if (sc === 0) { await say(id, pick(G.react.ok), 'normal'); } // trả lời trung lập: không cộng không trừ
  else { await say(id, pick(G.react.bad), id === 'tuyet' ? 'yan' : (id === 'ha' || id === 'kieu') ? 'angry' : 'sad'); gain(id, BIRTHDAYS[id] === S.day ? -6 : -3); if (id === 'tuyet') addObs(5); }
}
function keepsakeCond(id) {
  const g = S.g[id], t = total(id), hk = Object.keys(ITEMS).find(k => ITEMS[k].heart === id);
  if (g.status !== 'lover' || g.heartGiven || has(hk) || S.keepHolder[hk] || g.keepsakeGiven) return false;
  switch (id) {
    case 'ha': return S.stats.suc >= 45 && g.dates >= 2;
    case 'ngan': return S.stats.tri >= 40 && g.lore >= 4;
    case 'tuyet': return g.obsession < 30 && t >= 88;
    case 'suong': return S.stats.tri >= 55 && g.lore >= 3;
    case 'thuy': return S.knownRel.includes(relKey('ngan', 'thuy')) && g.giftCount >= 5;
    case 'cuc': return S.bakeShifts >= 5 && !has('mat_ong');
    case 'kieu': return S.stats.duyen >= 55 && S.knownRel.includes(relKey('tuyet', 'kieu'));
  }
  return false;
}
async function maybeKeepsake(id) {
  if (!keepsakeCond(id)) return;
  const K = KEEPSAKE_GIFT[id], g = S.g[id];
  g.keepsakeGiven = true;
  await cutscene({ fx: 'keepsake', girl: id, item: Object.keys(K.give)[0], title: 'Một món quà ẩn ý', lines: [['n', '', `${GIRLS[id].name} rụt rè đưa cho bạn một thứ.`], ...K.line.map(t => [id, 'blush', t])] });
  for (const [k, n] of Object.entries(K.give)) { addItem(k, n); if (ITEMS[k].heart) S.found[k] = true; }
  AUDIO.sfx('magic');
  toast('Nhận được: ' + Object.keys(K.give).map(k => ITEMS[k].name).join(', ') + '. Hình như cô ấy muốn bạn làm gì đó với nó...', 4500);
}
async function reqMissed(id) {
  const g = S.g[id], M = REQ_MISSED[id], item = g.missed.item;
  g.missed = null;
  await say(id, M.line, M.expr);
  if (M.d) gain(id, M.d);
  if (M.obs) addObs(M.obs);
  if (!has(item)) return;
  const c = await choose([{ label: `Đưa muộn ${ITEMS[item].name}`, value: 'late', note: M.d ? 'Gỡ lại một nửa số thiện cảm vừa mất' : 'Cô ấy sẽ vui' }, { label: 'Xin lỗi cô ấy', value: 'sorry' }], null, false);
  if (c === 'late') { addItem(item, -1); await say(id, REQ_LATE[id], 'happy'); gain(id, M.d ? Math.ceil(-M.d / 2) : 2); }
  else await say('p', 'Xin lỗi cậu. Lần sau tớ sẽ nhớ.');
}
async function doAsk(id) {
  const G = GIRLS[id], g = S.g[id];
  const c = await choose([{ label: 'Về bản thân cô ấy', value: 'self' }, { label: 'Về những người cô ấy quen', value: 'rel' }, { label: 'Về ngôi làng', value: 'village' }, { label: 'Thôi', value: null }], `Hỏi ${G.name} về điều gì?`);
  if (!c) return;
  if (!spend(60, 0)) return;
  g.asked = S.day;
  if (c === 'self') {
    const L = LORE[id];
    if (g.lore >= L.length) { await say('n', `(${G.name} đã kể cho bạn nghe mọi chuyện của mình. Giờ chỉ cần ở bên nhau thôi.)`); return; }
    const piece = L[g.lore];
    if (total(id) < piece.need) { await say(id, pick(DEFLECT[id]), id === 'suong' ? 'cold' : id === 'thuy' ? 'blush' : id === 'ha' || id === 'kieu' ? 'angry' : 'normal'); return; }
    await say(id, piece.line, g.lore >= 2 ? 'sad' : 'normal');
    g.lore++; gain(id, 2);
    if (piece.rel) { const [a, b] = piece.rel.split('|'); knowRel(a, b); }
    toast(`Sổ tay: biết thêm về ${G.name} (${g.lore}/${L.length}).`);
  } else if (c === 'rel') {
    if (total(id) < 15) { await say(id, pick(DEFLECT[id]), 'normal'); return; }
    const opts = Object.keys(CHATTER[id] || {}).filter(o => o !== 'x' && S.g[o].met && !S.knownRel.includes(relKey(id, o)) && RELATIONS.some(r => relKey(r[0], r[1]) === relKey(id, o)));
    const nameOpts = Object.keys(CHATTER[id] || {}).filter(o => o !== 'x' && S.g[o].met && !S.g[o].nameKnown && S.knownRel.includes(relKey(id, o)));
    if (!opts.length && nameOpts.length && total(id) >= 25) { const o = pick(nameOpts); await say(id, NAME_MENTION[id].replace('{T}', GIRLS[o].nick).replace('{R}', REAL_NAMES[o]), 'normal'); revealName(o, 'nghe ' + GIRLS[id].name + ' kể', id); return; }
    if (!opts.length) { await say(id, { ha: 'Người tớ quen thì cậu biết hết rồi. Tớ đâu có quen nhiều người.', ngan: 'Mình... không quen thêm ai nữa đâu.', tuyet: 'Mình không quen ai khác nữa. Mình chỉ cần cậu.', suong: 'Danh sách người quen của tôi: đã báo cáo hết.', thuy: '(Vỏ Sò lắc đầu. Hết người để kể rồi)', cuc: 'Mình quen cả làng, nhưng thân thì cậu biết hết rồi đó!', kieu: 'Ta chẳng cần quen biết thêm ai.' }[id], 'normal'); return; }
    const o = pick(opts);
    await say(id, CHATTER[id][o], 'normal');
    knowRel(id, o); gain(id, 1);
    if (!S.g[o].nameKnown && total(id) >= 25) { await say(id, NAME_MENTION[id].replace('{T}', GIRLS[o].nick).replace('{R}', REAL_NAMES[o]), 'normal'); revealName(o, 'nghe ' + GIRLS[id].name + ' kể', id); }
  } else {
    await say(id, pick(VILLAGE_TALK[id]), 'normal'); gain(id, 1);
  }
}
function giftPref(id, k) { const gf = GIRLS[id].gifts; return gf.love.includes(k) ? 'love' : gf.like.includes(k) ? 'like' : gf.dislike.includes(k) ? 'dislike' : 'neutral'; }
async function doGift(id) {
  const G = GIRLS[id], g = S.g[id];
  const list = giftables(true);
  const opts = list.map(k => ({ label: `${itemIcon(k)} ${ITEMS[k].name} ×${S.items[k]}`, value: k, note: ITEMS[k].heart ? ('Món đồ đặc biệt' + (heartKnown(k) ? ` · kỷ vật dành cho ${GIRLS[ITEMS[k].heart].name}` : '')) : (ITEMS[k].used ? 'Đồ cũ ReMarket. ' : '') + (g.knownGifts[k] ? { love: 'Rất thích ♥♥', like: 'Thích ♥', neutral: 'Bình thường', dislike: 'Không thích ✗' }[g.knownGifts[k]] : '') }));
  opts.push({ label: 'Thôi', value: null });
  const k = await choose(opts, `Tặng gì cho ${G.name}?`);
  if (!k) return;
  if (!spend(10, 0)) return;
  addItem(k, -1); g.gifted = S.day; g.giftCount++;
  if (ITEMS[k].heart) { await giftKeepsake(id, k); return; }
  const used = ITEMS[k].used;
  const p = giftPref(id, used || k); g.knownGifts[k] = p;
  if (g.status === 'broken') { await say(id, '...Cảm ơn. (Cô ấy nhận, nhưng không nhìn bạn)', 'sad'); gain(id, 1); return; }
  const expr = { love: id === 'tuyet' ? 'yan' : 'blush', like: 'happy', neutral: id === 'suong' ? 'cold' : 'normal', dislike: id === 'ha' || id === 'kieu' ? 'angry' : 'sad' }[p];
  let pts = { love: 9, like: 5, neutral: 1, dislike: -4 }[p];
  if (used) {
    const u = USED_REACT[id];
    if (u.mod < 0) await say(id, u.line, u.expr);
    else { await say(id, G.giftLine[p], expr); await say(id, u.line, u.expr); }
    pts += u.mod; if (id === 'tuyet') addObs(5);
  } else {
    const why = (p === 'love' && GIFT_SPECIFIC[id] && GIFT_SPECIFIC[id][k]) || (p === 'dislike' && GIFT_DISLIKE_SPECIFIC[id] && GIFT_DISLIKE_SPECIFIC[id][k]);
    await say(id, why || G.giftLine[p], expr);
    if (why) { g.giftWhy = g.giftWhy || {}; if (!g.giftWhy[k]) { g.giftWhy[k] = why; toast(`Sổ tay: đã biết vì sao ${G.name} ${p === 'love' ? 'rất thích' : 'ghét'} ${ITEMS[k].name}.`, 3500); } }
  }
  if (BIRTHDAYS[id] === S.day && pts > 0) { await cutscene({ fx: 'birthday', girl: id, title: 'Chúc mừng sinh nhật ' + G.name, lines: [[id, 'blush', BDAY_LINE[id]]] }); pts *= 2; toast('Quà sinh nhật: thiện cảm nhân đôi!'); }
  else if (BIRTHDAYS[id] === S.day && pts < 0) { await say('n', `Một món quà cô ấy ghét, lại đúng vào ngày sinh nhật. ${G.name} cố mỉm cười, nhưng không giấu được nỗi thất vọng.`); pts *= 2; }
  if (ITEMS[k].crafted && CRAFT_REACT[id] && pts > 0) { await say(id, pick(CRAFT_REACT[id]), 'blush'); pts += 2; }
  gain(id, pts);
  if (id === 'tuyet' && p === 'love' && !used) addObs(-5);
  if (id === 'ngan' && p === 'love') skyMood('sun');
  if (p === 'love' || p === 'like') logEvent('gift', id, regionAt(Math.floor(S.px / T), Math.floor(S.py / T)));
}
// ---------- Tặng kỷ vật như một món quà, và đòi lại ----------
function kfmt(t, k, owner) { return fmt(t.replace(/\{I\}/g, ITEMS[k].name).replace(/\{O\}/g, owner ? GIRLS[owner].name : '')); }
async function giftKeepsake(id, k) {
  const g = S.g[id], owner = ITEMS[k].heart, G = GIRLS[id];
  if (owner === id) {
    addItem(k, 1); // món của chính cô ấy: không nhận như quà thường
    if (g.status === 'lover' && !g.heartGiven) { await doHeart(id, k); return; }
    await say(id, kfmt(OWN_KEEPSAKE_EARLY[id], k), 'blush');
    gain(id, 4);
    if (!g.wishKnown) { g.wishKnown = true; toast(`Sổ tay: hóa ra ${ITEMS[k].name} chính là kỷ vật ${G.name} mong muốn. Hãy trao nó khi đã là người yêu.`, 5000); }
    return;
  }
  // người khác: biết đó là món người bạn thân của mình mong muốn thì phản ứng khác
  const R = KEEPSAKE_REACT[id], rec = relOf(id, owner) >= 0.5;
  S.keepHolder[k] = id;
  if (S.g[owner].met) S.g[owner].keepNews = { k, to: id, knew: heartKnown(k) };
  await say(id, kfmt(rec ? R.rec : R.plain, k, owner), rec ? R.recExpr : R.expr);
  gain(id, rec ? R.dRec : R.d);
  if (id === 'tuyet') addObs(rec ? 3 : 5);
  if (id === 'ngan') skyMood('sun');
  logEvent('gift', id, regionAt(Math.floor(S.px / T), Math.floor(S.py / T)));
}
async function reclaimKeepsake(id, k) {
  const g = S.g[id], L = RECLAIM[id], f = t => kfmt(t, k);
  g.reclaimDay = S.day;
  const giveBack = async (line, expr, d) => { await say(id, f(line), expr); delete S.keepHolder[k]; addItem(k, 1); if (d) gain(id, d); AUDIO.sfx('magic'); toast(`Đã lấy lại: ${ITEMS[k].name}`); };
  const refuse = async (line, expr, d, hint) => { await say(id, f(line), expr); if (d) gain(id, d); if (hint) toast(hint, 4500); };
  await say('p', f('Món {I} hôm trước mình tặng cậu... mình xin lại được không?'));
  await say(id, f(L.ask), L.askExpr);
  switch (id) {
    case 'ha': // thử thách bắn cung
      if (S.stats.suc >= 35) { await say('n', 'Hai người thi bắn cung. Mũi tên của bạn cắm sát hồng tâm.'); await giveBack(L.ok, 'angry', -3); }
      else { await say('n', 'Hai người thi bắn cung. Mũi tên của bạn cắm vào... gốc cây bên cạnh bia.'); await refuse(L.fail, 'angry', -2, 'Khăn Đỏ chỉ trả lại khi bạn thắng cô ấy bắn cung (cần Sức 35).'); }
      break;
    case 'ngan': // quên mất để đâu, mất một giờ đi tìm
      S.time = Math.min(S.time + 60, 23.9 * 60);
      await say('n', f('Hai người lục tung cối xay gió suốt một giờ. Cuối cùng, {I} nằm trong... chuồng cừu.'));
      await giveBack(L.ok, 'sad', -6); skyMood('rain');
      break;
    case 'tuyet': // không chịu trả khi còn ám ảnh
      if (g.obsession >= 30) { addObs(5); await refuse(L.fail, 'yan', 0, 'Táo Ngọt không chịu trả. Hãy làm cô ấy bớt ám ảnh (dưới 30) rồi thử lại.'); }
      else { await giveBack(L.ok, 'yan', -5); addObs(15); }
      break;
    case 'suong': { // trao đổi ngang giá hoặc lý lẽ
      const c = await choose([{ label: 'Trả 80 xu', value: 'pay', disabled: S.money < 80, note: S.money < 80 ? 'Không đủ xu' : '' }, { label: 'Thuyết phục bằng lý lẽ', value: 'argue', disabled: S.stats.tri < 50, note: S.stats.tri < 50 ? 'Cần Trí 50' : '' }, { label: 'Thôi', value: null }], null, false);
      if (c === 'pay') { S.money -= 80; AUDIO.sfx('coin'); await giveBack(L.ok, 'cold', -2); }
      else if (c === 'argue') { await say('n', 'Bạn trình bày ba luận điểm, hai ví dụ và một kết luận. Mũ Nhọn gật gù.'); await giveBack(L.ok2, 'cold', -1); }
      else await refuse(L.fail, 'cold', 0);
      break; }
    case 'thuy': // trả ngay rồi trốn đi
      await giveBack(L.ok, 'sad', -6); g.hiddenUntil = S.day + 2;
      await say('n', 'Vỏ Sò chạy mất. Có lẽ vài ngày tới bạn sẽ khó tìm thấy cô ấy.');
      break;
    case 'cuc':
      await giveBack(L.ok, 'happy', -2);
      break;
    case 'kieu': // phải đủ khéo ăn nói
      if (S.stats.duyen >= 45) { await say('n', 'Bạn khéo léo nói rằng món quà ấy chưa xứng với công chúa, và bạn sẽ tìm cho người thứ tốt hơn.'); await giveBack(L.ok, 'angry', -6); }
      else await refuse(L.fail, 'angry', -4, 'Công chúa chỉ trả lại khi bạn đủ khéo ăn nói (cần Duyên 45).');
      break;
  }
}
async function doHeart(id, hk) {
  const G = GIRLS[id], g = S.g[id];
  addItem(hk, -1); g.heartGiven = true;
  setExpr('blush'); AUDIO.sfx('magic');
  await cutscene({ fx: 'keepsake', girl: id, item: hk, title: ITEMS[hk].name, lines: [['n', '', `Bạn trao cho ${G.name} ${ITEMS[hk].name}.`], [id, 'blush', g.keepsakeGiven ? fmt(KEEPSAKE_RETURN[id]) : G.heartLine]] });
  gain(id, 6, 'heart');
  logEvent('heart', id, regionAt(Math.floor(S.px / T), Math.floor(S.py / T)));
}
async function doConfess(id) {
  const G = GIRLS[id], g = S.g[id];
  // bắt buộc trao một món quà khi tỏ tình
  const list = giftables();
  if (!list.length) { toast('Bạn cần có một món quà trong túi để tỏ tình.'); return; }
  const k = await choose([...list.map(k => ({ label: `${ITEMS[k].name} ×${S.items[k]}`, value: k, note: (ITEMS[k].used ? 'Đồ cũ ReMarket. ' : '') + (g.knownGifts[k] ? { love: 'Cô ấy rất thích ♥♥', like: 'Cô ấy thích ♥', neutral: 'Bình thường', dislike: 'Cô ấy ghét ✗' }[g.knownGifts[k]] : 'Chưa biết cô ấy thấy sao') })), { label: 'Thôi, để lần khác', value: null }], `Tỏ tình với ${G.name}: chọn món quà sẽ trao kèm lời tỏ tình`);
  if (!k) return;
  if (!spend(30, 0)) return;
  addItem(k, -1);
  const used = ITEMS[k].used;
  let pref = giftPref(id, used || k);
  if (used && USED_REACT[id].mod < 0) pref = 'dislike';
  g.knownGifts[k] = pref;
  await say('p', `${G.name}... tớ có chuyện muốn nói. (Bạn trao cho cô ấy ${ITEMS[k].name}) Tớ thích cậu. Cậu làm người yêu tớ nhé?`);
  if (pref === 'dislike') {
    await say(id, used && USED_REACT[id].mod < 0 ? USED_REACT[id].line : G.giftLine.dislike, id === 'tuyet' ? 'yan' : id === 'ha' || id === 'kieu' ? 'angry' : 'sad');
    await sayLines(G.confess.fail.map(t => [id, 'angry', t]));
    g.confessCD = S.day + 5;
    if (Math.random() < 0.35) {
      const lost = total(id); g.aff = 0; g.extra = 0; if (g.status === 'bestfriend') g.status = 'none';
      heartPop(-lost); AUDIO.sfx('down');
      await say('n', `Món quà ấy đã chạm đúng vào điều ${G.name} ghét nhất, đúng vào lúc quan trọng nhất. Mọi thiện cảm cô ấy dành cho bạn tan biến hoàn toàn.`);
    } else {
      const lost = 20 + Math.floor(Math.random() * 21); gain(id, -lost);
      await say('n', `Lời tỏ tình đi kèm một món quà cô ấy ghét. ${G.name} quay đi. Bạn đã đánh mất ${lost} điểm thiện cảm.`);
    }
    return;
  }
  const giftBonus = { love: 0.25, like: 0.1, neutral: 0 }[pref];
  await say(id, G.giftLine[pref], pref === 'love' ? 'blush' : pref === 'like' ? 'happy' : 'normal');
  const others = loversOf(id).filter(o => S.events.some(e => e.type === 'lover' && e.girl === o && e.knownBy.includes(id)));
  if (others.length) {
    UI.curX = others[0];
    await say(id, 'Cậu đang yêu {X} mà, đúng không? Mình biết hết rồi. Đừng đùa giỡn với trái tim người khác như thế.', id === 'tuyet' ? 'yan' : 'sad');
    UI.curX = null;
    gain(id, -12); g.confessCD = S.day + 4; return;
  }
  if (G.need && S.stats[G.need[0]] < G.need[1]) {
    await sayLines(G.confess.fail.map(t => [id, 'angry', t]));
    await say('n', G.confess.needText);
    gain(id, -6); g.confessCD = S.day + 3; return;
  }
  const chance = id === 'tuyet' ? 1 : Math.min(1, (100 - g.extra * 4) / 100 + giftBonus);
  if (Math.random() < chance) {
    await cutscene({ fx: 'confess', girl: id, title: 'Lời tỏ tình được đáp lại', lines: G.confess.ok.map((t, i) => [id, i === G.confess.ok.length - 1 ? 'happy' : 'blush', t]) });
    becomeLover(id); AUDIO.sfx('heart');
    toast(`${G.name} đã trở thành người yêu của bạn! Cây tình yêu (80 đến 100) giờ khó tăng hơn: cần hẹn hò hoàn hảo, kỷ vật và sự kiện đặc biệt.`, 6000);
  } else {
    await sayLines(G.confess.fail.map(t => [id, 'sad', t]));
    await say('n', 'Bạn đã để tình bạn kéo dài quá lâu. Ở trong friend zone càng lâu, lời tỏ tình càng khó thành.');
    gain(id, -8); g.confessCD = S.day + 3;
  }
}
// ---------- Táo Ngọt: các lối đi để làm bạn ----------
function tuyetFriendOpts() {
  const g = S.g.tuyet, t = total('tuyet'), ph = tuyetPhase(), opts = [];
  if (g.status === 'broken' || g.status === 'lover') return opts;
  // 1. Nói rõ lòng mình trước khi cô ấy tỏ tình
  if (g.status === 'none' && !g.friendOnly && !g.herConfessed && t >= 50)
    opts.push({ label: 'Nói rõ lòng mình', value: 'tu_clear', note: 'Nói rằng bạn chỉ coi cô ấy là bạn. Thiện cảm -5, ám ảnh -15, cô ấy sẽ không tỏ tình nữa' });
  // 2. Tự kể về người yêu trước khi tin đồn tới tai cô ấy
  const told = g.toldLover || [];
  for (const L of loversOf('tuyet').filter(i => !told.includes(i)))
    opts.push({ label: `Kể chuyện bạn đang yêu ${GIRLS[L].name}`, value: 'tu_tell_' + L, note: 'Cô ấy hơi buồn (ám ảnh +5), nhưng tin đồn về hai người sẽ không làm cô ấy ghen nữa' });
  // 3. Tiệc trà có thêm bạn
  if (ph === 'friend' || ph === 'soul') {
    for (const o of ['kieu', 'cuc']) {
      if (!S.g[o].met) continue;
      const block = t < 40 ? 'Cần thiện cảm 40 với Táo Ngọt' : total(o) < 30 ? `Cần thiện cảm 30 với ${GIRLS[o].name}` : S.g[o].status === 'broken' ? `${GIRLS[o].name} không muốn gặp bạn` : (g.teaDay || -99) > S.day - 5 ? 'Vừa tổ chức tiệc trà, đợi vài ngày nữa' : S.time > 19 * 60 ? 'Đã quá muộn' : S.energy < 15 ? 'Cần 15 thể lực' : '';
      opts.push({ label: `Rủ ${GIRLS[o].name} tới tiệc trà (2 giờ)`, value: 'tu_tea_' + o, disabled: !!block, note: block || 'Táo Ngọt có thêm bạn: ám ảnh -20 · -15 thể lực' });
    }
  }
  return opts;
}
async function tuyetClear() {
  const g = S.g.tuyet;
  await say('p', 'Táo Ngọt, mình muốn nói thật với cậu. Mình rất quý cậu, nhưng là quý như một người bạn. Mình không muốn cậu hiểu lầm.');
  await sayLines(TUYET_FRIEND.clear);
  g.friendOnly = true;
  gain('tuyet', -5); addObs(-15);
  toast('Táo Ngọt sẽ không tỏ tình với bạn nữa. Cứ giữ tình bạn này, cô ấy có thể trở thành tri kỷ.', 4500);
}
async function tuyetTell(L) {
  const g = S.g.tuyet;
  g.toldLover = g.toldLover || [];
  g.toldLover.push(L);
  // tin đồn cũ về hai người coi như cô ấy đã biết từ chính bạn
  for (const e of S.events) if (e.girl === L && !e.knownBy.includes('tuyet')) e.knownBy.push('tuyet');
  await say('p', `Táo Ngọt, mình muốn tự nói với cậu trước khi cậu nghe từ người khác. Mình đang yêu ${GIRLS[L].name}.`);
  await sayLines(TUYET_FRIEND.tell, L);
  gain('tuyet', -3); addObs(5);
}
async function tuyetTea(o) {
  const g = S.g.tuyet;
  if (!spend(120, 15)) return;
  g.teaDay = S.day;
  const T = TUYET_FRIEND.tea[o];
  await cutscene({ fx: 'love', girl: 'tuyet', title: 'Tiệc trà có thêm bạn', lines: [['n', '', T.intro]] });
  UI.girl = 'tuyet'; UI.expr = 'normal'; UI.girl2 = o; UI.expr2 = 'normal';
  await sayLines(T.lines);
  UI.girl2 = null; UI.speaking = null;
  addObs(-20); gain('tuyet', 3); gain(o, 3, 'normal', true);
  knowRel('tuyet', o);
  g.teaCount = (g.teaCount || 0) + 1;
  g.teaWith = g.teaWith || []; if (!g.teaWith.includes(o)) g.teaWith.push(o);
  toast(`Táo Ngọt có thêm một người bạn. Ám ảnh -20.`, 3500);
}
async function herConfession(id) {
  const G = GIRLS[id], g = S.g[id], t = total(id);
  if (g.status !== 'none' || g.herConfessed) return false;
  let ok = false, X = null;
  switch (id) {
    case 'ha': ok = !!g.jealousConfess || t >= 92; X = g.jealousConfess; break;
    case 'ngan': ok = t >= 80 && UI.place === 'doi' && S.time >= 20 * 60 && Math.random() < 0.7; break;
    case 'tuyet': ok = t >= 70 && !g.friendOnly; break;
    case 'suong': ok = t >= 88; break;
    case 'thuy': ok = g.letter; break;
    case 'cuc': ok = t >= 85 && g.dates >= 3; break;
    case 'kieu': ok = g.summoned; break;
  }
  if (!ok) return false;
  g.herConfessed = true;
  AUDIO.setTheme('love');
  await cutscene({ fx: 'confess', girl: id, title: `${G.name} tỏ tình với bạn`, lines: X ? G.herConfess.lines : (G.herConfess.linesNoX || G.herConfess.lines), X });
  const other = loversOf(id);
  const ans = [{ label: 'Đồng ý ♥', value: 1, note: other.length ? `Bạn đang là người yêu của ${other.map(o => GIRLS[o].name).join(', ')}...` : '' }];
  if (id === 'tuyet') ans.push({ label: 'Từ chối, nhưng xin được làm bạn', value: 2, note: 'Cô ấy buồn, nhưng vẫn là bạn bè' }, { label: 'Từ chối thẳng', value: 0, note: 'Ám ảnh tăng mạnh' });
  else ans.push({ label: 'Từ chối', value: 0 });
  const c = await choose(ans, null, false);
  if (c === 1) {
    await cutscene({ fx: 'confess', girl: id, title: 'Từ hôm nay, hai người là của nhau', lines: [[id, 'happy', G.herConfess.accept]] });
    becomeLover(id);
    if (id === 'ha' && X && relOf('ha', 'cuc') > 0.5 && id !== 'cuc') { /* Bánh Mật biết chuyện bạn thân được yêu */ }
  } else if (c === 2) {
    // Táo Ngọt: từ chối nhẹ nhàng, vẫn ở giai đoạn bạn bè
    g.rejectedHer = true; g.rejectKind = 'friend'; g.friendOnly = true;
    await say('p', 'Mình không thể đáp lại tình cảm của cậu. Nhưng mình rất quý cậu, và mình vẫn muốn làm bạn với cậu, nếu cậu cho phép.');
    await sayLines(TUYET_FRIEND.rejectSoft);
    g.obsession = Math.min(g.obsession, OBS_CAP.friend); addObs(15);
    toast('Táo Ngọt vẫn là bạn của bạn. Ở giai đoạn bạn bè, ám ảnh không thể dẫn tới kết cục xấu.', 4500);
  } else {
    g.rejectedHer = true;
    if (id === 'tuyet') g.rejectKind = 'hard';
    await say(id, G.herConfess.reject, id === 'tuyet' ? 'yan' : id === 'kieu' || id === 'ha' ? 'angry' : 'sad');
    const eff = { ha: -15, ngan: -10, tuyet: 0, suong: -5, thuy: -12, cuc: -8, kieu: -25 }[id];
    if (eff) gain(id, eff);
    if (id === 'tuyet') addObs(40);
    if (id === 'thuy') g.hiddenUntil = S.day + 3;
    if (id === 'ngan') skyMood('rain');
    // bạn thân của cô ấy sẽ biết chuyện
    for (const b of GIRL_IDS) if (b !== id && relOf(id, b) >= 0.6 && Math.random() < 0.7) { gain(b, -5, 'normal', true); S.gossipLog.push(`${S.day}: ${GIRLS[b].name} biết chuyện bạn từ chối ${G.name} và không vui.`); }
  }
  g.jealousConfess = null; g.letter = false; g.summoned = false;
  return true;
}
async function showProfile(id) {
  const G = GIRLS[id], g = S.g[id];
  const lovedGifts = Object.entries(g.knownGifts).map(([k, v]) => `<span class="gtag ${v}">${itemIcon(k)} ${ITEMS[k].name}</span>`).join(' ') || '<i>Chưa biết. Hãy thử tặng quà.</i>';
  const giftWhy = Object.entries(g.giftWhy || {}).map(([k, t]) => `<li><b>${itemIcon(k)} ${ITEMS[k].name}</b> (${g.knownGifts[k] === 'dislike' ? 'ghét' : 'rất thích'}): <i>${fmt(t)}</i></li>`).join('');
  const PR = { 2: ['love', '♥♥ Rất thích'], 1: ['like', '♥ Thích'], 0: ['neutral', 'Bình thường'], '-1': ['dislike', '✗ Không thích'] };
  const tried = Object.entries(g.placesTried || {}).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<span class="gtag ${PR[v][0]}">${DATE_PLACES[k].name}: ${PR[v][1]}</span>`).join(' ') || '<i>Chưa biết. Hãy thử rủ cô ấy đi chơi.</i>';
  const rels = RELATIONS.filter(r => (r[0] === id || r[1] === id) && relKnown(r)).map(r => `<li><b>${GIRLS[r[0] === id ? r[1] : r[0]].name}</b>: ${fmt(r[3])}</li>`).join('');
  const relCount = RELATIONS.filter(r => r[0] === id || r[1] === id).length, relGot = RELATIONS.filter(r => (r[0] === id || r[1] === id) && relKnown(r)).length;
  const seen = SCHEDULE[id].filter(e => g.seenAt.includes(e.p));
  const sched = seen.map(e => `${hhmm(e.f)}–${hhmm(e.t)}${e.days ? ' (' + e.days.map(d => ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][d]).join(', ') + ')' : ''}: ${LOC_NAMES[e.p]}`).join('<br>');
  const unseen = new Set(SCHEDULE[id].filter(e => !g.seenAt.includes(e.p)).map(e => e.p)).size;
  const facts = LORE[id].slice(0, g.lore).map(l => `<li>${fmt(l.fact)}</li>`).join('');
  const hk = Object.keys(ITEMS).find(k => ITEMS[k].heart === id);
  const por = (pe) => { const c = pe.querySelector('#profPortrait'); if (c) c.getContext('2d').drawImage(makePortrait(id, g.status === 'lover' ? 'blush' : 'normal'), 0, 0, 380, 520, 0, 0, 190, 260); };
  const head = (inner) => `<div class="prof"><div class="pcol"><canvas id="profPortrait" width="190" height="260"></canvas></div><div class="pcol2">${inner}</div></div>`;
  const pages = [
    { tab: 'Tổng quan', after: por, html: head(`<p><i>${LOOK[id]}</i></p>${heartBar(id)}
      <p><b>Trạng thái:</b> ${statusText(id)}${id === 'tuyet' && g.obsession > 0 ? ` · <span style="color:#8a1f3a">Ám ảnh ${Math.min(100, g.obsession)}/${Math.max(OBS_CAP[tuyetPhase()], Math.min(100, g.obsession))}</span>` : ''}</p>
      ${id === 'tuyet' ? `<p><small>${OBS_NOTE[tuyetPhase()]}</small></p>` : ''}
      <p><b>Tên thật:</b> ${g.nameKnown ? REAL_NAMES[id] : '<i>??? (chưa ai nói cho bạn)</i>'}</p>
      <p><b>Sinh nhật:</b> ${g.bdKnown ? 'ngày ' + BIRTHDAYS[id] : '<i>Cô ấy chưa kể</i>'}</p>`) },
    { tab: 'Tiểu sử', after: por, html: head(`<p><b>Những điều cô ấy đã kể</b> <small>(${g.lore}/${LORE[id].length})</small></p>${facts ? `<ul class="rels">${facts}</ul>` : '<p class="quiet">Bạn chưa biết gì nhiều về cô ấy. Hãy chọn "Hỏi chuyện" khi gặp.</p>'}${g.lore < LORE[id].length ? '<p class="quiet"><small>Càng thân, cô ấy càng kể nhiều hơn.</small></p>' : ''}`) },
    { tab: 'Sở thích', after: por, html: head(`<p><b>Quà đã tặng:</b> ${lovedGifts}</p>${giftWhy ? `<p><b>Vì sao cô ấy thích hay ghét:</b></p><ul class="rels">${giftWhy}</ul>` : ''}<p><b>Nơi đã hẹn hò:</b> ${tried}</p>`) },
    { tab: 'Lịch trình', after: por, html: head(`<p><b>Những nơi bạn từng gặp cô ấy:</b></p>${sched ? `<p><small>${sched}</small></p>` : '<p class="quiet">Chưa có.</p>'}${unseen ? `<p class="quiet"><small>Còn ${unseen} nơi khác cô ấy hay lui tới mà bạn chưa biết.</small></p>` : ''}`) },
    { tab: 'Quan hệ', after: por, html: head(`<p><b>Quen biết trong làng</b> <small>(đã biết ${relGot}/${relCount})</small></p>${rels ? `<ul class="rels">${rels}</ul>` : '<p class="quiet"><small>Chưa ai kể cho bạn.</small></p>'}
      <p><b>Cây tình yêu (80 đến 100):</b></p><ul class="rels"><li>Kỷ vật: ${g.heartGiven ? ITEMS[hk].name + ' ✓' : g.wishKnown ? `${ITEMS[hk].name}<br><small>Cách có: ${HEART_HOW[id]}</small>` : '<i>??? (khi đủ thân, cô ấy sẽ tự kể)</i>'}</li><li>Sự kiện đặc biệt: ${g.eventDone ? G.event.name + ' ✓' : `<i>???</i><br><small>Cách mở: ${G.event.hint}</small>`}</li></ul>`) },
  ];
  await tabbedPanel(pages, { title: `${G.name} <small>· ${G.role}</small>` });
}
const LOC_NAMES = { rung_san: 'Bãi săn trong rừng', tiem: 'Tiệm bánh', quan: 'Quán trọ', coixay: 'Cối xay gió', thuvien: 'Thư viện', dong: 'Đồng lúa', doihoa: 'Đồi hoa', vuon: 'Vườn táo', cho: 'Chợ làng', hodem: 'Bờ hồ', choi: 'Chòi phù thủy', vongnam: 'Vòng nấm trong rừng', ben: 'Bến hồ', hodong: 'Bờ đông hồ', vuonld: 'Vườn lâu đài', quangtruong: 'Quảng trường làng' };
function heartBar(id) {
  const g = S.g[id], t = total(id);
  const base = Math.min(80, g.aff), ex = g.extra;
  const col = g.status === 'lover' ? '#c8324a' : g.status === 'broken' ? '#888' : '#4f9a95';
  const cap = g.status === 'lover' ? loveCap(g) : 20;
  return `<div class="hbar"><div class="hb1" style="width:${base}%"></div><div class="hb2" style="left:80%;width:${ex}%;background:${col}"></div>${g.status === 'lover' ? `<div class="hcap" style="left:${80 + cap}%"></div>` : ''}<div class="hmark"></div><span>♥ ${t}/100</span></div>
  <div class="hleg"><span>0 đến 80: thiện cảm</span><span style="color:${col}">80 đến 100: ${g.status === 'lover' ? 'tình yêu (mở khóa ' + cap + '/20)' : 'friend zone'}</span></div>`;
}

// ---------- hẹn hò ----------
const PLACE_REACT = {
  2: ['(Mắt {G} sáng lên) Đây đúng là nơi mình thích nhất!', 'happy'],
  1: ['{G} gật đầu hài lòng.', 'normal'],
  0: ['{G} nhìn quanh, có vẻ bình thường.', 'normal'],
  '-1': ['{G} hơi nhăn mặt. Có vẻ cô ấy không thích nơi này lắm.', 'sad'],
};
async function doDate(id) {
  const G = GIRLS[id], g = S.g[id];
  const opts = Object.entries(DATE_PLACES).filter(([k]) => k !== 'laudai' || S.gatePass).map(([k, p]) => ({ label: p.name, value: k, note: p.desc }));
  opts.push({ label: 'Thôi', value: null });
  const pk = await choose(opts, `Rủ ${G.name} đi đâu?`);
  if (!pk) return;
  const start = S.time;
  if (!spend(180, 20, -15)) return;
  g.dated = S.day; g.dates++;
  const P = DATE_PLACES[pk];
  const tod = todOf(start + 60);
  sceneOn(pk === 'lang' ? 'inn' : P.region, id, 'happy', pk === 'lang' && tod !== 'night' ? 'day' : tod);
  await say(id, G.dateStart, 'happy');
  await say('n', `Bạn và ${G.name} đến ${P.name}. ${P.desc}`);
  const pref = G.places[pk] ?? 0;
  g.placesTried[pk] = pref;
  const pr = PLACE_REACT[String(clamp(pref, -1, 2))];
  await say('n', pr[0].replace('{G}', G.name)); setExpr(pr[1]);
  if (DATE_PLACE_LINE[id] && DATE_PLACE_LINE[id][pk]) await say(id, DATE_PLACE_LINE[id][pk], pr[1]);
  let score = pref === -1 ? -2 : pref;
  const qs = shuffle(G.talk.map((q, i) => i)).slice(0, 2);
  for (const qi of qs) {
    const q = G.talk[qi];
    await say(id, q.q, 'normal');
    const sc = await choose(shuffle(q.a).map(a => ({ label: a[0], value: a[1] })), null, false);
    score += sc;
    await say(id, sc === 2 ? pick(G.react.good) : sc === 1 ? pick(G.react.ok) : pick(G.react.bad), sc === 2 ? 'happy' : sc === 1 ? 'normal' : 'sad');
  }
  // sự kiện đặc biệt trong buổi hẹn
  if (g.status === 'lover' && !g.eventDone) {
    if ((id === 'ngan' && pk === 'doi' && start >= 19 * 60) || (id === 'thuy' && pk === 'ho' && start >= 17 * 60 && g.giftCount >= 3)) {
      await cutscene({ fx: 'love', girl: id, title: G.event.name, lines: G.event.lines });
      g.eventDone = true; gain(id, 6, 'heart');
    }
  }
  const perfect = score >= 5;
  const res = perfect ? 'good' : score >= 2 ? 'ok' : 'bad';
  await say(id, G.dateEnd[res], res === 'good' ? 'blush' : res === 'ok' ? 'happy' : 'sad');
  gain(id, clamp(Math.round(2 + score * 1.6), -6, 12));
  if (BIRTHDAYS[id] === S.day && res !== 'bad') { await say(id, BDAY_DATE[id], 'blush'); gain(id, 6); toast('Đi chơi đúng ngày sinh nhật: thiện cảm cộng thêm!'); }
  if (g.status === 'lover') {
    const lv = perfect ? 3 : score >= 3 ? 1 : 0;
    if (lv) gain(id, lv, 'love');
    if (perfect) toast('Buổi hẹn hoàn hảo! Cây tình yêu tăng thêm.');
    if (g.extra >= loveCap(g) && loveCap(g) < 20) toast(`Cây tình yêu với ${G.name} đã chạm trần. Cần ${!g.heartGiven ? 'kỷ vật' : ''}${!g.heartGiven && !g.eventDone ? ' và ' : ''}${!g.eventDone ? 'sự kiện đặc biệt' : ''} để mở khóa tiếp.`, 5000);
  }
  if (id === 'tuyet') addObs(-8);
  if (id === 'ngan' && perfect) skyMood('sun');
  logEvent('date', id, P.region);
  // Tóc Mây có thể tỏ tình dưới sao
  if (id === 'ngan' && pk === 'doi') await herConfession('ngan');
}

// ---------- lễ hội ----------
async function festival() {
  const FN = festivalOf(S.day) || 'Lễ hội';
  if (S.time < 18 * 60 || S.time >= 23 * 60) { toast(`${FN} bắt đầu lúc 18:00 tối nay ở quảng trường.`); return; }
  if (S.danced) { toast('Bạn đã khiêu vũ rồi. Lễ hội vẫn rộn ràng tiếng đàn.'); return; }
  const cand = GIRL_IDS.filter(i => S.g[i].met && total(i) >= 40 && S.g[i].status !== 'broken');
  const opts = cand.map(i => ({ label: `Mời ${GIRLS[i].name} khiêu vũ`, value: i, note: statusText(i) }));
  opts.push({ label: 'Chỉ đứng xem', value: null });
  const id = await choose(opts, `${FN}! ${FESTIVAL_NARR[S.day] || ''} Mời ai nhảy điệu valse đầu tiên? (Cả làng sẽ nhìn thấy)`);
  if (!id) return;
  S.danced = true;
  await cutscene({ fx: 'dance', girl: id, place: 'lang', tod: 'night', title: festivalOf(S.day) || 'Điệu valse đầu tiên', lines: [
    ['n', '', `Tiếng đàn lute vang lên. Bạn đưa tay về phía ${GIRLS[id].name}. Cả quảng trường dõi theo.`],
    [id, 'blush', DANCE_INVITE[id]],
    ['n', '', { spring: 'Hai người xoay tròn giữa mưa cánh hoa anh đào. Vòng hoa trên tóc khẽ rung theo nhịp đàn.', summer: 'Hai người xoay tròn dưới hàng trăm chiếc đèn lồng đang bay lên trời đêm. Đom đóm bay quanh như vỗ tay.', autumn: 'Hai người xoay tròn quanh đống lửa trại. Tàn lửa và lá đỏ bay lên theo từng bước nhảy.', winter: 'Hai người xoay tròn dưới tuyết rơi và cây thông lấp lánh. Hơi thở hòa thành làn khói trắng.' }[season()]],
    [id, 'happy', DANCE_AFTER[id]],
  ] });
  gain(id, 9); if (S.g[id].status === 'lover') gain(id, 3, 'love');
  toast(`Bạn đã chọn ${GIRLS[id].name} làm bạn nhảy: thiện cảm +9`, 3500);
  S.time = Math.min(S.time + 60, 23.9 * 60);
  logEvent('festival', id, 'lang');
}

// ================== NGÀY ĐÊM ==================
async function endDay(passout) {
  busy(true);
  try {
    if (passout) { S.money = Math.floor(S.money * 0.8); }
    nightGossip();
    for (const id of GIRL_IDS) { const g = S.g[id]; if (BIRTHDAYS[id] === S.day && g.bdKnown && total(id) >= 30 && g.gifted !== S.day && g.status !== 'broken') { g.bdForgot = true; S.news.push(`Hôm qua là sinh nhật của ${GIRLS[id].name}, và bạn đã không tặng gì.`); } }
    if (S.day >= DAYS_TOTAL) { save(); await finale(); return; }
    S.day++; syncSeason(); spawnPickups(); S.time = passout ? 9 * 60 : 6 * 60; S.energy = passout ? 50 : 100;
    S.px = 39 * T + 16; S.py = 29 * T + 16; S.dir = 'down'; S.danced = false;
    let notes = S.news.splice(0);
    { const rum = notes.filter(n => n.startsWith('🗣')); if (rum.length > 4) notes = [...notes.filter(n => !n.startsWith('🗣')), ...rum.slice(0, 4), `🗣 ...và ${rum.length - 4} tin đồn khác về bạn đang lan khắp làng. (Xem trong sổ tay, mục Tin đồn)`]; }
    if (passout) notes.unshift('Bạn ngất đi giữa đường lúc nửa đêm. Ai đó đã khiêng bạn về nhà. Mất 20% số xu.');
    // sự kiện buổi sáng
    const th = S.g.thuy; if (th.status === 'none' && !th.herConfessed && total('thuy') >= 82 && th.giftCount >= 5) { th.letter = true; notes.push('Dưới cửa có một lá thư thơm mùi nước hồ. Hãy đến bến hồ gặp Vỏ Sò.'); }
    const ki = S.g.kieu; if (ki.status === 'none' && !ki.herConfessed && total('kieu') >= 80 && S.stats.duyen >= 40) { ki.summoned = true; S.gatePass = true; notes.push('Một lính hầu để lại "Lệnh triệu kiến" niêm phong sáp hồng. Công chúa muốn gặp bạn.'); }
    if (tuyetPhase() === 'soul' && S.g.tuyet.obsession > 0) addObs(-3);
    if (S.g.tuyet.obsession >= (tuyetPhase() === 'friend' ? 45 : 60)) notes.push(pick(['Trước cửa nhà có một quả táo đỏ. Không có ai ở quanh đó.', 'Đêm qua bạn nghe tiếng bước chân dừng lại dưới cửa sổ.', 'Trên bậu cửa có một dải ruy băng đỏ buộc thành nơ. Táo Ngọt thích màu đỏ.']));
    // thời tiết
    const sea = season();
    const wchance = { spring: 0.22, summer: 0.15, autumn: 0.2, winter: 0.3 }[sea];
    S.weather = (S.day > 1 && !festivalOf(S.day) && !METEOR_DAYS.includes(S.day) && Math.random() < wchance) ? (sea === 'winter' ? 'snow' : 'rain') : 'sun';
    if (S.skyMood && !festivalOf(S.day) && !METEOR_DAYS.includes(S.day)) {
      if (S.skyMood === 'rain') { S.weather = sea === 'winter' ? 'snow' : 'rain'; notes.push(pick(['Mây đen kéo về từ phía cối xay gió, dày nhất ở đúng chỗ Tóc Mây hay ngồi.', 'Trời đổ mưa từ sáng sớm. Lũ cừu bên cối xay gió đứng im, như đang dỗ ai đó.'])); }
      else if (S.weather !== 'sun') { S.weather = 'sun'; notes.push('Đám mây đang kéo tới bỗng tách đôi, nhường chỗ cho nắng. Bên cối xay gió, có người đang hát khe khẽ.'); }
    }
    S.skyMood = null;
    if (S.weather === 'rain') notes.push('☂ Trời mưa. Đồi hoa vắng người, nhưng cá ở hồ cắn câu nhiều hơn.');
    if (S.weather === 'snow') notes.push('❄ Tuyết rơi dày. Đồi hoa vắng người, nhưng câu cá trên băng lại được nhiều.');
    const sfirst = SEASONS.find(x => x.from === S.day);
    if (sfirst) { const SI = SEASON_INFO[sfirst.id]; notes.unshift(`${SI.icon} <b>${SI.name} đã đến.</b> ${SI.intro}`); }
    // nhờ vả hết hạn và nhờ vả mới
    for (const r of S.reqs.filter(r => r.due < S.day)) { S.g[r.girl].missed = { item: r.item, day: r.due }; notes.push(`Bạn đã lỡ hẹn mang ${ITEMS[r.item].name} cho ${GIRLS[r.girl].name}. Lần tới gặp, có lẽ cô ấy sẽ nhắc chuyện này.`); }
    for (const r of S.reqs) if (r.due === S.day) notes.push(`📦 Hôm nay là hạn cuối mang ${ITEMS[r.item].name} cho ${GIRLS[r.girl].name}.`);
    S.reqs = S.reqs.filter(r => r.due >= S.day);
    if (S.reqs.length < 2 && Math.random() < 0.45) {
      const cand = GIRL_IDS.filter(i => S.g[i].met && total(i) >= 15 && S.g[i].status !== 'broken' && !S.reqs.some(r => r.girl === i));
      if (cand.length) {
        const gid = pick(cand), R = REQUESTS[gid], item = pick(R.items), d = 3;
        S.reqs.push({ girl: gid, item, due: Math.min(DAYS_TOTAL, S.day + d - 1) });
        notes.push(`${GIRLS[gid].name} nhờ bạn: "${R.line.replace('{I}', ITEMS[item].name).replace('{D}', d)}" (hạn hết ngày ${Math.min(DAYS_TOTAL, S.day + d - 1)})`);
      }
    }
    for (const id of GIRL_IDS) if (BIRTHDAYS[id] === S.day && S.g[id].bdKnown) notes.push(`🎂 Hôm nay là sinh nhật của ${GIRLS[id].name}! Quà tặng hôm nay được nhân đôi thiện cảm.`);
    if (MERCHANT_DAYS.includes(S.day)) notes.push('Lái buôn phương xa đã đến chợ làng (chỉ hôm nay).');
    if (festivalOf(S.day)) notes.push(`🎉 Hôm nay là ${festivalOf(S.day)}! Tối nay (18:00 đến 23:00) cả làng tụ họp ở quảng trường.`);
    if (festivalOf(S.day + 1)) notes.push(`Ngày mai là ${festivalOf(S.day + 1)}.`);
    if (METEOR_DAYS.includes(S.day)) notes.push('Đêm nay trời quang, nghe nói sẽ có mưa sao băng trên Đồi hoa.');
    if (S.day === DAYS_TOTAL) notes.push('Hôm nay là ngày cuối cùng của năm. Đêm giao thừa, con đường mây sẽ hiện ra.');
    if (S.day === DAYS_TOTAL - 5) notes.push('Còn 5 ngày nữa là hết năm.');
    save();
    await dayCard(notes);
  } finally { busy(false); }
}
async function dayCard(notes) {
  AUDIO.sfx('page');
  const head = `<div class="daycard"><div class="dc-orn">❦</div><h1>Ngày ${S.day}</h1><h3>${WEEKDAYS[weekday()]} · còn ${DAYS_TOTAL - S.day} ngày</h3>`;
  notes = notes.map(n => fmt(n));
  const groups = notes.length ? chunk(notes, 3) : [null];
  const pages = groups.map((g, k) => ({ tab: groups.length > 1 ? `Tin sáng ${k + 1}` : 'Tin sáng', html: head + (g ? '<ul>' + g.map(n => `<li>${n}</li>`).join('') + '</ul>' : '<p class="quiet">Một buổi sáng yên bình nữa ở làng Cổ Tích.</p>') + '</div>' }));
  await tabbedPanel(pages, { cls: 'pagepanel', footer: '<button data-close>Bắt đầu ngày mới ❧</button>' });
}

// ================== KẾT CỤC ==================
function computeEnding() {
  const ids = GIRL_IDS, lovers = ids.filter(i => S.g[i].status === 'lover');
  const maxed = lovers.filter(i => total(i) >= 100);
  if ((S.rmBuys || 0) >= 30 && (S.rmSells || 0) >= 10 && ids.every(i => total(i) < 40)) return { id: 'remarket' };
  const tu = S.g.tuyet;
  if (tu.obsession >= 100 && tuyetPhase() === 'bound' && !(tu.status === 'lover' && !lovers.some(i => i !== 'tuyet'))) return { id: 'apple' };
  if (maxed.length >= 2) return S.exposed ? { id: 'sandcastle' } : { id: 'crossroad', choices: maxed };
  if (maxed.length === 1) {
    const x = maxed[0];
    const shadow = ids.filter(i => i !== x && (total(i) >= 90 || S.g[i].status === 'lover')).sort((a, b) => total(b) - total(a))[0];
    if (shadow) return { id: 'echo_' + x, girl: x, shadow };
    return { id: 'true_' + x, girl: x };
  }
  if (lovers.length >= 2) return S.exposed ? { id: 'sandcastle' } : { id: 'twopaths' };
  if (lovers.length === 1) return { id: 'bud_' + lovers[0], girl: lovers[0] };
  if (ids.filter(i => total(i) >= 90).length >= 5) return { id: 'friends_all' };
  const best = ids.filter(i => S.g[i].status === 'bestfriend').sort((a, b) => total(b) - total(a));
  if (best.length) return { id: 'soul_' + best[0], girl: best[0] };
  const sum = ids.reduce((s, i) => s + total(i), 0);
  return { id: sum < 180 ? 'lonely' : 'harvest' };
}
function fateKey(id, endGirl) {
  const g = S.g[id];
  if (id === 'tuyet' && g.obsession >= 60 && endGirl !== 'tuyet') return 'obsessed';
  if (g.status === 'broken') return 'broken';
  if (g.status === 'lover') return 'lover';
  if (g.status === 'bestfriend') return 'best';
  if (g.rejectedHer) return 'rejected';
  return total(id) >= 60 ? 'high' : 'low';
}
async function finale() {
  mode = 'ending';
  sceneOn('doi', null, 'normal', 'night');
  AUDIO.setTheme('night');
  await say('n', 'Đêm giao thừa. Tuyết ngừng rơi, trăng tròn vằng vặc trên làng Cổ Tích. Từ phía chân trời, con đường mây trắng bạc dần hiện ra.');
  await say('n', 'Đã đến lúc câu chuyện của bạn có hồi kết.');
  // bảng tổng kết
  const row = id => `<tr><td><b>${GIRLS[id].name}</b> <small>${GIRLS[id].role}</small></td><td>${heartBar(id)}</td><td>${statusText(id)}</td></tr>`;
  const sumPages = chunk(GIRL_IDS, 4).map((ids, k, all) => ({ tab: `Trang ${k + 1}`, html: `<table class="summary">${ids.map(row).join('')}</table>` + (k === all.length - 1 ? `<p class="quiet">Duyên ${S.stats.duyen} · Trí ${S.stats.tri} · Sức ${S.stats.suc}${S.exposed ? ' · Chuyện tình tay ba của bạn đã bị lộ.' : ''}</p>` : '') }));
  await tabbedPanel(sumPages, { title: '❦ Tổng kết một năm ❦', footer: '<button data-close>Lật sang trang kết ❧</button>' });
  let E = computeEnding();
  if (E.id === 'crossroad') {
    await showEndingPages(SPECIAL_ENDINGS.crossroad.name, SPECIAL_ENDINGS.crossroad.text, null, 'night', true, false, 'crossroad');
    unlock('crossroad');
    sceneOn('doi', null, 'normal', 'night');
    const c = await choose(E.choices.map(i => ({ label: `Nắm tay ${GIRLS[i].name}`, value: i })), 'Con đường mây chỉ dẫn được hai người.', false);
    E = { id: 'true_' + c, girl: c, crossroad: true, left: E.choices.filter(i => i !== c) };
  }
  await playEnding(E);
  sceneOff();
  mode = 'title';
  try { localStorage.removeItem(SAVE_KEY); } catch (e) { }
  showTitle();
}
async function playEnding(E) {
  unlock(E.id);
  const [kind, gid] = E.id.split('_');
  const fateGirl = E.girl || null;
  let title = endingName(E.id), pages, girl = E.girl, tod = 'dusk', bad = false;
  if (E.id === 'remarket') {
    const SE = SPECIAL_ENDINGS.remarket;
    UI.endPlace = 'remarket';
    await showEndingPages(title, SE.text.map(t => fmt(t)), 'x', 'night', false, false, 'remarket');
    await packingScreen();
    UI.endPlace = 'remarket';
    await showEndingPages('Đơn hàng đầu tiên', SE.after.map(t => fmt(t)), 'x', 'night', false, false, 'remarket');
    pages = null;
  } else if (SPECIAL_ENDINGS[E.id]) { pages = SPECIAL_ENDINGS[E.id].text; bad = !!SPECIAL_ENDINGS[E.id].bad; tod = 'night'; girl = E.id === 'apple' ? 'tuyet' : null; }
  else {
    const G = GIRLS[gid];
    if (kind === 'true') { pages = G.trueEnding.slice(); if (E.crossroad) pages.push(`Phía sau, ${E.left.map(i => GIRLS[i].name).join(' và ')} đứng nhìn con đường mây khép lại. Không ai trong số họ biết rằng trái tim bạn từng chia đôi. Có lẽ như vậy là tốt nhất.`); }
    else if (kind === 'echo') { pages = [G.trueEnding[0], G.trueEnding[1], GIRLS[E.shadow].echoShadow, 'Hạnh phúc nào cũng có cái giá của nó. Ở một góc làng, có người đã lặng lẽ nhường bạn cho người khác.']; tod = 'dusk'; }
    else if (kind === 'bud') pages = [`Bạn không đi theo con đường mây. Bạn ở lại, vì ${G.name}.`, G.budLine, 'Câu chuyện của hai người mới chỉ ở trang đầu. Nhưng trang đầu nào trong truyện cổ tích cũng bắt đầu như thế: "Ngày xửa ngày xưa..."'];
    else if (kind === 'soul') pages = [`Một năm khép lại không có tình yêu nào nở hoa. Nhưng có một tình bạn còn bền hơn thế.`, G.soulLine, `Có lẽ ở một câu chuyện khác, bạn đã nói lời yêu sớm hơn. Còn ở câu chuyện này, ${G.name} là người bạn quý nhất đời bạn.`];
    const place = Object.entries(G.places).sort((a, b) => b[1] - a[1])[0][0];
    UI.endPlace = place === 'lang' ? 'lang' : DATE_PLACES[place].region;
  }
  if (bad) AUDIO.sfx('bad');
  if (pages) await showEndingPages(title, pages.map(t => fmt(t)), girl, tod, false, bad, E.id);
  // số phận các cô gái
  const fateItems = GIRL_IDS.filter(i => i !== fateGirl && !(E.id === 'apple' && i === 'tuyet')).map(i => {
    const G = GIRLS[i], st = S.g[i].status;
    let f;
    if (E.id === 'apple') f = `${G.name} không bao giờ biết bạn đã đi đâu. Chỉ có vườn táo là biết.`;
    else if (E.id === 'remarket') f = `${G.name} vẫn sống tiếp câu chuyện của mình ở làng Cổ Tích. Thỉnh thoảng, cô ấy nhận được một món đồ cũ gửi tới từ một thời không lạ, không ghi tên người gửi.`;
    else if (E.id === 'sandcastle' && st === 'lover') f = G.fate.broken;
    else if (E.left && E.left.includes(i)) f = G.echoShadow;
    else if (E.id === 'twopaths' && st === 'lover') f = `${G.name} đợi bạn ở chỗ hẹn cũ rất lâu, nhưng bạn không bao giờ đến.`;
    else if (fateGirl && st === 'lover') f = G.echoShadow;
    else { const k = fateKey(i, fateGirl); f = G.fate[k] || G.fate.low; }
    return `<li><b>${G.name}</b>: ${fmt(f)}</li>`;
  });
  const got = gallery().length;
  const fp = chunk(fateItems, 4).map((it, k) => ({ tab: `Trang ${k + 1}`, html: `<ul class="fates">${it.join('')}</ul>` }));
  fp.push({ tab: 'Kết cục', html: `<p class="endstamp">Kết cục: <b>${title}</b><br><small>Đã mở khóa ${got}/${ALL_ENDINGS.length} kết cục</small></p>` });
  await tabbedPanel(fp, { title: '❦ Về sau... ❦', footer: (i) => i === fp.length - 1 ? '<button data-close>Gấp sách lại ❧</button>' : '<button data-close>Bỏ qua ❧</button>' });
}
async function packingScreen() {
  AUDIO.sfx('magic');
  const owned = ['tai_nghe', 'giao_trinh', 'quat_mini', 'the_ktx'].filter(k => has(k));
  const list = [
    ['🐸', 'Cóc Hết Tiền (tự nhảy vào)'],
    ['📒', `Sổ đơn hàng (${S.rmBuys || 0} mua, ${S.rmSells || 0} ký gửi)`],
    ['🪙', `Túi ${S.money} xu làng Cổ Tích`],
    ...owned.map(k => [{ tai_nghe: '🎧', giao_trinh: '📘', quat_mini: '🌀', the_ktx: '🪪' }[k], ITEMS[k].name]),
    ['🌼', 'Hoa dại ép khô để nhớ làng'],
    ['🗺️', 'Bản đồ đường về Hòa Lạc'],
    ['🎟️', 'Vé thời không (ký tên: X)'],
  ];
  const p = panel(`<div class="rm pack">
    <div class="rmhead">${toadSvg(36)}<b>ReMarket</b><span class="rmh2">Chuẩn bị hành lý</span><span class="rmtag">Du hành thời không</span></div>
    <canvas id="packcv" width="420" height="250"></canvas>
    <ul class="packlist">${list.map(([e, t], i) => `<li id="pk${i}"><span class="ck">☐</span> ${e} ${t}</li>`).join('')}</ul>
    <div class="pbar"><div id="pfill"></div></div><div id="plabel" class="plabel">Đang xếp đồ vào vali...</div>
    <div class="packbtns"><a class="rmbtn" href="${REMARKET_URL}" target="_blank" rel="noopener">Điểm đến: ReMarket → remarketvn.work</a><button id="pgo" class="rmclose" disabled>Bước qua cổng ❧</button></div></div>`, 'rmpanel wide');
  busy(true);
  const cvs = $('packcv'), c = cvs.getContext('2d');
  let packed = 0, t0 = performance.now(), done = false, closing = 0;
  const flying = [];
  const tick = () => {
    if (!document.body.contains(cvs)) return;
    const t = (performance.now() - t0) / 1000;
    c.clearRect(0, 0, 420, 250);
    // cổng thời không phía sau
    for (let k = 0; k < 6; k++) { c.strokeStyle = `rgba(${k % 2 ? '0,229,255' : '255,46,147'},${(0.5 - k * 0.07) * (0.4 + packed / list.length)})`; c.lineWidth = 3; c.beginPath(); c.ellipse(320, 100, 80 - k * 10, 70 - k * 9, t * (k % 2 ? 1 : -1) * 0.6 + k, 0, PI2); c.stroke(); }
    // vali cổ điển
    const vx = 60, vy = 150, vw = 230, vh = 80, open = 1 - Math.min(1, closing);
    const landed = flying.filter(f => f.p >= 1).length;
    if (open > 0) {
      c.fillStyle = '#8a5a34'; c.beginPath(); c.roundRect(vx, vy - 74 * open, vw, 74 * open + 6, 10); c.fill();
      c.fillStyle = '#c96a9a'; c.beginPath(); c.roundRect(vx + 8, vy - 74 * open + 8, vw - 16, Math.max(0, 74 * open - 12), 6); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 1; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(vx + 14 + k * 28, vy - 74 * open + 10); c.lineTo(vx + 14 + k * 28, vy - 4); c.stroke(); }
    }
    c.fillStyle = '#7a4a2a'; c.beginPath(); c.roundRect(vx, vy, vw, vh, 12); c.fill();
    if (open > 0.05) {
      c.fillStyle = '#2b1a10'; c.beginPath(); c.roundRect(vx + 8, vy + 4, vw - 16, 30 * open, 6); c.fill();
      c.font = '20px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (let i = 0; i < landed; i++) c.fillText(flying[i].e, vx + 24 + (i % 8) * 26, vy + 16 - Math.floor(i / 8) * 6);
    }
    c.fillStyle = '#5a341c'; c.fillRect(vx, vy + 40, vw, 6);
    c.strokeStyle = '#d9b26a'; c.lineWidth = 3; c.beginPath(); c.roundRect(vx + 4, vy + 4, vw - 8, vh - 8, 9); c.stroke();
    for (const [sx, sy, col, txt] of [[vx + 44, vy + 62, '#ff2e93', 'ReMarket'], [vx + 120, vy + 64, '#e9d3a6', 'Làng Cổ Tích'], [vx + 192, vy + 60, '#00e5ff', 'Hòa Lạc']]) { c.save(); c.translate(sx, sy); c.rotate(-0.12); c.fillStyle = col; c.beginPath(); c.roundRect(-32, -10, 64, 20, 6); c.fill(); c.fillStyle = '#1a1020'; c.font = 'bold 10px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 1); c.restore(); }
    c.fillStyle = '#d9b26a'; c.fillRect(vx + 20, vy + 2, 10, 8); c.fillRect(vx + vw - 30, vy + 2, 10, 8);
    if (open < 0.05) { c.strokeStyle = '#5a341c'; c.lineWidth = 6; c.beginPath(); c.roundRect(vx + vw / 2 - 24, vy - 16, 48, 20, 8); c.stroke(); }
    // đồ bay vào vali
    for (const f of flying) { if (f.p >= 1) continue; f.p = Math.min(1, f.p + 0.035); const tx = vx + 24 + (f.i % 8) * 26, ty = vy + 16; const x = 330 + (tx - 330) * f.p, y = 100 + (ty - 100) * f.p - Math.sin(f.p * Math.PI) * 60; c.font = `${30 - f.p * 10}px serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(f.e, x, y); }
    if (done) closing += 0.04;
    requestAnimationFrame(tick);
  };
  tick();
  await new Promise(res => {
    const step = () => {
      if (packed < list.length) {
        flying.push({ e: list[packed][0], i: packed, p: 0 });
        const li = $('pk' + packed); if (li) { li.classList.add('done'); li.querySelector('.ck').textContent = '☑'; }
        AUDIO.sfx('blip');
        packed++;
        $('pfill').style.width = Math.round(packed / list.length * 100) + '%';
        $('plabel').textContent = packed < list.length ? `Đang xếp đồ vào vali... ${Math.round(packed / list.length * 100)}%` : 'Đang mở cổng thời không... 100%. Cổng đã mở!';
        setTimeout(step, 650);
      } else {
        done = true; AUDIO.sfx('magic');
        const go = $('pgo'); go.disabled = false; go.focus();
        go.onclick = () => res();
        panelClose = () => res();
      }
    };
    setTimeout(step, 700);
  });
  panelClose = null; closePanel(); busy(false);
}
async function showEndingPages(title, pages, girl, tod, noStamp, bad, endId) {
  sceneOn(UI.endPlace || 'doi', girl, bad ? 'yan' : 'happy', tod);
  // ảnh riêng của từng kết cục (end_<mã>), nếu chưa có thì dùng ảnh kết cục chung của cô ấy
  const endImg = (endId && IMG['cg_end_' + endId]) || (girl && !bad && IMG['cg_ending_' + girl]);
  if (endImg) { UI.cg = endImg; UI.cgT0 = tNow; }
  UI.endPlace = null;
  AUDIO.setTheme(bad ? 'sad' : 'love');
  for (let i = 0; i < pages.length; i++) {
    AUDIO.sfx('page');
    const txt = pages[i];
    const first = i === 0;
    const p = panel(`<div class="endpage ${bad ? 'bad' : ''}">${first ? `<div class="etitle">${title}</div>` : ''}
      <p>${first ? `<span class="dropcap">${txt[0]}</span>${txt.slice(1)}` : txt}</p>
      <div class="epnum">❦ ${i + 1} / ${pages.length} ❦</div>
      <button data-close>${i < pages.length - 1 ? 'Trang sau ❧' : 'Hết ❧'}</button></div>`, 'endpanel');
    await waitPanelClose(p);
  }
}

// ================== MÀN HÌNH TIÊU ĐỀ ==================
let titleT = 0;
function renderTitle(dt) {
  titleT += dt;
  if (IMG.title) {
    drawCover(ctx, IMG.title, VW, VH, titleT, true);
    // ảnh bìa có thể tải xong sau khi màn hình chính đã hiện: đổi bố cục ngay khi có ảnh
    const tp = $('panel'); if (tp.classList.contains('titlepanel') && !tp.classList.contains('withart')) tp.classList.add('withart');
  }
  else {
  ctx.drawImage(makeScene('doi', 'dusk'), 0, 0);
  ctx.drawImage(makePortrait('ngan', 'happy'), 0, 0, 380, 520, 40, 250, 190, 260);
  ctx.drawImage(makePortrait('cuc', 'happy'), 0, 0, 380, 520, 160, 290, 190, 260);
  ctx.drawImage(makePortrait('kieu', 'normal'), 0, 0, 380, 520, 720, 250, 190, 260);
  ctx.drawImage(makePortrait('ha', 'blush'), 0, 0, 380, 520, 610, 300, 190, 260);
  }
  if (PETALS.length < 30 && Math.random() < 0.2) PETALS.push({ x: rnd(0, VW), y: -10, vx: rnd(8, 25), vy: rnd(15, 30), r: rnd(0, 6) });
  for (const p of PETALS) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = 'rgba(240,180,190,0.85)'; ell(ctx, 0, 0, 6, 3.4); ctx.restore(); }
  for (let i = PETALS.length - 1; i >= 0; i--) if (PETALS[i].y > VH + 10) PETALS.splice(i, 1);
  vintageWash(ctx, VW, VH, 1);
}
function showTitle() {
  mode = 'title'; CUR_SEASON = 'spring';
  const hasSave = !!loadSave();
  const got = gallery().length;
  const p = panel(`<div class="titlebox"><div class="tsub">❦ Một câu chuyện tình trong làng cổ tích ❦</div>
    <h1 class="gold">Ngày Xửa Ngày Xưa</h1>
    <div class="tsub2">Bốn mùa · Bốn mươi ngày · Bảy trái tim · ${ALL_ENDINGS.length} cái kết</div>
    <div class="tmenu">
      ${hasSave ? '<button id="bCont">Đọc tiếp trang dang dở</button>' : ''}
      <button id="bNew">Mở trang sách mới</button>
      <button id="bGal">Những cái kết đã mở (${got}/${ALL_ENDINGS.length})</button>
      <button id="bHelp">Cách chơi</button>
    </div><div class="tfoot">Mũi tên / WASD: đi · E / Space: tương tác · J: sổ tay · M: bản đồ · N: nhạc</div></div>`, 'titlepanel');
  if ($('bCont')) $('bCont').onclick = () => { AUDIO.init(); S = loadSave(); closePanel(); startPlay(); };
  $('bNew').onclick = async () => { AUDIO.init(); await newGame(); };
  $('bGal').onclick = () => showGallery();
  $('bHelp').onclick = () => showHelp(true);
}
async function newGame() {
  const p = panel(`<div class="daycard"><div class="dc-orn">❦</div><h2>Tên của lữ khách</h2>
    <input id="pname" maxlength="14" value="Lữ Khách" autocomplete="off"><br><button id="bGo">Bắt đầu ❧</button></div>`, 'pagepanel');
  $('pname').focus(); $('pname').select();
  await new Promise(res => { $('bGo').onclick = res; $('pname').onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') res(); }; });
  const name = ($('pname').value || 'Lữ Khách').trim().slice(0, 14) || 'Lữ Khách';
  closePanel();
  S = newState(name);
  mode = 'busy';
  busy(true);
  sceneOn('lang', null, 'normal', 'dawn');
  AUDIO.setTheme('day');
  const intro = [
    'Ngày xửa ngày xưa, ở một vương quốc nằm giữa những trang sách cũ, có một ngôi làng chỉ hiện ra trong một năm cổ tích: bốn mùa, mỗi mùa mười ngày.',
    `Bà của ${S.name} sống ở đó suốt đời. Khi bà mất, bà để lại cho cháu một căn nhà nhỏ, một chiếc chìa khóa, và một lời dặn:`,
    '"Con đường mây chỉ mở ra vào đêm giao thừa cuối năm. Bốn mùa, bốn mươi ngày. Hãy sống cho trọn, và tìm người con muốn nắm tay khi bước lên con đường ấy."',
    'Bạn đặt chân đến làng Cổ Tích vào một buổi sáng đầu xuân. Hoa anh đào vừa nở, cối xay gió kẽo kẹt, mùi bánh táo thơm lừng, và ở đâu đó, tiếng ai hát bên hồ.',
    'Trong làng có bảy cô gái. Mỗi người là một câu chuyện cổ tích chưa có hồi kết.',
  ];
  for (const t of intro) await say('n', t);
  sceneOff(); busy(false);
  await showHelp(false);
  startPlay();
  save();
}
function startPlay() {
  mode = 'play'; busyDepth = 0; lastRegion = ''; syncSeason();
  if (!S.pickups || (!S.pickups.length && !S.pickDay)) { spawnPickups(); S.pickDay = S.day; }
  AUDIO.setTheme(todOf(S.time) === 'night' ? 'night' : 'day');
}
async function showGallery() {
  const got = gallery();
  const li = id => `<li class="${got.includes(id) ? 'got' : ''}">${got.includes(id) ? endingName(id) : '???'}</li>`;
  const groups = [
    ['Cổ tích', ALL_ENDINGS.filter(e => e.startsWith('true_'))],
    ['Khúc vĩ thanh', ALL_ENDINGS.filter(e => e.startsWith('echo_'))],
    ['Chớm nở', ALL_ENDINGS.filter(e => e.startsWith('bud_'))],
    ['Tri kỷ', ALL_ENDINGS.filter(e => e.startsWith('soul_'))],
    ['Đặc biệt', ALL_ENDINGS.filter(e => !/^(true|echo|bud|soul)_/.test(e))],
  ];
  const pages = groups.map(([n, ids]) => ({ tab: n, html: `<p class="quiet">${got.length}/${ALL_ENDINGS.length} đã mở khóa</p><ul class="gal">${ids.map(li).join('')}</ul>` }));
  pages.push({ tab: 'Bí mật', html: `<p class="quiet">🐸 Bí mật chợ thời không: <b>${secretFound() ? 'Đã khám phá' : '???'}</b> <small>(không tính là kết cục)</small></p>
    <p class="quiet"><small>Gợi ý: mỗi cô gái có 4 cái kết (Cổ tích, Khúc vĩ thanh, Tình đầu chớm nở, Tri kỷ). Còn có những cái kết cho kẻ bắt cá nhiều tay, cho người ở giữa ngã ba, cho người bị một trái tim ôm quá chặt... và cả cho kẻ chẳng mê ai, chỉ mê săn đồ cũ.</small></p>` });
  await tabbedPanel(pages, { title: '❦ Những cái kết ❦' });
  busyDepth = 0; if (mode === 'title') showTitle();
}
const HELP_PAGES = [
  { tab: 'Cơ bản', html: `<div class="help">
<p><b>Mục tiêu.</b> Bạn có đúng <b>${DAYS_TOTAL} ngày</b>. Hết ngày ${DAYS_TOTAL} mới tổng kết và mở kết cục, tùy vào thiện cảm của bảy cô gái dành cho bạn.</p>
<p><b>Thời gian.</b> Đồng hồ chạy khi bạn đi lại. Mỗi việc đều tốn thời gian. Hãy về nhà ngủ trước 24:00, nếu không bạn sẽ ngất giữa đường và mất 20% số xu. Mỗi cô gái có lịch trình riêng theo giờ và theo thứ (xem trong hồ sơ).</p>
<p><b>Chỉ số.</b> Duyên (hát ở quán trọ, chép thơ), Trí (đọc sách), Sức (đốn củi, săn bắn, gặt lúa). Có cô gái đòi hỏi chỉ số mới chịu nhận lời tỏ tình.</p></div>` },
  { tab: 'Thiện cảm', html: `<div class="help">
<p><b>Thiện cảm 0 đến 100.</b> Trò chuyện, hỏi chuyện (mỗi lần mất 1 giờ), tặng quà (mỗi việc mỗi ngày một lần), rủ đi chơi. Hồ sơ trong sổ tay chỉ ghi những gì bạn đã trải qua hoặc được các cô kể: tiểu sử, quan hệ, sinh nhật, nơi hẹn hò hợp ý, nơi cô ấy hay lui tới. Từ <b>80</b> trở lên bạn có thể <b>tỏ tình</b>, và phải trao kèm một món quà: quà cô ấy thích giúp dễ thành công hơn, còn quà cô ấy ghét có thể làm tụt một phần hoặc tụt sạch thiện cảm.</p>
<p>• Nếu thành người yêu: 80 đến 100 là <b>cây tình yêu</b>, rất khó tăng. Cần những buổi hẹn hoàn hảo, trao <b>kỷ vật</b> riêng của cô ấy, và kích hoạt <b>sự kiện đặc biệt</b>. Thiếu một trong hai thì cây tình yêu sẽ chạm trần.</p>
<p>• Nếu không tỏ tình: điểm vẫn tăng tới 100 nhưng đó là cây <b>friend zone</b>. Ở đó càng lâu thì tỏ tình càng dễ thất bại. Đủ 100 thì cô ấy coi bạn là tri kỷ, mãi mãi.</p>
<p><b>Các cô gái có thể chủ động tỏ tình</b> trong những hoàn cảnh nhất định. Đồng ý hay từ chối đều thay đổi số phận của cô ấy, và của cả những người bạn thân của cô ấy.</p></div>` },
  { tab: 'Tin đồn & kỷ vật', html: `<div class="help">
<p><b>Tin đồn.</b> Các cô gái quen biết nhau. Họ có thể tình cờ thấy, hoặc nghe bạn bè kể chuyện bạn đi chơi, tặng quà, yêu ai. Càng thân nhau thì tin càng lan nhanh. Người yêu bạn mà phát hiện bạn bắt cá hai tay thì... hãy cẩn thận.</p>
<p><b>Nhặt đồ.</b> Mỗi sáng, hoa dại, nấm, tổ mật và lông chim mọc ngẫu nhiên trên đồi hoa, trong rừng và quanh làng (nhiều ít tùy mùa). Thấy vật lấp lánh thì đi tới, bấm E để nhặt.</p>
<p><b>Kỷ vật.</b> Khi đủ thân (thiện cảm 70), cô ấy sẽ tự kể mình mong kỷ vật gì. Hoặc hỏi Phù thủy X (phí toàn bộ tiền tiết kiệm, cần ít nhất 500 xu). Đôi khi, khi đã là người yêu và mọi thứ đủ đầy, chính cô ấy sẽ đưa cho bạn kỷ vật hoặc nguyên liệu kèm một lời ẩn ý.</p>
<p><b>Kỷ vật cũng là quà.</b> Khi chưa ai kể, bạn chỉ biết đó là một món đồ đặc biệt chứ không biết nó dành cho ai. Bạn có thể tặng kỷ vật cho bất kỳ cô gái nào, và mỗi người phản ứng một kiểu. Nếu sau này cần lại, hãy chọn "Đòi lại": có người trả ngay, có người ra thử thách, có người nhất quyết không trả.</p>
<p><b>Nơi tìm kỷ vật</b> rải khắp làng: bình minh trong rừng, mưa sao băng trên đồi hoa, đáy hồ, giá sách cao nhất, bàn chế tác, lò bánh, và cả lái buôn phương xa (chỉ đến vào các ngày ${MERCHANT_DAYS.join(', ')}).</p>
<p><b>Bốn mùa.</b> Xuân (ngày 1 đến 10), Hạ (11 đến 20), Thu (21 đến 30), Đông (31 đến 40). Mỗi mùa có một lễ hội khiêu vũ vào buổi tối: ${Object.entries(FESTIVALS).map(([d, n]) => n + ' (ngày ' + d + ')').join(', ')}. Mùa đông ruộng và đồi hoa phủ tuyết, nhưng câu cá trên băng lại được nhiều.</p>
<p><b>Sinh nhật, nhờ vả, thời tiết.</b> Mỗi cô có một ngày sinh nhật (cô ấy tự nói khi đã thân). Đúng ngày sinh nhật, trò chuyện, quà và đi chơi đều được thêm điểm, nhưng làm hỏng thì cũng bị trừ nặng hơn; quên thì hôm sau cô ấy sẽ nhắc. Thỉnh thoảng các cô nhờ bạn tìm đồ trong 3 ngày. Ngày hạn cuối cô ấy sẽ nhắc; lỡ hẹn thì lần gặp sau cô ấy sẽ nhắc lại và thiện cảm thay đổi tùy tính cách (đưa muộn vẫn gỡ lại được một phần). Có ngày trời mưa. Xem tất cả trong tab Lịch của sổ tay.</p></div>` },
  { tab: 'ReMarket & phím', html: `<div class="help">
<p><b>ReMarket.</b> Đi xuyên vườn táo về phía nam là tới chợ đồ cũ của Phù thủy X. Đồ cũ rẻ hơn một nửa, nhưng mỗi cô gái phản ứng một kiểu: có người thích những món đồ đã có câu chuyện, có người thấy bị xúc phạm. Ký gửi ở đây được giá hơn chợ làng. Khi được nhờ tìm đồ, có thể hỏi Phù thủy X chỗ tìm (phí một nửa số xu đang có) hoặc nhờ bà lấy giúp luôn (phí toàn bộ số xu), cần có ít nhất 60 xu.</p>
<p><b>Phím.</b> Mũi tên/WASD: đi (giữ Shift để chạy) · E/Space/Enter: tương tác, qua thoại · 1 đến 9: chọn · ← → hoặc nút ◀ ▶: đổi tab, đổi trang · J: sổ tay · M: bản đồ · N: nhạc · Esc: menu.</p></div>` },
];
async function showHelp(fromTitle) {
  await tabbedPanel(HELP_PAGES, { title: '❦ Cách chơi ❦', footer: '<button data-close>Đã hiểu ❧</button>' });
  busyDepth = 0;
  if (fromTitle && mode === 'title') showTitle();
}

// ---------- Sổ tay ----------
const JOURNAL_TABS = ['Các cô gái', 'Lịch', 'Bản đồ', 'Túi đồ', 'Quan hệ', 'Tin đồn', 'Cách chơi'];
function journalPages() {
  const pages = [];
  const card = id => {
    const g = S.g[id], G = GIRLS[id];
    if (!g.met) return `<div class="jcard unk"><canvas data-por="" width="80" height="100"></canvas><div><b>???</b><br><small>Chưa gặp</small></div></div>`;
    const w = girlWhere(id);
    return `<div class="jcard" data-act="girl" data-v="${id}"><canvas data-por="${id}" width="80" height="100"></canvas><div><b>${G.name}</b> <small>${G.role}</small>${heartBar(id)}<small>${statusText(id)} · Đang ở: ${w ? (w.loc === 'festival' ? 'Lễ hội' : g.seenAt.includes(w.loc) ? LOC_NAMES[w.loc] : 'Không rõ') : 'Không rõ'}</small></div></div>`;
  };
  const drawPors = (p) => p.querySelectorAll('canvas[data-por]').forEach(c => { const id = c.dataset.por; const cc = c.getContext('2d'); if (id) { const [sx, sy, sw, sh] = avatarCrop(id); cc.drawImage(makePortrait(id, 'normal'), sx, sy, sw, sh, 0, 0, 80, 100); } else { cc.fillStyle = '#d9c9a5'; cc.fillRect(0, 0, 80, 100); cc.fillStyle = '#8a6a3a'; cc.font = '40px serif'; cc.textAlign = 'center'; cc.fillText('?', 40, 65); } });
  for (const ids of chunk(GIRL_IDS, 4)) pages.push({ tab: 'Các cô gái', after: drawPors, html: '<div class="jgirls">' + ids.map(card).join('') + '</div><p class="quiet"><small>Bấm vào một cô gái để xem hồ sơ.</small></p>' });
  // lịch: mỗi mùa một trang
  for (const SE of SEASONS) {
    let cells = '';
    for (let d = SE.from; d <= SE.to; d++) {
      const ic = [];
      if (festivalOf(d)) ic.push(`<span title="${festivalOf(d)}">🎉</span>`);
      if (MERCHANT_DAYS.includes(d)) ic.push('🧳');
      if (METEOR_DAYS.includes(d)) ic.push('🌠');
      for (const id of GIRL_IDS) if (BIRTHDAYS[id] === d && S.g[id].bdKnown) ic.push(`<span title="Sinh nhật ${GIRLS[id].name}">🎂${GIRLS[id].name}</span>`);
      for (const r of S.reqs) if (r.due === d) ic.push(`<span title="Hạn nhờ vả">📦${GIRLS[r.girl].name}</span>`);
      if (d === DAYS_TOTAL) ic.push('🌙');
      cells += `<div class="cday ${d < S.day ? 'past' : ''} ${d === S.day ? 'today' : ''}"><b>${d}</b><small>${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][(d - 1) % 7]}</small><div>${ic.join(' ')}</div></div>`;
    }
    const fest = Object.keys(FESTIVALS).map(Number).find(d => d >= SE.from && d <= SE.to);
    pages.push({ tab: 'Lịch', html: `<h3>${SEASON_INFO[SE.id].icon} ${SEASON_INFO[SE.id].name} · ngày ${SE.from} đến ${SE.to}</h3><div class="cal cal5">${cells}</div><p class="quiet"><small>🎉 ${FESTIVALS[fest]} (ngày ${fest}) · 🧳 Lái buôn · 🌠 Sao băng · 🎂 Sinh nhật · 📦 Hạn nhờ vả${SE.id === 'winter' ? ' · 🌙 Đêm giao thừa' : ''}</small></p>` });
  }
  pages.push({ tab: 'Lịch', html: '<h3>Đang được nhờ</h3>' + (S.reqs.length ? '<ul class="rels">' + S.reqs.map(r => `<li><b>${GIRLS[r.girl].name}</b> cần ${ITEMS[r.item].name}, hạn hết ngày ${r.due}${has(r.item) ? ' (đã có trong túi)' : ''}${r.hint ? `<br><small>Phù thủy X chỉ: ${r.hint}</small>` : ''}</li>`).join('') + '</ul>' : '<p class="quiet">Hiện không ai nhờ bạn việc gì.</p>') + `<h3>Thời tiết hôm nay</h3><p class="quiet">${S.weather === 'rain' ? '☂ Trời mưa' : S.weather === 'snow' ? '❄ Tuyết rơi' : '☀ Trời quang'}</p>` });
  pages.push({ tab: 'Bản đồ', after: (p) => drawMinimap(p.querySelector('#minimap')), html: '<canvas id="minimap" width="700" height="504"></canvas><p class="quiet"><small>Chấm đỏ: bạn. Chỉ hiện cô gái đang ở nơi bạn từng gặp cô ấy. Chấm màu nhỏ: hoa dại, nấm, tổ mật, lông chim đang nằm trên đất.</small></p>' });
  const its = Object.keys(S.items);
  const stat = `<p class="quiet">Xu: ${S.money} · Duyên ${S.stats.duyen} · Trí ${S.stats.tri} · Sức ${S.stats.suc} · Làm ở tiệm bánh: ${S.bakeShifts} lần${S.x && S.x.met ? ` · ReMarket: mua ${S.rmBuys || 0}, ký gửi ${S.rmSells || 0}` : ''}</p>`;
  if (!its.length) pages.push({ tab: 'Túi đồ', html: '<p class="quiet">Túi trống rỗng.</p>' + stat });
  else for (const grp of chunk(its, 6)) pages.push({ tab: 'Túi đồ', html: '<ul class="items">' + grp.map(k => `<li class="${ITEMS[k].heart ? 'heart' : ''}"><span class="iicon">${itemIcon(k)}</span><b>${ITEMS[k].name}</b> ×${S.items[k]}<br><small>${fmt(itemDesc(k))}</small></li>`).join('') + '</ul>' + stat });
  const rels = RELATIONS.filter(relKnown).map(r => `<li><b>${GIRLS[r[0]].name} & ${GIRLS[r[1]].name}</b> (thân ${Math.round(r[2] * 100)}%): ${fmt(r[3])}</li>`);
  const relHead = `<h3>Quan hệ giữa các cô gái <small>(đã biết ${S.knownRel.length}/${RELATIONS.length})</small></h3>`;
  if (!rels.length) pages.push({ tab: 'Quan hệ', html: relHead + '<p class="quiet">Bạn chưa biết các cô gái quen nhau thế nào. Hãy hỏi chuyện họ, hoặc để ý khi họ nói về nhau.</p>' });
  else for (const grp of chunk(rels, 6)) pages.push({ tab: 'Quan hệ', html: relHead + '<ul class="rels">' + grp.join('') + '</ul>' });
  const logs = S.gossipLog.slice(-18).reverse().map(l => `<li>Ngày ${fmt(l)}</li>`);
  if (!logs.length) pages.push({ tab: 'Tin đồn', html: '<h3>Nhật ký tin đồn</h3><p class="quiet">Chưa có tin đồn nào về bạn... chưa thôi.</p>' });
  else for (const grp of chunk(logs, 6)) pages.push({ tab: 'Tin đồn', html: '<h3>Nhật ký tin đồn</h3><ul class="rels">' + grp.join('') + '</ul>' });
  for (const hp of HELP_PAGES) pages.push({ tab: 'Cách chơi', html: hp.html });
  return pages;
}
async function journal(tab = 'Các cô gái', startIndex) {
  if (busyDepth > 0 || mode !== 'play') return;
  if (tab === 'girls') tab = 'Các cô gái'; if (tab === 'map') tab = 'Bản đồ'; if (tab === 'cal') tab = 'Lịch';
  let start = startIndex;
  while (true) {
    const pages = journalPages();
    if (start === undefined) { start = Math.max(0, pages.findIndex(p => p.tab === tab)); if (tab === 'Lịch') start += SEASONS.indexOf(seasonOfDay(S.day)); }
    const r = await tabbedPanel(pages, { start, footer: '<button data-close>Đóng sổ</button>' });
    if (r.action === 'girl') { await showProfile(r.data); start = r.index; continue; }
    break;
  }
  busyDepth = 0;
}
function drawMinimap(cvs) {
  const c = cvs.getContext('2d'), W = cvs.width, H = cvs.height, k = W / (MW * T);
  c.drawImage(BASE_CV, 0, 0, W, H);
  for (const s of STATICS) if (s.kind === 'tree') { c.fillStyle = s.tk === 'blossom' ? '#e6a9bd' : s.tk === 'apple' ? '#7fae5e' : '#5f8f62'; c.beginPath(); c.arc((s.x + 0.5) * T * k, (s.y + 0.3) * T * k, 3.2, 0, PI2); c.fill(); }
  for (const b of BUILDINGS) { c.fillStyle = '#b5705a'; c.fillRect(b.x * T * k, b.y * T * k, b.w * T * k, b.h * T * k); }
  for (let x = 40; x <= 61; x++) { c.fillStyle = '#c9b6d6'; c.fillRect(x * T * k, 1 * T * k, T * k, T * k); c.fillRect(x * T * k, 16 * T * k, T * k, T * k); }
  vintageWash(c, W, H, 0.7);
  c.font = 'italic 15px "Palatino Linotype", Georgia, serif'; c.textAlign = 'center'; c.fillStyle = '#4a2e1c';
  const labels = [['Rừng Cổ Thụ', 14, 10], ['Lâu đài Hồng', 50, 13.5], ['Làng', 50, 21.5], ['Đồng lúa', 83, 19], ['Hồ Gương', 52, 63], ['Đồi hoa', 84, 67], ['Vườn táo', 24, 56.3], ['Chòi phù thủy', 11, 24.5], ['ReMarket', 17, 70]];
  for (const [n, x, y] of labels) { c.strokeStyle = 'rgba(255,246,225,0.9)'; c.lineWidth = 3; c.strokeText(n, x * T * k, y * T * k); c.fillText(n, x * T * k, y * T * k); }
  for (const pk of S.pickups) { c.fillStyle = { hoa_dai: '#e98aa8', nam: '#d8453f', mat_ong: '#f2b532', long_vu: '#3f8f8a' }[pk.item]; c.beginPath(); c.arc((pk.x + 0.5) * T * k, (pk.y + 0.5) * T * k, 2.6, 0, PI2); c.fill(); }
  c.font = '11px "Palatino Linotype", Georgia, serif';
  for (const id of GIRL_IDS) {
    if (!S.g[id].met) continue; const w = girlWhere(id); if (!w || (w.loc !== 'festival' && !S.g[id].seenAt.includes(w.loc))) continue;
    const x = (w.pos[0] + 0.5) * T * k, y = (w.pos[1] + 0.5) * T * k;
    c.fillStyle = GIRLS[id].art.outfit; c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, 5, 0, PI2); c.fill(); c.stroke();
    c.fillStyle = '#3a1a10'; c.strokeStyle = 'rgba(255,246,225,0.95)'; c.lineWidth = 3; c.strokeText(GIRLS[id].name, x, y - 8); c.fillText(GIRLS[id].name, x, y - 8);
  }
  const px = S.px * k, py = S.py * k, pulse = 6 + Math.sin(tNow * 5) * 1.5;
  c.fillStyle = '#c8324a'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(px, py, pulse, 0, PI2); c.fill(); c.stroke();
  c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; c.strokeRect(1.5, 1.5, W - 3, H - 3);
}
async function pauseMenu() {
  if (busyDepth > 0 || mode !== 'play') return;
  busy(true);
  const c = await choose([{ label: 'Tiếp tục', value: 0 }, { label: 'Lưu game', value: 1, note: 'Game cũng tự lưu mỗi sáng' }, { label: AUDIO.on ? 'Tắt nhạc' : 'Bật nhạc', value: 2 }, { label: 'Về màn hình chính', value: 3, note: 'Tiến trình tính tới lần lưu gần nhất' }], '❦ Tạm dừng ❦');
  busy(false);
  if (c === 1) { save(); toast('Đã lưu game.'); }
  if (c === 2) AUDIO.toggle();
  if (c === 3) { busyDepth = 0; showTitle(); }
}

// ================== VÒNG LẶP & ĐIỀU KHIỂN ==================
function frame(ts) {
  const dt = Math.min(0.05, (ts - lastFrame) / 1000 || 0); lastFrame = ts; tNow += dt;
  // một lỗi vẽ không được làm dừng cả vòng lặp game (nếu không, nhân vật sẽ đứng im mãi)
  try {
    if (mode === 'title') renderTitle(dt);
    else if (S) { update(dt); render(dt); }
    if (UI.sceneOn) renderScene(dt);
  } catch (err) { if (!frame.warned) { frame.warned = true; console.error(err); } }
  requestAnimationFrame(frame);
}
window.addEventListener('keydown', (e) => {
  if (e.target && e.target.tagName === 'INPUT') return;
  AUDIO.init();
  keys[e.code] = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(e.code)) e.preventDefault();
  if (advanceFn && ['Space', 'Enter', 'KeyE', 'NumpadEnter'].includes(e.code)) { advanceFn(); return; }
  if (tabNav && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) { tabNav(e.code === 'ArrowLeft' ? -1 : 1); return; }
  if (chooseFn) { chooseFn(e.key); return; }
  if (panelClose && (e.code === 'Escape' || e.code === 'Enter' || e.code === 'Space' || ((e.code === 'KeyJ' || e.code === 'KeyM') && $('panel').querySelector('.jtabs')))) { panelClose(); return; }
  if (e.code === 'KeyN') { AUDIO.init(); toast(AUDIO.toggle() ? 'Bật nhạc' : 'Tắt nhạc'); }
  if (mode === 'play' && busyDepth === 0) {
    if (['KeyE', 'Space', 'Enter'].includes(e.code)) interact();
    if (e.code === 'KeyJ' || e.code === 'Tab') journal();
    if (e.code === 'KeyM') journal('Bản đồ');
    if (e.code === 'Escape') pauseMenu();
  }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });
window.addEventListener('blur', () => { keys = {}; });
$('dlg').addEventListener('click', () => { if (advanceFn) advanceFn(); });
$('scene').addEventListener('click', () => { if (advanceFn) advanceFn(); });
// chạm/nhấp trên bản đồ: đi tới chỗ đó? Giữ đơn giản: nhấp = tương tác nếu ở gần
cv.addEventListener('click', () => { AUDIO.init(); if (mode === 'play' && busyDepth === 0) interact(); });

function fitScale() {
  const wrap = $('wrap'); const w = wrap.clientWidth; document.documentElement.style.setProperty('--s', (w / VW).toFixed(4));
}
window.addEventListener('resize', fitScale);

// điều khiển cảm ứng
document.querySelectorAll('#touch [data-k]').forEach(b => {
  const k = b.dataset.k;
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); AUDIO.init(); keys[k] = true; });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => { keys[k] = false; });
});
document.querySelectorAll('#touch [data-tap]').forEach(b => b.addEventListener('pointerdown', (e) => {
  e.preventDefault(); const code = b.dataset.tap;
  window.dispatchEvent(new KeyboardEvent('keydown', { code, key: code === 'Escape' ? 'Escape' : code.slice(3).toLowerCase() }));
  setTimeout(() => window.dispatchEvent(new KeyboardEvent('keyup', { code })), 60);
}));

// khởi động
loadAssets();
buildMap();
buildPickTiles();
renderBase();
fitScale();
showTitle();
requestAnimationFrame(frame);
