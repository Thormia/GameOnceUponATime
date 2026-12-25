// ===== ẢNH NGOÀI (tùy chọn) =====
// Thả ảnh đúng tên vào thư mục assets/ là game tự dùng. Thiếu ảnh nào thì game vẽ bằng code như cũ.
// Danh sách tên file và prompt tạo ảnh: xem ASSETS_PROMPTS.md
const IMG = {};
const ASSET_EXPRS = ['normal', 'happy', 'blush', 'angry', 'sad', 'cold', 'yan'];
const ASSET_PLACES = ['lang', 'rung', 'dong', 'ho', 'doi', 'laudai', 'remarket', 'home', 'inn'];
const ASSET_SEASONS = ['spring', 'summer', 'autumn', 'winter'];
function tryLoad(key, paths) {
  const [first, ...rest] = paths;
  const im = new Image();
  im.onload = () => {
    IMG[key] = im;
    // xóa bộ nhớ đệm để lần vẽ sau dùng ảnh mới
    if (typeof ART !== 'undefined') { ART.scenes = {}; ART.portraits = {}; }
  };
  im.onerror = () => { if (rest.length) tryLoad(key, rest); };
  im.src = first;
}
function loadAssets() {
  const ext = (base) => [base + '.png', base + '.jpg', base + '.webp'];
  for (const id of [...GIRL_IDS, 'x']) {
    tryLoad(`por_${id}`, ext(`assets/portraits/${id}`));
    for (const e of ASSET_EXPRS) tryLoad(`por_${id}_${e}`, ext(`assets/portraits/${id}_${e}`));
  }
  for (const p of ASSET_PLACES) {
    tryLoad(`bg_${p}`, ext(`assets/backgrounds/${p}`));
    for (const s of ASSET_SEASONS) tryLoad(`bg_${p}_${s}`, ext(`assets/backgrounds/${p}_${s}`));
  }
  for (const s of ASSET_SEASONS) tryLoad(`cg_dance_${s}`, ext(`assets/cg/dance_${s}`));
  for (const id of GIRL_IDS) for (const k of ['event', 'confess', 'keepsake', 'birthday', 'ending']) tryLoad(`cg_${k}_${id}`, ext(`assets/cg/${k}_${id}`));
  tryLoad('title', ext('assets/title'));
  for (const e of ALL_ENDINGS) tryLoad(`cg_end_${e}`, ext(`assets/cg/end_${e}`)); // ảnh riêng từng kết cục
  for (const id of GIRL_IDS) tryLoad(`bg_home_${id}`, ext(`assets/backgrounds/home_${id}`)); // nội thất nhà riêng từng cô
  tryLoad('por_kieu_disguise', ext('assets/portraits/kieu_disguise'));
  for (const e of ['normal', 'happy', 'angry', 'fish']) tryLoad(`por_meo_${e}`, ext(`assets/portraits/meo_${e}`));
}
// Vùng mặt trên ảnh chân dung thật (khung 380x520), dùng để cắt avatar trong sổ tay
const AI_FACE = { ha: [190, 171, 1.37], ngan: [190, 147, 1.28], tuyet: [190, 203, 1.14], suong: [190, 202, 1.23], thuy: [190, 169, 1.32], cuc: [190, 211, 1.19], kieu: [172, 268], x: [142, 281, 1.15] };
function avatarCrop(id) {
  if (!(IMG[`por_${id}_normal`] || IMG[`por_${id}`]) || !AI_FACE[id]) return [60, 30, 260, 325]; // hình vẽ bằng code
  const [cx, cy, sc = 1] = AI_FACE[id], w = 170 * sc, h = 212 * sc; // sc: đầu to hơn thì cắt rộng hơn
  return [cx - w / 2, cy - h * 0.45, w, h];
}
// Ảnh chân dung AI: chuẩn hóa về khung 380x520 (giữ tỉ lệ, canh giữa, đáy chạm đáy)
const AI_POR = {};
function aiPortrait(id, expr) {
  if (id === 'kieu' && IMG.por_kieu_disguise && typeof kieuDisguised === 'function' && S && kieuDisguised()) return normPortrait('kieu_disguise', IMG.por_kieu_disguise);
  const order = [expr, ...({ blush: ['happy'], angry: [], sad: [], cold: [], yan: ['cold'] }[expr] || []), 'normal'];
  for (const e of order) {
    const im = IMG[`por_${id}_${e}`];
    if (im) return normPortrait(`${id}_${e}`, im);
  }
  return IMG[`por_${id}`] ? normPortrait(id, IMG[`por_${id}`]) : null;
}
function normPortrait(key, im) {
  if (AI_POR[key] && AI_POR[key].src === im) return AI_POR[key].cv;
  const cv = document.createElement('canvas'); cv.width = 380; cv.height = 520;
  const c = cv.getContext('2d');
  const s = Math.min(380 / im.width, 520 / im.height) * 1.0;
  const w = im.width * s, h = im.height * s;
  c.drawImage(im, (380 - w) / 2, 520 - h, w, h);
  AI_POR[key] = { src: im, cv };
  return cv;
}
// Vẽ ảnh phủ kín khung, có hiệu ứng Ken Burns (zoom và lia chậm)
function drawCover(c, im, W, H, t = 0, kb = true) {
  const z = kb ? 1.04 + Math.min(t, 20) * 0.006 : 1;
  const s = Math.max(W / im.width, H / im.height) * z;
  const w = im.width * s, h = im.height * s;
  const px = kb ? Math.sin(t * 0.15) * (w - W) * 0.35 : 0;
  c.drawImage(im, (W - w) / 2 + px, (H - h) / 2, w, h);
}
