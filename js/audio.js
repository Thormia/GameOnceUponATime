// ===== ÂM THANH: hộp nhạc & đàn lute (tự tổng hợp bằng WebAudio) =====
const AUDIO = {
  ctx: null, master: null, music: null, on: true, timer: null, step: 0, theme: 'day',
  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ctx.createGain(); this.master.gain.value = 0.5; this.master.connect(this.ctx.destination);
      // Kênh nhạc: nhỏ hơn, lọc bớt âm cao cho dịu tai
      this.music = this.ctx.createGain(); this.music.gain.value = 0.2;
      const soft = this.ctx.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 1700; soft.Q.value = 0.4;
      this.music.connect(soft); soft.connect(this.master);
      // Tiếng vang kiểu phòng rộng (tự tạo), giúp các nốt hòa vào nhau thay vì rời rạc
      const rev = this.ctx.createConvolver(), len = this.ctx.sampleRate * 2.6, ir = this.ctx.createBuffer(2, len, this.ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      rev.buffer = ir; const wet = this.ctx.createGain(); wet.gain.value = 0.32;
      soft.connect(rev); rev.connect(wet); wet.connect(this.master);
      this.startMusic();
    } catch (e) { this.ctx = null; }
  },
  toggle() { this.on = !this.on; if (this.master) this.master.gain.value = this.on ? 0.5 : 0; return this.on; },
  // atk: thời gian nốt to dần (giây). Nhạc nền dùng atk dài để không bị "tách tách"
  note(freq, t, dur, type = 'triangle', vol = 0.25, dest, atk = 0.008) {
    if (!this.ctx) return;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + atk); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g); g.connect(dest || this.master); o.start(t); o.stop(t + dur + 0.05);
  },
  pluck(freq, t, vol = 0.14) { // đàn hạc mềm: sóng sin là chính, thêm chút sóng tam giác cho ấm
    const v = vol * (0.85 + Math.random() * 0.2); // lực bấm hơi khác nhau mỗi nốt, nghe tự nhiên hơn
    this.note(freq, t, 2.2, 'sine', v, this.music, 0.03);
    this.note(freq, t, 1.2, 'triangle', v * 0.3, this.music, 0.03);
  },
  bell(freq, t, vol = 0.09) { // hộp nhạc dịu: bỏ bồi âm cao chói, chỉ giữ quãng tám nhẹ
    const v = vol * (0.85 + Math.random() * 0.2);
    this.note(freq, t, 2.6, 'sine', v, this.music, 0.02);
    this.note(freq * 2, t, 0.9, 'sine', v * 0.12, this.music, 0.02);
  },
  pad(freqs, t, dur, vol = 0.035) { // hợp âm nền ngân dài, vào ra từ từ
    for (const f of freqs) {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sine'; o.frequency.value = f; o.detune.value = (Math.random() - 0.5) * 8;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.35); g.gain.linearRampToValueAtTime(0, t + dur * 1.15);
      o.connect(g); g.connect(this.music); o.start(t); o.stop(t + dur * 1.2);
    }
  },
  startMusic() {
    if (!this.ctx) return;
    // Điệu Dorian, hơi hướng nhạc Phục Hưng. Giai điệu ở quãng giữa (không đẩy lên cao), nhịp chậm rãi
    const D = 293.66;
    const sc = [0, 2, 3, 5, 7, 9, 10, 12, 14, 15, 17].map(s => D * Math.pow(2, s / 12));
    const themes = {
      day: { mel: [4, 5, 7, 5, 4, 2, 3, 4, -1, 2, 4, 5, 4, 2, 1, 0, -1, 0, 2, 4, 7, 8, 7, 5, 4, 5, 4, 2, 0, -1, 0, -1], bass: [0, 0, 3, 3, 4, 4, 0, 0], tempo: 0.5 },
      night: { mel: [7, -1, 6, 4, 5, -1, 4, 2, 4, -1, 3, 2, 0, -1, -1, -1, 2, -1, 4, 5, 7, -1, 5, 4, 2, -1, 1, 0, 0, -1, -1, -1], bass: [0, 0, 5, 5, 3, 3, 4, 4], tempo: 0.62 },
      love: { mel: [7, 9, 10, 9, 7, 5, 7, -1, 5, 4, 5, 7, 4, -1, 2, -1, 4, 5, 7, 9, 10, 9, 10, 12, 9, -1, 7, 5, 7, -1, -1, -1], bass: [0, 0, 5, 5, 3, 3, 4, 4], tempo: 0.55 },
      waltz: { mel: [7, 9, 11, 12, -1, 11, 9, -1, 7, 5, 7, 9, 7, -1, -1, 4, 5, 7, 9, -1, 7, 5, -1, 4, 2, 4, 5, 4, -1, -1, 7, 9, 11, 12, 14, 12, 11, -1, 9, 7, 9, 11, 7, -1, -1, 7, -1, -1], bass: [0, 4, 5, 3, 0, 4, 3, 0, 0, 5, 3, 4, 0, 4, 0, 0], tempo: 0.42, beat: 3 },
      sad: { mel: [4, -1, 3, 2, 0, -1, 2, 3, 4, -1, 2, -1, 0, -1, -1, -1, 3, -1, 2, 0, -1, 0, -1, -1, 2, 3, 2, 0, -1, -1, -1, -1], bass: [0, 0, 3, 3, 5, 5, 4, 4], tempo: 0.68 },
    };
    const at = (k) => sc[Math.min(k, sc.length - 1)];
    const tick = () => {
      if (!this.ctx) return;
      const th = themes[this.theme] || themes.day;
      const t = this.ctx.currentTime + 0.05;
      const i = this.step % th.mel.length;
      const m = th.mel[i];
      const beat = th.beat || 4;
      // giai điệu: ban ngày đàn hạc, ban đêm và lúc lãng mạn là hộp nhạc
      if (m >= 0) (this.theme === 'night' || this.theme === 'love' || this.theme === 'waltz' ? this.bell(at(m) * (m > 7 ? 1 : 2), t) : this.pluck(at(m), t));
      if (i % beat === 0) {
        const b = th.bass[(i / beat) % th.bass.length];
        this.pluck(sc[b] / 2, t, 0.11); // nốt trầm
        if (i % (beat * 2) === 0) this.pad([sc[b] / 2, at(b + 2) / 2, at(b + 4) / 2], t, th.tempo * beat * 2); // hợp âm nền mỗi hai phách mạnh
        if (beat === 3) { this.pluck(at(b + 2) / 2, t + th.tempo, 0.04); this.pluck(at(b + 4) / 2, t + th.tempo * 2, 0.04); }
      }
      this.step++;
      this.timer = setTimeout(tick, th.tempo * 1000);
    };
    tick();
  },
  setTheme(name) {
    if (this.theme === name) return;
    this.theme = name; this.step = 0;
    // chuyển bài êm: hạ nhỏ rồi tăng dần lại thay vì đổi đột ngột
    if (this.ctx && this.music) { const g = this.music.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.05, t + 0.25); g.linearRampToValueAtTime(0.2, t + 2); }
  },
  sfx(kind) {
    if (!this.ctx || !this.on) return;
    const t = this.ctx.currentTime;
    switch (kind) {
      case 'blip': this.note(660 + Math.random() * 40, t, 0.06, 'sine', 0.025); break;
      case 'select': this.note(660, t, 0.12, 'triangle', 0.12); this.note(990, t + 0.06, 0.15, 'triangle', 0.1); break;
      case 'heart': [659, 784, 988, 1319].forEach((f, k) => this.note(f, t + k * 0.08, 0.6, 'sine', 0.13)); break;
      case 'down': [440, 392, 330].forEach((f, k) => this.note(f, t + k * 0.1, 0.4, 'triangle', 0.12)); break;
      case 'coin': this.note(1318, t, 0.1, 'triangle', 0.07); this.note(1760, t + 0.07, 0.3, 'sine', 0.07); break;
      case 'page': { const b = this.ctx.createBuffer(1, 4000, this.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) * 0.3; const s = this.ctx.createBufferSource(); s.buffer = b; const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1500; s.connect(f); f.connect(this.master); s.start(t); break; }
      case 'magic': for (let k = 0; k < 8; k++) this.note(880 * Math.pow(2, k / 7), t + k * 0.05, 0.5, 'sine', 0.06); break;
      case 'firework': {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(1400, t); o.frequency.exponentialRampToValueAtTime(400, t + 0.5);
        g.gain.setValueAtTime(0.03, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.55);
        const b = this.ctx.createBuffer(1, 9000, this.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2) * 0.5;
        const src = this.ctx.createBufferSource(); src.buffer = b; const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1800; const gg = this.ctx.createGain(); gg.gain.value = 0.5; src.connect(f); f.connect(gg); gg.connect(this.master); src.start(t + 0.5);
        for (let k = 0; k < 6; k++) this.note(1800 + Math.random() * 1600, t + 0.55 + k * 0.05, 0.25, 'sine', 0.025);
        break;
      }
      case 'chime': [1047, 1319, 1568, 2093].forEach((f, k) => this.note(f, t + k * 0.12, 1.2, 'sine', 0.08)); break;
      case 'bad': this.note(110, t, 1.2, 'triangle', 0.09); this.note(116.5, t, 1.2, 'triangle', 0.09); break;
    }
  },
};
