import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import loadMujoco from '@mujoco/mujoco';
import { CHAPTERS, QUIZ } from './content.js';
import { Panel, COL, FONT, MONO, wrap, rr, makeLabel } from './panel.js';
import { SCENES } from './scenes.js';
import { Workspace, Win } from './workspace.js';

const $ = id => document.getElementById(id);
const store = { get(k, d) { try { const v = localStorage.getItem('mjxr.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('mjxr.' + k, JSON.stringify(v)); } catch (e) { } } };
const status = t => { const el = $('status'); if (el) el.textContent = t; };

// ---------------------------------------------------------------- renderer & world
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.xr.enabled = true; renderer.xr.setReferenceSpaceType('local-floor');
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const BG = new THREE.Color(0xe9e5dc);
scene.background = BG; scene.fog = new THREE.Fog(0xe9e5dc, 10, 32);
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.02, 80);
camera.position.set(0, 1.6, 0.9);
const orbit = new OrbitControls(camera, renderer.domElement);
orbit.target.set(0, 1.15, -1.0); orbit.enableDamping = true; orbit.update();

scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a6, 1.35));
const sun = new THREE.DirectionalLight(0xfff4e8, 2.0);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -0.9, right: 0.9, top: 0.9, bottom: -0.9, near: 0.5, far: 6 });
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.01;

// environment (hidden in passthrough): calm dusk sky, soft floor
const env = new THREE.Group(); scene.add(env);
{
  const sk = document.createElement('canvas'); sk.width = 8; sk.height = 512; const k = sk.getContext('2d');
  const sg = k.createLinearGradient(0, 0, 0, 512);
  sg.addColorStop(0, '#d7dbe2'); sg.addColorStop(0.42, '#eceae4'); sg.addColorStop(0.5, '#f4f1ea');
  sg.addColorStop(0.52, '#e3ded4'); sg.addColorStop(1, '#cfc9be');
  k.fillStyle = sg; k.fillRect(0, 0, 8, 512);
  const st = new THREE.CanvasTexture(sk); st.colorSpace = THREE.SRGBColorSpace;
  env.add(new THREE.Mesh(new THREE.SphereGeometry(40, 48, 24), new THREE.MeshBasicMaterial({ map: st, side: THREE.BackSide, fog: false, depthWrite: false })));
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d');
  const g = c.createRadialGradient(512, 512, 20, 512, 512, 512); g.addColorStop(0, '#f3f0e8'); g.addColorStop(0.55, '#e6e1d7'); g.addColorStop(1, 'rgba(226,221,211,0)');
  c.fillStyle = g; c.fillRect(0, 0, 1024, 1024);
  c.strokeStyle = 'rgba(20,20,20,0.08)'; c.lineWidth = 2;
  for (let r = 64; r < 512; r += 64) { c.beginPath(); c.arc(512, 512, r, 0, Math.PI * 2); c.stroke(); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(12, 96), new THREE.MeshStandardMaterial({ map: tex, roughness: 1, transparent: true }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; env.add(floor);
  const pts = []; for (let i = 0; i < 260; i++) { const a = Math.random() * Math.PI * 2, r = 18 + Math.random() * 14, y = 6 + Math.random() * 14; pts.push(Math.cos(a) * r, y, Math.sin(a) * r); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  env.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x9a948a, size: 0.05, transparent: true, opacity: 0.0, fog: false })));
}

// windows (each one movable, with its own placement mode)
const ws = new Workspace(scene);
const DIO_H = 0.72;
const dioGroup = new THREE.Group();
const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, DIO_H, 72), new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.7, metalness: 0.0, transparent: true, opacity: 1 }));
pedestal.position.set(0, DIO_H / 2 - 0.002, 0); pedestal.receiveShadow = true; dioGroup.add(pedestal);
const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.007, 8, 96), new THREE.MeshBasicMaterial({ color: 0x141414 }));
ring.rotation.x = Math.PI / 2; ring.position.set(0, DIO_H, 0); dioGroup.add(ring);
const dio = new THREE.Group(); dio.position.set(0, DIO_H, 0); dioGroup.add(dio);
sun.position.set(0.9, DIO_H + 2.2, 1.0); sun.target = dio; dioGroup.add(sun);

const P = {
  text: new Panel(1024, 1320, 1.0, 'text'),
  code: new Panel(1024, 900, 0.9, 'code'),
  live: new Panel(1024, 400, 0.9, 'live'),
  dock: new Panel(1100, 170, 0.66, 'dock'),
};
const H = p => p.mesh.geometry.parameters.height;
const dockContent = new THREE.Group(); dockContent.add(P.dock.mesh); P.dock.mesh.rotation.x = -0.55;
const WIN = {
  dio: ws.add(new Win('dio', dioGroup, { def: [0, 0, -0.95], floor: true, barPos: new THREE.Vector3(0, DIO_H + 0.05, 0.69), barWidth: 0.34 })),
  text: ws.add(new Win('text', P.text.mesh, { def: [-1.04, 1.4, -1.0], height: H(P.text) })),
  code: ws.add(new Win('code', P.code.mesh, { def: [1.04, 1.55, -1.0], height: H(P.code) })),
  live: ws.add(new Win('live', P.live.mesh, { def: [1.04, 0.86, -1.0], height: H(P.live), barWidth: 0.26 })),
  dock: ws.add(new Win('dock', dockContent, { def: [0, 0.93, -0.5], mode: 'body', height: 0.2, barWidth: 0.22, barPos: new THREE.Vector3(0, -0.11, 0.06) })),
};
const panelMeshes = Object.values(P).map(p => p.mesh);
const allPanels = () => [...Object.values(P), ...ws.wins.map(w => w.bar)];

// ---------------------------------------------------------------- state
let mj = null, cur = -1, active = null, token = 0, menu = false, loading = false;
let quiz = { i: 0, pick: -1, score: 0 };
const modelCache = new Map();
let so101Promise = null;
const audio = new Audio(); audio.preload = 'auto';
let autoplay = store.get('autoplay', true);
audio.addEventListener('ended', () => { P.text.redraw(); P.dock.redraw(); });
audio.addEventListener('play', () => { P.text.redraw(); P.dock.redraw(); });
audio.addEventListener('pause', () => { P.text.redraw(); P.dock.redraw(); });

const ctx = {
  get mj() { return mj; }, dio, scene,
  get chapter() { return CHAPTERS[cur]; },
  label: (t, o) => makeLabel(t, o),
  async cachedModel(key, fn) { if (!modelCache.has(key)) modelCache.set(key, fn()); return modelCache.get(key); },
  so101Files() {
    if (!so101Promise) so101Promise = (async () => {
      const man = await (await fetch('models/so101/manifest.json')).json(); const out = {};
      let n = 0;
      await Promise.all(man.files.map(async f => { out[f] = new Uint8Array(await (await fetch('models/so101/' + f)).arrayBuffer()); n++; setLive(['SO-101 wird geladen … ' + n + '/' + man.files.length]); }));
      return out;
    })();
    return so101Promise;
  },
  teleopTarget: () => teleopTarget(),
};

// ---------------------------------------------------------------- chapters
async function goTo(i, opts = {}) {
  i = (i + CHAPTERS.length) % CHAPTERS.length;
  const my = ++token; menu = false;
  cur = i; store.set('chapter', i);
  const ch = CHAPTERS[i];
  if (ch.quiz) quiz = { i: 0, pick: -1, score: 0 };
  audio.pause(); audio.src = `audio/k${String(i + 1).padStart(2, '0')}.mp3`; audio.currentTime = 0;
  if (autoplay && !opts.silent) audio.play().catch(() => { });
  releaseAll();
  if (active) { active.dispose(); active = null; }
  drawAll(); loading = true; setLive(['Szene wird geladen …']);
  const sc = SCENES[ch.scene](ctx);
  try { await sc.setup(); } catch (e) { console.error(e); setLive(['Fehler beim Laden:', String(e.message || e)]); loading = false; return; }
  if (my !== token) { sc.dispose(); return; }
  active = sc; loading = false; drawAll();
}

// ---------------------------------------------------------------- drawing
function drawAll() { drawText(); drawCode(); drawDock(); P.live.redraw(); }

function drawDock() {
  P.dock.setDraw((c, p) => {
    p.card(c, 60);
    const playing = !audio.paused && !audio.ended;
    const ch = CHAPTERS[cur];
    c.fillStyle = COL.mute; c.font = `600 22px ${FONT}`; c.fillText(ch ? `${cur + 1}/${CHAPTERS.length} · ${ch.title}` : '', 40, 44);
    const y = 66, h = 78;
    p.button(c, 'prev', '', 36, y, 90, h, { icon: 'prev' });
    p.button(c, 'play', playing ? 'Pause' : 'Erklärung', 136, y, 230, h, { icon: playing ? 'pause' : 'play', active: playing, size: 26 });
    p.button(c, 'next', '', 376, y, 90, h, { icon: 'next' });
    p.button(c, 'menu', 'Kapitel', 486, y, 190, h, { icon: 'menu', size: 26 });
    p.button(c, 'here', 'Hierher', 686, y, 190, h, { icon: 'center', size: 26 });
    p.button(c, 'layout', 'Standard', 886, y, 180, h, { icon: 'replay', size: 26 });
  });
}

function footer(c, p, y) {
  const playing = !audio.paused && !audio.ended;
  const dur = audio.duration || 0, t = audio.currentTime || 0;
  c.fillStyle = 'rgba(20,20,20,0.12)'; rr(c, 48, y, 928, 10, 5); c.fill();
  if (dur) { c.fillStyle = COL.accent; rr(c, 48, y, Math.max(10, 928 * t / dur), 10, 5); c.fill(); }
  c.fillStyle = COL.mute; c.font = `500 24px ${FONT}`;
  const mm = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  c.fillText(dur ? `${mm(t)} / ${mm(dur)}` : 'Erklärung', 48, y + 44);
  c.textAlign = 'right'; c.fillText(autoplay ? 'Auto-Erklärung an' : 'Auto-Erklärung aus', 976, y + 44); c.textAlign = 'left';
  p.hot.push({ id: 'autoplay', x: 700, y: y + 20, w: 280, h: 36 });
  const by = y + 70;
  p.button(c, 'prev', 'Zurück', 48, by, 220, 84, { icon: 'prev' });
  p.button(c, 'play', playing ? 'Pause' : 'Erklärung', 284, by, 456, 84, { icon: playing ? 'pause' : 'play', active: playing });
  p.button(c, 'next', 'Weiter', 756, by, 220, 84, { icon: 'next' });
  p.button(c, 'menu', 'Kapitel', 48, by + 100, 300, 72, { icon: 'menu', size: 28 });
  p.button(c, 'replay', 'Neu starten', 364, by + 100, 300, 72, { icon: 'replay', size: 28 });
  p.button(c, 'center', 'Hierher holen', 680, by + 100, 296, 72, { icon: 'center', size: 28 });
}

function drawText() {
  const ch = CHAPTERS[cur]; if (!ch) return;
  P.text.setDraw((c, p) => {
    p.card(c);
    if (menu) {
      c.fillStyle = COL.ink; c.font = `750 52px ${FONT}`; c.fillText('Kapitel', 48, 92);
      CHAPTERS.forEach((k, j) => {
        const col = j % 2, row = Math.floor(j / 2);
        p.button(c, 'go', `${j + 1}. ${k.title}`, 40 + col * 476, 130 + row * 104, 464, 90, { size: 25, bold: false, active: j === cur, data: j });
      });
      p.button(c, 'menu', 'Schließen', 40, 1210, 944, 80, { size: 30 });
      return;
    }
    c.fillStyle = COL.accent; c.font = `650 28px ${FONT}`; c.fillText(ch.sub, 48, 78);
    // progress dots
    for (let j = 0; j < CHAPTERS.length; j++) { const bh = [COL.red, COL.yellow, COL.blue][j % 3]; c.fillStyle = j === cur ? bh : j < cur ? 'rgba(20,20,20,0.55)' : 'rgba(20,20,20,0.14)'; c.beginPath(); if (j % 3 === 0) c.arc(48 + j * 28 + 6, 106, j === cur ? 9 : 7, 0, Math.PI * 2); else if (j % 3 === 1) c.rect(48 + j * 28 - 1, 99, 14, 14); else { c.moveTo(48 + j * 28 - 1, 113); c.lineTo(48 + j * 28 + 6, 99); c.lineTo(48 + j * 28 + 13, 113); } c.fill(); }
    c.fillStyle = COL.ink; c.font = `760 56px ${FONT}`;
    let y = wrap(c, ch.title, 48, 184, 928, 62) + 10;
    if (ch.quiz) { drawQuiz(c, p, y); footer(c, p, 1080); return; }
    for (const para of ch.body) {
      const isBullet = /^(•|\d+ |\s)/.test(para), isFormula = /^\s{3,}/.test(para);
      if (isFormula) { c.fillStyle = COL.blue; c.font = `600 34px ${MONO}`; y = wrap(c, para.trim(), 80, y + 8, 900, 44) + 10; continue; }
      c.fillStyle = isBullet ? COL.ink : '#3d3a35'; c.font = `${isBullet ? 520 : 450} ${isBullet ? 31 : 32}px ${FONT}`;
      y = wrap(c, para, 48, y + (isBullet ? 0 : 14), 928, isBullet ? 41 : 43) + (isBullet ? 4 : 10);
    }
    footer(c, p, 1080);
  });
}

function drawQuiz(c, p, y) {
  if (quiz.i >= QUIZ.length) {
    c.fillStyle = COL.ink; c.font = `700 46px ${FONT}`; c.fillText(`${quiz.score} von ${QUIZ.length} richtig`, 48, y + 70);
    c.font = `450 32px ${FONT}`; c.fillStyle = '#3d3a35';
    wrap(c, quiz.score >= 5 ? 'Stark! Die Grundlagen sitzen. Weiter zu den nächsten Schritten.' : 'Gute Basis. Spring über „Kapitel“ zurück zu den Themen, die noch wackeln.', 48, y + 130, 928, 42);
    p.button(c, 'qrestart', 'Quiz wiederholen', 48, y + 260, 420, 80, {});
    return;
  }
  const q = QUIZ[quiz.i];
  c.fillStyle = COL.mute; c.font = `600 28px ${FONT}`; c.fillText(`Frage ${quiz.i + 1} / ${QUIZ.length}   ·   Punkte: ${quiz.score}`, 48, y + 20);
  c.fillStyle = COL.ink; c.font = `600 36px ${FONT}`; y = wrap(c, q.q, 48, y + 80, 928, 46) + 20;
  q.a.forEach((a, j) => {
    let fill; if (quiz.pick >= 0) fill = j === q.ok ? 'rgba(31,79,163,0.25)' : j === quiz.pick ? 'rgba(215,38,46,0.25)' : COL.btn;
    p.button(c, 'qa', a, 48, y + j * 104, 928, 88, { size: 30, bold: false, fill, data: j });
  });
  y += 3 * 104 + 20;
  if (quiz.pick >= 0) {
    const ok = quiz.pick === q.ok; c.fillStyle = ok ? COL.good : COL.bad; c.font = `700 34px ${FONT}`; c.fillText(ok ? 'Richtig.' : 'Nicht ganz.', 48, y + 30);
    c.fillStyle = '#3d3a35'; c.font = `450 30px ${FONT}`; const yy = wrap(c, q.why, 48, y + 76, 928, 40);
    p.button(c, 'qnext', quiz.i < QUIZ.length - 1 ? 'Nächste Frage' : 'Auswertung', 576, Math.min(yy + 10, 960), 400, 80, {});
  }
}

function drawCode() {
  const ch = CHAPTERS[cur]; if (!ch) return;
  P.code.setDraw((c, p) => {
    p.card(c);
    const controls = active?.controls || [];
    if (ch.code) {
      c.fillStyle = COL.accent2; c.font = `650 30px ${FONT}`; c.fillText(ch.code.title, 44, 66);
      c.font = `500 24px ${MONO}`; const lines = ch.code.text.split('\n'); const maxH = controls.length ? 700 : 830;
      const lh = Math.min(33, (maxH - 100) / lines.length);
      lines.forEach((l, j) => {
        const cm = /^\s*(#|\/\/|<!--)/.test(l);
        c.fillStyle = cm ? '#8a857c' : /^\s*</.test(l) ? COL.blue : COL.ink;
        c.fillText(l, 44, 120 + j * lh);
      });
    } else {
      c.fillStyle = COL.mute; c.font = `500 30px ${FONT}`; c.fillText('Wähle eine Antwort auf der linken Tafel.', 44, 80);
    }
    if (controls.length) {
      const per = controls.length > 3 ? 3 : controls.length, w = (936 - (per - 1) * 14) / per;
      controls.forEach((b, j) => p.button(c, 'ctl', b.label, 44 + (j % per) * (w + 14), (controls.length > 3 ? 700 : 780) + Math.floor(j / per) * 92, w, 78, { size: 27, active: b.active, data: b.id }));
    }
  });
}

let liveOverride = null;
function setLive(lines) { liveOverride = lines; P.live.redraw(); }
function drawLive() {
  P.live.setDraw((c, p) => {
    p.card(c, 22);
    c.fillStyle = COL.red; c.beginPath(); c.arc(46, 42, 9, 0, Math.PI * 2); c.fill(); c.fillStyle = COL.ink; c.font = `700 24px ${FONT}`; c.fillText(loading ? 'LÄDT' : 'LIVE aus mjData', 64, 50);
    let info = null;
    if (!loading && active) { try { info = active.live(); } catch (e) { info = { lines: ['–'] }; } liveOverride = null; }
    const lines = liveOverride || info?.lines || (active ? [CHAPTERS[cur].title, 'Diese Szene hat keine Live-Werte.'] : ['…']);
    c.font = `500 25px ${MONO}`; c.fillStyle = COL.ink;
    lines.forEach((l, j) => c.fillText(l, 36, 96 + j * 36));
    if (info?.chart) chart(c, info.chart, 36, 150, 952, 220);
    if (info?.bars) {
      info.bars.forEach((b, j) => { const y = 260 + j * 48; c.fillStyle = COL.mute; c.font = `500 24px ${FONT}`; c.fillText(b.label, 36, y + 24); c.fillStyle = 'rgba(20,20,20,0.1)'; rr(c, 150, y, 820, 30, 8); c.fill(); c.fillStyle = b.col; rr(c, 150, y, Math.max(4, 820 * Math.max(0, b.v) / info.barMax), 30, 8); c.fill(); });
    }
  });
}
function chart(c, ch, x, y, w, h) {
  c.strokeStyle = 'rgba(20,20,20,0.35)'; c.lineWidth = 2; c.strokeRect(x, y, w, h);
  const [lo, hi] = ch.range, Y = v => y + h - (Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo) * h;
  c.strokeStyle = 'rgba(20,20,20,0.2)'; c.beginPath(); c.moveTo(x, Y(0)); c.lineTo(x + w, Y(0)); c.stroke();
  for (const s of ch.series) {
    c.strokeStyle = s.col; c.lineWidth = 3; c.beginPath();
    ch.data.forEach((d, i) => { const px = x + i / 359 * w, py = Y(d[s.i]); i ? c.lineTo(px, py) : c.moveTo(px, py); }); c.stroke();
  }
  c.font = `600 22px ${FONT}`; ch.series.forEach((s, i) => { c.fillStyle = s.col; c.fillText(s.name, x + 14 + i * 130, y + 28); });
}

// ---------------------------------------------------------------- actions
function click(hot) {
  const id = hot.id;
  if (id === 'prev') goTo(cur - 1);
  else if (id === 'next') goTo(cur + 1);
  else if (id === 'play') toggleAudio();
  else if (id === 'replay') { audio.currentTime = 0; audio.play().catch(() => { }); }
  else if (id === 'menu') { menu = !menu; drawText(); }
  else if (id === 'go') goTo(hot.data);
  else if (id === 'center' || id === 'here') { ws.updateHead(renderer.xr.isPresenting ? renderer.xr.getCamera() : camera); ws.bringHere(); }
  else if (id === 'layout') recenter();
  else if (id === 'autoplay') { autoplay = !autoplay; store.set('autoplay', autoplay); drawText(); }
  else if (id === 'ctl') { active?.onControl?.(hot.data); drawCode(); }
  else if (id === 'qa' && quiz.pick < 0) { quiz.pick = hot.data; if (hot.data === QUIZ[quiz.i].ok) quiz.score++; drawText(); }
  else if (id === 'qnext') { quiz.i++; quiz.pick = -1; drawText(); }
  else if (id === 'qrestart') { quiz = { i: 0, pick: -1, score: 0 }; drawText(); }
}
function toggleAudio() { if (audio.paused || audio.ended) audio.play().catch(() => { }); else audio.pause(); }

// ---------------------------------------------------------------- recentering
function recenter() {
  ws.updateHead(renderer.xr.isPresenting ? renderer.xr.getCamera() : camera);
  ws.defaultLayout();
  if (renderer.xr.isPresenting) { const h = ws.head.pos; env.position.set(h.x, 0, h.z); }
}

// ---------------------------------------------------------------- input
const raycaster = new THREE.Raycaster();
const pointers = [];
const tmpM = new THREE.Matrix4();
function makeRayVisual() {
  const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)]);
  const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0x1F4FA3, transparent: true, opacity: 0.9 }));
  line.scale.z = 3; return line;
}
const dot = () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.008, 12, 8), new THREE.MeshBasicMaterial({ color: 0xD7262E, depthTest: false })); m.renderOrder = 20; m.visible = false; scene.add(m); return m; };

for (let i = 0; i < 2; i++) {
  const ctrl = renderer.xr.getController(i), grip = renderer.xr.getControllerGrip(i);
  scene.add(ctrl, grip);
  const ptr = { kind: 'xr', ctrl, grip, ray: makeRayVisual(), dot: dot(), source: null, hover: null, grab: null, squeeze: false, select: false, axes: [0, 0], btn: [] };
  ctrl.add(ptr.ray);
  const handModel = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.4 }));
  handModel.rotation.x = -Math.PI / 2; handModel.position.z = 0.02; grip.add(handModel); ptr.model = handModel;
  ctrl.addEventListener('connected', e => { ptr.source = e.data; ptr.model.visible = !e.data.hand; });
  ctrl.addEventListener('disconnected', () => { ptr.source = null; release(ptr); });
  ctrl.addEventListener('selectstart', () => { ptr.select = true; onSelect(ptr, true); });
  ctrl.addEventListener('selectend', () => { ptr.select = false; onSelect(ptr, false); });
  ctrl.addEventListener('squeezestart', () => { ptr.squeeze = true; onSqueeze(ptr, true); });
  ctrl.addEventListener('squeezeend', () => { ptr.squeeze = false; onSqueeze(ptr, false); });
  pointers.push(ptr);
}
// desktop mouse pointer
const mouse = { kind: 'mouse', ndc: new THREE.Vector2(), hover: null, grab: null, select: false, dot: dot() };
pointers.push(mouse);
renderer.domElement.addEventListener('pointermove', e => { mouse.ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); });
renderer.domElement.addEventListener('pointerdown', e => { if (e.button !== 0 || renderer.xr.isPresenting) return; mouse.ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); updatePointer(mouse); mouse.select = true; onSelect(mouse, true); if (mouse.hover || mouse.grab || mouse.drag) orbit.enabled = false; });
renderer.domElement.addEventListener('wheel', e => { if (mouse.drag) { mouse.drag.dist = Math.max(0.25, Math.min(6, mouse.drag.dist + e.deltaY * 0.002)); e.preventDefault(); } }, { passive: false });
addEventListener('pointerup', () => { if (!mouse.select) return; mouse.select = false; onSelect(mouse, false); orbit.enabled = true; });

function rayOf(ptr, origin, dir) {
  if (ptr.kind === 'mouse') { raycaster.setFromCamera(ptr.ndc, camera); origin.copy(raycaster.ray.origin); dir.copy(raycaster.ray.direction); return true; }
  if (!ptr.source) return false;
  tmpM.identity().extractRotation(ptr.ctrl.matrixWorld);
  origin.setFromMatrixPosition(ptr.ctrl.matrixWorld); dir.set(0, 0, -1).applyMatrix4(tmpM); return true;
}
const _o = new THREE.Vector3(), _d = new THREE.Vector3();
function updatePointer(ptr) {
  ptr.hover = null; ptr.hit = null;
  if (!rayOf(ptr, _o, _d)) { if (ptr.dot) ptr.dot.visible = false; return; }
  ptr.origin = _o.clone(); ptr.dir = _d.clone();
  raycaster.set(_o, _d); raycaster.far = 8;
  const targets = [...panelMeshes, ...ws.bars];
  const sim = active?.sim; if (sim?.grabbable) targets.push(...sim.meshes);
  const hits = raycaster.intersectObjects(targets, false);
  let len = 3;
  if (hits.length) {
    const h = hits[0]; len = h.distance; ptr.hit = h;
    const panel = h.object.userData.panel;
    if (panel) { const hot = panel.hit(h.uv); ptr.hover = hot ? { panel, hot } : { panel, hot: null }; }
  }
  if (ptr.grab?.ray) len = ptr.grab.dist;
  if (ptr.drag && !ptr.drag.direct) len = ptr.drag.dist;
  if (ptr.ray) ptr.ray.scale.z = len;
  if (ptr.dot) { ptr.dot.visible = !!hits.length && !ptr.grab && !ptr.drag; if (hits.length) ptr.dot.position.copy(hits[0].point); }
}

function onSelect(ptr, down) {
  if (down) {
    if (ptr.hover?.hot) {
      const win = ptr.hover.panel.mesh.userData.win;
      if (win && ptr.hover.hot.id === 'grab') { ptr.drag = { win, dist: ptr.hit.distance }; ws.beginDrag(win); return; }
      if (win && ptr.hover.hot.id === 'mode') { ws.cycleMode(win); return; }
      click(ptr.hover.hot); return;
    }
    const sim = active?.sim; const h = ptr.hit;
    if (sim?.grabbable && h && h.object.userData.body !== undefined) {
      const b = h.object.userData.body; if (!sim.bodyIsFree(b)) return;
      const local = sim.root.worldToLocal(h.point.clone());
      const com = new THREE.Vector3(sim.d.xipos[3 * b], sim.d.xipos[3 * b + 1], sim.d.xipos[3 * b + 2]);
      ptr.grab = { ray: true, body: b, dist: h.distance, offset: local.sub(com) };
      sim.grab(ptr, b, sim.root.worldToLocal(h.point.clone()), ptr.grab.offset);
    }
  } else {
    if (ptr.drag && !ptr.drag.direct) { ws.endDrag(ptr.drag.win); ptr.drag = null; }
    if (ptr.grab?.ray) release(ptr);
  }
}
function onSqueeze(ptr, down) {
  const sim = active?.sim;
  if (active?.mode === 'teleop' && sim) {
    if (down) { const start = new THREE.Vector3().setFromMatrixPosition(ptr.grip.matrixWorld); const site = sim.root.localToWorld(active.target.clone()); ptr.teleop = { start, site, roll: active.roll || 0 }; teleopPtr = ptr; }
    else if (teleopPtr === ptr) { teleopPtr = null; ptr.teleop = null; }
    return;
  }
  if (down && ptr.grip) {
    const gp = new THREE.Vector3().setFromMatrixPosition(ptr.grip.matrixWorld); let best = null, bd = 0.16;
    for (const w of ws.wins) { if (!w.root.visible) continue; const d = w.barWorld(new THREE.Vector3()).distanceTo(gp); if (d < bd) { bd = d; best = w; } }
    if (best) { ptr.drag = { win: best, direct: true, offset: best.barWorld(new THREE.Vector3()).sub(gp) }; ws.beginDrag(best); return; }
  }
  if (!down && ptr.drag?.direct) { ws.endDrag(ptr.drag.win); ptr.drag = null; return; }
  if (!sim?.grabbable) return;
  if (down) {
    const gp = new THREE.Vector3().setFromMatrixPosition(ptr.grip.matrixWorld); const local = sim.root.worldToLocal(gp.clone());
    let best = -1, bd = 0.14 / (sim.root.scale.x || 1);
    for (let b = 1; b < sim.m.nbody; b++) { if (!sim.bodyIsFree(b)) continue; const dx = sim.d.xipos[3 * b] - local.x, dy = sim.d.xipos[3 * b + 1] - local.y, dz = sim.d.xipos[3 * b + 2] - local.z; const dd = Math.hypot(dx, dy, dz); if (dd < bd) { bd = dd; best = b; } }
    if (best > 0) { const com = new THREE.Vector3(sim.d.xipos[3 * best], sim.d.xipos[3 * best + 1], sim.d.xipos[3 * best + 2]); ptr.grab = { ray: false, body: best, offset: local.clone().sub(com) }; sim.grab(ptr, best, local, ptr.grab.offset); }
  } else if (ptr.grab && !ptr.grab.ray) release(ptr);
}
function release(ptr) { if (ptr.grab) { active?.sim?.release(ptr); ptr.grab = null; } }
function releaseAll() { pointers.forEach(p => { p.grab = null; p.teleop = null; if (p.drag) { ws.endDrag(p.drag.win); p.drag = null; } }); teleopPtr = null; }
function updateDrag(ptr) {
  const d = ptr.drag; if (!d) return;
  let t;
  if (d.direct) t = new THREE.Vector3().setFromMatrixPosition(ptr.grip.matrixWorld).add(d.offset);
  else { if (!ptr.origin) return; t = ptr.origin.clone().addScaledVector(ptr.dir, d.dist); }
  ws.dragTo(d.win, t);
}
function updateGrab(ptr) {
  const sim = active?.sim; if (!ptr.grab || !sim) return;
  let w;
  if (ptr.grab.ray) { if (!ptr.origin) return; w = ptr.origin.clone().addScaledVector(ptr.dir, ptr.grab.dist); }
  else w = new THREE.Vector3().setFromMatrixPosition(ptr.grip.matrixWorld);
  sim.moveGrab(ptr, sim.root.worldToLocal(w));
}

let teleopPtr = null;
const keyT = { on: false, pos: new THREE.Vector3(), trigger: 0, roll: 0 };
function teleopTarget() {
  const ptr = teleopPtr;
  if (ptr?.teleop) {
    const now = new THREE.Vector3().setFromMatrixPosition(ptr.grip.matrixWorld);
    const gp = ptr.source?.gamepad; const trig = gp?.buttons?.[0]?.value ?? (ptr.select ? 1 : 0);
    return { pos: ptr.teleop.site.clone().add(now.sub(ptr.teleop.start)), trigger: trig, roll: ptr.teleop.roll };
  }
  if (keyT.on) return { pos: keyT.pos.clone(), trigger: keyT.trigger, roll: keyT.roll };
  return null;
}

// gamepad: sticks & buttons
const prevBtn = new Map();
function pollGamepads(dt) {
  for (const ptr of pointers) {
    const gp = ptr.source?.gamepad; if (!gp) continue;
    const ax = gp.axes.length >= 4 ? [gp.axes[2], gp.axes[3]] : [gp.axes[0] || 0, gp.axes[1] || 0];
    const prev = prevBtn.get(ptr) || { x: 0, b4: false, b5: false };
    const b4 = !!gp.buttons[4]?.pressed, b5 = !!gp.buttons[5]?.pressed;
    if (ptr.drag) {
      if (!ptr.drag.direct && Math.abs(ax[1]) > 0.15) ptr.drag.dist = Math.max(0.25, Math.min(5, ptr.drag.dist - ax[1] * dt * 1.6));
      if (Math.abs(ax[0]) > 0.15) ws.scaleBy(ptr.drag.win, 1 + ax[0] * dt * 0.9);
    } else if (teleopPtr === ptr) { ptr.teleop.roll = Math.max(-2.7, Math.min(2.8, ptr.teleop.roll + ax[0] * dt * 2)); }
    else if (Math.abs(ax[0]) > 0.75 && Math.abs(prev.x) < 0.3) goTo(cur + (ax[0] > 0 ? 1 : -1));
    if (b4 && !prev.b4) toggleAudio();
    if (b5 && !prev.b5) { menu = !menu; drawText(); }
    prevBtn.set(ptr, { x: ax[0], b4, b5 });
  }
}

// keyboard (desktop)
addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') goTo(cur + 1);
  else if (e.key === 'ArrowLeft') goTo(cur - 1);
  else if (e.key === ' ') { e.preventDefault(); toggleAudio(); }
  else if (e.key === 'm') { menu = !menu; drawText(); }
  if (active?.mode === 'teleop') {
    if (!keyT.on) { keyT.on = true; keyT.pos.copy(active.sim.root.localToWorld(active.target.clone())); }
    const s = 0.01, k = e.key.toLowerCase();
    if (k === 'w') keyT.pos.z -= s; if (k === 's') keyT.pos.z += s; if (k === 'a') keyT.pos.x -= s; if (k === 'd') keyT.pos.x += s;
    if (k === 'q') keyT.pos.y += s; if (k === 'e') keyT.pos.y -= s; if (k === 'f') keyT.trigger = keyT.trigger ? 0 : 1;
  }
});

// ---------------------------------------------------------------- loop
const clock = new THREE.Clock(); let liveT = 0, audioT = 0;
function loop(t, frame) {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!renderer.xr.isPresenting) orbit.update();
  ws.updateHead(renderer.xr.isPresenting ? renderer.xr.getCamera() : camera);
  if (frame && ws.pendingAnchors.length) ws.createPending(frame);
  ws.update(dt, frame);
  pollGamepads(dt);
  const hov = new Map();
  for (const ptr of pointers) {
    if (ptr.kind === 'mouse' && renderer.xr.isPresenting) { ptr.dot.visible = false; continue; }
    if (ptr.kind === 'xr') ptr.ray.visible = !!ptr.source;
    updatePointer(ptr); updateGrab(ptr); updateDrag(ptr);
    const h = ptr.hover; if (h?.hot && !hov.has(h.panel)) hov.set(h.panel, h.hot.id + (h.hot.data ?? ''));
  }
  for (const p of allPanels()) setHover(p, hov.get(p) ?? null);
  if (active && !loading) { try { active.frame(dt); } catch (e) { console.error(e); } }
  liveT += dt; if (liveT > 0.12) { liveT = 0; P.live.redraw(); }
  audioT += dt; if (audioT > 0.5) { audioT = 0; if (!audio.paused) { P.text.redraw(); P.dock.redraw(); } }
  for (const p of allPanels()) p.update();
  renderer.render(scene, camera);
}
// hover ids include data so we map back to the button object
function setHover(panel, key) {
  if (key === null) return panel.setHover(null);
  const hot = panel.hot.find(h => h.id + (h.data ?? '') === key);
  panel.setHover(hot ? hot.id + (hot.data ?? '') : null);
}
// patch Panel.button hover check to use id+data
const origButton = Panel.prototype.button;
Panel.prototype.button = function (c, id, label, x, y, w, h, opt = {}) {
  const key = id + (opt.data ?? ''); const saved = this.hover; this.hover = saved === key ? id : null;
  origButton.call(this, c, id, label, x, y, w, h, opt); this.hover = saved;
};

addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

// ---------------------------------------------------------------- XR sessions & boot
let sessionMode = null;
async function startXR(mode) {
  const session = await navigator.xr.requestSession(mode, { optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking', 'anchors'] });
  sessionMode = mode;
  if (mode === 'immersive-ar') { scene.background = null; scene.fog = null; env.visible = false; pedestal.material.opacity = 0.75; renderer.setClearAlpha(0); }
  renderer.xr.setSession(session);
  $('overlay').style.display = 'none';
  session.addEventListener('end', () => {
    sessionMode = null; scene.background = BG; scene.fog = new THREE.Fog(0xe9e5dc, 10, 32); env.visible = true; pedestal.material.opacity = 1;
    env.position.set(0, 0, 0); ws.setSession(null, null); ws.save();
    $('overlay').style.display = ''; releaseAll();
  });
  ws.setSession(session, renderer.xr.getReferenceSpace());
  setTimeout(async () => {   // once the head pose is valid: restore saved layout (relative to you), then anchors
    ws.updateHead(renderer.xr.getCamera()); ws.restore(); await ws.restoreAnchors();
    const h = ws.head.pos; env.position.set(h.x, 0, h.z);
  }, 700);
}

async function boot() {
  status('MuJoCo (WebAssembly) wird geladen …');
  try {
    mj = await loadMujoco({ locateFile: f => f.endsWith('.wasm') ? 'mujoco.wasm' : f });
  } catch (e) { status('Fehler: MuJoCo konnte nicht geladen werden. ' + e); console.error(e); return; }
  drawLive();
  const start = store.get('chapter', 0);
  const vr = navigator.xr && await navigator.xr.isSessionSupported('immersive-vr').catch(() => false);
  const ar = navigator.xr && await navigator.xr.isSessionSupported('immersive-ar').catch(() => false);
  status(vr || ar ? 'Bereit. Wähle einen Modus.' : 'Kein WebXR gefunden: Browser-Ansicht verfügbar (Maus + Pfeiltasten).');
  $('btnVR').disabled = !vr; $('btnAR').disabled = !ar; $('btnFlat').disabled = false;
  $('resume').textContent = start ? `Weiter bei Kapitel ${start + 1}: ${CHAPTERS[start].title}` : '';
  const go = async (mode) => {
    audio.src = `audio/k${String(start + 1).padStart(2, '0')}.mp3`; if (autoplay) audio.play().catch(() => { }); // unlock audio in gesture
    if (mode) { try { await startXR(mode); } catch (e) { status('XR-Start fehlgeschlagen: ' + e.message); return; } }
    else $('overlay').style.display = 'none';
    if (cur < 0) goTo(start, { silent: !autoplay }); else drawAll();
  };
  $('btnVR').onclick = () => go('immersive-vr');
  $('btnAR').onclick = () => go('immersive-ar');
  $('btnFlat').onclick = () => go(null);
  $('btnRestart').onclick = () => { store.set('chapter', 0); location.reload(); };
  ws.updateHead(camera); ws.restore();
  // desktop view: step back so the whole layout is visible
  { const d = WIN.dio.root.position; camera.position.set(0, 1.95, 2.2); orbit.target.set(d.x, 1.05, d.z); orbit.update(); }
  renderer.setAnimationLoop(loop);
}
window.__dbg = { camera, orbit, P, ws, WIN, pointers, get cur() { return cur; }, goTo: i => goTo(i), get active() { return active; } };
boot();
