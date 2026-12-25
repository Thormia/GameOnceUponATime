// ===== BẢN ĐỒ: làng cổ tích =====
const T = 32, MW = 100, MH = 72;
const TL = { GRASS: 0, PATH: 1, WATER: 2, TREE: 3, RICE: 5, BUILD: 6, SAND: 7, HEDGE: 8, COBBLE: 9, FOREST: 10, DOCK: 11, HILL: 12, WALL: 14, GARDEN: 15, ORCH: 16, DECOR: 17, NEON: 18 };
const SOLID_T = new Set([TL.WATER, TL.TREE, TL.BUILD, TL.HEDGE, TL.WALL, TL.DECOR]);

function makeRng(seed) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const MAP = [], GROUND = [], CLEAR = [];
const BUILDINGS = [], STATICS = [], SPOTS = [], FLAT = [];
let BASE_CV = null;

function regionAt(tx, ty) {
  if (tx < 34 && ty >= 57) return 'remarket';
  if (tx < 34) return 'rung';
  if (ty <= 16 && tx >= 38 && tx <= 63) return 'laudai';
  if (tx >= 69 && ty < 53) return 'dong';
  if (ty >= 53 && tx >= 68) return 'doi';
  if (ty >= 46 && tx >= 34 && tx < 68) return 'ho';
  return 'lang';
}
const REGION_NAMES = { remarket: 'ReMarket · Chợ thời không', rung: 'Rừng Cổ Thụ', laudai: 'Lâu đài Hồng', dong: 'Đồng lúa', doi: 'Đồi hoa', ho: 'Hồ Gương', lang: 'Làng Cổ Tích' };

function buildMap() {
  const R = makeRng(20261218);
  for (let y = 0; y < MH; y++) { MAP.push([]); GROUND.push([]); CLEAR.push([]); for (let x = 0; x < MW; x++) { MAP[y].push(TL.GRASS); GROUND[y].push(TL.GRASS); CLEAR[y].push(false); } }
  const inb = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH;
  const set = (x, y, t, clear = true) => { if (!inb(x, y)) return; MAP[y][x] = t; if (t !== TL.TREE && t !== TL.BUILD && t !== TL.HEDGE && t !== TL.WALL) GROUND[y][x] = t; if (clear) CLEAR[y][x] = true; };
  const rect = (x0, y0, x1, y1, t, clear = true) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, t, clear); };
  const circ = (cx, cy, r, t) => { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) set(x, y, t); };
  const markClear = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inb(x, y)) CLEAR[y][x] = true; };

  // Rừng
  rect(2, 0, 33, MH - 1, TL.FOREST, false);
  // Đồi hoa
  rect(68, 53, MW - 1, MH - 1, TL.HILL, false);
  // Đồng lúa
  rect(70, 14, 97, 52, TL.RICE);
  for (const yy of [22, 38, 46]) rect(70, yy, 97, yy, TL.PATH);
  rect(84, 14, 84, 52, TL.PATH);
  // Lâu đài
  rect(41, 2, 60, 15, TL.GARDEN);
  for (let x = 40; x <= 61; x++) { set(x, 1, TL.WALL); set(x, 16, TL.WALL); }
  for (let y = 1; y <= 16; y++) { set(40, y, TL.WALL); set(61, y, TL.WALL); }
  set(50, 16, TL.COBBLE); set(51, 16, TL.COBBLE);
  rect(50, 7, 51, 15, TL.COBBLE);
  for (let x = 42; x <= 47; x++) set(x, 12, TL.HEDGE);
  for (let x = 54; x <= 59; x++) set(x, 12, TL.HEDGE);
  for (let x = 42; x <= 46; x++) set(x, 8, TL.HEDGE);
  for (let x = 55; x <= 59; x++) set(x, 8, TL.HEDGE);
  // Hồ
  const lcx = 52, lcy = 59, rx = 12, ry = 7;
  for (let y = lcy - ry - 2; y <= lcy + ry + 2; y++) for (let x = lcx - rx - 2; x <= lcx + rx + 2; x++) {
    const d = ((x - lcx) / rx) ** 2 + ((y - lcy) / ry) ** 2;
    if (d <= 1) set(x, y, TL.WATER); else if (((x - lcx) / (rx + 1.6)) ** 2 + ((y - lcy) / (ry + 1.6)) ** 2 <= 1) set(x, y, TL.SAND);
  }
  rect(53, 51, 54, 56, TL.DOCK);
  // Đường chính
  rect(2, 30, 97, 31, TL.PATH);
  rect(50, 17, 51, 51, TL.PATH);
  // Quảng trường
  rect(43, 33, 58, 41, TL.COBBLE);
  // Đường rừng
  rect(11, 21, 11, 29, TL.PATH);
  rect(13, 32, 13, 37, TL.PATH);
  rect(20, 32, 20, 47, TL.PATH); rect(20, 47, 24, 47, TL.PATH);
  rect(27, 28, 29, 29, TL.FOREST);
  // Khoảng trống trong rừng
  circ(11, 19, 5, TL.FOREST);
  circ(13, 41, 4.3, TL.FOREST);
  rect(17, 42, 31, 55, TL.ORCH);
  rect(20, 32, 20, 47, TL.PATH); rect(20, 47, 24, 47, TL.PATH);
  // ReMarket: chợ đồ cũ giữa các thời không (góc tây nam khu rừng)
  rect(3, 57, 31, 69, TL.NEON);
  rect(20, 47, 20, 58, TL.PATH);
  rect(14, 63, 21, 63, TL.PATH); rect(20, 58, 20, 63, TL.PATH);
  // Đường đồi
  rect(52, 47, 84, 47, TL.PATH);
  rect(84, 47, 84, 61, TL.PATH);
  // Lối từ cửa nhà xuống đường
  for (const dx of [39, 46, 56, 64]) rect(dx, 28, dx, 29, TL.PATH);
  rect(87, 27, 87, 29, TL.PATH); rect(74, 44, 74, 45, TL.PATH);

  // Nhà cửa
  const B = (id, x, y, w, h, kind, door) => {
    BUILDINGS.push({ id, x, y, w, h, kind, door });
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) set(xx, yy, TL.BUILD);
    markClear(x - 1, y - 2, x + w, y + h);
  };
  B('home', 37, 24, 5, 4, 'home', [39, 28]);
  B('bakery', 43, 24, 6, 4, 'bakery', [46, 28]);
  B('inn', 53, 23, 7, 5, 'inn', [56, 28]);
  B('library', 61, 23, 6, 5, 'library', [64, 28]);
  B('hut', 9, 16, 4, 4, 'hut', [11, 20]);
  B('tuyet', 22, 43, 4, 3, 'tuyet', [23, 46]);
  B('windmill', 86, 23, 3, 4, 'windmill', [87, 27]);
  B('barn', 72, 40, 5, 4, 'barn', [74, 44]);
  B('keep', 44, 2, 14, 4, 'keep', [50, 6]);
  B('rmhq', 12, 59, 7, 4, 'rmhq', [15, 63]);
  B('rmstall1', 5, 60, 3, 2, 'rmstall', null);
  B('rmstall2', 23, 59, 3, 2, 'rmstall', null);
  B('stall', 45, 33, 3, 2, 'stall', null);
  B('fang', 14, 33, 4, 3, 'cabin', [15, 36]);
  B('thuyhome', 34, 47, 4, 3, 'cottage', [35, 50]);
  B('mstall', 54, 33, 3, 2, 'mstall', null);
  set(23, 46, TL.PATH); set(24, 46, TL.PATH);

  // Vật trang trí (đứng, có va chạm)
  const S = (kind, x, y, solid = true) => { STATICS.push({ kind, x, y }); if (solid) MAP[y][x] = TL.DECOR; markClear(x - 1, y - 1, x + 1, y + 1); };
  S('well', 47, 38);
  S('fountain', 53, 10);
  S('stump', 28, 28, true);
  S('rock', 86, 64);
  S('cauldron', 14, 20);
  S('signpost', 52, 29, false);
  S('lantern', 42, 32, false); S('lantern', 59, 32, false); S('lantern', 49, 42, false);
  S('scarecrow', 79, 26);
  S('rmboard', 9, 62); S('toadstatue', 17, 67);
  S('rmgate', 20, 57, false); S('toad', 19, 64, false);
  for (const [nx, ny] of [[4, 58], [30, 58], [4, 68], [30, 68], [11, 66], [24, 66], [26, 62]]) S('neonlamp', nx, ny, false);
  S('statue', 51, 41); S('bench', 44, 40, false); S('bench', 57, 40, false); S('bench', 44, 36, false);
  for (const [px, py] of [[43, 33], [58, 33], [43, 41], [58, 39], [49, 33], [52, 33]]) S('planter', px, py);
  S('boat', 58, 55, false);
  for (const [sx, sy] of [[92, 25], [94, 27], [91, 28], [95, 24], [93, 29]]) STATICS.push({ kind: 'sheep', x: sx, y: sy, ph: R() * 6 });

  // Cây táo
  for (const ax of [18, 21, 25, 28, 31]) for (const ay of [48, 51, 54]) { MAP[ay][ax] = TL.TREE; STATICS.push({ kind: 'tree', tk: 'apple', x: ax, y: ay, s: 0.9 + R() * 0.15 }); }

  // Điểm tương tác
  const P = (id, tx, ty, label) => { SPOTS.push({ id, tx, ty, label }); markClear(tx - 1, ty - 1, tx + 1, ty + 1); };
  P('home', 39, 28, 'Nhà của bạn');
  P('bakery', 46, 28, 'Tiệm bánh Hoa Cúc');
  P('inn', 56, 28, 'Quán trọ Ấm Áp');
  P('library', 64, 28, 'Thư viện nhà nguyện');
  P('market', 46, 35, 'Sạp chợ làng');
  P('merchant', 55, 35, 'Lái buôn phương xa');
  P('festival', 51, 37, 'Lễ hội ở quảng trường');
  P('gate', 50, 17, 'Cổng lâu đài');
  P('witch', 11, 20, 'Chòi phù thủy');
  P('woodcut', 28, 29, 'Gốc cây đốn củi');
  P('hunt', 10, 40, 'Bãi săn');
  P('farm', 74, 44, 'Kho thóc (làm ruộng)');
  P('fish', 53, 56, 'Đầu bến câu cá');
  P('stars', 84, 61, 'Tảng đá ngắm sao');
  P('orchard', 23, 46, 'Nhà Táo Ngọt');
  P('house_ha', 15, 36, 'Nhà gỗ của Khăn Đỏ');
  P('house_thuy', 35, 50, 'Nhà bên hồ của Vỏ Sò');
  P('house_ngan', 88, 28, 'Cối xay gió (nhà Tóc Mây)');
  P('house_kieu', 50, 7, 'Phòng riêng của công chúa');
  rect(14, 36, 15, 36, TL.PATH);
  P('rmshop', 15, 63, 'Quầy ReMarket (mua đồ cũ, ký gửi)');
  P('rmshop', 24, 61, 'Sạp đồ cũ ReMarket');
  P('rmcurio', 6, 62, 'Quầy thời không');
  P('rmboard', 9, 63, 'Bảng tin ReMarket');
  P('rmtoad', 19, 64, 'Cóc Hết Tiền');
  P('toadstatue', 17, 68, 'Tượng Cóc Hết Tiền');
  markClear(X_POS[0] - 1, X_POS[1] - 1, X_POS[0] + 1, X_POS[1] + 1);
  for (const c of CAT_SCHEDULE) markClear(c.pos[0] - 1, c.pos[1] - 1, c.pos[0] + 1, c.pos[1] + 1);

  // Chỗ các cô gái đứng
  for (const id in GIRL_POS) for (const k in GIRL_POS[id]) { const [gx, gy] = GIRL_POS[id][k]; markClear(gx - 1, gy - 1, gx + 1, gy + 1); }
  for (const id in FESTIVAL_POS) { const [gx, gy] = FESTIVAL_POS[id]; markClear(gx, gy, gx, gy); }

  // Cây cối
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const border = x < 2 || y < 1 || x >= MW - 2 || y >= MH - 1;
    const t = MAP[y][x];
    let place = false, tk = 'oak';
    if (border && t !== TL.PATH) { place = true; tk = x < 34 ? 'forest' : (y > 52 ? 'blossom' : 'oak'); }
    else if (CLEAR[y][x]) continue;
    else if (t === TL.FOREST) { if (R() < 0.42) { place = true; tk = R() < 0.3 ? 'pine' : 'forest'; } }
    else if (t === TL.GRASS) {
      let nearPath = false;
      for (let yy = y - 1; yy <= y + 1; yy++) for (let xx = x - 1; xx <= x + 1; xx++) if (inb(xx, yy) && [TL.PATH, TL.COBBLE, TL.SAND, TL.BUILD].includes(MAP[yy][xx])) nearPath = true;
      if (!nearPath && R() < 0.05) { place = true; tk = R() < 0.3 ? 'blossom' : 'oak'; }
    }
    else if (t === TL.HILL) { if (R() < 0.025) { place = true; tk = 'blossom'; } }
    else if (t === TL.GARDEN) { if (R() < 0.03 && y > 8) { place = true; tk = 'rosebush'; } }
    if (place) { MAP[y][x] = TL.TREE; STATICS.push({ kind: 'tree', tk, x, y, s: 0.85 + R() * 0.3 }); }
  }
  // Hàng rào cây và tường lâu đài thành vật thể đứng
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    if (MAP[y][x] === TL.HEDGE) STATICS.push({ kind: 'hedge', x, y });
    if (MAP[y][x] === TL.WALL) STATICS.push({ kind: 'wall', x, y, side: (y === 1 || y === 16) ? 'h' : 'v' });
  }
  STATICS.push({ kind: 'gatearch', x: 50, y: 16 });
  // Hoa và cỏ trang trí phẳng
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const g = GROUND[y][x];
    if ((g === TL.GRASS && R() < 0.12) || (g === TL.HILL && R() < 0.55) || (g === TL.GARDEN && R() < 0.3) || (g === TL.ORCH && R() < 0.1)) FLAT.push({ k: 'flower', x, y, c: Math.floor(R() * 6), ox: R(), oy: R() });
    if (g === TL.FOREST && R() < 0.06) FLAT.push({ k: R() < 0.5 ? 'mush' : 'fern', x, y, ox: R(), oy: R() });
  }
}

function isSolidTile(tx, ty) {
  if (tx < 0 || ty < 0 || tx >= MW || ty >= MH) return true;
  if ((tx === 50 || tx === 51) && ty === 16) return !(typeof S !== 'undefined' && S && S.gatePass);
  return SOLID_T.has(MAP[ty][tx]);
}

// ===== VẼ NỀN =====
const GCOL = {
  [TL.GRASS]: '#a9c98f', [TL.FOREST]: '#7aa585', [TL.HILL]: '#bfd9a2', [TL.GARDEN]: '#a8cf96', [TL.ORCH]: '#b4cf92',
  [TL.RICE]: '#d4cf84', [TL.NEON]: '#1b1630', [TL.PATH]: '#eadbb6', [TL.COBBLE]: '#e0d3bf', [TL.SAND]: '#efe0bd', [TL.WATER]: '#97c7dc', [TL.DOCK]: '#bf9468',
};
const FLOWER_COLS = ['#fbf6ea', '#f2bfcc', '#f4e29a', '#c9bde6', '#e9a0b0', '#a9d4e6'];
const SEASON_GCOL = {
  spring: { [TL.GRASS]: '#b0d690', [TL.FOREST]: '#80b088', [TL.HILL]: '#c4e2a6', [TL.GARDEN]: '#abd69a', [TL.ORCH]: '#b6d896' },
  summer: {},
  autumn: { [TL.GRASS]: '#c8c07e', [TL.FOREST]: '#a39a68', [TL.HILL]: '#d2c58a', [TL.GARDEN]: '#bfc184', [TL.ORCH]: '#c9bd80', [TL.RICE]: '#e2c560' },
  winter: { [TL.GRASS]: '#eef1f3', [TL.FOREST]: '#dfe6ea', [TL.HILL]: '#f2f3f5', [TL.GARDEN]: '#e9eef1', [TL.ORCH]: '#ecf0f2', [TL.RICE]: '#e8e5dc', [TL.PATH]: '#e4dccd', [TL.SAND]: '#ebe7de', [TL.WATER]: '#c3dde8' },
};
const BASE_CVS = {};

function renderBase(season = 'summer') {
  if (BASE_CVS[season]) { BASE_CV = BASE_CVS[season]; return; }
  const GC = Object.assign({}, GCOL, SEASON_GCOL[season] || {});
  const W = season === 'winter';
  const cv = document.createElement('canvas'); cv.width = MW * T; cv.height = MH * T;
  const c = cv.getContext('2d');
  const R = makeRng(77);
  // 1. nền cỏ theo vùng
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    let g = GROUND[y][x];
    if ([TL.PATH, TL.COBBLE, TL.SAND, TL.WATER, TL.DOCK].includes(g)) g = regionAt(x, y) === 'rung' ? TL.FOREST : (y > 52 && x > 67 ? TL.HILL : TL.GRASS);
    if (g === TL.RICE) g = TL.RICE;
    c.fillStyle = GC[g]; c.fillRect(x * T, y * T, T, T);
  }
  // nhiễu màu mềm
  for (let i = 0; i < 9000; i++) {
    const x = R() * MW * T, y = R() * MH * T; const tx = Math.floor(x / T), ty = Math.floor(y / T);
    const g = GROUND[ty][tx];
    if (g === TL.WATER || g === TL.PATH || g === TL.COBBLE) continue;
    c.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.10)' : (W ? 'rgba(120,140,170,0.08)' : season === 'autumn' ? 'rgba(140,80,30,0.08)' : 'rgba(40,90,40,0.08)');
    c.beginPath(); c.ellipse(x, y, 6 + R() * 14, 4 + R() * 8, 0, 0, Math.PI * 2); c.fill();
  }
  // cỏ
  for (let i = 0; i < 14000; i++) {
    const x = R() * MW * T, y = R() * MH * T; const tx = Math.floor(x / T), ty = Math.floor(y / T);
    const g = GROUND[ty][tx];
    if (![TL.GRASS, TL.FOREST, TL.HILL, TL.GARDEN, TL.ORCH].includes(g)) continue;
    if (W && R() < 0.85) continue;
    c.strokeStyle = W ? 'rgba(120,130,120,0.35)' : season === 'autumn' ? 'rgba(150,110,50,0.45)' : g === TL.FOREST ? 'rgba(40,90,60,0.45)' : 'rgba(70,140,70,0.45)'; c.lineWidth = 1.3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 2, y + 3); c.quadraticCurveTo(x - 2, y, x - 3, y - 2); c.moveTo(x + 1, y + 3); c.quadraticCurveTo(x + 1, y - 1, x + 2, y - 3); c.stroke();
  }
  const soft = (t, col, pad, rad) => {
    c.fillStyle = col;
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (GROUND[y][x] === t) { c.beginPath(); c.roundRect(x * T - pad, y * T - pad, T + pad * 2, T + pad * 2, rad); c.fill(); }
  };
  // nền chợ neon ReMarket
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (GROUND[y][x] === TL.NEON) {
    c.fillStyle = (x + y) % 2 ? '#1b1630' : '#1f1938'; c.fillRect(x * T, y * T, T, T);
    c.strokeStyle = 'rgba(139,92,246,0.28)'; c.lineWidth = 1; c.strokeRect(x * T + 0.5, y * T + 0.5, T - 1, T - 1);
  }
  for (const [gx, gy, col] of [[8, 60, '255,46,147'], [24, 61, '0,229,255'], [16, 66, '139,92,246'], [28, 67, '198,255,61'], [6, 67, '255,46,147']]) {
    const g = c.createRadialGradient(gx * T, gy * T, 0, gx * T, gy * T, 5 * T); g.addColorStop(0, `rgba(${col},0.22)`); g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g; c.fillRect((gx - 5) * T, (gy - 5) * T, 10 * T, 10 * T);
  }
  // 2. cát, đường, đá lát
  soft(TL.SAND, GC[TL.SAND], 7, 10);
  soft(TL.PATH, W ? '#d6cdbd' : '#e3cc98', 6, 10);
  soft(TL.PATH, GC[TL.PATH], 3, 4);
  soft(TL.COBBLE, W ? '#dde0e4' : '#d7c6ad', 5, 7);
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const g = GROUND[y][x];
    if (g === TL.PATH) for (let k = 0; k < 3; k++) { c.fillStyle = R() < 0.5 ? '#d9c391' : '#fff3d1'; c.beginPath(); c.ellipse(x * T + R() * T, y * T + R() * T, 2 + R() * 2, 1.5 + R(), 0, 0, 7); c.fill(); }
    if (g === TL.COBBLE) for (let sy = 0; sy < 2; sy++) for (let sx = 0; sx < 2; sx++) {
      const px = x * T + sx * 16 + (sy % 2) * 8, py = y * T + sy * 16;
      c.fillStyle = W ? ['#f4f5f6', '#eceeef', '#fbfbfc'][Math.floor(R() * 3)] : ['#efe3d0', '#e7d6bf', '#f4eadb'][Math.floor(R() * 3)]; c.strokeStyle = W ? '#cfd3d8' : '#c4b094'; c.lineWidth = 1;
      c.beginPath(); c.roundRect(px + 1, py + 1, 14, 14, 5); c.fill(); c.stroke();
    }
    if (g === TL.SAND && R() < 0.3) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x * T + R() * T, y * T + R() * T, 1.5, 0, 7); c.fill(); }
  }
  // 3. nước
  soft(TL.WATER, W ? '#e6f1f5' : '#c9e3e8', 7, 10);
  soft(TL.WATER, GC[TL.WATER], 2, 3);
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (GROUND[y][x] === TL.WATER) {
    const d = Math.hypot((x - 52) / 12, (y - 59) / 7);
    c.fillStyle = W ? `rgba(120,170,200,${Math.max(0, (1 - d) * 0.35)})` : `rgba(60,130,200,${Math.max(0, (1 - d) * 0.45)})`; c.fillRect(x * T, y * T, T, T);
    if (W && R() < 0.25) { c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1; c.beginPath(); const sx = x * T + R() * T, sy = y * T + R() * T; c.moveTo(sx, sy); c.lineTo(sx + 8 + R() * 10, sy + (R() - 0.5) * 10); c.lineTo(sx + 14 + R() * 10, sy + (R() - 0.5) * 14); c.stroke(); }
  }
  // cầu tàu
  for (let y = 51; y <= 56; y++) for (let x = 53; x <= 54; x++) {
    c.fillStyle = '#c49364'; c.fillRect(x * T, y * T, T, T);
    c.fillStyle = '#a97a4f'; for (let k = 0; k < 4; k++) c.fillRect(x * T, y * T + k * 8 + 7, T, 1.5);
  }
  c.fillStyle = '#8a6240'; for (const [px, py] of [[53, 56], [54, 56], [53, 53], [54, 53]]) { c.beginPath(); c.arc(px * T + (px === 53 ? 3 : 29), py * T + 28, 4, 0, 7); c.fill(); }
  // 4. ruộng lúa theo mùa
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (GROUND[y][x] === TL.RICE) {
    if (W) {
      c.fillStyle = (x + y) % 2 ? '#ebe8df' : '#f1efe8'; c.fillRect(x * T, y * T, T, T);
      for (let k = 0; k < 5; k++) { c.fillStyle = 'rgba(160,140,90,0.45)'; c.fillRect(x * T + 3 + k * 6, y * T + 10 + (k % 2) * 9, 1.5, 4); }
      continue;
    }
    if (season === 'spring') {
      c.fillStyle = (x + y) % 2 ? '#a9c9b4' : '#a3c3ae'; c.fillRect(x * T, y * T, T, T);
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(x * T, y * T + 15, T, 2);
      for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { const px = x * T + 4 + k * 8 + (r % 2) * 3, py = y * T + 9 + r * 10; c.strokeStyle = '#5f9a4a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(px, py + 3); c.lineTo(px - 1, py - 2); c.moveTo(px, py + 3); c.lineTo(px + 2, py - 1); c.stroke(); }
      continue;
    }
    c.fillStyle = season === 'autumn' ? ((x + y) % 2 ? '#dfc35a' : '#e6ca62') : ((x + y) % 2 ? '#c7d873' : '#cfde7c'); c.fillRect(x * T, y * T, T, T);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) {
      const px = x * T + 4 + k * 8 + (r % 2) * 3, py = y * T + 9 + r * 10;
      c.strokeStyle = season === 'autumn' ? '#b8962e' : '#8fae3d'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(px, py + 4); c.lineTo(px - 1, py - 3); c.moveTo(px, py + 4); c.lineTo(px + 2, py - 2); c.stroke();
      c.fillStyle = season === 'autumn' ? '#f2cf5b' : '#b8d46a'; c.beginPath(); c.ellipse(px + 1, py - 4, 1.6, 3, 0.3, 0, 7); c.fill();
    }
  }
  // 5. hoa, nấm, dương xỉ
  for (const f of FLAT) {
    const px = f.x * T + 4 + f.ox * 24, py = f.y * T + 4 + f.oy * 24;
    if (f.k === 'flower' && W) { if (f.c % 2) { c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.arc(px, py, 1.4, 0, 7); c.fill(); } continue; }
    if (f.k === 'flower' && season === 'autumn') { c.fillStyle = ['#c8642e', '#e08a3a', '#b8402e', '#e6b04a', '#a0522d', '#d9773a'][f.c]; c.save(); c.translate(px, py); c.rotate(f.ox * 6); c.beginPath(); c.ellipse(0, 0, 4, 2.2, 0, 0, 7); c.fill(); c.restore(); continue; }
    if (f.k === 'flower') {
      c.fillStyle = season === 'spring' ? ['#fbf6ea', '#f2bfcc', '#f6d2dc', '#fff4b0'][f.c % 4] : FLOWER_COLS[f.c];
      for (let a = 0; a < 5; a++) { c.beginPath(); c.arc(px + Math.cos(a * 1.257) * 2.6, py + Math.sin(a * 1.257) * 2.6, 2.2, 0, 7); c.fill(); }
      c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(px, py, 1.6, 0, 7); c.fill();
    } else if (W) { continue;
    } else if (f.k === 'mush') {
      c.fillStyle = '#fff6e8'; c.fillRect(px - 1.5, py, 3, 5);
      c.fillStyle = '#e8504d'; c.beginPath(); c.ellipse(px, py, 5, 3.5, 0, Math.PI, 0); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(px - 2, py - 1.5, 0.9, 0, 7); c.arc(px + 1.8, py - 2, 0.9, 0, 7); c.fill();
    } else {
      c.strokeStyle = '#4f8f5a'; c.lineWidth = 1.6;
      for (let a = -2; a <= 2; a++) { c.beginPath(); c.moveTo(px, py + 5); c.quadraticCurveTo(px + a * 2, py - 2, px + a * 4, py - 3); c.stroke(); }
    }
  }
  // 6. hàng rào hoa, tường lâu đài (phẳng phần đế)
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    if (MAP[y][x] === TL.HEDGE) {
      c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.ellipse(x * T + 16, y * T + 28, 17, 6, 0, 0, 7); c.fill();
    }
  }
  BASE_CV = cv; BASE_CVS[season] = cv;
}

// ---------- Ô có thể mọc vật phẩm nhặt được ----------
const PICK_TILES = { hill: [], forest: [], meadow: [] };
function buildPickTiles() {
  for (let y = 1; y < MH - 1; y++) for (let x = 2; x < MW - 2; x++) {
    if (SOLID_T.has(MAP[y][x])) continue;
    const g = GROUND[y][x], r = regionAt(x, y);
    if (r === 'remarket' || SPOTS.some(sp => Math.abs(sp.tx - x) + Math.abs(sp.ty - y) < 2)) continue;
    // tránh chỗ bị tán cây phía trước che khuất
    let hidden = false;
    for (let yy = y + 1; yy <= y + 2; yy++) for (let xx = x - 1; xx <= x + 1; xx++) if (MAP[yy] && MAP[yy][xx] === TL.TREE) hidden = true;
    if (hidden) continue;
    if (g === TL.HILL) PICK_TILES.hill.push([x, y]);
    else if (g === TL.FOREST || g === TL.ORCH) PICK_TILES.forest.push([x, y]);
    else if (g === TL.GRASS || g === TL.GARDEN) PICK_TILES.meadow.push([x, y]);
  }
}
