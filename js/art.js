// ===== ĐỒ HỌA: phong cách sách truyện cổ tích (whimsical) =====
const ART = { trees: {}, buildings: {}, portraits: {}, scenes: {} };
let CUR_SEASON = 'summer';
const PI2 = Math.PI * 2;

function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function shade(hex, amt) {
  let n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  if (amt >= 0) { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
  else { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}
function blob(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, PI2); c.fill(); }
function ell(c, x, y, rx, ry, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, PI2); c.fill(); }

// ---------- CÂY ----------
function makeTree(kind, s) {
  const SEA = CUR_SEASON;
  const key = kind + '_' + s.toFixed(2) + '_' + SEA;
  if (ART.trees[key]) return ART.trees[key];
  const W = Math.ceil(84 * s), H = Math.ceil(110 * s);
  const cv = mkCanvas(W, H), c = cv.getContext('2d');
  c.save(); c.translate(W / 2, H - 8 * s); c.scale(s, s);
  c.fillStyle = 'rgba(30,60,40,0.22)'; ell(c, 0, 2, 26, 8);
  if (kind === 'pine') {
    c.fillStyle = '#8b5e3c'; c.fillRect(-4, -14, 8, 16);
    const cols = ['#2f7d6a', '#3f9479', '#56ab88'];
    for (let i = 0; i < 3; i++) {
      const yb = -10 - i * 22, w = 32 - i * 7;
      c.fillStyle = cols[i]; c.beginPath(); c.moveTo(-w, yb); c.quadraticCurveTo(0, yb - 40, w, yb); c.quadraticCurveTo(0, yb + 6, -w, yb); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.15)'; c.beginPath(); c.moveTo(-w * 0.5, yb - 6); c.quadraticCurveTo(-4, yb - 30, 0, yb - 34); c.lineTo(-w * 0.2, yb - 4); c.fill();
    }
    if (SEA === 'winter') for (let i = 0; i < 3; i++) { const yb = -10 - i * 22, w = 32 - i * 7; c.fillStyle = 'rgba(250,252,255,0.95)'; c.beginPath(); c.moveTo(-w * 0.7, yb - 8); c.quadraticCurveTo(0, yb - 38, w * 0.7, yb - 8); c.quadraticCurveTo(0, yb - 20, -w * 0.7, yb - 8); c.fill(); }
  } else if (kind === 'rosebush' && SEA === 'winter') {
    c.fillStyle = '#6f8f78'; blob(c, -8, -10, 12); blob(c, 8, -10, 12); blob(c, 0, -18, 13);
    c.fillStyle = '#f6f8fa'; blob(c, -6, -18, 9); blob(c, 7, -17, 8); blob(c, 0, -26, 8);
  } else if (['oak', 'blossom', 'apple'].includes(kind) && SEA === 'winter') {
    // cây trụi lá phủ tuyết
    c.strokeStyle = '#7a5a40'; c.lineCap = 'round';
    c.lineWidth = 7; c.beginPath(); c.moveTo(0, 2); c.lineTo(0, -40); c.stroke();
    c.lineWidth = 3.5;
    for (const [x1, y1, x2, y2] of [[0, -30, -22, -58], [0, -36, 20, -64], [0, -40, -4, -80], [-12, -45, -30, -50], [10, -50, 30, -52], [-2, -60, 12, -78]]) { c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2 + 4, (y1 + y2) / 2, x2, y2); c.stroke(); }
    c.fillStyle = '#fbfdff'; for (const [x, y] of [[-22, -59], [20, -65], [-4, -81], [-30, -51], [30, -53], [12, -79], [-10, -46], [8, -52]]) ell(c, x, y, 6, 2.6);
  } else if (kind === 'rosebush') {
    c.fillStyle = '#5ea765'; blob(c, -8, -10, 12); blob(c, 8, -10, 12); blob(c, 0, -18, 13);
    c.fillStyle = '#7fc283'; blob(c, -4, -20, 7);
    for (const [x, y] of [[-12, -12], [6, -20], [10, -6], [-2, -6], [-6, -22]]) { c.fillStyle = '#ff7fa8'; blob(c, x, y, 3.5); c.fillStyle = '#ffc1d6'; blob(c, x - 1, y - 1, 1.5); }
  } else {
    c.fillStyle = '#8b5e3c';
    c.beginPath(); c.moveTo(-6, 2); c.quadraticCurveTo(-4, -20, -7, -34); c.lineTo(7, -34); c.quadraticCurveTo(4, -20, 6, 2); c.fill();
    c.fillStyle = '#a7774f'; c.fillRect(-1, -30, 2, 26);
    const SPAL = {
      spring: { oak: ['#5ea865', '#7cc77a', '#a6e08f', '#d8f2b8'], forest: ['#3a7f66', '#4f9a74', '#6fb888', '#a3d8a8'], blossom: ['#eba0bd', '#f7b8cf', '#ffd2e2', '#fff0f5'], apple: ['#6aaa66', '#8cc77c', '#b4e09a', '#e6f6d6'] },
      autumn: { oak: ['#b5562e', '#d9773a', '#eda04f', '#f6c97a'], forest: ['#7f5a2e', '#a8743a', '#c9944a', '#e8bf72'], blossom: ['#a83a32', '#cc5a44', '#e8846a', '#f6b496'], apple: ['#8a8a3a', '#a8a24a', '#c8bf62', '#e6db8a'] },
      winter: { forest: ['#4f6f68', '#66857c', '#8ea89c', '#c4d4cc'] },
    };
    const pal = (SPAL[SEA] && SPAL[SEA][kind]) || {
      oak: ['#4f9e5d', '#6cbd6b', '#93d882', '#c3eea0'],
      forest: ['#2f6f5e', '#3f8a6c', '#5aa77c', '#86c895'],
      blossom: ['#e58fb0', '#f4a8c4', '#ffc8dc', '#ffe6ef'],
      apple: ['#4d9a55', '#66b765', '#8dd27a', '#bfe9a0'],
    }[kind] || ['#4f9e5d', '#6cbd6b', '#93d882', '#c3eea0'];
    const puffs = [[-18, -44, 18], [18, -44, 18], [0, -50, 22], [-10, -64, 18], [12, -64, 17], [0, -76, 15]];
    c.fillStyle = pal[0]; for (const [x, y, r] of puffs) blob(c, x, y + 3, r + 2);
    c.fillStyle = pal[1]; for (const [x, y, r] of puffs) blob(c, x, y, r);
    c.fillStyle = pal[2]; for (const [x, y, r] of puffs) blob(c, x - r * 0.25, y - r * 0.3, r * 0.6);
    c.fillStyle = pal[3]; for (const [x, y, r] of puffs.slice(2)) blob(c, x - r * 0.35, y - r * 0.45, r * 0.25);
    if (kind === 'apple') for (const [x, y] of [[-16, -42], [14, -48], [-4, -58], [8, -70], [-14, -64], [18, -38]]) {
      if (SEA === 'spring') { c.fillStyle = '#fff'; blob(c, x, y, 3.4); c.fillStyle = '#f7b8cf'; blob(c, x, y, 1.6); }
      else if (SEA === 'summer') { c.fillStyle = '#9cc94a'; blob(c, x, y, 3); }
      else { c.fillStyle = '#e23c4a'; blob(c, x, y, 4.2); c.fillStyle = '#ff9aa2'; blob(c, x - 1.3, y - 1.4, 1.4); }
    }
    if (SEA === 'winter') { c.fillStyle = 'rgba(252,253,255,0.96)'; for (const [x, y, r] of puffs) ell(c, x - r * 0.1, y - r * 0.55, r * 0.8, r * 0.4); }
    if (SEA === 'spring' && kind === 'oak') for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : '#ffd2e2'; blob(c, Math.sin(i * 2.3) * 22, -54 + Math.cos(i * 1.7) * 20, 1.8); }
    if (kind === 'blossom' && SEA !== 'autumn') for (let i = 0; i < 10; i++) { c.fillStyle = '#fff'; blob(c, Math.sin(i * 2.3) * 22, -50 + Math.cos(i * 1.7) * 22, 1.6); }
    if (kind === 'oak') for (let i = 0; i < 5; i++) { c.fillStyle = '#fff7c2'; blob(c, Math.sin(i * 2.9) * 20, -52 + Math.cos(i * 1.3) * 18, 1.5); }
  }
  c.restore();
  const o = { cv, ax: W / 2, ay: H - 8 * s };
  ART.trees[key] = o; return o;
}

// ---------- NHÀ ----------
function roofShape(c, x, y, w, h, col, style) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, shade(col, 0.25)); g.addColorStop(1, shade(col, -0.15));
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(x - 8, y + h); c.quadraticCurveTo(x - 4, y + h * 0.3, x + w * 0.18, y + 4);
  c.quadraticCurveTo(x + w / 2, y - 10, x + w * 0.82, y + 4);
  c.quadraticCurveTo(x + w + 4, y + h * 0.3, x + w + 8, y + h);
  c.quadraticCurveTo(x + w / 2, y + h + 8, x - 8, y + h); c.fill();
  c.strokeStyle = shade(col, -0.3); c.lineWidth = 2; c.stroke();
  c.save(); c.clip();
  if (style === 'thatch') { c.strokeStyle = shade(col, -0.18); c.lineWidth = 2; for (let i = 0; i < w + 20; i += 7) { c.beginPath(); c.moveTo(x - 8 + i, y + h + 4); c.lineTo(x - 2 + i * 0.95, y); c.stroke(); } }
  else if (style === 'tile') { c.strokeStyle = shade(col, -0.2); c.lineWidth = 1.5; for (let r = y + 8; r < y + h + 8; r += 9) for (let i = x - 10 + ((r / 9) % 2) * 6; i < x + w + 10; i += 12) { c.beginPath(); c.arc(i, r, 6, 0, Math.PI); c.stroke(); } }
  else if (style === 'stripe') { for (let i = -2; i < 12; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0)'; c.fillRect(x - 10 + i * (w + 20) / 10, y - 10, (w + 20) / 10, h + 20); } }
  c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.ellipse(x + w * 0.35, y + h * 0.3, w * 0.25, h * 0.12, -0.2, 0, PI2); c.fill();
  c.restore();
}
function windowAt(c, x, y, w, h, round, list, ox, oy) {
  c.fillStyle = '#6b4a33'; c.beginPath(); round ? c.ellipse(x + w / 2, y + h / 2, w / 2 + 3, h / 2 + 3, 0, 0, PI2) : c.roundRect(x - 3, y - 3, w + 6, h + 6, 5); c.fill();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#d9f1ff'); g.addColorStop(1, '#9fd0ef');
  c.fillStyle = g; c.beginPath(); round ? c.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, PI2) : c.roundRect(x, y, w, h, 4); c.fill();
  c.strokeStyle = '#6b4a33'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(x + 2, y + 2, 3, h / 2 - 4);
  if (list) list.push({ x: ox + x + w / 2, y: oy + y + h / 2, r: Math.max(w, h) });
}
function flowerBox(c, x, y, w) {
  c.fillStyle = '#9b6a44'; c.fillRect(x, y, w, 6);
  for (let i = 0; i < w; i += 6) { c.fillStyle = ['#ff8fb1', '#fff27a', '#ffffff', '#c7a6ff'][(i / 6) % 4 | 0]; blob(c, x + 3 + i, y - 2, 3); }
  c.fillStyle = '#5ea765'; for (let i = 0; i < w; i += 9) blob(c, x + 6 + i, y, 2.5);
}
function doorAt(c, x, y, w, h, col) {
  c.fillStyle = shade(col, -0.3); c.beginPath(); c.moveTo(x - 3, y + h); c.lineTo(x - 3, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2 + 3, Math.PI, 0); c.lineTo(x + w + 3, y + h); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.fill();
  c.strokeStyle = shade(col, -0.2); c.lineWidth = 1.5; for (let i = 1; i < 3; i++) { c.beginPath(); c.moveTo(x + i * w / 3, y + 4); c.lineTo(x + i * w / 3, y + h); c.stroke(); }
  c.fillStyle = '#ffd34d'; blob(c, x + w - 5, y + h * 0.6, 2);
}
function signBoard(c, x, y, icon, col) {
  c.strokeStyle = '#6b4a33'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x + 14, y - 6); c.moveTo(x + 4, y - 6); c.lineTo(x + 4, y); c.stroke();
  c.fillStyle = col || '#f7e3b5'; c.strokeStyle = '#6b4a33'; c.beginPath(); c.roundRect(x - 6, y, 26, 18, 5); c.fill(); c.stroke();
  c.font = '13px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(icon, x + 7, y + 10);
}

function makeBuilding(b) {
  const key = b.id + '_' + CUR_SEASON;
  if (ART.buildings[key]) return ART.buildings[key];
  const up = b.kind === 'keep' ? 3 * T : (b.kind === 'windmill' ? 2.2 * T : (b.kind === 'stall' || b.kind === 'mstall' ? 0.6 * T : 1.2 * T));
  const W = b.w * T + 24, H = b.h * T + up + 10;
  const cv = mkCanvas(W, H), c = cv.getContext('2d');
  const ox = b.x * T - 12, oy = b.y * T - up; // góc trái trên của canvas trong thế giới
  const L = 12, B = H - 6, w = b.w * T; // tọa độ cục bộ: tường từ x=L..L+w, đáy y=B
  const wins = [];
  c.fillStyle = 'rgba(30,50,30,0.2)'; ell(c, L + w / 2, B, w / 2 + 10, 10);
  const wall = (col, top, timber) => {
    const g = c.createLinearGradient(0, top, 0, B); g.addColorStop(0, shade(col, 0.15)); g.addColorStop(1, shade(col, -0.08));
    c.fillStyle = g; c.beginPath(); c.roundRect(L, top, w, B - top, 6); c.fill();
    c.strokeStyle = shade(col, -0.25); c.lineWidth = 2; c.stroke();
    if (timber) { c.strokeStyle = '#8a6142'; c.lineWidth = 4; c.beginPath(); c.moveTo(L + 2, top + 4); c.lineTo(L + w - 2, top + 4); c.moveTo(L + 4, top); c.lineTo(L + 4, B); c.moveTo(L + w - 4, top); c.lineTo(L + w - 4, B); c.stroke(); }
    c.fillStyle = shade(col, -0.2); c.fillRect(L, B - 6, w, 6);
  };
  const doorX = b.door ? (b.door[0] - b.x) * T + L + 6 : 0;
  const K = b.kind;
  if (K === 'home' || K === 'bakery' || K === 'inn' || K === 'tuyet' || K === 'library' || K === 'hut' || K === 'barn' || K === 'cabin' || K === 'cottage') {
    const cfg = {
      home: { wall: '#fff4dc', roof: '#7cbf6f', rs: 'thatch', timber: true, door: '#c9845a' },
      bakery: { wall: '#fff0e0', roof: '#f29a8a', rs: 'stripe', timber: true, door: '#b9734d' },
      inn: { wall: '#f8e6c8', roof: '#5fb2b0', rs: 'tile', timber: true, door: '#9a6340' },
      tuyet: { wall: '#ffffff', roof: '#d9434f', rs: 'tile', timber: false, door: '#7a4f8a' },
      library: { wall: '#eef0f7', roof: '#7d9be0', rs: 'tile', timber: false, door: '#8a6a4a' },
      hut: { wall: '#8a6a8f', roof: '#5b3f7a', rs: 'thatch', timber: false, door: '#3e2a4d' },
      barn: { wall: '#d65a4f', roof: '#8c3b35', rs: 'tile', timber: false, door: '#fff2e2' },
      cabin: { wall: '#a8744a', roof: '#b5332e', rs: 'thatch', timber: true, door: '#5a3a22' },
      cottage: { wall: '#e6f4f1', roof: '#4f9fb0', rs: 'tile', timber: false, door: '#d98ca0' },
    }[K];
    const wallTop = up + 10;
    wall(cfg.wall, wallTop, cfg.timber);
    if (K === 'hut') { c.fillStyle = '#6b4f72'; for (let i = 0; i < 6; i++) c.fillRect(L + 6, wallTop + 10 + i * 12, w - 12, 2); }
    if (K === 'barn') { c.strokeStyle = '#fff2e2'; c.lineWidth = 3; c.strokeRect(L + 6, wallTop + 6, w - 12, B - wallTop - 12); }
    // cửa sổ
    const wy = wallTop + 22;
    if (K === 'tuyet') {
      c.fillStyle = '#6b4a33'; c.beginPath(); heartPath(c, L + 26, wy + 12, 13); c.fill();
      c.fillStyle = '#ffd6e0'; c.beginPath(); heartPath(c, L + 26, wy + 12, 10); c.fill(); wins.push({ x: ox + L + 26, y: oy + wy + 10, r: 18 });
      windowAt(c, L + w - 40, wy, 22, 22, true, wins, ox, oy);
    } else if (K === 'library') {
      windowAt(c, L + 14, wy + 6, 18, 28, false, wins, ox, oy); windowAt(c, L + w - 32, wy + 6, 18, 28, false, wins, ox, oy);
    } else if (K !== 'barn') {
      for (let i = 0; i < b.w - 1; i++) { const wx = L + 12 + i * (w - 24) / (b.w - 1); if (Math.abs(wx + 10 - doorX - 12) < 34) continue; windowAt(c, wx, wy, 20, 20, K === 'hut', wins, ox, oy); flowerBox(c, wx - 3, wy + 24, 26); }
    }
    // cửa
    if (b.door) doorAt(c, doorX, B - 44, 24, 44, cfg.door);
    // mái
    const roofH = up + 26;
    if (K === 'hut') {
      c.save(); c.translate(L + w / 2, 0);
      c.fillStyle = '#5b3f7a'; c.beginPath(); c.moveTo(-w / 2 - 12, roofH); c.quadraticCurveTo(-w / 4, roofH - 30, 6, 4); c.quadraticCurveTo(14, -2, 22, 8); c.quadraticCurveTo(6, 10, 10, 20); c.quadraticCurveTo(w / 4, roofH - 30, w / 2 + 12, roofH); c.quadraticCurveTo(0, roofH + 8, -w / 2 - 12, roofH); c.fill();
      c.fillStyle = '#7b5aa0'; c.beginPath(); c.moveTo(-w / 2 + 4, roofH - 6); c.quadraticCurveTo(-w / 6, roofH - 34, 4, 12); c.lineTo(0, 24); c.fill();
      c.fillStyle = '#ffe680'; starPath(c, 22, 8, 6); c.fill();
      c.restore();
    } else roofShape(c, L, 4, w, roofH, cfg.roof, cfg.rs);
    if (K === 'home' || K === 'bakery' || K === 'inn') { c.fillStyle = '#a86e56'; c.fillRect(L + w - 34, 0, 14, 24); c.fillStyle = '#8c5642'; c.fillRect(L + w - 37, 0, 20, 6); }
    if (K === 'library') {
      c.fillStyle = '#eef0f7'; c.fillRect(L + w / 2 - 12, -2, 24, 26); c.fillStyle = '#7d9be0'; c.beginPath(); c.moveTo(L + w / 2 - 16, 0); c.lineTo(L + w / 2, -26); c.lineTo(L + w / 2 + 16, 0); c.fill();
      c.fillStyle = '#ffd34d'; blob(c, L + w / 2, 12, 5);
    }
    if (K === 'barn') { c.fillStyle = '#fff2e2'; c.beginPath(); c.arc(L + w / 2, up + 8, 9, 0, PI2); c.fill(); c.fillStyle = '#e8c95a'; c.fillRect(L + 6, B - 18, 22, 12); c.fillRect(L + w - 28, B - 16, 20, 10); }
    if (K === 'bakery') signBoard(c, L + w - 30, wallTop + 4, '🥐');
    if (K === 'inn') signBoard(c, L + 8, wallTop + 4, '🍺');
    if (K === 'library') signBoard(c, L + w / 2 - 7, wallTop + 2, '📖');
    if (K === 'hut') signBoard(c, L + w - 22, wallTop + 6, '🔮', '#cdb5e8');
    if (K === 'home') signBoard(c, L + 6, wallTop + 6, '🏡');
  } else if (K === 'windmill') {
    c.fillStyle = '#e9ddc8'; c.beginPath(); c.moveTo(L + 8, B); c.lineTo(L + 22, up - 30); c.lineTo(L + w - 22, up - 30); c.lineTo(L + w - 8, B); c.fill();
    c.strokeStyle = '#c4b094'; c.lineWidth = 1.5; for (let y = up; y < B; y += 12) { c.beginPath(); c.moveTo(L + 10, y); c.lineTo(L + w - 10, y); c.stroke(); }
    c.fillStyle = '#c8654f'; c.beginPath(); c.moveTo(L + 12, up - 26); c.quadraticCurveTo(L + w / 2, up - 80, L + w - 12, up - 26); c.fill();
    windowAt(c, L + w / 2 - 9, up + 6, 18, 18, true, wins, ox, oy);
    doorAt(c, doorX, B - 40, 22, 40, '#8a5a3a');
    b.hub = { x: ox + L + w / 2, y: oy + up - 30 };
  } else if (K === 'keep') {
    const pal = '#f4dbe8', palD = '#dcb6cc';
    const g = c.createLinearGradient(0, up - 20, 0, B); g.addColorStop(0, '#fbe9f2'); g.addColorStop(1, palD);
    c.fillStyle = g; c.beginPath(); c.roundRect(L + 30, up - 30, w - 60, B - up + 30, 6); c.fill();
    for (let i = 0; i < 12; i++) { c.fillStyle = pal; c.fillRect(L + 34 + i * ((w - 68) / 12), up - 40, (w - 68) / 24, 12); }
    const tower = (tx, tw, th, roof) => {
      const tg = c.createLinearGradient(tx, 0, tx + tw, 0); tg.addColorStop(0, '#fff3f8'); tg.addColorStop(1, '#e2bfd3');
      c.fillStyle = tg; c.beginPath(); c.roundRect(tx, B - th, tw, th, 4); c.fill();
      c.fillStyle = roof; c.beginPath(); c.moveTo(tx - 6, B - th + 2); c.quadraticCurveTo(tx + tw / 2, B - th - 18, tx + tw / 2, B - th - tw * 1.4); c.quadraticCurveTo(tx + tw / 2, B - th - 18, tx + tw + 6, B - th + 2); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.moveTo(tx, B - th); c.quadraticCurveTo(tx + tw * 0.4, B - th - 14, tx + tw / 2, B - th - tw * 1.3); c.lineTo(tx + tw * 0.4, B - th); c.fill();
      const fy = B - th - tw * 1.4; c.strokeStyle = '#8a6a8f'; c.lineWidth = 2; c.beginPath(); c.moveTo(tx + tw / 2, fy); c.lineTo(tx + tw / 2, fy - 16); c.stroke();
      c.fillStyle = '#ff7fa8'; c.beginPath(); c.moveTo(tx + tw / 2, fy - 16); c.quadraticCurveTo(tx + tw / 2 + 10, fy - 16, tx + tw / 2 + 16, fy - 10); c.lineTo(tx + tw / 2, fy - 8); c.fill();
      windowAt(c, tx + tw / 2 - 7, B - th + 18, 14, 20, false, wins, ox, oy);
    };
    tower(L, 52, B - up + 40, '#7ea8ec'); tower(L + w - 52, 52, B - up + 40, '#7ea8ec'); tower(L + w / 2 - 34, 68, B - up + 70, '#9b8cf0');
    for (let i = 0; i < 4; i++) windowAt(c, L + 70 + i * 60 + (i > 1 ? 70 : 0), up + 6, 18, 26, false, wins, ox, oy);
    c.fillStyle = '#8a5a6a'; c.beginPath(); c.moveTo(L + w / 2 - 20, B); c.lineTo(L + w / 2 - 20, B - 40); c.arc(L + w / 2, B - 40, 20, Math.PI, 0); c.lineTo(L + w / 2 + 20, B); c.fill();
    c.fillStyle = '#ffd34d'; c.beginPath(); heartPath(c, L + w / 2, B - 70 - 40, 10); c.fill();
  } else if (K === 'rmhq') {
    const top = up + 6;
    c.fillStyle = '#11101d'; c.beginPath(); c.roundRect(L, top, w, B - top, 10); c.fill();
    c.strokeStyle = '#8b5cf6'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(160,150,255,0.25)'; c.lineWidth = 1; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(L, top + i * (B - top) / 6); c.lineTo(L + w, top + i * (B - top) / 6); c.stroke(); }
    // mái cong kiểu nón phù thủy
    const rg = c.createLinearGradient(L, 0, L + w, 0); rg.addColorStop(0, '#ff2e93'); rg.addColorStop(1, '#8b5cf6');
    c.fillStyle = '#181628'; c.beginPath(); c.moveTo(L - 12, top + 10); c.quadraticCurveTo(L + w * 0.3, top - 10, L + w * 0.55, 6); c.quadraticCurveTo(L + w * 0.62, -6, L + w * 0.8, 2); c.quadraticCurveTo(L + w * 0.7, 10, L + w * 0.75, 24); c.quadraticCurveTo(L + w * 0.9, top - 6, L + w + 12, top + 10); c.closePath(); c.fill();
    c.strokeStyle = rg; c.lineWidth = 4; c.stroke();
    // biển hiệu
    c.fillStyle = 'rgba(7,7,13,0.9)'; c.beginPath(); c.roundRect(L + 24, top + 8, w - 48, 40, 12); c.fill(); c.strokeStyle = rg; c.lineWidth = 2; c.stroke();
    remarketLogo(c, L + 32, top + 12, 32);
    neonText(c, 'ReMarket', L + w / 2 + 20, top + 28, 24, '#ff2e93', 16);
    // cửa sổ trưng bày
    for (const wx of [L + 16, L + w - 76]) {
      c.fillStyle = 'rgba(0,229,255,0.15)'; c.strokeStyle = '#00e5ff'; c.lineWidth = 2; c.beginPath(); c.roundRect(wx, top + 58, 60, 40, 6); c.fill(); c.stroke();
      for (let k = 0; k < 3; k++) { c.fillStyle = ['#ffb020', '#c6ff3d', '#ff8cc4'][k]; c.fillRect(wx + 8 + k * 18, top + 80 - k * 4, 12, 14 + k * 4); }
      wins.push({ x: ox + wx + 30, y: oy + top + 78, r: 26, neon: '0,229,255' });
    }
    doorAt(c, doorX, B - 46, 26, 46, '#2b2546');
    c.strokeStyle = '#c6ff3d'; c.lineWidth = 2; c.strokeRect(doorX - 2, B - 48, 30, 48);
    neonText(c, '0đ hoa hồng', L + w / 2, B - 58, 12, '#c6ff3d', 8);
  } else if (K === 'rmstall') {
    c.fillStyle = '#5a4a7a'; c.fillRect(L + 4, up + 10, 5, B - up - 10); c.fillRect(L + w - 9, up + 10, 5, B - up - 10);
    c.fillStyle = '#181628'; c.beginPath(); c.roundRect(L, B - 26, w, 22, 4); c.fill(); c.strokeStyle = '#00e5ff'; c.lineWidth = 2; c.stroke();
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#ff2e93' : '#8b5cf6'; c.beginPath(); c.moveTo(L - 6 + i * (w + 12) / 6, up); c.lineTo(L - 6 + (i + 1) * (w + 12) / 6, up); c.lineTo(L - 6 + (i + 1) * (w + 12) / 6, up + 14); c.arc(L - 6 + (i + 0.5) * (w + 12) / 6, up + 14, (w + 12) / 12, 0, Math.PI); c.fill(); }
    for (let i = 0; i < 6; i++) { c.fillStyle = ['#ffb020', '#c6ff3d', '#00e5ff', '#ff8cc4'][i % 4]; c.beginPath(); c.roundRect(L + 8 + i * (w - 16) / 6, B - 36, 10, 10, 2); c.fill(); }
    c.fillStyle = '#c6ff3d'; c.font = 'bold 9px sans-serif'; c.textAlign = 'center'; c.fillText('-50%', L + w / 2, B - 12);
  } else if (K === 'stall' || K === 'mstall') {
    const aw = K === 'stall' ? ['#ff9eb5', '#fff'] : ['#8a6ad0', '#ffd34d'];
    c.fillStyle = '#b98a5a'; c.fillRect(L + 4, up + 10, 5, B - up - 10); c.fillRect(L + w - 9, up + 10, 5, B - up - 10);
    c.fillStyle = '#c99a6a'; c.beginPath(); c.roundRect(L, B - 26, w, 22, 4); c.fill();
    for (let i = 0; i < 6; i++) { c.fillStyle = aw[i % 2]; c.beginPath(); c.moveTo(L - 6 + i * (w + 12) / 6, up); c.lineTo(L - 6 + (i + 1) * (w + 12) / 6, up); c.lineTo(L - 6 + (i + 1) * (w + 12) / 6, up + 16); c.arc(L - 6 + (i + 0.5) * (w + 12) / 6, up + 16, (w + 12) / 12, 0, Math.PI); c.fill(); }
    const goods = K === 'stall' ? ['#e23c4a', '#ffb13b', '#ff7fa8', '#7cd07a', '#fff27a'] : ['#7ea8ec', '#ffd34d', '#c9a0ff', '#7ea8ec'];
    for (let i = 0; i < 8; i++) { c.fillStyle = goods[i % goods.length]; blob(c, L + 10 + i * (w - 20) / 7, B - 30, 5); }
  }
  if (CUR_SEASON === 'winter' && !['stall', 'mstall', 'rmstall'].includes(K)) {
    // tuyết phủ mái
    c.save(); c.globalCompositeOperation = 'source-atop';
    const sg = c.createLinearGradient(0, 0, 0, up + 34); sg.addColorStop(0, 'rgba(252,253,255,0.95)'); sg.addColorStop(0.75, 'rgba(252,253,255,0.85)'); sg.addColorStop(1, 'rgba(252,253,255,0)');
    c.fillStyle = sg; c.fillRect(0, 0, W, up + 34);
    c.restore();
    c.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 6; i++) ell(c, L + 10 + i * (w - 20) / 5, up + 30 + (i % 2) * 3, 9, 3);
  }
  const o = { cv, x: ox, y: oy, footY: (b.y + b.h) * T, wins };
  b.wins = wins;
  ART.buildings[key] = o; return o;
}
function heartPath(c, x, y, s) {
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.4, y - s * 0.1, x - s * 0.7, y - s * 1.2, x, y - s * 0.45);
  c.bezierCurveTo(x + s * 0.7, y - s * 1.2, x + s * 1.4, y - s * 0.1, x, y + s * 0.9);
}
function starPath(c, x, y, r) {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  c.closePath();
}

// ---------- VẬT TRANG TRÍ ----------
function drawStatic(c, s, t, night, extra) {
  const x = s.x * T + T / 2, y = s.y * T + T;
  switch (s.kind) {
    case 'well':
      c.fillStyle = 'rgba(0,0,0,0.15)'; ell(c, x, y - 2, 20, 6);
      c.fillStyle = '#b9b2c9'; c.beginPath(); c.roundRect(x - 16, y - 22, 32, 20, 8); c.fill();
      c.fillStyle = '#5aa9d6'; ell(c, x, y - 21, 13, 4);
      c.fillStyle = '#8b5e3c'; c.fillRect(x - 15, y - 48, 4, 28); c.fillRect(x + 11, y - 48, 4, 28);
      c.fillStyle = '#d9434f'; c.beginPath(); c.moveTo(x - 22, y - 44); c.lineTo(x, y - 60); c.lineTo(x + 22, y - 44); c.fill();
      break;
    case 'fountain': {
      c.fillStyle = '#e8e2f2'; ell(c, x, y - 8, 26, 10); c.fillStyle = '#8fd0ee'; ell(c, x, y - 10, 21, 7);
      c.fillStyle = '#e8e2f2'; c.fillRect(x - 4, y - 34, 8, 24); ell(c, x, y - 34, 12, 4);
      for (let i = 0; i < 6; i++) { const p = ((t * 1.2 + i / 6) % 1); c.fillStyle = `rgba(190,235,255,${1 - p})`; blob(c, x + Math.cos(i) * p * 16, y - 38 - Math.sin(p * Math.PI) * 14 + p * 20, 2.2); }
      break;
    }
    case 'stump':
      c.fillStyle = '#8b5e3c'; c.beginPath(); c.roundRect(x - 13, y - 18, 26, 16, 5); c.fill();
      c.fillStyle = '#e3c08f'; ell(c, x, y - 18, 13, 5); c.strokeStyle = '#b98a5a'; c.beginPath(); c.ellipse(x, y - 18, 7, 2.5, 0, 0, PI2); c.stroke();
      c.fillStyle = '#9aa3ad'; c.beginPath(); c.moveTo(x + 2, y - 26); c.lineTo(x + 14, y - 30); c.lineTo(x + 12, y - 20); c.fill(); c.fillStyle = '#8b5e3c'; c.fillRect(x - 6, y - 25, 12, 3);
      break;
    case 'rock':
      c.fillStyle = 'rgba(0,0,0,0.15)'; ell(c, x, y - 2, 24, 7);
      c.fillStyle = '#b8b5c9'; c.beginPath(); c.moveTo(x - 22, y - 2); c.quadraticCurveTo(x - 24, y - 28, x - 4, y - 32); c.quadraticCurveTo(x + 22, y - 30, x + 22, y - 2); c.fill();
      c.fillStyle = '#d4d2e2'; ell(c, x - 6, y - 22, 9, 5, -0.4); c.fillStyle = '#8fcf8a'; ell(c, x + 8, y - 28, 10, 4);
      break;
    case 'cauldron':
      c.fillStyle = '#3a3346'; ell(c, x, y - 12, 14, 12); c.fillStyle = '#7dff9e'; ell(c, x, y - 20, 11, 4);
      for (let i = 0; i < 3; i++) { const p = (t * 0.8 + i / 3) % 1; c.fillStyle = `rgba(160,255,190,${1 - p})`; blob(c, x - 6 + i * 6, y - 22 - p * 18, 3 - p * 2); }
      c.fillStyle = '#ff9a3b'; blob(c, x - 6, y, 3 + Math.sin(t * 9) * 0.8); blob(c, x + 5, y, 3 + Math.cos(t * 7) * 0.8);
      break;
    case 'signpost':
      c.fillStyle = '#8b5e3c'; c.fillRect(x - 2, y - 40, 4, 40);
      c.fillStyle = '#f0d9a8'; c.strokeStyle = '#6b4a33'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(x - 20, y - 38); c.lineTo(x + 14, y - 38); c.lineTo(x + 20, y - 33); c.lineTo(x + 14, y - 28); c.lineTo(x - 20, y - 28); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x + 20, y - 24); c.lineTo(x - 14, y - 24); c.lineTo(x - 20, y - 19); c.lineTo(x - 14, y - 14); c.lineTo(x + 20, y - 14); c.closePath(); c.fill(); c.stroke();
      break;
    case 'lantern':
      c.fillStyle = '#6b4a33'; c.fillRect(x - 2, y - 42, 4, 42);
      c.fillStyle = night ? '#ffe9a0' : '#fff5d6'; c.beginPath(); c.roundRect(x - 7, y - 54, 14, 14, 4); c.fill();
      c.strokeStyle = '#6b4a33'; c.lineWidth = 2; c.stroke();
      if (extra) extra.push({ x, y: y - 47, r: 70 });
      break;
    case 'scarecrow':
      c.fillStyle = '#8b5e3c'; c.fillRect(x - 2, y - 40, 4, 40); c.fillRect(x - 18, y - 32, 36, 4);
      c.fillStyle = '#7ea8ec'; c.beginPath(); c.roundRect(x - 10, y - 34, 20, 20, 4); c.fill();
      c.fillStyle = '#f2cf5b'; blob(c, x, y - 42, 9); c.fillStyle = '#c8654f'; c.beginPath(); c.moveTo(x - 14, y - 46); c.lineTo(x, y - 60); c.lineTo(x + 14, y - 46); c.fill();
      c.fillStyle = '#3a2a2a'; blob(c, x - 3, y - 42, 1.4); blob(c, x + 3, y - 42, 1.4);
      break;
    case 'boat':
      c.fillStyle = '#b06a44'; c.beginPath(); c.moveTo(x - 26, y - 14); c.quadraticCurveTo(x, y + 6 + Math.sin(t * 2) * 2, x + 26, y - 14); c.closePath(); c.fill();
      c.fillStyle = '#d99a6a'; c.fillRect(x - 20, y - 16, 40, 4);
      break;
    case 'sheep': {
      const bob = Math.sin(t * 2 + s.ph) * 1.5;
      c.fillStyle = 'rgba(0,0,0,0.12)'; ell(c, x, y - 4, 14, 4);
      c.fillStyle = '#4a3f4f'; c.fillRect(x - 8, y - 10, 3, 7); c.fillRect(x + 5, y - 10, 3, 7);
      c.fillStyle = '#fffdf6'; for (const [dx, dy] of [[-8, -16], [0, -19], [8, -16], [-4, -12], [5, -12], [0, -14]]) blob(c, x + dx, y + dy + bob, 7);
      c.fillStyle = '#4a3f4f'; ell(c, x + 12, y - 18 + bob, 5, 6); c.fillStyle = '#fff'; blob(c, x + 13, y - 19 + bob, 1.3);
      break;
    }
    case 'hedge':
      if (CUR_SEASON === 'winter') { c.fillStyle = '#6f8f78'; c.beginPath(); c.roundRect(x - 17, y - 26, 34, 24, 10); c.fill(); c.fillStyle = '#f6f8fa'; c.beginPath(); c.roundRect(x - 16, y - 29, 32, 12, 8); c.fill(); break; }
      c.fillStyle = CUR_SEASON === 'autumn' ? '#8a8a42' : '#4f9a5d'; c.beginPath(); c.roundRect(x - 17, y - 26, 34, 24, 10); c.fill();
      c.fillStyle = '#6cbb6f'; c.beginPath(); c.roundRect(x - 15, y - 28, 30, 14, 8); c.fill();
      c.fillStyle = '#ff9eb5'; blob(c, x - 8 + (s.x % 3) * 6, y - 22, 2.5); c.fillStyle = '#fff'; blob(c, x + 6 - (s.x % 2) * 8, y - 16, 2);
      break;
    case 'wall': {
      const g = c.createLinearGradient(0, y - 46, 0, y); g.addColorStop(0, '#efe4f5'); g.addColorStop(1, '#cbb9d9');
      c.fillStyle = g; c.fillRect(x - 16, y - 40, 32, 40);
      c.fillStyle = '#efe4f5'; c.fillRect(x - 16, y - 48, 12, 9); c.fillRect(x + 2, y - 48, 12, 9);
      c.strokeStyle = 'rgba(140,110,160,0.35)'; c.lineWidth = 1; for (let r = 0; r < 4; r++) { c.beginPath(); c.moveTo(x - 16, y - 40 + r * 10); c.lineTo(x + 16, y - 40 + r * 10); c.stroke(); }
      break;
    }
    case 'gatearch': {
      const gx = 50 * T, gy = 17 * T;
      c.fillStyle = '#e2cfe8'; c.fillRect(gx - 10, gy - 70, 12, 70); c.fillRect(gx + 2 * T - 2, gy - 70, 12, 70);
      c.strokeStyle = '#e2cfe8'; c.lineWidth = 12; c.beginPath(); c.arc(gx + T, gy - 64, T + 2, Math.PI, 0); c.stroke();
      c.fillStyle = '#ff7fa8'; c.beginPath(); heartPath(c, gx + T, gy - 98, 9); c.fill();
      if (!(typeof S !== 'undefined' && S && S.gatePass)) { c.strokeStyle = '#8a6a8f'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(gx + 4 + i * 11, gy); c.lineTo(gx + 4 + i * 11, gy - 50); c.stroke(); } c.beginPath(); c.moveTo(gx, gy - 30); c.lineTo(gx + 2 * T, gy - 30); c.stroke(); }
      break;
    }
    case 'statue': {
      c.fillStyle = 'rgba(0,0,0,0.15)'; ell(c, x, y - 2, 20, 6);
      c.fillStyle = '#d8d0c4'; c.beginPath(); c.roundRect(x - 16, y - 20, 32, 18, 4); c.fill();
      c.fillStyle = '#e8e2d6'; c.fillRect(x - 12, y - 24, 24, 6);
      c.fillStyle = '#ece6da'; c.beginPath(); c.moveTo(x - 9, y - 24); c.quadraticCurveTo(x - 12, y - 46, x, y - 52); c.quadraticCurveTo(x + 12, y - 46, x + 9, y - 24); c.fill();
      blob(c, x, y - 58, 8);
      c.fillStyle = '#d8d0c4'; ell(c, x - 12, y - 46, 10, 4, -0.6); ell(c, x + 12, y - 46, 10, 4, 0.6);
      c.fillStyle = '#9aae7a'; ell(c, x - 4, y - 66, 8, 3);
      c.fillStyle = '#8a7a6a'; c.font = '8px serif'; c.textAlign = 'center'; c.fillText('Tiên Nữ', x, y - 8);
      break;
    }
    case 'bench':
      c.fillStyle = 'rgba(0,0,0,0.12)'; ell(c, x, y - 4, 18, 4);
      c.fillStyle = '#8b5e3c'; c.fillRect(x - 14, y - 14, 3, 12); c.fillRect(x + 11, y - 14, 3, 12);
      c.fillStyle = '#b98a5a'; c.beginPath(); c.roundRect(x - 17, y - 16, 34, 5, 2); c.fill(); c.beginPath(); c.roundRect(x - 17, y - 26, 34, 5, 2); c.fill();
      break;
    case 'planter':
      c.fillStyle = '#b06a44'; c.beginPath(); c.moveTo(x - 12, y - 16); c.lineTo(x + 12, y - 16); c.lineTo(x + 9, y - 2); c.lineTo(x - 9, y - 2); c.fill();
      c.fillStyle = '#6cbb6f'; blob(c, x - 6, y - 20, 6); blob(c, x + 6, y - 20, 6); blob(c, x, y - 24, 7);
      for (let i = 0; i < 4; i++) { c.fillStyle = ['#ff9eb5', '#ffd34d', '#fff', '#c9a0ff'][(i + s.x) % 4]; blob(c, x - 7 + i * 5, y - 24 + (i % 2) * 5, 2.6); }
      break;
    case 'rmboard': {
      c.fillStyle = '#3b3660'; c.fillRect(x - 20, y - 18, 4, 18); c.fillRect(x + 16, y - 18, 4, 18);
      c.fillStyle = '#07070d'; c.beginPath(); c.roundRect(x - 26, y - 56, 52, 40, 6); c.fill();
      c.strokeStyle = '#ff2e93'; c.lineWidth = 2; c.stroke();
      remarketLogo(c, x - 22, y - 52, 16);
      c.fillStyle = '#eeedff'; c.font = 'bold 7px sans-serif'; c.textAlign = 'left'; c.fillText('Chợ đồ cũ', x - 3, y - 46); c.fillText('thời không', x - 3, y - 38);
      c.fillStyle = '#c6ff3d'; c.fillText('remarketvn', x - 20, y - 27); c.fillText('.work', x - 20, y - 20);
      if (extra) extra.push({ x, y: y - 36, r: 24, neon: '255,46,147' });
      break;
    }
    case 'toadstatue': {
      c.fillStyle = 'rgba(0,0,0,0.3)'; ell(c, x, y - 2, 26, 7);
      c.fillStyle = '#2b2546'; c.beginPath(); c.roundRect(x - 22, y - 22, 44, 20, 6); c.fill(); c.strokeStyle = '#8b5cf6'; c.lineWidth = 2; c.stroke();
      drawToad(c, x, y - 40, 0.75, Math.sin(t * 0.7) > 0.95);
      c.fillStyle = '#c6ff3d'; c.font = 'bold 7px sans-serif'; c.textAlign = 'center'; c.fillText('CÓC HẾT TIỀN', x, y - 9);
      if (extra) extra.push({ x, y: y - 30, r: 30, neon: '198,255,61' });
      break;
    }
    case 'toad': {
      const hop = Math.max(0, Math.sin(t * 1.3)) ** 8 * 8;
      c.fillStyle = 'rgba(0,0,0,0.25)'; ell(c, x, y - 4, 10, 3);
      drawToad(c, x, y - 14, 0.42, Math.sin(t * 2.1) > 0.9, hop);
      break;
    }
    case 'rmgate': {
      const gx = 20 * T + 16, gy = 57 * T + 32;
      c.fillStyle = '#181628'; c.fillRect(gx - 40, gy - 76, 8, 76); c.fillRect(gx + 32, gy - 76, 8, 76);
      const rg = c.createLinearGradient(gx - 40, 0, gx + 40, 0); rg.addColorStop(0, '#ff2e93'); rg.addColorStop(1, '#00e5ff');
      c.strokeStyle = rg; c.lineWidth = 5; c.shadowColor = '#ff2e93'; c.shadowBlur = 12; c.beginPath(); c.arc(gx, gy - 74, 36, Math.PI, 0); c.stroke(); c.shadowBlur = 0;
      c.fillStyle = '#07070d'; c.beginPath(); c.roundRect(gx - 46, gy - 100, 92, 24, 8); c.fill(); c.strokeStyle = rg; c.lineWidth = 2; c.stroke();
      neonText(c, 'ReMarket', gx, gy - 88, 16, '#ff2e93', 10);
      // xoáy cổng thời không
      for (let k = 0; k < 6; k++) { const a = t * 1.5 + k; c.fillStyle = `rgba(${k % 2 ? '0,229,255' : '255,46,147'},0.7)`; blob(c, gx + Math.cos(a) * 26, gy - 74 + Math.sin(a) * 10 - 10, 2); }
      if (extra) extra.push({ x: gx, y: gy - 80, r: 40, neon: '255,46,147' });
      break;
    }
    case 'neonlamp': {
      const col = ['255,46,147', '0,229,255', '198,255,61', '139,92,246'][(s.x + s.y) % 4];
      c.fillStyle = '#2b2546'; c.fillRect(x - 2, y - 40, 4, 40);
      c.fillStyle = `rgb(${col})`; c.shadowColor = `rgb(${col})`; c.shadowBlur = 14; blob(c, x, y - 46, 6 + Math.sin(t * 3 + s.x) * 0.8); c.shadowBlur = 0;
      if (extra) extra.push({ x, y: y - 46, r: 36, neon: col });
      break;
    }
    case 'maypole': {
      c.fillStyle = '#fff2e2'; c.fillRect(x - 3, y - 110, 6, 110);
      const cols = ['#ff7fa8', '#ffd34d', '#7ea8ec', '#7cd07a', '#c9a0ff'];
      for (let i = 0; i < 10; i++) { const a = i / 10 * PI2 + t * 0.6; c.strokeStyle = cols[i % 5]; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y - 108); c.quadraticCurveTo(x + Math.cos(a) * 30, y - 60, x + Math.cos(a) * 46, y - 8 + Math.sin(a) * 10); c.stroke(); }
      c.fillStyle = '#ffd34d'; starPath(c, x, y - 116, 10); c.fill();
      break;
    }
  }
}

// ---------- NHÂN VẬT CHIBI TRÊN BẢN ĐỒ ----------
function drawChibi(c, x, y, a, dir, t, moving, isPlayer) {
  const bob = moving ? Math.abs(Math.sin(t * 12)) * 2 : Math.sin(t * 2.5) * 0.8;
  const step = moving ? Math.sin(t * 12) * 3 : 0;
  c.fillStyle = 'rgba(30,40,30,0.22)'; ell(c, x, y, 11, 4);
  // chân
  c.fillStyle = isPlayer ? '#5b4a6b' : '#5a4038';
  c.beginPath(); c.roundRect(x - 6 + (dir === 'left' || dir === 'right' ? step : 0), y - 9 + (dir === 'up' || dir === 'down' ? step * 0.4 : 0), 5, 8, 2); c.fill();
  c.beginPath(); c.roundRect(x + 1 - (dir === 'left' || dir === 'right' ? step : 0), y - 9 - (dir === 'up' || dir === 'down' ? step * 0.4 : 0), 5, 8, 2); c.fill();
  const by = y - 8 - bob;
  // tóc sau (tóc dài)
  const hx = x, hy = by - 22;
  if (!isPlayer && ['long', 'hime', 'wavy'].includes(a.style)) { c.fillStyle = a.hair2; c.beginPath(); c.roundRect(hx - 12, hy - 2, 24, a.style === 'long' || a.style === 'wavy' ? 28 : 26, 8); c.fill(); }
  if (!isPlayer && a.style === 'twintail') { c.fillStyle = a.hair; ell(c, hx - 15, hy + 8, 5, 11, 0.3); ell(c, hx + 15, hy + 8, 5, 11, -0.3); }
  if (!isPlayer && a.style === 'curls') { c.fillStyle = a.hair; for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) blob(c, hx + sx * 13, hy + 4 + k * 7, 5 - k * 0.6); }
  // thân / váy
  if (a.acc === 'hood') { c.fillStyle = a.outfit; c.beginPath(); c.moveTo(x - 12, by + 2); c.lineTo(x - 9, by - 14); c.lineTo(x + 9, by - 14); c.lineTo(x + 12, by + 2); c.fill(); }
  c.fillStyle = a.outfit;
  c.beginPath(); c.moveTo(x - 7, by - 14); c.lineTo(x + 7, by - 14); c.lineTo(x + 11, by + 1); c.quadraticCurveTo(x, by + 4, x - 11, by + 1); c.closePath(); c.fill();
  c.fillStyle = a.outfit2; c.fillRect(x - 7, by - 6, 14, 3);
  c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.moveTo(x - 5, by - 13); c.lineTo(x - 1, by - 13); c.lineTo(x - 5, by); c.lineTo(x - 8, by); c.fill();
  // tay
  c.fillStyle = a.skin; blob(c, x - 10, by - 5 + (moving ? step * 0.5 : 0), 2.8); blob(c, x + 10, by - 5 - (moving ? step * 0.5 : 0), 2.8);
  // đầu
  c.fillStyle = a.skin; blob(c, hx, hy, 11.5);
  // tóc
  c.fillStyle = a.hair;
  if (dir === 'up') { blob(c, hx, hy - 1, 12.5); }
  else {
    c.beginPath(); c.arc(hx, hy - 1, 12.5, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(hx + 12, hy + 3); c.quadraticCurveTo(hx + 6, hy - 2, hx + 3, hy - 5); c.quadraticCurveTo(hx, hy, hx - 3, hy - 5); c.quadraticCurveTo(hx - 6, hy - 2, hx - 12, hy + 3); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(hx - 4, hy - 8, 5, 2, -0.3, 0, PI2); c.fill();
    // mặt
    const ex = dir === 'left' ? -3 : dir === 'right' ? 3 : 0;
    if (Math.sin(t * 1.3 + x) > -0.97) {
      c.fillStyle = '#3a2a3a'; ell(c, hx - 4 + ex, hy + 2, 1.8, 2.6); ell(c, hx + 4 + ex, hy + 2, 1.8, 2.6);
      c.fillStyle = a.eyes || '#3a2a3a'; ell(c, hx - 4 + ex, hy + 3, 1.3, 1.4); ell(c, hx + 4 + ex, hy + 3, 1.3, 1.4);
      c.fillStyle = '#fff'; blob(c, hx - 4.6 + ex, hy + 1.2, 0.8); blob(c, hx + 3.4 + ex, hy + 1.2, 0.8);
    } else { c.strokeStyle = '#3a2a3a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(hx - 6 + ex, hy + 2); c.lineTo(hx - 2 + ex, hy + 2); c.moveTo(hx + 2 + ex, hy + 2); c.lineTo(hx + 6 + ex, hy + 2); c.stroke(); }
    c.fillStyle = 'rgba(255,130,150,0.45)'; ell(c, hx - 7 + ex, hy + 6, 2.5, 1.4); ell(c, hx + 7 + ex, hy + 6, 2.5, 1.4);
  }
  // phụ kiện
  switch (a.acc) {
    case 'hood': c.fillStyle = a.outfit; c.beginPath(); c.arc(hx, hy - 1, 14, Math.PI * 0.95, Math.PI * 2.05); c.lineTo(hx + 13, hy + 6); c.lineTo(hx + 10, hy + 3); c.arc(hx, hy - 1, 11, Math.PI * 1.9, Math.PI * 1.1, true); c.lineTo(hx - 13, hy + 6); c.closePath(); c.fill(); break;
    case 'witchhat': c.fillStyle = a.outfit; ell(c, hx, hy - 9, 17, 4.5); c.beginPath(); c.moveTo(hx - 9, hy - 10); c.quadraticCurveTo(hx - 2, hy - 26, hx + 10, hy - 32); c.quadraticCurveTo(hx + 2, hy - 22, hx + 9, hy - 10); c.fill(); c.fillStyle = '#ffd34d'; starPath(c, hx + 3, hy - 15, 3); c.fill(); break;
    case 'xhat': c.fillStyle = a.outfit; ell(c, hx, hy - 9, 17, 4.5); c.beginPath(); c.moveTo(hx - 9, hy - 10); c.quadraticCurveTo(hx - 2, hy - 26, hx - 12, hy - 32); c.quadraticCurveTo(hx + 6, hy - 22, hx + 9, hy - 10); c.fill(); c.fillStyle = '#ff2e93'; c.fillRect(hx - 9, hy - 13, 18, 3); c.strokeStyle = '#c6ff3d'; c.lineWidth = 1.2; c.beginPath(); c.arc(hx - 4, hy + 2, 3, 0, PI2); c.arc(hx + 4, hy + 2, 3, 0, PI2); c.stroke(); break;
    case 'crown': c.fillStyle = '#ffd34d'; c.beginPath(); c.moveTo(hx - 7, hy - 9); c.lineTo(hx - 8, hy - 17); c.lineTo(hx - 4, hy - 13); c.lineTo(hx, hy - 19); c.lineTo(hx + 4, hy - 13); c.lineTo(hx + 8, hy - 17); c.lineTo(hx + 7, hy - 9); c.fill(); c.fillStyle = '#ff7fa8'; blob(c, hx, hy - 12, 1.6); break;
    case 'kerchief': c.fillStyle = a.outfit; c.beginPath(); c.arc(hx, hy - 3, 12, Math.PI * 1.05, Math.PI * 1.95); c.lineTo(hx + 10, hy - 6); c.lineTo(hx - 10, hy - 6); c.fill(); c.fillStyle = '#fff'; blob(c, hx - 5, hy - 10, 1.4); blob(c, hx + 3, hy - 12, 1.4); break;
    case 'bow': c.fillStyle = '#e23c4a'; ell(c, hx - 6, hy - 12, 5, 3.5, -0.4); ell(c, hx + 6, hy - 12, 5, 3.5, 0.4); blob(c, hx, hy - 12, 2.5); break;
    case 'shell': c.fillStyle = '#ffc2d9'; c.beginPath(); c.arc(hx + 9, hy - 6, 4, Math.PI, 0); c.fill(); c.fillStyle = '#fff'; blob(c, hx + 6, hy - 3, 1.5); break;
    case 'star': c.fillStyle = '#ffd34d'; starPath(c, hx + 8, hy - 8, 4); c.fill(); break;
    case 'player': c.fillStyle = '#6aa0d8'; c.beginPath(); c.arc(hx, hy - 6, 12, Math.PI, 0); c.fill(); c.fillStyle = '#ffd34d'; c.fillRect(hx - 12, hy - 7, 24, 3); c.fillStyle = '#ff7fa8'; ell(c, hx + 8, hy - 13, 3, 6, 0.5); break;
  }
}
const PLAYER_ART = { hair: '#6b4a3a', hair2: '#4a3228', style: 'short', eyes: '#4a3228', skin: '#f6d7bf', outfit: '#8cc6e8', outfit2: '#f6e3a8', acc: 'player' };

// ---------- CHÂN DUNG (cutscene) ----------
function makePortrait(id, expr) {
  const ai = aiPortrait(id, expr); if (ai) return ai;
  const key = id + '_' + expr;
  if (ART.portraits[key]) return ART.portraits[key];
  const a = (GIRLS[id] || NPCS[id]).art;
  const W = 380, H = 520, cv = mkCanvas(W, H), c = cv.getContext('2d');
  const cx = 190, fy = 200; // tâm mặt
  const hairGrad = (y0, y1) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, shade(a.hair, 0.12)); g.addColorStop(0.6, a.hair); g.addColorStop(1, a.hair2); return g; };
  c.lineJoin = 'round'; c.lineCap = 'round';

  // --- mũ trùm (sau) ---
  if (a.acc === 'hood') {
    c.fillStyle = shade(a.outfit, -0.15); c.beginPath(); c.ellipse(cx, fy - 10, 128, 140, 0, 0, PI2); c.fill();
  }
  // --- tóc sau ---
  c.fillStyle = hairGrad(60, 500);
  c.beginPath();
  if (a.style === 'long' || a.style === 'wavy') {
    c.moveTo(cx - 100, fy - 40);
    c.bezierCurveTo(cx - 140, fy + 60, cx - 150, fy + 200, cx - 120, fy + 300);
    if (a.style === 'wavy') { for (let i = 0; i < 6; i++) c.quadraticCurveTo(cx - 120 + i * 40 + 20, fy + 330 + (i % 2) * 20, cx - 120 + (i + 1) * 40, fy + 300 + (i % 2 ? 0 : 20)); }
    else { c.quadraticCurveTo(cx - 60, fy + 320, cx, fy + 310); c.quadraticCurveTo(cx + 60, fy + 320, cx + 120, fy + 300); }
    c.bezierCurveTo(cx + 150, fy + 200, cx + 140, fy + 60, cx + 100, fy - 40);
  } else if (a.style === 'hime') {
    c.moveTo(cx - 100, fy - 40); c.lineTo(cx - 116, fy + 280); c.lineTo(cx + 116, fy + 280); c.lineTo(cx + 100, fy - 40);
  } else if (a.style === 'short') {
    c.moveTo(cx - 98, fy - 30); c.bezierCurveTo(cx - 118, fy + 40, cx - 110, fy + 90, cx - 86, fy + 100); c.lineTo(cx + 86, fy + 100); c.bezierCurveTo(cx + 110, fy + 90, cx + 118, fy + 40, cx + 98, fy - 30);
  } else if (a.style === 'bob') {
    c.moveTo(cx - 100, fy - 30); c.bezierCurveTo(cx - 120, fy + 50, cx - 110, fy + 100, cx - 70, fy + 96); c.lineTo(cx + 70, fy + 96); c.bezierCurveTo(cx + 110, fy + 100, cx + 120, fy + 50, cx + 100, fy - 30);
  } else if (a.style === 'twintail' || a.style === 'curls') {
    c.moveTo(cx - 96, fy - 30); c.bezierCurveTo(cx - 110, fy + 40, cx - 100, fy + 80, cx - 80, fy + 90); c.lineTo(cx + 80, fy + 90); c.bezierCurveTo(cx + 100, fy + 80, cx + 110, fy + 40, cx + 96, fy - 30);
  }
  c.arc(cx, fy - 30, 100, 0, Math.PI, true);
  c.fill();
  // tóc hai bím / lọn xoăn
  if (a.style === 'twintail') {
    for (const s of [-1, 1]) {
      c.fillStyle = hairGrad(fy - 80, fy + 300);
      c.beginPath(); c.moveTo(cx + s * 92, fy - 70);
      c.bezierCurveTo(cx + s * 190, fy - 40, cx + s * 180, fy + 160, cx + s * 150, fy + 290);
      c.quadraticCurveTo(cx + s * 140, fy + 200, cx + s * 110, fy + 160);
      c.bezierCurveTo(cx + s * 140, fy + 80, cx + s * 130, fy - 20, cx + s * 86, fy - 40); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx + s * 120, fy - 40); c.quadraticCurveTo(cx + s * 160, fy + 40, cx + s * 150, fy + 160); c.stroke();
      c.fillStyle = '#ff7fa8'; ell(c, cx + s * 96, fy - 66, 14, 10);
    }
  }
  if (a.style === 'curls') {
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
      const yy = fy + 10 + k * 58, xx = cx + s * (112 + k * 4), r = 34 - k * 4;
      c.fillStyle = a.hair2; ell(c, xx, yy + 4, r, r * 0.75);
      c.fillStyle = hairGrad(yy - r, yy + r); ell(c, xx, yy, r * 0.95, r * 0.7);
      c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 3; c.beginPath(); c.ellipse(xx, yy, r * 0.55, r * 0.35, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    }
  }
  // --- thân ---
  const sy = fy + 120;
  c.fillStyle = a.skin; c.beginPath(); c.moveTo(cx - 24, fy + 50); c.lineTo(cx - 26, sy + 10); c.lineTo(cx + 26, sy + 10); c.lineTo(cx + 24, fy + 50); c.fill();
  c.fillStyle = shade(a.skin, -0.12); c.beginPath(); c.moveTo(cx - 24, fy + 60); c.quadraticCurveTo(cx, fy + 84, cx + 24, fy + 60); c.lineTo(cx + 24, fy + 50); c.lineTo(cx - 24, fy + 50); c.fill();
  const og = c.createLinearGradient(0, sy, 0, H); og.addColorStop(0, shade(a.outfit, 0.12)); og.addColorStop(1, shade(a.outfit, -0.12));
  c.fillStyle = og;
  c.beginPath(); c.moveTo(cx - 40, sy); c.bezierCurveTo(cx - 110, sy + 4, cx - 140, sy + 40, cx - 150, H); c.lineTo(cx + 150, H); c.bezierCurveTo(cx + 140, sy + 40, cx + 110, sy + 4, cx + 40, sy); c.quadraticCurveTo(cx, sy + 26, cx - 40, sy); c.fill();
  // chi tiết trang phục
  switch (a.acc) {
    case 'hood':
      c.fillStyle = a.outfit; c.beginPath(); c.moveTo(cx - 60, sy - 4); c.quadraticCurveTo(cx - 140, sy + 30, cx - 160, H); c.lineTo(cx - 110, H); c.quadraticCurveTo(cx - 90, sy + 60, cx - 30, sy + 10); c.fill();
      c.beginPath(); c.moveTo(cx + 60, sy - 4); c.quadraticCurveTo(cx + 140, sy + 30, cx + 160, H); c.lineTo(cx + 110, H); c.quadraticCurveTo(cx + 90, sy + 60, cx + 30, sy + 10); c.fill();
      c.fillStyle = '#fff4e0'; c.beginPath(); c.moveTo(cx - 30, sy + 10); c.lineTo(cx, sy + 60); c.lineTo(cx + 30, sy + 10); c.fill();
      c.strokeStyle = '#f2cf5b'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx - 20, sy + 14); c.lineTo(cx + 20, sy + 14); c.stroke();
      break;
    case 'witchhat':
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(cx - 34, sy + 2); c.lineTo(cx, sy + 40); c.lineTo(cx + 34, sy + 2); c.quadraticCurveTo(cx, sy + 18, cx - 34, sy + 2); c.fill();
      c.fillStyle = '#ffd34d'; starPath(c, cx, sy + 40, 11); c.fill();
      for (let i = 0; i < 7; i++) { c.fillStyle = 'rgba(255,240,170,0.6)'; starPath(c, cx - 110 + i * 37, sy + 90 + (i % 2) * 40, 4); c.fill(); }
      break;
    case 'crown':
      c.fillStyle = a.skin; c.beginPath(); c.moveTo(cx - 90, sy + 18); c.quadraticCurveTo(cx, sy + 44, cx + 90, sy + 18); c.lineTo(cx + 40, sy - 2); c.quadraticCurveTo(cx, sy + 20, cx - 40, sy - 2); c.fill();
      c.fillStyle = a.outfit2; c.beginPath(); c.moveTo(cx - 120, sy + 24); c.quadraticCurveTo(cx, sy + 60, cx + 120, sy + 24); c.quadraticCurveTo(cx, sy + 80, cx - 120, sy + 24); c.fill();
      for (let i = 0; i < 9; i++) { c.fillStyle = '#fff'; blob(c, cx - 40 + i * 10, sy + 22 + Math.sin(i / 8 * Math.PI) * 10, 4); }
      c.fillStyle = '#ff7fa8'; c.beginPath(); heartPath(c, cx, sy + 40, 9); c.fill();
      break;
    case 'kerchief':
      c.fillStyle = '#fffaf0'; c.beginPath(); c.roundRect(cx - 60, sy + 40, 120, 200, 20); c.fill();
      c.strokeStyle = '#f39a6b'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 60, sy + 40); c.lineTo(cx - 90, sy + 4); c.moveTo(cx + 60, sy + 40); c.lineTo(cx + 90, sy + 4); c.stroke();
      c.fillStyle = '#ffc2d9'; c.beginPath(); heartPath(c, cx, sy + 90, 14); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(cx - 30, sy + 6); c.quadraticCurveTo(cx, sy + 30, cx + 30, sy + 6); c.quadraticCurveTo(cx, sy + 18, cx - 30, sy + 6); c.fill();
      break;
    case 'bow':
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(cx - 60, sy - 10); c.lineTo(cx - 30, sy + 30); c.lineTo(cx, sy + 14); c.lineTo(cx + 30, sy + 30); c.lineTo(cx + 60, sy - 10); c.quadraticCurveTo(cx, sy + 10, cx - 60, sy - 10); c.fill();
      c.fillStyle = a.outfit2; c.beginPath(); c.moveTo(cx - 40, sy + 40); c.lineTo(cx + 40, sy + 40); c.lineTo(cx + 60, H); c.lineTo(cx - 60, H); c.fill();
      c.fillStyle = '#e23c4a'; ell(c, cx - 16, sy + 34, 14, 9, -0.3); ell(c, cx + 16, sy + 34, 14, 9, 0.3); blob(c, cx, sy + 34, 6);
      c.fillStyle = shade(a.outfit, 0.2); ell(c, cx - 110, sy + 50, 34, 30); ell(c, cx + 110, sy + 50, 34, 30);
      break;
    case 'shell':
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(cx - 100, sy + 10); c.lineTo(cx, sy + 70); c.lineTo(cx + 100, sy + 10); c.lineTo(cx + 40, sy); c.lineTo(cx, sy + 34); c.lineTo(cx - 40, sy); c.fill();
      c.strokeStyle = '#4aa9b0'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 88, sy + 18); c.lineTo(cx, sy + 62); c.lineTo(cx + 88, sy + 18); c.stroke();
      c.fillStyle = '#ff9eb5'; ell(c, cx, sy + 72, 10, 8);
      for (let i = 0; i < 7; i++) { c.fillStyle = '#fff'; blob(c, cx - 30 + i * 10, sy + 14 + Math.sin(i / 6 * Math.PI) * 10, 3.2); }
      break;
    case 'star':
      c.fillStyle = '#e8e2f6'; c.beginPath(); c.moveTo(cx - 120, sy + 20); c.quadraticCurveTo(cx, sy + 100, cx + 120, sy + 20); c.lineTo(cx + 130, sy + 50); c.quadraticCurveTo(cx, sy + 130, cx - 130, sy + 50); c.fill();
      for (let i = 0; i < 6; i++) { c.fillStyle = '#ffd34d'; starPath(c, cx - 90 + i * 36, sy + 60 + Math.sin(i / 5 * Math.PI) * 26, 5); c.fill(); }
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(cx - 26, sy + 4); c.quadraticCurveTo(cx, sy + 24, cx + 26, sy + 4); c.quadraticCurveTo(cx, sy + 14, cx - 26, sy + 4); c.fill();
      break;
  }
  if (a.acc === 'xhat') {
    // áo hoodie thời không dưới áo choàng phù thủy
    c.fillStyle = '#2b2546'; c.beginPath(); c.moveTo(cx - 46, sy); c.quadraticCurveTo(cx, sy + 40, cx + 46, sy); c.lineTo(cx + 54, H); c.lineTo(cx - 54, H); c.fill();
    c.strokeStyle = '#00e5ff'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 14, sy + 20); c.lineTo(cx - 18, sy + 90); c.moveTo(cx + 14, sy + 20); c.lineTo(cx + 18, sy + 90); c.stroke();
    c.fillStyle = '#00e5ff'; blob(c, cx - 18, sy + 92, 4); blob(c, cx + 18, sy + 92, 4);
    c.strokeStyle = '#ff2e93'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx - 60, sy - 2); c.quadraticCurveTo(cx - 130, sy + 30, cx - 150, H); c.moveTo(cx + 60, sy - 2); c.quadraticCurveTo(cx + 130, sy + 30, cx + 150, H); c.stroke();
    drawToad(c, cx + 70, sy + 70, 0.55, false); // ghim cài hình cóc
  }
  // --- mặt ---
  const fg = c.createRadialGradient(cx - 20, fy - 20, 20, cx, fy, 120); fg.addColorStop(0, shade(a.skin, 0.3)); fg.addColorStop(1, a.skin);
  c.fillStyle = fg;
  c.beginPath(); c.moveTo(cx - 86, fy - 40);
  c.bezierCurveTo(cx - 90, fy + 20, cx - 60, fy + 60, cx, fy + 74);
  c.bezierCurveTo(cx + 60, fy + 60, cx + 90, fy + 20, cx + 86, fy - 40);
  c.bezierCurveTo(cx + 80, fy - 120, cx - 80, fy - 120, cx - 86, fy - 40); c.fill();
  c.strokeStyle = shade(a.skin, -0.22); c.lineWidth = 2; c.beginPath(); c.moveTo(cx - 86, fy - 30); c.bezierCurveTo(cx - 90, fy + 20, cx - 60, fy + 60, cx, fy + 74); c.bezierCurveTo(cx + 60, fy + 60, cx + 90, fy + 20, cx + 86, fy - 30); c.stroke();
  // má hồng
  const blushA = expr === 'blush' ? 0.75 : expr === 'happy' ? 0.5 : 0.3;
  for (const s of [-1, 1]) {
    const bg = c.createRadialGradient(cx + s * 52, fy + 24, 2, cx + s * 52, fy + 24, 26); bg.addColorStop(0, `rgba(255,120,150,${blushA})`); bg.addColorStop(1, 'rgba(255,120,150,0)');
    c.fillStyle = bg; ell(c, cx + s * 52, fy + 24, 28, 16);
    if (expr === 'blush') { c.strokeStyle = 'rgba(230,80,110,0.6)'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(cx + s * 40 + k * 8, fy + 30); c.lineTo(cx + s * 46 + k * 8, fy + 18); c.stroke(); } }
  }
  if (expr === 'yan') { const yg = c.createLinearGradient(0, fy - 90, 0, fy + 10); yg.addColorStop(0, 'rgba(70,20,80,0.55)'); yg.addColorStop(1, 'rgba(70,20,80,0)'); c.fillStyle = yg; c.fillRect(cx - 100, fy - 100, 200, 110); }
  // mắt
  for (const s of [-1, 1]) drawEye(c, cx + s * 40, fy + 2, s, a.eyes, expr);
  // lông mày
  c.strokeStyle = shade(a.hair2, -0.2); c.lineWidth = 4;
  for (const s of [-1, 1]) {
    c.beginPath();
    const bx = cx + s * 40, byy = fy - 42;
    if (expr === 'angry') { c.moveTo(bx - s * 20, byy + 2 - 6); c.lineTo(bx + s * 18, byy + 10); }
    else if (expr === 'sad') { c.moveTo(bx - s * 20, byy + 8); c.lineTo(bx + s * 18, byy - 4); }
    else { c.moveTo(bx - s * 20, byy + 4); c.quadraticCurveTo(bx, byy - 4, bx + s * 18, byy + 2); }
    c.stroke();
  }
  // mũi
  c.strokeStyle = shade(a.skin, -0.28); c.lineWidth = 2; c.beginPath(); c.moveTo(cx + 2, fy + 30); c.lineTo(cx - 2, fy + 36); c.stroke();
  // miệng
  drawMouth(c, cx, fy + 52, expr, a);
  c.fillStyle = 'rgba(255,255,255,0.5)'; blob(c, cx + 6, fy + 30, 2);
  // --- tóc mái ---
  c.fillStyle = hairGrad(fy - 140, fy + 40);
  c.beginPath();
  c.moveTo(cx - 104, fy - 10);
  c.bezierCurveTo(cx - 112, fy - 120, cx + 112, fy - 120, cx + 104, fy - 10);
  const strands = a.style === 'hime' ? [[96, 0], [70, -30], [40, -30], [10, -30], [-20, -30], [-50, -30], [-80, -30], [-96, 0]] : [[96, 20], [70, -30], [44, -8], [18, -40], [-12, -22], [-40, -44], [-66, -16], [-96, 20]];
  for (let i = 0; i < strands.length; i++) {
    const [sx, sd] = strands[i];
    const tipY = a.style === 'hime' ? fy - 36 : fy - 28 + sd * 0.4 + (i % 2) * 14;
    const nx = i + 1 < strands.length ? strands[i + 1][0] : -104;
    c.quadraticCurveTo(cx + sx - 4, fy - 60, cx + (sx + nx) / 2, tipY + (a.style === 'hime' ? 0 : 6));
    c.quadraticCurveTo(cx + nx + 6, fy - 60, cx + nx, fy - 70);
  }
  c.closePath(); c.fill();
  // tóc mai hai bên
  for (const s of [-1, 1]) {
    c.fillStyle = hairGrad(fy - 60, fy + 100);
    c.beginPath(); c.moveTo(cx + s * 100, fy - 60);
    c.bezierCurveTo(cx + s * 108, fy + 10, cx + s * 96, fy + 70, cx + s * (a.style === 'hime' ? 86 : 74), fy + (a.style === 'short' || a.style === 'bob' ? 80 : 110));
    c.bezierCurveTo(cx + s * 80, fy + 40, cx + s * 82, fy - 10, cx + s * 76, fy - 50); c.fill();
  }
  // bóng tóc
  if (a.acc !== 'witchhat' && a.acc !== 'hood' && a.acc !== 'xhat') {
    c.strokeStyle = 'rgba(255,255,255,0.32)'; c.lineWidth = 5;
    for (const [a0, a1] of [[1.22, 1.3], [1.34, 1.44], [1.56, 1.66], [1.7, 1.77]]) { c.beginPath(); c.arc(cx, fy - 34, 92, Math.PI * a0, Math.PI * a1); c.stroke(); }
  }
  // lọn tóc mảnh
  c.strokeStyle = shade(a.hair2, -0.1); c.lineWidth = 1.5; c.globalAlpha = 0.5;
  for (const sx of [-60, -30, 0, 30, 60]) { c.beginPath(); c.moveTo(cx + sx * 1.1, fy - 116); c.quadraticCurveTo(cx + sx * 1.05, fy - 96, cx + sx * 1.0, fy - 80); c.stroke(); }
  c.globalAlpha = 1;
  // --- phụ kiện trước ---
  switch (a.acc) {
    case 'hood':
      c.strokeStyle = a.outfit; c.lineWidth = 26; c.beginPath(); c.arc(cx, fy - 20, 118, Math.PI * 0.82, Math.PI * 2.18); c.stroke();
      c.strokeStyle = shade(a.outfit, 0.2); c.lineWidth = 4; c.beginPath(); c.arc(cx, fy - 20, 108, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
      break;
    case 'witchhat': {
      c.fillStyle = a.outfit; ell(c, cx, fy - 84, 160, 34, -0.05);
      c.fillStyle = shade(a.outfit, 0.15); ell(c, cx - 10, fy - 92, 140, 22, -0.05);
      c.fillStyle = a.outfit; c.beginPath(); c.moveTo(cx - 76, fy - 96); c.bezierCurveTo(cx - 60, fy - 170, cx + 10, fy - 185, cx + 110, fy - 192); c.bezierCurveTo(cx + 40, fy - 165, cx + 70, fy - 140, cx + 76, fy - 96); c.fill();
      c.fillStyle = '#ffd34d'; starPath(c, cx + 110, fy - 192, 7); c.fill();
      c.fillStyle = '#8a6ad0'; c.beginPath(); c.moveTo(cx - 74, fy - 108); c.quadraticCurveTo(cx, fy - 126, cx + 76, fy - 108); c.lineTo(cx + 76, fy - 92); c.quadraticCurveTo(cx, fy - 110, cx - 76, fy - 92); c.fill();
      c.fillStyle = '#ffd34d'; starPath(c, cx + 40, fy - 104, 12); c.fill();
      break;
    }
    case 'xhat': {
      // kính tròn
      c.strokeStyle = '#c6ff3d'; c.lineWidth = 3.5;
      for (const sx of [-1, 1]) { c.beginPath(); c.arc(cx + sx * 40, fy + 4, 30, 0, PI2); c.stroke(); }
      c.beginPath(); c.moveTo(cx - 10, fy + 2); c.quadraticCurveTo(cx, fy - 6, cx + 10, fy + 2); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.18)'; for (const sx of [-1, 1]) ell(c, cx + sx * 40 - 10, fy - 8, 10, 6, -0.5);
      // mũ phù thủy với dải neon
      c.fillStyle = a.outfit; ell(c, cx, fy - 84, 160, 34, -0.05);
      c.fillStyle = shade(a.outfit, 0.15); ell(c, cx - 10, fy - 92, 140, 22, -0.05);
      c.fillStyle = a.outfit; c.beginPath(); c.moveTo(cx - 76, fy - 96); c.bezierCurveTo(cx - 70, fy - 170, cx - 20, fy - 190, cx - 100, fy - 196); c.bezierCurveTo(cx + 20, fy - 175, cx + 70, fy - 140, cx + 76, fy - 96); c.fill();
      const ng = c.createLinearGradient(cx - 76, 0, cx + 76, 0); ng.addColorStop(0, '#ff2e93'); ng.addColorStop(1, '#8b5cf6');
      c.fillStyle = ng; c.beginPath(); c.moveTo(cx - 74, fy - 108); c.quadraticCurveTo(cx, fy - 126, cx + 76, fy - 108); c.lineTo(cx + 76, fy - 92); c.quadraticCurveTo(cx, fy - 110, cx - 74, fy - 92); c.fill();
      c.fillStyle = '#00e5ff'; starPath(c, cx - 100, fy - 196, 8); c.fill();
      c.font = 'bold 15px sans-serif'; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText('X', cx + 40, fy - 97);
      break;
    }
    case 'crown':
      c.fillStyle = '#ffd34d'; c.strokeStyle = '#d9a520'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(cx - 50, fy - 100); c.lineTo(cx - 56, fy - 140); c.lineTo(cx - 28, fy - 116); c.lineTo(cx, fy - 152); c.lineTo(cx + 28, fy - 116); c.lineTo(cx + 56, fy - 140); c.lineTo(cx + 50, fy - 100); c.quadraticCurveTo(cx, fy - 108, cx - 50, fy - 100); c.fill(); c.stroke();
      c.fillStyle = '#ff7fa8'; blob(c, cx, fy - 118, 7); c.fillStyle = '#7ea8ec'; blob(c, cx - 34, fy - 110, 5); blob(c, cx + 34, fy - 110, 5);
      c.fillStyle = '#fff'; blob(c, cx - 2, fy - 121, 2);
      break;
    case 'kerchief':
      c.fillStyle = a.outfit; c.beginPath(); c.moveTo(cx - 100, fy - 66); c.quadraticCurveTo(cx, fy - 150, cx + 100, fy - 66); c.quadraticCurveTo(cx, fy - 96, cx - 100, fy - 66); c.fill();
      for (let i = 0; i < 8; i++) { c.fillStyle = '#fff'; blob(c, cx - 70 + i * 20, fy - 92 - Math.sin(i / 7 * Math.PI) * 18, 3); }
      c.fillStyle = a.outfit; ell(c, cx + 104, fy - 76, 16, 9, 0.6); ell(c, cx + 112, fy - 58, 14, 8, 1.2);
      // tóc ngố
      c.strokeStyle = a.hair; c.lineWidth = 6; c.beginPath(); c.moveTo(cx - 10, fy - 128); c.quadraticCurveTo(cx - 30, fy - 170, cx + 10, fy - 166); c.stroke();
      break;
    case 'bow':
      c.fillStyle = '#e23c4a'; ell(c, cx - 36, fy - 120, 34, 22, -0.3); ell(c, cx + 36, fy - 120, 34, 22, 0.3);
      c.fillStyle = '#ff6b78'; ell(c, cx - 40, fy - 124, 18, 10, -0.3); ell(c, cx + 40, fy - 124, 18, 10, 0.3);
      c.fillStyle = '#c42838'; blob(c, cx, fy - 118, 12);
      break;
    case 'shell':
      for (const [px, py, r] of [[cx + 88, fy - 60, 18], [cx + 70, fy - 82, 7]]) {
        c.fillStyle = '#ffc2d9'; c.beginPath(); c.arc(px, py, r, Math.PI, 0); c.lineTo(px, py + r * 0.5); c.closePath(); c.fill();
        c.strokeStyle = '#ff8fb1'; c.lineWidth = 1.5; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(px, py + r * 0.4); c.lineTo(px + k * r * 0.4, py - r * 0.9); c.stroke(); }
      }
      c.fillStyle = '#fff'; for (let i = 0; i < 4; i++) blob(c, cx + 98 + i * 4, fy - 40 + i * 10, 4);
      break;
    case 'star':
      c.fillStyle = '#ffd34d'; starPath(c, cx + 78, fy - 72, 18); c.fill(); c.fillStyle = '#fff6b8'; starPath(c, cx + 76, fy - 74, 8); c.fill();
      c.fillStyle = '#ffd34d'; starPath(c, cx + 98, fy - 46, 8); c.fill();
      break;
  }
  const o = cv; ART.portraits[key] = o; return o;
}
function drawEye(c, x, y, s, col, expr) {
  c.save();
  if (expr === 'happy') {
    c.strokeStyle = '#3a2433'; c.lineWidth = 6; c.beginPath(); c.arc(x, y + 8, 18, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(x + s * 18, y - 2); c.lineTo(x + s * 26, y - 8); c.stroke();
    c.restore(); return;
  }
  const ry = expr === 'cold' ? 15 : 25, rx = 19;
  // lòng trắng
  c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, y, rx + 2, ry, 0, 0, PI2); c.fill();
  c.save(); c.beginPath(); c.ellipse(x, y, rx + 2, ry, 0, 0, PI2); c.clip();
  // mống mắt
  const ig = c.createLinearGradient(0, y - 24, 0, y + 24);
  const dark = expr === 'yan' ? shade(col, -0.6) : shade(col, -0.45);
  ig.addColorStop(0, dark); ig.addColorStop(0.55, col); ig.addColorStop(1, shade(col, 0.45));
  c.fillStyle = ig; c.beginPath(); c.ellipse(x, y + 3, 15, expr === 'cold' ? 15 : 21, 0, 0, PI2); c.fill();
  c.fillStyle = shade(col, -0.65); c.beginPath(); c.ellipse(x, y + 1, expr === 'yan' ? 3 : 7, expr === 'yan' ? 6 : 10, 0, 0, PI2); c.fill();
  c.strokeStyle = shade(col, 0.5); c.lineWidth = 1.5; c.beginPath(); c.arc(x, y + 6, 10, Math.PI * 0.2, Math.PI * 0.8); c.stroke();
  if (expr !== 'yan') {
    c.fillStyle = '#fff'; ell(c, x - s * 5 - 2, y - 8, 6, 7); blob(c, x + s * 4 + 4, y + 10, 3);
    if (expr === 'sad') { c.fillStyle = 'rgba(255,255,255,0.75)'; ell(c, x, y + 16, 12, 4); }
  }
  // bóng mí
  c.fillStyle = 'rgba(60,30,60,0.18)'; c.fillRect(x - 30, y - ry, 60, 8);
  if (expr === 'cold') { c.fillStyle = 'rgba(0,0,0,0)'; }
  c.restore();
  // mí trên
  c.strokeStyle = '#2e1d2a'; c.lineWidth = 5.5; c.beginPath();
  if (expr === 'angry') { c.moveTo(x - s * 22, y - ry + 8); c.quadraticCurveTo(x, y - ry - 2, x + s * 22, y - ry + 2); }
  else { c.moveTo(x - s * 22, y - ry + 10); c.quadraticCurveTo(x, y - ry - 6, x + s * 24, y - ry + 6); }
  c.stroke();
  c.lineWidth = 3; c.beginPath(); c.moveTo(x + s * 22, y - ry + 4); c.lineTo(x + s * 30, y - ry - 2); c.stroke();
  c.beginPath(); c.moveTo(x + s * 20, y - ry + 8); c.lineTo(x + s * 28, y - ry + 6); c.stroke();
  // mí dưới
  c.strokeStyle = 'rgba(60,30,50,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - s * 10, y + ry - 1); c.quadraticCurveTo(x + s * 4, y + ry + 2, x + s * 14, y + ry - 4); c.stroke();
  if (expr === 'sad') { c.fillStyle = 'rgba(160,220,255,0.85)'; ell(c, x + s * 14, y + ry + 12, 4, 7); }
  c.restore();
}
function drawMouth(c, x, y, expr, a) {
  c.strokeStyle = '#8a3a4a'; c.lineWidth = 3; c.fillStyle = '#c4465a';
  switch (expr) {
    case 'happy':
      c.beginPath(); c.moveTo(x - 14, y - 4); c.quadraticCurveTo(x, y - 2, x + 14, y - 4); c.quadraticCurveTo(x + 10, y + 16, x, y + 16); c.quadraticCurveTo(x - 10, y + 16, x - 14, y - 4); c.fill();
      c.fillStyle = '#ff8fa0'; ell(c, x, y + 10, 7, 4); break;
    case 'angry':
      c.beginPath(); c.moveTo(x - 10, y + 6); c.quadraticCurveTo(x, y - 4, x + 10, y + 6); c.closePath(); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x + 4, y + 1); c.lineTo(x + 8, y + 1); c.lineTo(x + 6, y + 6); c.fill(); break;
    case 'sad':
      c.beginPath(); c.moveTo(x - 8, y + 4); c.quadraticCurveTo(x, y - 4, x + 8, y + 4); c.stroke(); break;
    case 'blush':
      c.beginPath(); c.moveTo(x - 9, y); c.quadraticCurveTo(x - 4, y - 4, x, y); c.quadraticCurveTo(x + 4, y + 4, x + 9, y); c.stroke(); break;
    case 'cold':
      c.beginPath(); c.moveTo(x - 7, y); c.lineTo(x + 7, y); c.stroke(); break;
    case 'yan':
      c.beginPath(); c.moveTo(x - 18, y - 6); c.quadraticCurveTo(x, y + 18, x + 18, y - 6); c.quadraticCurveTo(x, y + 6, x - 18, y - 6); c.fill(); break;
    default:
      c.beginPath(); c.moveTo(x - 9, y - 2); c.quadraticCurveTo(x, y + 6, x + 9, y - 2); c.stroke();
  }
}

// ---------- PHÔNG CẢNH CUTSCENE ----------
function todOf(min) { return min < 7 * 60 ? 'dawn' : min < 17 * 60 ? 'day' : min < 19 * 60 ? 'dusk' : 'night'; }
const SKY = {
  dawn: ['#ffd7b0', '#ffeef2', '#c8e6ff'],
  day: ['#9fd8ff', '#d4f0ff', '#fff4f8'],
  dusk: ['#8f7fd6', '#ff9fae', '#ffd29a'],
  night: ['#141a46', '#2d2a6e', '#5a4a92'],
};
function makeScene(place, tod) {
  const key = place + '_' + tod + '_' + CUR_SEASON;
  if (ART.scenes[key]) return ART.scenes[key];
  const W = 960, H = 600, cv = mkCanvas(W, H), c = cv.getContext('2d');
  const R = makeRng(place.length * 97 + tod.length * 13);
  const night = tod === 'night';
  const tint = (col) => night ? shade(col, -0.55) : tod === 'dusk' ? mix(col, '#ff9f8a', 0.18) : col;
  const aiBg = IMG[`bg_${place}_${CUR_SEASON}`] || IMG[`bg_${place}`];
  if (aiBg) {
    drawCover(c, aiBg, W, H, 0, false);
    // tông màu theo giờ trong ngày
    if (tod === 'night') { c.fillStyle = 'rgba(20,24,70,0.5)'; c.fillRect(0, 0, W, H); }
    else if (tod === 'dusk') { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,170,140,0.45)'; c.fillRect(0, 0, W, H); c.restore(); }
    else if (tod === 'dawn') { c.save(); c.globalCompositeOperation = 'soft-light'; c.fillStyle = 'rgba(255,200,170,0.4)'; c.fillRect(0, 0, W, H); c.restore(); }
    if (!IMG[`bg_${place}_${CUR_SEASON}`] && place !== 'remarket' && !place.startsWith('home') && place !== 'inn') seasonOverlay(c, W, H, place, R);
    ART.scenes[key] = cv; return cv;
  }
  if (place === 'home' || place === 'inn') { drawInterior(c, W, H, place, tod, R); ART.scenes[key] = cv; return cv; }
  if (place === 'remarket') { drawRemarketScene(c, W, H, tod, R); ART.scenes[key] = cv; return cv; }
  // trời
  const sk = SKY[tod]; const g = c.createLinearGradient(0, 0, 0, H * 0.7);
  g.addColorStop(0, sk[0]); g.addColorStop(0.55, sk[1]); g.addColorStop(1, sk[2]);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (night) {
    for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,255,240,${0.3 + R() * 0.7})`; blob(c, R() * W, R() * H * 0.6, R() * 1.6 + 0.3); }
    for (let i = 0; i < 6; i++) { c.fillStyle = '#fff6c2'; starPath(c, R() * W, R() * H * 0.4, 4 + R() * 3); c.fill(); }
    const mg = c.createRadialGradient(780, 110, 10, 780, 110, 120); mg.addColorStop(0, 'rgba(255,250,220,0.6)'); mg.addColorStop(1, 'rgba(255,250,220,0)');
    c.fillStyle = mg; blob(c, 780, 110, 120); c.fillStyle = '#fff8dc'; blob(c, 780, 110, 42); c.fillStyle = 'rgba(220,210,180,0.55)'; blob(c, 768, 100, 8); blob(c, 794, 122, 6); blob(c, 790, 96, 4); blob(c, 772, 124, 3.5);
  } else {
    const sx = tod === 'dusk' ? 160 : tod === 'dawn' ? 120 : 790, syy = tod === 'day' ? 100 : 300;
    const sg = c.createRadialGradient(sx, syy, 10, sx, syy, 180); sg.addColorStop(0, 'rgba(255,250,210,0.9)'); sg.addColorStop(1, 'rgba(255,250,210,0)');
    c.fillStyle = sg; blob(c, sx, syy, 180); c.fillStyle = tod === 'dusk' ? '#ffcf8a' : '#fff6c8'; blob(c, sx, syy, 48);
    for (let i = 0; i < 5; i++) cloud(c, 80 + i * 200 + R() * 80, 60 + R() * 140, 0.7 + R() * 0.6, tod === 'dusk' ? '#ffe2ea' : '#ffffff');
  }
  // đồi xa
  const hills = (yb, amp, col, seed) => { c.fillStyle = tint(col); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, yb - Math.sin(x / 140 + seed) * amp - Math.sin(x / 61 + seed * 2) * amp * 0.3); c.lineTo(W, H); c.fill(); };
  if (place !== 'rung') { hills(330, 40, '#b8d9c9', 1); hills(370, 34, '#a3d39a', 3); }
  // lollipop trees xa
  if (place !== 'rung' && place !== 'ho') for (let i = 0; i < 10; i++) { const x = R() * W, y = 340 + R() * 30; c.fillStyle = tint('#8b5e3c'); c.fillRect(x - 2, y, 4, 16); c.fillStyle = tint(['#7cc47a', '#f4a8c4', '#9bd88a'][i % 3]); blob(c, x, y - 4, 12 + R() * 6); }
  switch (place) {
    case 'lang': {
      hills(420, 16, '#a8d98a', 5);
      const roofs = ['#f29a8a', '#7cbf6f', '#5fb2b0', '#d9434f', '#7d9be0', '#f2c14e'];
      for (let i = 0; i < 6; i++) { const x = 40 + i * 160 + R() * 30, y = 380 + (i % 2) * 18; cottageMini(c, x, y, 100 + R() * 30, tint('#fff4dc'), tint(roofs[i]), night); }
      // dây cờ
      for (let k = 0; k < 2; k++) { c.strokeStyle = '#8a6142'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 230 + k * 60); c.quadraticCurveTo(W / 2, 300 + k * 60, W, 230 + k * 60); c.stroke();
        for (let i = 0; i < 20; i++) { const t = i / 19, x = t * W, y = (1 - t) * (1 - t) * (230 + k * 60) + 2 * (1 - t) * t * (300 + k * 60) + t * t * (230 + k * 60); c.fillStyle = ['#ff9eb5', '#ffd34d', '#9fd8ff', '#b8e994', '#c9a0ff'][i % 5]; c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x + 9, y); c.lineTo(x, y + 18); c.fill(); } }
      c.fillStyle = tint('#e6d8c3'); c.fillRect(0, 470, W, 130);
      for (let r = 0; r < 6; r++) for (let i = 0; i < 24; i++) { c.fillStyle = tint(['#efe3d0', '#e7d6bf', '#f4eadb'][(i + r) % 3]); c.beginPath(); c.roundRect(i * 42 + (r % 2) * 20 - 10, 476 + r * 22, 38, 18, 8); c.fill(); }
      break;
    }
    case 'rung': {
      c.fillStyle = tint('#cfe9d8'); c.fillRect(0, 0, W, H);
      if (!night) { for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(255,255,220,0.18)'; c.beginPath(); c.moveTo(200 + i * 150, 0); c.lineTo(260 + i * 150, 0); c.lineTo(160 + i * 150 + 120, H); c.lineTo(100 + i * 150, H); c.fill(); } }
      else { c.fillStyle = 'rgba(20,30,70,0.6)'; c.fillRect(0, 0, W, H); }
      for (let layer = 0; layer < 3; layer++) {
        const cols = [['#8bbfa4', '#a6d2b6'], ['#5f9f86', '#7cb99a'], ['#3e7d6a', '#4f9479']][layer];
        for (let i = 0; i < 8; i++) {
          const x = R() * W, w = 30 + layer * 14;
          c.fillStyle = tint(layer === 2 ? '#6b4a3a' : '#8b6a5a'); c.fillRect(x - w / 2, 0, w, 460 + layer * 40);
          c.fillStyle = tint(cols[0]); for (let k = 0; k < 4; k++) blob(c, x + (R() - 0.5) * 120, 40 + R() * 140, 60 + layer * 10);
          c.fillStyle = tint(cols[1]); for (let k = 0; k < 3; k++) blob(c, x + (R() - 0.5) * 100, 20 + R() * 120, 40 + layer * 8);
        }
      }
      c.fillStyle = tint('#6fae74'); c.beginPath(); c.moveTo(0, 470); c.quadraticCurveTo(W / 2, 430, W, 470); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      for (let i = 0; i < 14; i++) { const x = R() * W, y = 490 + R() * 90; c.fillStyle = '#fff6e8'; c.fillRect(x - 3, y - 10, 6, 12); c.fillStyle = ['#e8504d', '#c9a0ff', '#ff9eb5'][i % 3]; c.beginPath(); c.ellipse(x, y - 10, 13, 9, 0, Math.PI, 0); c.fill(); c.fillStyle = '#fff'; blob(c, x - 4, y - 14, 2); blob(c, x + 4, y - 15, 1.6); }
      break;
    }
    case 'dong': {
      // cối xay gió
      const wx = 760, wy = 250;
      c.fillStyle = tint('#e9ddc8'); c.beginPath(); c.moveTo(wx - 30, 400); c.lineTo(wx - 18, wy); c.lineTo(wx + 18, wy); c.lineTo(wx + 30, 400); c.fill();
      c.fillStyle = tint('#c8654f'); c.beginPath(); c.moveTo(wx - 24, wy + 4); c.quadraticCurveTo(wx, wy - 40, wx + 24, wy + 4); c.fill();
      c.strokeStyle = tint('#f6efe2'); c.lineWidth = 8; for (let i = 0; i < 4; i++) { const an = i * Math.PI / 2 + 0.4; c.beginPath(); c.moveTo(wx, wy - 6); c.lineTo(wx + Math.cos(an) * 90, wy - 6 + Math.sin(an) * 90); c.stroke(); }
      // ruộng
      for (let r = 0; r < 12; r++) {
        const y = 400 + r * r * 1.6;
        c.fillStyle = tint(r % 2 ? '#e8c95a' : '#f2d872'); c.fillRect(0, y, W, 8 + r * 3);
        for (let i = 0; i < 40; i++) { c.strokeStyle = tint('#c9a53a'); c.lineWidth = 1 + r * 0.15; const x = i * 25 + (r % 2) * 12; c.beginPath(); c.moveTo(x, y + 6 + r * 3); c.quadraticCurveTo(x + 2, y - r, x + 5, y - 4 - r * 1.5); c.stroke(); }
      }
      break;
    }
    case 'ho': {
      hills(360, 70, '#9fc6e0', 2); hills(380, 30, '#8fcf9a', 4);
      const lg = c.createLinearGradient(0, 380, 0, H); lg.addColorStop(0, tint('#9fdcf2')); lg.addColorStop(1, tint('#5aa9d6'));
      c.fillStyle = lg; c.fillRect(0, 390, W, H - 390);
      for (let i = 0; i < 30; i++) { c.strokeStyle = `rgba(255,255,255,${0.3 + R() * 0.4})`; c.lineWidth = 2; const x = R() * W, y = 400 + R() * 200; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 20 + R() * 40, y); c.stroke(); }
      if (night) { c.fillStyle = 'rgba(255,250,210,0.5)'; for (let i = 0; i < 12; i++) ell(c, 780 + Math.sin(i) * 10, 410 + i * 14, 30 - i * 2, 3); }
      for (let i = 0; i < 7; i++) { const x = R() * W, y = 470 + R() * 110; c.fillStyle = tint('#6cbb6f'); c.beginPath(); c.ellipse(x, y, 22, 9, 0, 0.3, PI2); c.lineTo(x, y); c.fill(); if (i % 2) { c.fillStyle = '#ffc2d9'; blob(c, x + 6, y - 4, 6); c.fillStyle = '#fff'; blob(c, x + 6, y - 6, 2.5); } }
      c.fillStyle = tint('#c49364'); c.fillRect(40, 440, 200, 18); for (let i = 0; i < 5; i++) c.fillRect(50 + i * 44, 440, 8, 80);
      break;
    }
    case 'doi': {
      c.fillStyle = tint('#b6e08f'); c.beginPath(); c.moveTo(0, 440); c.quadraticCurveTo(W * 0.4, 330, W, 420); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      c.fillStyle = tint('#a3d880'); c.beginPath(); c.moveTo(0, 520); c.quadraticCurveTo(W * 0.6, 440, W, 500); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      for (let i = 0; i < 260; i++) { const x = R() * W, y = 400 + R() * 200; const cc = FLOWER_COLS[i % 6]; const r = 2 + (y - 400) / 50; c.fillStyle = tint(cc); for (let a = 0; a < 5; a++) blob(c, x + Math.cos(a * 1.26) * r, y + Math.sin(a * 1.26) * r, r * 0.8); c.fillStyle = tint('#ffd34d'); blob(c, x, y, r * 0.5); }
      c.fillStyle = tint('#b8b5c9'); c.beginPath(); c.moveTo(620, 470); c.quadraticCurveTo(630, 410, 700, 405); c.quadraticCurveTo(770, 410, 780, 470); c.fill();
      break;
    }
    case 'laudai': {
      const cx = W / 2;
      const tw = (x, w, h, col) => { c.fillStyle = tint('#f8e4ee'); c.fillRect(x - w / 2, 420 - h, w, h); c.fillStyle = tint(col); c.beginPath(); c.moveTo(x - w / 2 - 8, 420 - h); c.quadraticCurveTo(x, 420 - h - 20, x, 420 - h - w * 1.6); c.quadraticCurveTo(x, 420 - h - 20, x + w / 2 + 8, 420 - h); c.fill(); c.fillStyle = tint('#9fd0ef'); c.beginPath(); c.roundRect(x - 7, 420 - h + 30, 14, 22, 7); c.fill(); };
      c.fillStyle = tint('#f4dbe8'); c.fillRect(cx - 220, 260, 440, 160);
      tw(cx - 240, 70, 230, '#7ea8ec'); tw(cx + 240, 70, 230, '#7ea8ec'); tw(cx, 100, 300, '#9b8cf0'); tw(cx - 120, 50, 190, '#ff9eb5'); tw(cx + 120, 50, 190, '#ff9eb5');
      c.fillStyle = tint('#a4dd95'); c.fillRect(0, 420, W, 180);
      for (let i = 0; i < 9; i++) { const x = i * 120 + 20; c.fillStyle = tint('#4f9a5d'); c.beginPath(); c.roundRect(x, 470, 90, 50, 20); c.fill(); c.fillStyle = tint('#6cbb6f'); c.beginPath(); c.roundRect(x + 4, 466, 82, 26, 14); c.fill(); for (let k = 0; k < 5; k++) { c.fillStyle = k % 2 ? '#ff7fa8' : '#fff'; blob(c, x + 12 + k * 16, 478 + (k % 2) * 10, 5); } }
      c.fillStyle = tint('#e8e2f2'); ell(c, cx, 560, 120, 30); c.fillStyle = tint('#8fd0ee'); ell(c, cx, 556, 100, 20);
      break;
    }
  }
  seasonOverlay(c, W, H, place, R);
  ART.scenes[key] = cv; return cv;
}
function mix(a, b, t) {
  const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
function cloud(c, x, y, s, col) {
  c.fillStyle = col; c.globalAlpha = 0.9;
  for (const [dx, dy, r] of [[-40, 6, 24], [-14, -8, 32], [20, -4, 28], [46, 8, 20], [0, 12, 26]]) blob(c, x + dx * s, y + dy * s, r * s);
  c.globalAlpha = 1;
}
function cottageMini(c, x, y, w, wall, roof, night) {
  c.fillStyle = wall; c.beginPath(); c.roundRect(x, y, w, w * 0.6, 6); c.fill();
  c.fillStyle = roof; c.beginPath(); c.moveTo(x - 10, y + 6); c.quadraticCurveTo(x + w / 2, y - w * 0.7, x + w + 10, y + 6); c.fill();
  if (CUR_SEASON === 'winter') { c.fillStyle = 'rgba(252,253,255,0.95)'; c.beginPath(); c.moveTo(x - 4, y - 2); c.quadraticCurveTo(x + w / 2, y - w * 0.74, x + w + 4, y - 2); c.quadraticCurveTo(x + w / 2, y - w * 0.45, x - 4, y - 2); c.fill(); }
  c.fillStyle = night ? '#ffe08a' : '#bfe6ff'; c.beginPath(); c.roundRect(x + 14, y + 16, 18, 18, 4); c.roundRect(x + w - 32, y + 16, 18, 18, 4); c.fill();
  c.fillStyle = '#9a6340'; c.beginPath(); c.roundRect(x + w / 2 - 10, y + w * 0.6 - 30, 20, 30, [10, 10, 0, 0]); c.fill();
}
function drawInterior(c, W, H, place, tod, R) {
  const night = tod === 'night';
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, place === 'inn' ? '#f3d5a8' : '#fbe6c8'); g.addColorStop(1, '#e8c79a');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(150,100,60,0.25)'; c.lineWidth = 2; for (let x = 0; x < W; x += 48) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 430); c.stroke(); }
  c.fillStyle = '#a8724c'; c.fillRect(0, 0, W, 26); c.fillRect(0, 120, W, 10);
  // cửa sổ
  const sk = SKY[tod];
  for (const wx of [140, 640]) {
    c.fillStyle = '#8a5a3a'; c.beginPath(); c.roundRect(wx - 8, 150, 196, 176, [90, 90, 8, 8]); c.fill();
    const sg = c.createLinearGradient(0, 160, 0, 320); sg.addColorStop(0, sk[0]); sg.addColorStop(1, sk[2]); c.fillStyle = sg; c.beginPath(); c.roundRect(wx, 158, 180, 160, [84, 84, 4, 4]); c.fill();
    if (night) for (let i = 0; i < 20; i++) { c.fillStyle = '#fff'; blob(c, wx + R() * 180, 170 + R() * 120, R() * 1.5 + 0.4); }
    else cloud(c, wx + 90, 220, 0.6, '#fff');
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 6; c.beginPath(); c.moveTo(wx + 90, 158); c.lineTo(wx + 90, 318); c.moveTo(wx, 250); c.lineTo(wx + 180, 250); c.stroke();
    c.fillStyle = '#ff9eb5'; for (let i = 0; i < 6; i++) blob(c, wx + 10 + i * 32, 328, 8); c.fillStyle = '#6cbb6f'; for (let i = 0; i < 6; i++) blob(c, wx + 24 + i * 32, 332, 6);
  }
  // kệ, đèn
  c.fillStyle = '#9a6340'; c.fillRect(380, 200, 200, 12); c.fillRect(380, 280, 200, 12);
  const jars = ['#ff9eb5', '#ffd34d', '#9fd8ff', '#b8e994', '#c9a0ff'];
  for (let i = 0; i < 7; i++) { c.fillStyle = jars[i % 5]; c.beginPath(); c.roundRect(390 + i * 27, 166, 20, 34, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(394 + i * 27, 172, 4, 20); }
  for (let i = 0; i < 9; i++) { c.fillStyle = ['#d9434f', '#7d9be0', '#7cbf6f', '#f2c14e'][i % 4]; c.fillRect(392 + i * 20, 246 + (i % 3) * 4, 16, 34 - (i % 3) * 4); }
  for (const lx of [100, 480, 860]) { c.strokeStyle = '#6b4a33'; c.lineWidth = 2; c.beginPath(); c.moveTo(lx, 26); c.lineTo(lx, 70); c.stroke(); const lg = c.createRadialGradient(lx, 86, 4, lx, 86, 90); lg.addColorStop(0, 'rgba(255,230,150,0.7)'); lg.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = lg; blob(c, lx, 86, 90); c.fillStyle = '#ffe9a0'; c.beginPath(); c.roundRect(lx - 12, 70, 24, 28, 8); c.fill(); }
  // sàn
  c.fillStyle = '#c99a6a'; c.fillRect(0, 430, W, H - 430);
  c.strokeStyle = 'rgba(120,80,50,0.3)'; for (let y = 440; y < H; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.fillStyle = '#ffc2d9'; ell(c, W / 2, 530, 300, 50); c.fillStyle = '#ffe0ec'; ell(c, W / 2, 530, 250, 36);
  if (night) { c.fillStyle = 'rgba(40,30,80,0.25)'; c.fillRect(0, 0, W, H); }
}

// ---------- LỚP MÀU HOÀI CỔ (giấy cũ, sepia, hạt giấy, viền tối) ----------
let GRAIN = null, VIGNETTE = {};
function grainCanvas() {
  if (GRAIN) return GRAIN;
  const g = mkCanvas(256, 256), c = g.getContext('2d'), d = c.createImageData(256, 256);
  for (let i = 0; i < d.data.length; i += 4) { const v = 110 + Math.random() * 120; d.data[i] = v; d.data[i + 1] = v * 0.93; d.data[i + 2] = v * 0.82; d.data[i + 3] = Math.random() * 60; }
  c.putImageData(d, 0, 0);
  // vết giấy loang
  for (let i = 0; i < 18; i++) { const x = Math.random() * 256, y = Math.random() * 256, r = 10 + Math.random() * 40; const rg = c.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, 'rgba(150,110,60,0.08)'); rg.addColorStop(1, 'rgba(150,110,60,0)'); c.fillStyle = rg; c.fillRect(x - r, y - r, r * 2, r * 2); }
  GRAIN = g; return g;
}
function vintageWash(c, W, H, strength = 1, night = false) {
  c.save();
  c.globalCompositeOperation = 'multiply';
  c.fillStyle = night ? `rgba(200,190,215,${0.5 * strength})` : `rgba(246,226,188,${0.62 * strength})`;
  c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'soft-light';
  c.fillStyle = `rgba(255,214,150,${0.25 * strength})`; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'source-over';
  c.globalAlpha = 0.55 * strength; c.fillStyle = c.createPattern(grainCanvas(), 'repeat'); c.fillRect(0, 0, W, H); c.globalAlpha = 1;
  const k = W + 'x' + H;
  if (!VIGNETTE[k]) {
    const v = mkCanvas(W, H), vc = v.getContext('2d');
    const vg = vc.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.38, W / 2, H / 2, Math.max(W, H) * 0.72);
    vg.addColorStop(0, 'rgba(70,40,20,0)'); vg.addColorStop(1, 'rgba(70,40,20,0.55)');
    vc.fillStyle = vg; vc.fillRect(0, 0, W, H); VIGNETTE[k] = v;
  }
  c.globalAlpha = strength; c.drawImage(VIGNETTE[k], 0, 0); c.globalAlpha = 1;
  c.restore();
}

// ---------- ReMarket: cóc linh thú & neon ----------
function drawToad(c, x, y, s, blink, hop = 0) {
  c.save(); c.translate(x, y - hop); c.scale(s, s);
  const ink = '#15300d';
  c.lineWidth = 2.5; c.strokeStyle = ink;
  c.fillStyle = '#7cc243'; c.beginPath(); c.ellipse(0, 11, 23, 15, 0, 0, PI2); c.fill(); c.stroke();
  c.fillStyle = '#b8e27c'; ell(c, 0, 16, 13, 7);
  c.fillStyle = '#5a9a2c'; blob(c, -17, 8, 1.6); blob(c, 17, 6, 1.6); blob(c, 14, 12, 1.2);
  for (const sx of [-12, 12]) {
    c.fillStyle = '#7cc243'; c.beginPath(); c.arc(sx, -5, 9.5, 0, PI2); c.fill(); c.stroke();
    c.fillStyle = '#fff'; blob(c, sx, -4, 6);
    c.fillStyle = ink; blob(c, sx + (sx < 0 ? 1 : -1), -1.5, 2.6);
    // mí mắt sụp: mệt mỏi vì hết tiền
    c.fillStyle = '#6aae35'; c.lineWidth = 1.8; c.beginPath();
    if (blink) c.arc(sx, -4, 6.6, 0, PI2); else { c.moveTo(sx - 6.4, -3.5); c.arc(sx, -3.5, 6.4, Math.PI, 0); }
    c.closePath(); c.fill(); c.stroke();
  }
  c.strokeStyle = ink; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-11, 12.5); c.quadraticCurveTo(0, 6.5, 11, 12.5); c.stroke();
  c.restore();
}
function neonText(c, text, x, y, size, col, glow = 14) {
  c.save(); c.font = `bold ${size}px "Chakra Petch", "Be Vietnam Pro", "Segoe UI", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.shadowColor = col; c.shadowBlur = glow; c.fillStyle = col; c.fillText(text, x, y);
  c.shadowBlur = glow / 3; c.fillStyle = '#fff'; c.globalAlpha = 0.85; c.fillText(text, x, y); c.restore();
}
function remarketLogo(c, x, y, size) {
  const g = c.createLinearGradient(x, y, x + size, y + size); g.addColorStop(0, '#ff2e93'); g.addColorStop(1, '#8b5cf6');
  c.fillStyle = g; c.beginPath(); c.roundRect(x, y, size, size, size / 4); c.fill();
  drawToad(c, x + size / 2, y + size * 0.46, size / 64, false);
}

function drawRemarketScene(c, W, H, tod, R) {
  // nền tối như web ReMarket, quầng tím hồng xanh
  c.fillStyle = '#07070d'; c.fillRect(0, 0, W, H);
  for (const [x, y, r, col] of [[100, -60, 520, '139,92,246,0.35'], [W, 0, 480, '255,46,147,0.25'], [W / 2, H + 60, 520, '0,229,255,0.18']]) {
    const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(238,237,255,${0.2 + R() * 0.6})`; blob(c, R() * W, R() * H * 0.55, R() * 1.4 + 0.3); }
  // cây rừng cổ tích viền hai bên (thế giới cổ tích bao quanh chợ)
  for (let i = 0; i < 7; i++) { const x = i < 4 ? i * 60 - 30 : W - (i - 4) * 60 + 20; c.fillStyle = '#16122a'; c.fillRect(x - 10, 140, 20, 340); c.fillStyle = '#1e1838'; blob(c, x, 150, 70); blob(c, x - 30, 200, 50); blob(c, x + 30, 190, 55); }
  // cổng thời không xoáy
  const cx = W / 2, cy = 230;
  for (let k = 0; k < 7; k++) { c.strokeStyle = `rgba(${k % 2 ? '0,229,255' : '255,46,147'},${0.55 - k * 0.06})`; c.lineWidth = 3; c.beginPath(); c.ellipse(cx, cy, 150 - k * 18, 120 - k * 15, k * 0.4, 0, PI2); c.stroke(); }
  const pg = c.createRadialGradient(cx, cy, 0, cx, cy, 90); pg.addColorStop(0, 'rgba(255,255,255,0.65)'); pg.addColorStop(0.4, 'rgba(198,180,255,0.35)'); pg.addColorStop(1, 'rgba(139,92,246,0)'); c.fillStyle = pg; ell(c, cx, cy, 90, 75);
  // đồ cũ trôi lơ lửng từ các thời không
  const floats = [[cx - 230, 120, 'quat'], [cx + 220, 110, 'book'], [cx - 160, 300, 'phone'], [cx + 180, 290, 'lamp'], [cx + 60, 80, 'head'], [cx - 70, 90, 'cup']];
  for (const [x, y, k] of floats) {
    c.save(); c.translate(x, y); c.rotate((R() - 0.5) * 0.6);
    c.shadowColor = '#00e5ff'; c.shadowBlur = 10; c.strokeStyle = '#9ff4ff'; c.lineWidth = 2.5; c.fillStyle = 'rgba(17,16,29,0.85)';
    if (k === 'quat') { c.beginPath(); c.arc(0, 0, 16, 0, PI2); c.fill(); c.stroke(); for (let a = 0; a < 3; a++) { c.beginPath(); c.ellipse(Math.cos(a * 2.1) * 7, Math.sin(a * 2.1) * 7, 7, 3, a * 2.1, 0, PI2); c.stroke(); } c.beginPath(); c.moveTo(0, 16); c.lineTo(0, 34); c.stroke(); }
    if (k === 'book') { c.beginPath(); c.roundRect(-18, -12, 36, 26, 3); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, -12); c.lineTo(0, 14); c.stroke(); }
    if (k === 'phone') { c.beginPath(); c.roundRect(-10, -18, 20, 36, 4); c.fill(); c.stroke(); }
    if (k === 'lamp') { c.beginPath(); c.moveTo(-14, 0); c.lineTo(14, 0); c.lineTo(6, -16); c.lineTo(-6, -16); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 24); c.moveTo(-10, 24); c.lineTo(10, 24); c.stroke(); }
    if (k === 'head') { c.beginPath(); c.arc(0, 0, 16, Math.PI, 0); c.stroke(); c.beginPath(); c.roundRect(-20, -2, 8, 14, 3); c.roundRect(12, -2, 8, 14, 3); c.fill(); c.stroke(); }
    if (k === 'cup') { c.beginPath(); c.roundRect(-10, -12, 20, 24, 3); c.fill(); c.stroke(); c.beginPath(); c.arc(12, 0, 6, -1.4, 1.4); c.stroke(); }
    c.restore();
  }
  // nhãn giá màu xanh chanh
  for (let i = 0; i < 5; i++) { const x = 90 + i * 190 + R() * 40, y = 360 + R() * 40; c.save(); c.translate(x, y); c.rotate((R() - 0.5) * 0.5); c.fillStyle = '#c6ff3d'; c.beginPath(); c.roundRect(-26, -11, 52, 22, 6); c.fill(); c.fillStyle = '#07070d'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(['-50%', '0đ', 'Đồ cũ', 'Còn 9/10', 'Ký gửi'][i], 0, 1); c.restore(); }
  // quầy hàng
  c.fillStyle = '#11101d'; c.fillRect(0, 430, W, H - 430);
  c.strokeStyle = 'rgba(160,150,255,0.25)'; c.lineWidth = 1; for (let x = -400; x < W + 400; x += 60) { c.beginPath(); c.moveTo(W / 2 + (x - W / 2) * 0.3, 430); c.lineTo(x, H); c.stroke(); } for (let y = 440; y < H; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  const rg = c.createLinearGradient(0, 0, W, 0); rg.addColorStop(0, '#ff2e93'); rg.addColorStop(1, '#8b5cf6');
  c.fillStyle = rg; c.fillRect(0, 428, W, 4);
  // biển hiệu neon
  c.fillStyle = 'rgba(7,7,13,0.9)'; c.beginPath(); c.roundRect(W - 330, 30, 300, 70, 16); c.fill(); c.strokeStyle = rg; c.lineWidth = 3; c.stroke();
  remarketLogo(c, W - 316, 40, 50);
  neonText(c, 'ReMarket', W - 160, 58, 34, '#ff2e93', 18);
  c.fillStyle = '#9592b8'; c.font = '13px "Be Vietnam Pro", sans-serif'; c.textAlign = 'center'; c.fillText('Chợ đồ cũ giữa các thời không', W - 160, 88);
}

// ---------- Lớp phủ theo mùa cho phông cảnh ----------
function seasonOverlay(c, W, H, place, R) {
  const sea = CUR_SEASON;
  if (sea === 'summer') return;
  c.save();
  if (sea === 'spring') {
    c.globalCompositeOperation = 'soft-light'; c.fillStyle = 'rgba(255,190,210,0.35)'; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'source-over';
    // cành hoa anh đào rủ từ góc trên
    c.strokeStyle = '#6b4a3a'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-10, 30); c.quadraticCurveTo(140, 20, 260, 90); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(120, 34); c.quadraticCurveTo(170, 70, 190, 120); c.stroke();
    for (let i = 0; i < 40; i++) { const t = i / 40, x = -10 + t * 270 + (R() - 0.5) * 40, y = 30 + t * t * 60 + (R() - 0.5) * 40; c.fillStyle = ['#ffd2e2', '#f7b8cf', '#fff0f5'][i % 3]; blob(c, x, y, 5 + R() * 4); }
    for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(247,184,207,0.8)'; ell(c, R() * W, 380 + R() * 220, 4, 2.2, R() * 3); }
  } else if (sea === 'autumn') {
    c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,190,120,0.32)'; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 70; i++) { c.save(); c.translate(R() * W, 400 + R() * 200); c.rotate(R() * 6); c.fillStyle = ['#c8642e', '#e08a3a', '#b8402e', '#e6b04a'][i % 4]; ell(c, 0, 0, 6, 3); c.restore(); }
  } else if (sea === 'winter') {
    c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(190,205,225,0.42)'; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'source-over';
    if (place !== 'home' && place !== 'inn') {
      const sky = c.createLinearGradient(0, 0, 0, 320); sky.addColorStop(0, 'rgba(205,210,222,0.55)'); sky.addColorStop(1, 'rgba(225,230,238,0.2)');
      c.fillStyle = sky; c.fillRect(0, 0, W, 320);
      c.globalCompositeOperation = 'screen';
      const gnd = c.createLinearGradient(0, 280, 0, 520); gnd.addColorStop(0, 'rgba(255,255,255,0)'); gnd.addColorStop(0.45, 'rgba(240,245,250,0.55)'); gnd.addColorStop(1, 'rgba(250,252,255,0.8)');
      c.fillStyle = gnd; c.fillRect(0, 280, W, H - 280);
      c.globalCompositeOperation = 'source-over';
    }
    if (place !== 'home' && place !== 'inn') {
      c.fillStyle = 'rgba(250,252,255,0.95)'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, 500);
      for (let x = 0; x <= W; x += 40) c.quadraticCurveTo(x + 20, 488 + R() * 16, x + 40, 498 + R() * 10);
      c.lineTo(W, H); c.fill();
      for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,255,255,${0.5 + R() * 0.5})`; blob(c, R() * W, R() * H * 0.8, R() * 2 + 0.6); }
    } else {
      for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,0.6)'; blob(c, R() * W, R() * 330, R() * 2); }
    }
  }
  c.restore();
}

// ---------- Vật phẩm nằm trên đất (nhặt được) ----------
function drawPickup(c, pk, t) {
  const x = pk.x * T + 16 + (pk.ox || 0), y = pk.y * T + 24 + (pk.oy || 0);
  const bob = Math.sin(t * 2 + pk.x) * 1.5;
  const glow = c.createRadialGradient(x, y, 0, x, y, 18); glow.addColorStop(0, 'rgba(255,245,190,0.45)'); glow.addColorStop(1, 'rgba(255,245,190,0)');
  c.fillStyle = glow; c.fillRect(x - 18, y - 18, 36, 36);
  c.fillStyle = 'rgba(40,40,30,0.2)'; ell(c, x, y + 4, 9, 3);
  c.save(); c.translate(x, y + bob); c.scale(1.3, 1.3);
  switch (pk.item) {
    case 'hoa_dai': {
      c.strokeStyle = '#4f8f5a'; c.lineWidth = 1.6;
      for (const [dx, h] of [[-5, 12], [0, 16], [5, 11]]) { c.beginPath(); c.moveTo(0, 4); c.quadraticCurveTo(dx * 0.5, -h / 2, dx, -h); c.stroke(); }
      const cols = CUR_SEASON === 'autumn' ? ['#f2c14e', '#e8913a', '#f6d77a'] : ['#f7b8cf', '#fff6c8', '#c9bde6'];
      [[-5, -12], [0, -16], [5, -11]].forEach(([fx, fy], i) => { c.fillStyle = cols[i]; for (let a = 0; a < 5; a++) blob(c, fx + Math.cos(a * 1.257) * 2.8, fy + Math.sin(a * 1.257) * 2.8, 2.3); c.fillStyle = '#ffd34d'; blob(c, fx, fy, 1.5); });
      break;
    }
    case 'nam':
      c.fillStyle = '#fff6e8'; c.beginPath(); c.roundRect(-3, -6, 6, 10, 2); c.fill();
      c.fillStyle = '#d8453f'; c.beginPath(); c.ellipse(0, -6, 9, 7, 0, Math.PI, 0); c.fill();
      c.fillStyle = '#fff'; blob(c, -4, -9, 1.4); blob(c, 2, -11, 1.6); blob(c, 5, -7, 1.1);
      c.fillStyle = '#c9a56a'; c.beginPath(); c.ellipse(7, 1, 4, 3, 0, Math.PI, 0); c.fill(); c.fillRect(6, 0, 2, 4);
      break;
    case 'mat_ong':
      c.fillStyle = '#b06a44'; c.beginPath(); c.moveTo(-7, 4); c.quadraticCurveTo(-9, -6, -5, -9); c.lineTo(5, -9); c.quadraticCurveTo(9, -6, 7, 4); c.closePath(); c.fill();
      c.fillStyle = '#8a5236'; c.fillRect(-6, -11, 12, 3);
      c.fillStyle = '#f2b532'; c.beginPath(); c.moveTo(-5, -9); c.quadraticCurveTo(-3, -3, -4, 0); c.quadraticCurveTo(-2, 2, -1, -2); c.lineTo(0, -9); c.fill();
      c.fillStyle = 'rgba(255,240,180,0.7)'; ell(c, -3, -3, 1.2, 2.5);
      c.fillStyle = '#3a2a1a'; ell(c, 9, -12, 2, 1.5); c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, 9, -14, 1.5, 1);
      break;
    case 'long_vu':
      c.rotate(-0.5);
      c.strokeStyle = '#7a5a3a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, 6); c.lineTo(0, -14); c.stroke();
      c.fillStyle = '#d9773a'; c.beginPath(); c.ellipse(-2.5, -5, 3, 8, 0.15, 0, PI2); c.fill();
      c.fillStyle = '#3f8f8a'; c.beginPath(); c.ellipse(2.5, -5, 3, 8, -0.15, 0, PI2); c.fill();
      c.fillStyle = '#f2c14e'; ell(c, 0, -11, 2, 3);
      break;
  }
  c.restore();
  // lấp lánh để biết là nhặt được
  const tw = (Math.sin(t * 4 + pk.x * 1.7) + 1) / 2;
  c.fillStyle = `rgba(255,250,200,${0.4 + tw * 0.6})`; starPath(c, x + 9, y - 18 + bob, 2.5 + tw * 2); c.fill();
}

// ================== CUTSCENE: hiệu ứng động lung linh ==================
const FX_ICON = { mui_ten_vang: '🏹', manh_sao: '🌠', nhan_gai: '💍', sach_phep: '📖', vo_oc: '🐚', banh_tim: '💝', vuong_mien: '👑', hoa_hong: '🌹', day_bac: '🪡', mat_ong: '🍯', hoa_hong_xanh: '💙' };
function glowDot(c, x, y, r, col, a = 1) {
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.35, `rgba(${col},${a * 0.45})`); g.addColorStop(1, `rgba(${col},0)`);
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
function heartAt(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); heartPath(c, x, y, s); c.fill(); }
function sparkleField(c, W, H, t, n, col = '255,250,220') {
  for (let i = 0; i < n; i++) {
    const x = (i * 137.5) % W, y = (i * 91.7 + Math.sin(i) * 40) % H, tw = (Math.sin(t * 3 + i * 1.7) + 1) / 2;
    c.fillStyle = `rgba(${col},${0.25 + tw * 0.75})`; starPath(c, x, y, 1 + tw * 3); c.fill();
  }
}
function fireworks(c, W, H, t, cols) {
  for (let k = 0; k < 3; k++) {
    const cycle = 2.2, tt = (t + k * 0.73) % cycle, seed = Math.floor((t + k * 0.73) / cycle) * 7 + k * 13;
    const x = 120 + ((seed * 97) % (W - 240)), y = 70 + ((seed * 53) % 160), col = cols[(seed) % cols.length];
    if (tt < 0.45) { glowDot(c, x, H - (H - y) * (tt / 0.45), 6, '255,240,200', 0.9); continue; }
    const p = (tt - 0.45) / (cycle - 0.45), r = 20 + p * 90, a = Math.max(0, 1 - p);
    for (let i = 0; i < 24; i++) { const an = i / 24 * PI2; glowDot(c, x + Math.cos(an) * r, y + Math.sin(an) * r + p * p * 30, 5, col, a); }
    glowDot(c, x, y, 40 * (1 - p), col, a * 0.4);
  }
}
function stringLights(c, W, t) {
  c.strokeStyle = 'rgba(60,40,30,0.8)'; c.lineWidth = 1.5;
  for (const [y0, sag] of [[40, 50], [90, 40]]) {
    c.beginPath(); c.moveTo(0, y0); c.quadraticCurveTo(W / 2, y0 + sag * 2, W, y0); c.stroke();
    for (let i = 0; i <= 24; i++) { const u = i / 24, x = u * W, y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * (y0 + sag * 2) + u * u * y0; const col = ['255,180,90', '255,120,160', '150,220,255', '255,240,150'][i % 4]; const tw = (Math.sin(t * 4 + i) + 1) / 2; glowDot(c, x, y + 6, 12, col, 0.5 + tw * 0.5); c.fillStyle = `rgb(${col})`; blob(c, x, y + 6, 2.5); }
  }
}
function drawDancers(c, cx, cy, t, girlArt) {
  // vầng sáng sân khấu
  const sp = c.createRadialGradient(cx, cy - 40, 10, cx, cy - 20, 230); sp.addColorStop(0, 'rgba(255,245,210,0.55)'); sp.addColorStop(1, 'rgba(255,245,210,0)');
  c.fillStyle = sp; c.beginPath(); c.ellipse(cx, cy, 240, 90, 0, 0, PI2); c.fill();
  const a = t * 1.5;
  const P = [{ art: PLAYER_ART, pl: true, x: cx + Math.cos(a) * 62, y: cy + Math.sin(a) * 16 }, { art: girlArt, pl: false, x: cx - Math.cos(a) * 62, y: cy - Math.sin(a) * 16 }];
  P.sort((p, q) => p.y - q.y);
  for (const p of P) {
    c.save(); c.translate(p.x, p.y); c.scale(3.3, 3.3);
    drawChibi(c, 0, 0, p.art, Math.cos(a) * (p.pl ? 1 : -1) > 0 ? 'left' : 'right', t * 0.6, true, p.pl);
    c.restore();
  }
  // tim bay lên giữa hai người
  for (let i = 0; i < 6; i++) { const p = ((t * 0.35 + i / 6) % 1); heartAt(c, cx + Math.sin(i * 2 + t) * 30, cy - 150 - p * 160, 7 + i % 3 * 2, `rgba(255,${120 + i * 15},170,${1 - p})`); }
}
function drawDanceScene(c, W, H, t, sea, girlArt) {
  const sky = { spring: ['#2b1d4a', '#7a3f78', '#f2a0b8'], summer: ['#0d1238', '#1f2a66', '#4a3a7a'], autumn: ['#2a1420', '#6a2a2a', '#c4643a'], winter: ['#0e1a3a', '#2a3f6e', '#7a8fc0'] }[sea];
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, sky[0]); g.addColorStop(0.6, sky[1]); g.addColorStop(1, sky[2]);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  sparkleField(c, W, H * 0.55, t, 70);
  if (sea === 'winter') { // cực quang
    for (let k = 0; k < 3; k++) { c.strokeStyle = `rgba(${k % 2 ? '120,255,200' : '160,140,255'},0.18)`; c.lineWidth = 40; c.beginPath(); for (let x = 0; x <= W; x += 40) c.lineTo(x, 110 + k * 30 + Math.sin(x / 120 + t * 0.6 + k) * 30); c.stroke(); }
  }
  if (sea !== 'autumn') fireworks(c, W, H, t, sea === 'spring' ? ['255,170,200', '255,240,170', '200,170,255'] : sea === 'summer' ? ['255,200,120', '255,120,120', '150,220,255'] : ['200,230,255', '255,255,255', '180,200,255']);
  // cảnh nền hai bên
  if (sea === 'spring') { for (const [x, y] of [[90, 250], [870, 240], [180, 280], [780, 285]]) { c.fillStyle = '#5a3a40'; c.fillRect(x - 6, y, 12, 120); for (let k = 0; k < 7; k++) { c.fillStyle = ['#f7b8cf', '#ffd2e2', '#e98aa8'][k % 3]; blob(c, x + Math.cos(k) * 50, y - 20 + Math.sin(k * 2) * 30, 38); } } }
  if (sea === 'winter') { // cây thông trang trí
    const tx = W / 2, ty = 330;
    for (let k = 0; k < 4; k++) { c.fillStyle = ['#1f5a46', '#2a6e55', '#367f62', '#438f6e'][k]; c.beginPath(); c.moveTo(tx - 120 + k * 24, ty - k * 55); c.lineTo(tx, ty - 100 - k * 55); c.lineTo(tx + 120 - k * 24, ty - k * 55); c.fill(); c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.moveTo(tx - 50 + k * 10, ty - 75 - k * 55); c.lineTo(tx, ty - 100 - k * 55); c.lineTo(tx + 50 - k * 10, ty - 75 - k * 55); c.fill(); }
    for (let i = 0; i < 30; i++) { const yy = ty - 20 - (i % 10) * 24, xx = tx + Math.sin(i * 2.3) * (120 - (i % 10) * 11) * 0.8; const tw = (Math.sin(t * 5 + i) + 1) / 2; glowDot(c, xx, yy, 10, ['255,220,120', '255,120,150', '150,220,255'][i % 3], 0.5 + tw * 0.5); }
    c.fillStyle = '#ffd34d'; starPath(c, tx, ty - 268, 18); c.fill(); glowDot(c, tx, ty - 268, 60, '255,230,150', 0.6 + Math.sin(t * 3) * 0.2);
  }
  if (sea === 'autumn') { // lửa trại
    const fx = W * 0.24, fy = 300;
    for (const [x, h] of [[-110, 70], [-150, 55], [520, 75], [560, 60], [610, 50]]) { c.fillStyle = '#d9a83a'; c.beginPath(); c.moveTo(fx + x - 20, fy + 40); c.lineTo(fx + x, fy + 40 - h); c.lineTo(fx + x + 20, fy + 40); c.fill(); }
    c.fillStyle = '#5a3a28'; c.fillRect(fx - 50, fy + 25, 100, 12);
    for (let k = 0; k < 5; k++) { const fl = Math.sin(t * 9 + k) * 8; c.fillStyle = ['rgba(255,90,40,0.85)', 'rgba(255,150,50,0.85)', 'rgba(255,210,90,0.9)', 'rgba(255,240,180,0.9)', 'rgba(255,255,230,0.9)'][k]; c.beginPath(); c.moveTo(fx - 45 + k * 9, fy + 28); c.quadraticCurveTo(fx - 30 + k * 6, fy - 40 + fl, fx, fy - 90 + k * 14 + fl); c.quadraticCurveTo(fx + 30 - k * 6, fy - 40 - fl, fx + 45 - k * 9, fy + 28); c.fill(); }
    glowDot(c, fx, fy - 20, 220, '255,150,60', 0.45);
    for (let i = 0; i < 40; i++) { const p = (t * 0.4 + i / 40) % 1; glowDot(c, fx + Math.sin(i * 3 + t * 2) * 40 * p, fy - 60 - p * 300, 4, '255,200,100', 1 - p); }
  }
  // mặt đất quảng trường
  const gg = c.createLinearGradient(0, 330, 0, H); gg.addColorStop(0, sea === 'winter' ? '#c9d3e6' : '#5a4a5a'); gg.addColorStop(1, sea === 'winter' ? '#eef2f8' : '#2a2030');
  c.fillStyle = gg; c.fillRect(0, 330, W, H - 330);
  stringLights(c, W, t);
  if (sea === 'summer') { // đèn lồng bay
    for (let i = 0; i < 46; i++) { const sp = 22 + (i % 5) * 7, y = H - ((t * sp + i * 61) % (H + 120)), x = (i * 137) % W + Math.sin(t * 0.8 + i) * 14, s = 0.6 + (i % 4) * 0.18; glowDot(c, x, y, 34 * s, '255,170,80', 0.55); c.fillStyle = '#ffb35a'; c.beginPath(); c.roundRect(x - 9 * s, y - 12 * s, 18 * s, 22 * s, 6 * s); c.fill(); c.fillStyle = '#fff2c0'; c.fillRect(x - 4 * s, y - 2 * s, 8 * s, 8 * s); }
    for (let i = 0; i < 24; i++) { const x = (i * 211 + Math.sin(t + i) * 50) % W, y = 220 + (i * 37 + Math.cos(t * 0.7 + i) * 30) % 200; glowDot(c, x, y, 8, '210,255,140', (Math.sin(t * 3 + i) + 1) / 2); }
  }
  drawDancers(c, W / 2, 390, t, girlArt);
  // hạt rơi
  for (let i = 0; i < 60; i++) {
    const x = (i * 97 + t * 40 * (0.5 + (i % 4) * 0.2) + Math.sin(t + i) * 30) % W, y = (i * 53 + t * 50 * (0.6 + (i % 5) * 0.15)) % H;
    if (sea === 'spring') { c.save(); c.translate(x, y); c.rotate(t + i); c.fillStyle = 'rgba(255,190,210,0.9)'; ell(c, 0, 0, 6, 3.4); c.restore(); }
    else if (sea === 'autumn') { c.save(); c.translate(x, y); c.rotate(t * 2 + i); c.fillStyle = ['#e08a3a', '#c8642e', '#f2c14e'][i % 3]; ell(c, 0, 0, 7, 3.5); c.restore(); }
    else if (sea === 'winter') { c.fillStyle = 'rgba(255,255,255,0.9)'; blob(c, x, y, 1.5 + i % 3); }
  }
}
// lớp sau chân dung
function drawFXBack(c, W, H, fx, t) {
  if (fx.kind === 'love' || fx.kind === 'confess' || fx.kind === 'birthday') {
    c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 12; i++) { const a = t * 0.15 + i / 12 * PI2; c.fillStyle = `rgba(255,${fx.kind === 'confess' ? 190 : 230},${fx.kind === 'confess' ? 210 : 180},0.06)`; c.beginPath(); c.moveTo(290, 260); c.lineTo(290 + Math.cos(a - 0.08) * 900, 260 + Math.sin(a - 0.08) * 900); c.lineTo(290 + Math.cos(a + 0.08) * 900, 260 + Math.sin(a + 0.08) * 900); c.fill(); }
    c.restore();
    for (let i = 0; i < 22; i++) { const x = (i * 173 + Math.sin(t * 0.3 + i) * 40) % W, y = (i * 89 + Math.cos(t * 0.25 + i) * 30) % H; glowDot(c, x, y, 18 + (i % 4) * 8, i % 2 ? '255,200,220' : '255,240,200', 0.25 + Math.sin(t + i) * 0.1); }
    if (fx.kind === 'confess') { const s = 120 + Math.sin(t * 2.4) * 10; c.save(); c.globalAlpha = 0.35; heartAt(c, 290, 300, s, '#ff8fb1'); c.restore(); glowDot(c, 290, 260, 260, '255,150,190', 0.35); }
  }
  if (fx.kind === 'keepsake') {
    c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 16; i++) { const a = t * 0.4 + i / 16 * PI2; c.fillStyle = 'rgba(255,230,160,0.08)'; c.beginPath(); c.moveTo(680, 230); c.lineTo(680 + Math.cos(a - 0.06) * 700, 230 + Math.sin(a - 0.06) * 700); c.lineTo(680 + Math.cos(a + 0.06) * 700, 230 + Math.sin(a + 0.06) * 700); c.fill(); }
    c.restore();
  }
}
// lớp trước chân dung
function drawFXFront(c, W, H, fx, t) {
  if (fx.kind === 'confess') {
    const pulse = 1 + Math.sin(t * 3.2) * 0.08, hx = 700, hy = 250;
    glowDot(c, hx, hy, 170 * pulse, '255,140,180', 0.5);
    c.save(); c.translate(hx, hy); c.scale(pulse, pulse);
    c.lineWidth = 6; c.strokeStyle = 'rgba(255,230,240,0.95)'; c.shadowColor = '#ff7fa8'; c.shadowBlur = 25; c.beginPath(); heartPath(c, 0, 0, 70); c.stroke();
    c.fillStyle = 'rgba(255,140,180,0.35)'; c.beginPath(); heartPath(c, 0, 0, 66); c.fill();
    c.restore();
    for (let i = 0; i < 10; i++) { const a = t * 0.8 + i / 10 * PI2; heartAt(c, hx + Math.cos(a) * 120, hy + Math.sin(a) * 70, 6, 'rgba(255,200,220,0.9)'); }
  }
  if (fx.kind === 'love' || fx.kind === 'confess') {
    for (let i = 0; i < 14; i++) { const p = (t * 0.22 + i / 14) % 1; heartAt(c, 60 + (i * 157) % (W - 120) + Math.sin(t + i) * 20, H - p * (H + 40), 6 + (i % 3) * 3, `rgba(255,${130 + (i % 4) * 25},180,${Math.min(1, (1 - p) * 1.4)})`); }
    sparkleField(c, W, H, t, 40);
  }
  if (fx.kind === 'keepsake') {
    const bob = Math.sin(t * 2) * 8;
    glowDot(c, 680, 230 + bob, 140, '255,230,150', 0.7); glowDot(c, 680, 230 + bob, 60, '255,255,240', 0.9);
    c.font = '96px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(FX_ICON[fx.item] || '✨', 680, 230 + bob);
    for (let i = 0; i < 18; i++) { const a = t * 1.2 + i / 18 * PI2, r = 110 + Math.sin(t * 2 + i) * 14; c.fillStyle = 'rgba(255,250,210,0.9)'; starPath(c, 680 + Math.cos(a) * r, 230 + bob + Math.sin(a) * r * 0.6, 3 + (i % 3)); c.fill(); }
    sparkleField(c, W, H, t, 30);
  }
  if (fx.kind === 'birthday') {
    const cx = 690, cy = 330;
    c.fillStyle = '#fff4e6'; c.beginPath(); c.roundRect(cx - 90, cy, 180, 70, 14); c.fill(); c.fillStyle = '#ff9eb5'; c.beginPath(); c.roundRect(cx - 90, cy, 180, 22, [14, 14, 0, 0]); c.fill();
    c.fillStyle = '#fff4e6'; c.beginPath(); c.roundRect(cx - 60, cy - 50, 120, 52, 12); c.fill(); c.fillStyle = '#ffc2d9'; c.beginPath(); c.roundRect(cx - 60, cy - 50, 120, 16, [12, 12, 0, 0]); c.fill();
    for (let i = 0; i < 6; i++) { c.fillStyle = '#e23c4a'; blob(c, cx - 75 + i * 30, cy + 40, 5); }
    for (let i = 0; i < 5; i++) { const x = cx - 40 + i * 20; c.fillStyle = ['#7ea8ec', '#ffd34d', '#ff9eb5'][i % 3]; c.fillRect(x - 3, cy - 82, 6, 32); const fl = Math.sin(t * 12 + i) * 2; c.fillStyle = '#ffb13b'; c.beginPath(); c.ellipse(x, cy - 90 + fl * 0.3, 4, 8 + fl, 0, 0, PI2); c.fill(); glowDot(c, x, cy - 92, 26, '255,210,120', 0.7); }
    for (let i = 0; i < 70; i++) { const x = (i * 97 + Math.sin(t + i) * 30) % W, y = (i * 61 + t * 70 * (0.6 + (i % 5) * 0.15)) % H; c.save(); c.translate(x, y); c.rotate(t * 3 + i); c.fillStyle = ['#ff7fa8', '#ffd34d', '#7ea8ec', '#7cd07a', '#c9a0ff'][i % 5]; c.fillRect(-4, -2, 8, 4); c.restore(); }
  }
}
