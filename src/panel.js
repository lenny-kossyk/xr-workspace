import * as THREE from 'three';

export const FONT = '"Inter", "Roboto", "Segoe UI", system-ui, sans-serif';
export const MONO = '"JetBrains Mono", "Roboto Mono", "Consolas", monospace';
export const COL = {
  bg: 'rgba(246,243,236,0.97)', edge: 'rgba(20,20,20,0.85)', ink: '#141414', mute: '#5f5b55',
  accent: '#D7262E', accent2: '#1F4FA3', yellow: '#F2B705', good: '#1F4FA3', bad: '#D7262E', btn: 'rgba(20,20,20,0.07)', btnHi: '#1F4FA3',
  red: '#D7262E', blue: '#1F4FA3', black: '#141414', paper: '#F6F3EC', line: 'rgba(20,20,20,0.14)',
};

// A flat panel in 3D whose content is drawn on a canvas. Buttons are hotspots in canvas pixels.
export class Panel {
  constructor(pxW, pxH, widthM, name = 'panel') {
    this.w = pxW; this.h = pxH;
    this.canvas = document.createElement('canvas');
    this.canvas.width = pxW; this.canvas.height = pxH;
    this.ctx = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 8;
    this.tex.generateMipmaps = true;
    this.tex.minFilter = THREE.LinearMipmapLinearFilter;
    const hM = widthM * pxH / pxW;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(widthM, hM),
      new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, toneMapped: false }));
    this.mesh.name = name; this.mesh.userData.panel = this;
    this.hot = []; this.hover = null; this.drawFn = null; this.dirty = true;
  }
  setDraw(fn) { this.drawFn = fn; this.dirty = true; }
  redraw() { this.dirty = true; }
  update() {
    if (!this.dirty || !this.drawFn) return;
    this.dirty = false;
    const c = this.ctx; this.hot = [];
    c.clearRect(0, 0, this.w, this.h);
    this.drawFn(c, this);
    this.tex.needsUpdate = true;
  }
  hit(uv) {
    const x = uv.x * this.w, y = (1 - uv.y) * this.h;
    for (let i = this.hot.length - 1; i >= 0; i--) { const h = this.hot[i]; if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h; }
    return null;
  }
  setHover(id) { if (id !== this.hover) { this.hover = id; this.dirty = true; } }

  // ---- drawing helpers ----
  card(c, r = 22) {
    c.fillStyle = COL.bg; rr(c, 4, 4, this.w - 8, this.h - 8, r); c.fill();
    c.strokeStyle = COL.edge; c.lineWidth = 4; c.stroke();
    if (this.h > 300) bauhausMark(c, this.w - 150, 34, 30);   // signature: circle, square, triangle
  }
  button(c, id, label, x, y, w, h, opt = {}) {
    const hi = this.hover === id;
    c.fillStyle = opt.active ? COL.yellow : hi ? COL.btnHi : (opt.fill || COL.btn);
    rr(c, x, y, w, h, Math.min(14, h / 2)); c.fill();
    c.strokeStyle = opt.active || hi ? COL.black : 'rgba(20,20,20,0.35)'; c.lineWidth = opt.active || hi ? 3 : 2; c.stroke();
    const fg = opt.active ? COL.black : hi ? '#ffffff' : (opt.color || COL.ink);
    c.fillStyle = fg;
    c.font = `${opt.bold === false ? 500 : 650} ${opt.size || 30}px ${FONT}`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    let lx = x + w / 2;
    if (opt.icon) { drawIcon(c, opt.icon, x + (label ? 34 : w / 2), y + h / 2, fg); if (label) { c.textAlign = 'left'; lx = x + 62; } }
    if (label) c.fillText(label, lx, y + h / 2 + 1);
    c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    this.hot.push({ id, x, y, w, h, ...opt.data && { data: opt.data } });
  }
}

export function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}

// Word wrap; returns next y. Lines beginning with "•" get a hanging indent.
export function wrap(c, text, x, y, maxW, lh) {
  let indent = 0, first = text;
  if (/^(•|\d+ )/.test(text)) { const m = text.match(/^(•|\d+)\s+/); indent = c.measureText(m[0]).width; }
  const words = first.split(' '); let line = ''; let cx = x;
  for (let i = 0; i < words.length; i++) {
    const test = line ? line + ' ' + words[i] : words[i];
    if (c.measureText(test).width > maxW - (cx - x) && line) { c.fillText(line, cx, y); y += lh; line = words[i]; cx = x + indent; }
    else line = test;
  }
  if (line) { c.fillText(line, cx, y); y += lh; }
  return y;
}

export function drawIcon(c, kind, cx, cy, col) {
  c.save(); c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round';
  const s = 11; c.beginPath();
  if (kind === 'play') { c.moveTo(cx - s * 0.8, cy - s); c.lineTo(cx + s, cy); c.lineTo(cx - s * 0.8, cy + s); c.closePath(); c.fill(); }
  else if (kind === 'pause') { c.fillRect(cx - s * 0.9, cy - s, s * 0.6, s * 2); c.fillRect(cx + s * 0.3, cy - s, s * 0.6, s * 2); }
  else if (kind === 'prev') { c.moveTo(cx + s * 0.5, cy - s); c.lineTo(cx - s * 0.5, cy); c.lineTo(cx + s * 0.5, cy + s); c.stroke(); }
  else if (kind === 'next') { c.moveTo(cx - s * 0.5, cy - s); c.lineTo(cx + s * 0.5, cy); c.lineTo(cx - s * 0.5, cy + s); c.stroke(); }
  else if (kind === 'menu') { for (const o of [-8, 0, 8]) { c.moveTo(cx - s, cy + o); c.lineTo(cx + s, cy + o); } c.stroke(); }
  else if (kind === 'center') { c.arc(cx, cy, s * 0.8, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(cx - s * 1.4, cy); c.lineTo(cx - s * 0.4, cy); c.moveTo(cx + s * 0.4, cy); c.lineTo(cx + s * 1.4, cy); c.moveTo(cx, cy - s * 1.4); c.lineTo(cx, cy - s * 0.4); c.moveTo(cx, cy + s * 0.4); c.lineTo(cx, cy + s * 1.4); c.stroke(); }
  else if (kind === 'replay') { c.arc(cx, cy, s * 0.9, -2.2, 2.6); c.stroke(); c.beginPath(); c.moveTo(cx - s * 1.2, cy - s * 1.2); c.lineTo(cx - s * 0.5, cy - s * 0.7); c.lineTo(cx - s * 1.3, cy - s * 0.2); c.stroke(); }
  c.restore();
}

// Bauhaus signature: red circle, yellow square, blue triangle
export function bauhausMark(c, x, y, s) {
  c.save();
  c.fillStyle = COL.red; c.beginPath(); c.arc(x + s / 2, y + s / 2, s / 2, 0, Math.PI * 2); c.fill();
  c.fillStyle = COL.yellow; c.fillRect(x + s * 1.35, y, s, s);
  c.fillStyle = COL.blue; c.beginPath(); c.moveTo(x + s * 2.7, y + s); c.lineTo(x + s * 3.2, y); c.lineTo(x + s * 3.7, y + s); c.closePath(); c.fill();
  c.restore();
}

// Floating 3D text label (sprite)
export function makeLabel(text, opt = {}) {
  const size = opt.size || 44, pad = 18;
  const cv = document.createElement('canvas'); const c = cv.getContext('2d');
  c.font = `650 ${size}px ${FONT}`;
  const lines = String(text).split('\n');
  const w = Math.ceil(Math.max(...lines.map(l => c.measureText(l).width)) + pad * 2), h = Math.ceil(lines.length * size * 1.25 + pad * 1.4);
  cv.width = w; cv.height = h;
  c.font = `650 ${size}px ${FONT}`;
  c.fillStyle = opt.bg || 'rgba(246,243,236,0.96)'; rr(c, 0, 0, w, h, 10); c.fill();
  c.strokeStyle = opt.edge || COL.black; c.lineWidth = 5; c.stroke();
  c.fillStyle = opt.color || COL.ink; c.textBaseline = 'top';
  lines.forEach((l, i) => c.fillText(l, pad, pad * 0.7 + i * size * 1.25));
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, depthTest: opt.depthTest ?? true, toneMapped: false, transparent: true });
  const sp = new THREE.Sprite(mat);
  const hM = opt.height || 0.045 * lines.length;
  sp.scale.set(hM * w / h, hM, 1);
  sp.renderOrder = 5;
  return sp;
}
