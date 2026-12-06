import * as THREE from 'three';
import { Panel, COL, FONT, rr } from './panel.js';

// Spatial window manager: every window has a grab bar, a placement mode and a remembered pose.
// Modes: 'world' (stays in the room), 'follow' (lazy-follows you), 'body' (sticks to you).
export const MODES = ['world', 'follow', 'body'];
export const MODE_LABEL = { world: 'Raum', follow: 'Mitlaufen', body: 'Körper' };
const EYE = 1.5; // design eye height used for default offsets
const store = {
  get() { try { return JSON.parse(localStorage.getItem('mjxr.layout') || '{}'); } catch (e) { return {}; } },
  set(v) { try { localStorage.setItem('mjxr.layout', JSON.stringify(v)); } catch (e) { } },
};
const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ');

export class Win {
  constructor(id, content, opt) {
    this.id = id; this.opt = opt;
    this.root = new THREE.Group(); this.root.name = 'win:' + id;
    this.root.add(content); this.content = content;
    this.mode = opt.mode || 'world';
    this.rel = null;           // pose relative to head-yaw frame (follow/body)
    this.anchor = null; this.anchorUuid = null;
    this.following = false;
    // grab bar (canvas panel with hotspots: grab + mode)
    this.bar = new Panel(640, 96, opt.barWidth || 0.32, 'bar:' + id);
    this.bar.mesh.userData.win = this; this.bar.mesh.renderOrder = 3;
    this.bar.mesh.position.copy(opt.barPos || new THREE.Vector3(0, -(opt.height || 1) / 2 - 0.05, 0.005));
    this.root.add(this.bar.mesh);
    this.bar.setDraw((c, p) => this.drawBar(c, p));
    this.active = false;
  }
  drawBar(c, p) {
    const grabHi = p.hover === 'grab' || this.active, modeHi = p.hover === 'mode';
    c.clearRect(0, 0, p.w, p.h);
    // pill (grab)
    c.fillStyle = grabHi ? '#1F4FA3' : 'rgba(20,20,20,0.55)';
    rr(c, 150, 30, 300, 36, 18); c.fill();
    p.hot.push({ id: 'grab', x: 120, y: 0, w: 360, h: 96 });
    // mode chip
    c.fillStyle = modeHi ? '#1F4FA3' : ({ world: '#F6F3EC', follow: '#F2B705', body: '#D7262E' })[this.mode];
    rr(c, 490, 20, 140, 56, 28); c.fill();
    c.strokeStyle = '#141414'; c.lineWidth = 3; c.stroke();
    c.fillStyle = modeHi || this.mode === 'body' ? '#ffffff' : '#141414'; c.font = `650 26px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(MODE_LABEL[this.mode], 560, 49); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    p.hot.push({ id: 'mode', x: 490, y: 10, w: 150, h: 76 });
  }
  barWorld(target) { return this.bar.mesh.getWorldPosition(target); }
}

export class Workspace {
  constructor(scene) {
    this.scene = scene; this.wins = []; this.head = { pos: new THREE.Vector3(0, EYE, 0), yaw: 0 };
    this.saved = store.get(); this.session = null; this.refSpace = null; this.pendingAnchors = [];
    this.laidOut = false;
  }
  add(win) { this.wins.push(win); this.scene.add(win.root); return win; }
  get bars() { return this.wins.filter(w => w.root.visible).map(w => w.bar.mesh); }

  // ---- head frame ----
  updateHead(cam) {
    cam.getWorldPosition(this.head.pos); cam.getWorldQuaternion(_q);
    _e.setFromQuaternion(_q); this.head.yaw = _e.y; this.head.pitch = _e.x;
  }
  yawQuat(yaw) { return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw); }
  // pose from offset in the head-yaw frame (offset.y relative to design eye height)
  fromRel(rel, out = {}) {
    const q = this.yawQuat(this.head.yaw);
    out.pos = new THREE.Vector3(rel.pos[0], rel.pos[1], rel.pos[2]).applyQuaternion(q).add(this.head.pos);
    out.quat = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rel.yaw || 0));
    return out;
  }
  toRel(win) {
    const qi = this.yawQuat(-this.head.yaw);
    const p = win.root.position.clone().sub(this.head.pos).applyQuaternion(qi);
    _e.setFromQuaternion(win.root.quaternion); const yaw = _e.y - this.head.yaw;
    return { pos: [p.x, p.y, p.z], yaw };
  }
  faceHead(win) { // yaw so the window looks at the head
    const d = this.head.pos.clone().sub(win.root.position); d.y = 0;
    if (d.lengthSq() < 1e-6) return;
    win.root.quaternion.copy(this.yawQuat(Math.atan2(d.x, d.z)));
  }

  // ---- layout ----
  defaultLayout(onlyIds) {
    for (const w of this.wins) {
      if (onlyIds && !onlyIds.includes(w.id)) continue;
      this.clearAnchor(w);
      const d = w.opt.def; const rel = { pos: [d[0], d[1] - EYE, d[2]], yaw: 0 };
      const p = this.fromRel(rel);
      if (w.opt.floor) p.pos.y = d[1];      // floor-standing objects keep absolute height
      w.root.position.copy(p.pos); w.root.scale.setScalar(1);
      w.mode = w.opt.mode || 'world';
      if (w.opt.floor) w.root.quaternion.copy(this.yawQuat(this.head.yaw)); else this.faceHead(w);
      w.rel = this.toRel(w); this.dropAnchor(w); w.bar.redraw();
    }
    this.laidOut = true; this.save();
  }
  // restore from storage relative to the current head frame (fallback when no anchors)
  restore() {
    let any = false;
    for (const w of this.wins) {
      const s = this.saved[w.id]; if (!s) continue; any = true;
      w.mode = s.mode || w.mode; w.root.scale.setScalar(s.scale || 1);
      if (s.rel) { const p = this.fromRel(s.rel); w.root.position.copy(p.pos); w.root.quaternion.copy(p.quat); w.rel = s.rel; }
      if (w.opt.floor && s.rel) w.root.position.y = s.absY ?? w.root.position.y;
      w.anchorUuid = s.anchor || null; w.bar.redraw();
    }
    if (!any) this.defaultLayout(); else { this.laidOut = true; const missing = this.wins.filter(w => !this.saved[w.id]).map(w => w.id); if (missing.length) this.defaultLayout(missing); }
  }
  // bring the remembered layout to where you are now (keeps your arrangement)
  bringHere() {
    for (const w of this.wins) {
      const rel = w.rel || this.saved[w.id]?.rel; if (!rel) continue;
      this.clearAnchor(w);
      const p = this.fromRel(rel); const y = w.root.position.y;
      w.root.position.copy(p.pos); w.root.quaternion.copy(p.quat);
      if (w.opt.floor) w.root.position.y = y;
      this.dropAnchor(w);
    }
    this.save();
  }
  save() {
    const out = {};
    for (const w of this.wins) out[w.id] = { mode: w.mode, rel: w.rel || this.toRel(w), scale: w.root.scale.x, anchor: w.anchorUuid, absY: w.root.position.y };
    this.saved = out; store.set(out);
  }
  cycleMode(w) {
    w.mode = MODES[(MODES.indexOf(w.mode) + 1) % MODES.length];
    w.rel = this.toRel(w); w.following = false;
    if (w.mode === 'world') this.dropAnchor(w); else this.clearAnchor(w);
    w.bar.redraw(); this.save();
  }

  // ---- dragging (called by input) ----
  beginDrag(w) { w.active = true; w.bar.redraw(); this.clearAnchor(w); }
  dragTo(w, barTarget) {
    // place so the bar centre sits at barTarget, window faces the head
    w.root.position.copy(barTarget); this.faceHead(w);
    const off = w.bar.mesh.position.clone().multiplyScalar(w.root.scale.x).applyQuaternion(w.root.quaternion);
    w.root.position.sub(off);
    if (w.opt.floor) { w.root.position.y = Math.max(0, w.root.position.y); }
  }
  endDrag(w) { w.active = false; w.rel = this.toRel(w); w.bar.redraw(); if (w.mode === 'world') this.dropAnchor(w); this.save(); }
  scaleBy(w, f) { const s = THREE.MathUtils.clamp(w.root.scale.x * f, 0.3, 3); w.root.scale.setScalar(s); }

  // ---- per frame ----
  update(dt, frame) {
    if (!this.laidOut) return;
    for (const w of this.wins) {
      if (w.active) continue;
      if (w.mode === 'world') { this.applyAnchor(w, frame); continue; }
      if (!w.rel) continue;
      const target = this.fromRel(w.rel);
      if (w.opt.floor) target.pos.y = w.root.position.y;
      if (w.mode === 'body') {
        const k = 1 - Math.exp(-14 * dt);
        w.root.position.lerp(target.pos, k); w.root.quaternion.slerp(target.quat, k);
      } else { // lazy follow
        const a = w.root.position.clone().sub(this.head.pos), b = target.pos.clone().sub(this.head.pos); a.y = 0; b.y = 0;
        const ang = a.lengthSq() > 1e-6 && b.lengthSq() > 1e-6 ? a.angleTo(b) : 0;
        const distErr = w.root.position.distanceTo(target.pos);
        if (!w.following && (ang > 0.6 || distErr > 0.45)) w.following = true;
        if (w.following) {
          const k = 1 - Math.exp(-3.5 * dt);
          w.root.position.lerp(target.pos, k); w.root.quaternion.slerp(target.quat, k);
          if (distErr < 0.03) w.following = false;
        }
      }
    }
  }

  // ---- WebXR anchors (persistent across sessions where supported) ----
  setSession(session, refSpace) {
    this.session = session; this.refSpace = refSpace;
    this.anchorsOk = !!(session && typeof session.restorePersistentAnchor === 'function');
  }
  async restoreAnchors() {
    if (!this.anchorsOk) return;
    for (const w of this.wins) {
      if (w.mode !== 'world' || !w.anchorUuid) continue;
      try { w.anchor = await this.session.restorePersistentAnchor(w.anchorUuid); } catch (e) { w.anchorUuid = null; }
    }
  }
  dropAnchor(w) { if (w.mode === 'world') this.pendingAnchors.push(w); }
  clearAnchor(w) {
    const uuid = w.anchorUuid; w.anchor?.delete?.(); w.anchor = null; w.anchorUuid = null;
    if (uuid && this.anchorsOk) this.session.deletePersistentAnchor?.(uuid).catch(() => { });
  }
  async createPending(frame) {
    if (!frame || !this.pendingAnchors.length || typeof frame.createAnchor !== 'function') { this.pendingAnchors.length = 0; return; }
    const list = this.pendingAnchors.splice(0);
    for (const w of list) {
      try {
        const p = w.root.position, q = w.root.quaternion;
        const a = await frame.createAnchor(new XRRigidTransform({ x: p.x, y: p.y, z: p.z }, { x: q.x, y: q.y, z: q.z, w: q.w }), this.refSpace);
        w.anchor = a;
        if (this.anchorsOk && a.requestPersistentHandle) { w.anchorUuid = await a.requestPersistentHandle(); this.save(); }
      } catch (e) { /* anchors optional */ }
    }
  }
  applyAnchor(w, frame) {
    if (!w.anchor || !frame) return;
    const pose = frame.getPose(w.anchor.anchorSpace, this.refSpace); if (!pose) return;
    const t = pose.transform; w.root.position.set(t.position.x, t.position.y, t.position.z);
    w.root.quaternion.set(t.orientation.x, t.orientation.y, t.orientation.z, t.orientation.w);
  }
}
function wrapAngle(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; }
