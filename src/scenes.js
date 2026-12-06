import * as THREE from 'three';
import { MjScene, loadModel } from './mjscene.js';
import { SiteIK } from './ik.js';

const C = { o: '.84 .15 .18 1', b: '.12 .31 .64 1', g: '.08 .08 .08 1', p: '.84 .15 .18 1', y: '.95 .72 .02 1', v: '.12 .31 .64 1', w: '.93 .92 .89 1', d: '.12 .12 .12 1' };
const PAL = [C.o, C.b, C.y, C.g, '.93 .92 .89 1', C.b];
const FLOOR = `<geom name="boden" type="plane" size=".5 .5 .01" rgba="1 1 1 1"/>`;
const rnd = (a, b) => a + Math.random() * (b - a);
const fmt = (x, n = 3) => (x >= 0 ? ' ' : '') + x.toFixed(n);

// --- helpers -------------------------------------------------------------
function randomizeFree(sim, bodies, box) {
  const { m, d } = sim;
  for (const b of bodies) {
    const j = m.body_jntadr[b], qa = m.jnt_qposadr[j], va = m.jnt_dofadr[j];
    d.qpos[qa] = rnd(box[0], box[1]); d.qpos[qa + 1] = rnd(box[2], box[3]); d.qpos[qa + 2] = rnd(box[4], box[5]);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(0, 6), rnd(0, 6), rnd(0, 6)));
    d.qpos[qa + 3] = q.w; d.qpos[qa + 4] = q.x; d.qpos[qa + 5] = q.y; d.qpos[qa + 6] = q.z;
    for (let k = 0; k < 6; k++) d.qvel[va + k] = 0;
  }
  sim.mj.mj_forward(m, d);
}
function freeBodies(sim) { const out = []; for (let b = 1; b < sim.m.nbody; b++) if (sim.bodyIsFree(b)) out.push(b); return out; }
function siteMarker(r = 0.014, color = 0xF2B705) {
  return new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ color }));
}
function contactDots(max = 96) {
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.008, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3b3b, depthTest: false }), max);
  im.renderOrder = 10; im.count = 0; im.frustumCulled = false; return im;
}
const _m4 = new THREE.Matrix4();
function updateContacts(sim, im) {
  const d = sim.d; const n = Math.min(d.ncon, im.instanceMatrix.count);
  if (n > 0) { const cv = d.contact; for (let i = 0; i < n; i++) { const c = cv.get(i); const p = c.pos; _m4.makeTranslation(p[0], p[1], p[2]); im.setMatrixAt(i, _m4); c.delete?.(); } cv.delete(); }
  im.count = n; im.instanceMatrix.needsUpdate = true;
}

// Base: a scene backed by one MuJoCo model
class SimScene {
  constructor(ctx) { this.ctx = ctx; this.t = 0; this.extras = []; }
  async load(xmlOrFiles, main, opt = {}) {
    const m = opt.cacheKey ? await this.ctx.cachedModel(opt.cacheKey, () => loadModel(this.ctx.mj, xmlOrFiles, main)) : loadModel(this.ctx.mj, xmlOrFiles, main);
    this.sim = new MjScene(this.ctx.mj, m, { keepModel: !!opt.cacheKey, maxGroup: opt.maxGroup });
    (opt.parent || this.ctx.dio).add(this.sim.root);
    return this.sim;
  }
  add(obj, parent) { (parent || this.sim?.root || this.ctx.dio).add(obj); this.extras.push(obj); return obj; }
  label(text, pos, opt) { const s = this.ctx.label(text, opt); s.position.copy(pos); return this.add(s, opt?.parent); }
  frame(dt) { this.t += dt; this.sim?.step(dt); }
  live() { return null; }
  dispose() {
    for (const o of this.extras) { o.removeFromParent(); o.traverse?.(x => { x.geometry?.dispose?.(); x.material?.map?.dispose?.(); x.material?.dispose?.(); }); }
    this.sim?.dispose();
  }
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// --- 1 / 17: Fallende Formen --------------------------------------------
class Falling extends SimScene {
  async setup() {
    let b = '';
    const shapes = ['sphere" size=".04', 'box" size=".035 .035 .035', 'capsule" size=".025 .04', 'cylinder" size=".035 .03', 'ellipsoid" size=".05 .03 .025'];
    for (let i = 0; i < 14; i++) b += `<body pos="0 0 ${0.3 + i * 0.1}"><freejoint/><geom type="${shapes[i % 5]}" rgba="${PAL[i % 6]}"/></body>`;
    await this.load(`<mujoco><option timestep="0.002"/><worldbody>${FLOOR}${b}</worldbody></mujoco>`);
    this.bodies = freeBodies(this.sim); this.spawn(); this.next = 7;
  }
  spawn() { randomizeFree(this.sim, this.bodies, [-0.28, 0.28, -0.28, 0.28, 0.25, 1.1]); }
  frame(dt) { super.frame(dt); if (this.t > this.next) { this.next = this.t + 7; this.spawn(); } }
}

// --- 2: Kette -------------------------------------------------------------
class Chain extends SimScene {
  async setup() {
    let chain = '', close = '';
    const n = 8, L = 0.065;
    for (let i = 0; i < n; i++) {
      chain += `<body pos="${i ? L : 0} 0 0"${i ? '' : ' name="k0"'}><joint type="ball" damping=".0004"/><geom type="capsule" fromto="0 0 0 ${L} 0 0" size=".011" rgba="${i % 2 ? C.o : C.y}"/>`;
      if (i === n - 1) chain += `<geom type="sphere" pos="${L} 0 0" size=".035" rgba="${C.p}"/>`;
      close += '</body>';
    }
    let stack = '';
    for (let i = 0; i < 4; i++) stack += `<body pos="-.17 ${-0.03 + (i % 2) * 0.06} ${0.035 + Math.floor(i / 2) * 0.07}"><freejoint/><geom type="box" size=".03 .03 .035" rgba="${PAL[(i + 1) % 6]}"/></body>`;
    stack += `<body pos="-.3 .05 .04"><freejoint/><geom type="sphere" size=".04" rgba="${C.b}"/></body>`;
    const xml = `<mujoco><option timestep="0.002"/><worldbody>${FLOOR}
      <geom type="cylinder" fromto="0 .2 0 0 .2 .64" size=".015" rgba="${C.d}" contype="0" conaffinity="0"/>
      <geom type="cylinder" fromto="0 .2 .62 0 0 .62" size=".012" rgba="${C.d}" contype="0" conaffinity="0"/>
      <body pos="0 0 .62">${chain}${close}</body>${stack}</worldbody></mujoco>`;
    await this.load(xml);
    this.next = 9;
    this.label('8 Glieder · ball joints', V(0.15, 0, 0.72), { height: 0.04 });
  }
  frame(dt) { super.frame(dt); if (this.t > this.next) { this.next = this.t + 9; this.sim.reset(); } }
}

// --- 3/4: hallo.xml --------------------------------------------------------
export const HALLO_XML = `<mujoco model="hallo">
  <option timestep="0.002" gravity="0 0 -9.81"/>
  <worldbody>
    <geom name="boden" type="plane" size=".5 .5 .01" rgba="1 1 1 1"/>
    <body name="pendel" pos="0 0 .45">
      <joint name="scharnier" type="hinge" axis="0 1 0" damping=".005"/>
      <geom type="capsule" fromto="0 0 0 .35 0 0" size=".015" rgba="${C.w}"/>
      <geom type="sphere" pos=".35 0 0" size=".05" rgba="${C.o}"/>
    </body>
    <body name="wuerfel" pos="-.12 0 .05">
      <freejoint/>
      <geom type="box" size=".05 .05 .05" rgba="${C.b}"/>
    </body>
    <geom type="cylinder" fromto="0 .05 0 0 .05 .46" size=".012" rgba="${C.d}" contype="0" conaffinity="0"/>
  </worldbody>
</mujoco>`;
class Hallo extends SimScene {
  async setup() {
    await this.load(HALLO_XML); this.next = 6;
    this.label('body "pendel"\njoint: hinge', V(0.2, 0, 0.6), { height: 0.07 });
    this.label('body "wuerfel"\nfreejoint', V(-0.25, 0, 0.22), { height: 0.07 });
  }
  frame(dt) { super.frame(dt); if (this.t > this.next) { this.next = this.t + 6; this.sim.reset(); } }
  live() {
    if (this.ctx.chapter.live !== 'state') return null;
    const d = this.sim.d, m = this.sim.m;
    return { lines: [
      `d.time = ${d.time.toFixed(3)} s     nq = ${m.nq}   nv = ${m.nv}`,
      `qpos[0]   pendel  = ${fmt(d.qpos[0])} rad`,
      `qpos[1:4] würfel  = (${fmt(d.qpos[1], 2)}, ${fmt(d.qpos[2], 2)}, ${fmt(d.qpos[3], 2)})`,
      `qpos[4:8] quat    = (${[4, 5, 6, 7].map(i => fmt(d.qpos[i], 2)).join(',')})`,
      `qvel[0]   = ${fmt(d.qvel[0], 2)}   qvel[1:4] = (${[1, 2, 3].map(i => fmt(d.qvel[i], 2)).join(',')})`,
      `d.ncon = ${d.ncon} Kontakte`,
    ] };
  }
}

// --- 5: Arm / kinematischer Baum --------------------------------------------
class Arm extends SimScene {
  async setup() {
    const xml = `<mujoco model="arm"><option timestep="0.002"/>
    <default><joint damping=".3"/><position kp="40" kv="3"/></default>
    <worldbody>${FLOOR}
      <body name="basis" pos="0 0 .05"><geom type="cylinder" size=".08 .05" rgba="${C.d}"/>
        <body name="schulter" pos="0 0 .05"><joint name="j1" type="hinge" axis="0 0 1"/>
          <geom type="capsule" fromto="0 0 0 0 0 .25" size=".03" rgba="${C.o}"/>
          <body name="oberarm" pos="0 0 .25"><joint name="j2" type="hinge" axis="0 1 0"/>
            <geom type="capsule" fromto="0 0 0 .22 0 0" size=".025" rgba="${C.b}"/>
            <body name="unterarm" pos=".22 0 0"><joint name="j3" type="hinge" axis="0 1 0"/>
              <geom type="capsule" fromto="0 0 0 .18 0 0" size=".02" rgba="${C.g}"/>
              <site name="hand" pos=".18 0 0" size=".02"/>
            </body></body></body></body>
    </worldbody>
    <actuator><position joint="j1"/><position joint="j2"/><position joint="j3"/></actuator></mujoco>`;
    await this.load(xml);
    this.names = ['basis', 'schulter', 'oberarm', 'unterarm'];
    this.axes = this.names.map(() => { const a = new THREE.AxesHelper(0.09); a.matrixAutoUpdate = false; a.material.depthTest = false; a.renderOrder = 8; return this.add(a); });
    this.labels = this.names.map(n => this.label(n, V(0, 0, 0), { height: 0.035 }));
    this.site = this.add(siteMarker(0.018)); this.siteLabel = this.label('site "hand"', V(0, 0, 0), { height: 0.032, edge: '#F2B705' });
    this.sim.preStep = s => { const t = s.d.time; s.d.ctrl[0] = 0.9 * Math.sin(0.5 * t); s.d.ctrl[1] = -0.6 + 0.45 * Math.sin(0.7 * t); s.d.ctrl[2] = 1.0 + 0.6 * Math.sin(0.9 * t); };
  }
  frame(dt) {
    super.frame(dt);
    const d = this.sim.d;
    this.names.forEach((n, i) => {
      const b = i + 1, p = 3 * b, r = 9 * b, X = d.xpos, R = d.xmat;
      this.axes[i].matrix.set(R[r], R[r + 1], R[r + 2], X[p], R[r + 3], R[r + 4], R[r + 5], X[p + 1], R[r + 6], R[r + 7], R[r + 8], X[p + 2], 0, 0, 0, 1);
      this.labels[i].position.set(X[p] - 0.09, X[p + 1] - 0.04, X[p + 2] + 0.03);
    });
    const s = d.site_xpos; this.site.position.set(s[0], s[1], s[2]); this.siteLabel.position.set(s[0], s[1], s[2] + 0.06);
  }
  live() {
    const d = this.sim.d;
    return { lines: [
      `qpos  j1 = ${fmt(d.qpos[0], 2)}  j2 = ${fmt(d.qpos[1], 2)}  j3 = ${fmt(d.qpos[2], 2)} rad`,
      `ctrl  j1 = ${fmt(d.ctrl[0], 2)}  j2 = ${fmt(d.ctrl[1], 2)}  j3 = ${fmt(d.ctrl[2], 2)}`,
      `site_xpos("hand") = (${[0, 1, 2].map(i => fmt(d.site_xpos[i], 3)).join(', ')}) m`,
      `nbody = ${this.sim.m.nbody} (inkl. world)   njnt = ${this.sim.m.njnt}`,
    ] };
  }
}

// --- 6: Gelenktypen ----------------------------------------------------------
class Joints extends SimScene {
  async setup() {
    const xml = `<mujoco><option timestep="0.002"/><worldbody>${FLOOR}
      <geom type="cylinder" fromto="-.22 .18 0 -.22 .18 .27" size=".012" rgba="${C.d}" contype="0" conaffinity="0"/>
      <body name="tuer" pos="-.22 .18 .02"><joint name="hinge" type="hinge" axis="0 0 1" damping=".05"/>
        <geom type="box" pos=".1 0 .12" size=".1 .01 .12" rgba="${C.o}"/></body>
      <geom type="cylinder" pos=".22 .18 .1" size=".05 .1" rgba=".5 .6 .75 .35" contype="0" conaffinity="0"/>
      <body name="kolben" pos=".22 .18 .12"><joint name="slide" type="slide" axis="0 0 1" range="-.05 .2" damping="1"/>
        <geom type="cylinder" size=".035 .1" rgba="${C.b}" contype="0" conaffinity="0"/>
        <geom type="box" pos="0 0 .12" size=".06 .06 .015" rgba="${C.b}" contype="0" conaffinity="0"/></body>
      <geom type="cylinder" fromto="-.22 -.05 0 -.22 -.05 .52" size=".012" rgba="${C.d}" contype="0" conaffinity="0"/>
      <geom type="cylinder" fromto="-.22 -.05 .5 -.22 -.18 .5" size=".01" rgba="${C.d}" contype="0" conaffinity="0"/>
      <body name="kugel" pos="-.22 -.18 .5"><joint name="ball" type="ball" damping=".0008"/>
        <geom type="capsule" fromto="0 0 0 0 0 -.3" size=".009" rgba="${C.w}" contype="0" conaffinity="0"/>
        <geom type="sphere" pos="0 0 -.3" size=".04" rgba="${C.g}" contype="0" conaffinity="0"/></body>
      <body name="frei" pos=".22 -.18 .1"><freejoint/><geom type="box" size=".045 .03 .02" rgba="${C.p}"/></body>
    </worldbody>
    <actuator><position joint="hinge" kp="2" kv=".3"/><position joint="slide" kp="800" kv="60"/></actuator></mujoco>`;
    await this.load(xml);
    this.qa = ['hinge', 'slide', 'ball', 'frei'].map((n, i) => i < 3 ? this.sim.m.jnt_qposadr[this.sim.id('JOINT', n)] : this.sim.m.jnt_qposadr[this.sim.m.body_jntadr[this.sim.id('BODY', 'frei')]]);
    this.va = ['hinge', 'slide', 'ball'].map(n => this.sim.m.jnt_dofadr[this.sim.id('JOINT', n)]);
    this.fv = this.sim.m.jnt_dofadr[this.sim.m.body_jntadr[this.sim.id('BODY', 'frei')]];
    this.label('hinge · nq 1 · nv 1', V(-0.22, 0.18, 0.36), { height: 0.04 });
    this.label('slide · nq 1 · nv 1', V(0.22, 0.18, 0.42), { height: 0.04 });
    this.label('ball · nq 4 · nv 3', V(-0.22, -0.18, 0.6), { height: 0.04 });
    this.label('free · nq 7 · nv 6', V(0.22, -0.18, 0.5), { height: 0.04 });
    this.kickBall(); this.nextBall = 10; this.nextToss = 1.5;
    this.sim.preStep = s => { const t = s.d.time; s.d.ctrl[0] = 1.2 * Math.sin(0.8 * t); s.d.ctrl[1] = 0.08 + 0.08 * Math.sin(1.3 * t); };
  }
  kickBall() {
    const d = this.sim.d, q = this.qa[2], v = this.va[2];
    d.qpos[q] = Math.cos(0.35); d.qpos[q + 1] = Math.sin(0.35); d.qpos[q + 2] = 0; d.qpos[q + 3] = 0;
    d.qvel[v] = 0; d.qvel[v + 1] = 2.2; d.qvel[v + 2] = 0;
  }
  frame(dt) {
    super.frame(dt);
    if (this.t > this.nextBall) { this.nextBall = this.t + 10; this.kickBall(); }
    if (this.t > this.nextToss) {
      this.nextToss = this.t + 2.6; const d = this.sim.d, f = this.fv, q = this.qa[3];
      d.qpos[q] = 0.22; d.qpos[q + 1] = -0.18;
      d.qvel[f] = rnd(-0.1, 0.1); d.qvel[f + 1] = rnd(-0.1, 0.1); d.qvel[f + 2] = 2.3; d.qvel[f + 3] = rnd(-9, 9); d.qvel[f + 4] = rnd(-9, 9); d.qvel[f + 5] = rnd(-4, 4);
    }
  }
  live() {
    const d = this.sim.d, q = this.qa;
    return { lines: [
      `nq = ${this.sim.m.nq}    nv = ${this.sim.m.nv}    (1+1+4+7 / 1+1+3+6)`,
      `hinge  qpos[${q[0]}]      = ${fmt(d.qpos[q[0]], 2)} rad`,
      `slide  qpos[${q[1]}]      = ${fmt(d.qpos[q[1]], 3)} m`,
      `ball   qpos[${q[2]}:${q[2] + 4}]   = (${[0, 1, 2, 3].map(i => fmt(d.qpos[q[2] + i], 2)).join(',')})`,
      `free   qpos[${q[3]}:${q[3] + 3}]  = (${[0, 1, 2].map(i => fmt(d.qpos[q[3] + i], 2)).join(',')}) + quat`,
    ] };
  }
}

// --- 7: Doppelpendel -------------------------------------------------------
class Double extends SimScene {
  async setup() {
    const xml = `<mujoco><option timestep="0.002" integrator="RK4"><flag contact="disable" energy="enable"/></option>
    <worldbody>${FLOOR}
      <geom type="cylinder" fromto="0 .08 0 0 .08 .64" size=".014" rgba="${C.d}"/>
      <geom type="cylinder" fromto="0 .08 .62 0 0 .62" size=".01" rgba="${C.d}"/>
      <body pos="0 0 .62"><joint type="hinge" axis="0 1 0"/>
        <geom type="capsule" fromto="0 0 0 0 0 -.2" size=".012" rgba="${C.b}"/>
        <geom type="sphere" pos="0 0 -.2" size=".028" rgba="${C.b}"/>
        <body pos="0 0 -.2"><joint type="hinge" axis="0 1 0"/>
          <geom type="capsule" fromto="0 0 0 0 0 -.2" size=".012" rgba="${C.o}"/>
          <geom type="sphere" pos="0 0 -.2" size=".028" rgba="${C.o}"/>
          <site name="spitze" pos="0 0 -.2"/>
        </body></body></worldbody></mujoco>`;
    await this.load(xml);
    this.sim.d.qpos[0] = 2.1; this.sim.d.qpos[1] = 0.6; this.sim.mj.mj_forward(this.sim.m, this.sim.d);
    this.E0 = null;
    this.N = 700; this.trail = new Float32Array(this.N * 3); this.ti = 0; this.tn = 0;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.N * 3), 3));
    this.line = this.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xD7262E, transparent: true, opacity: 0.85 })));
    this.line.frustumCulled = false;
  }
  frame(dt) {
    super.frame(dt);
    const s = this.sim.d.site_xpos; this.trail.set([s[0], s[1], s[2]], this.ti * 3); this.ti = (this.ti + 1) % this.N; this.tn = Math.min(this.tn + 1, this.N);
    const arr = this.line.geometry.attributes.position.array;
    for (let i = 0; i < this.tn; i++) { const k = ((this.ti - this.tn + i + this.N) % this.N) * 3; arr[3 * i] = this.trail[k]; arr[3 * i + 1] = this.trail[k + 1]; arr[3 * i + 2] = this.trail[k + 2]; }
    this.line.geometry.setDrawRange(0, this.tn); this.line.geometry.attributes.position.needsUpdate = true;
  }
  live() {
    const e = this.sim.d.energy, E = e[0] + e[1]; if (this.E0 === null && this.sim.d.time > 0.01) this.E0 = E;
    const drift = this.E0 ? (E - this.E0) / Math.abs(this.E0) * 100 : 0;
    return { lines: [
      `E_pot = ${fmt(e[0], 4)} J     E_kin = ${fmt(e[1], 4)} J`,
      `E_ges = ${fmt(E, 5)} J     Drift = ${drift.toFixed(4)} %`,
      `qpos = (${fmt(this.sim.d.qpos[0], 2)}, ${fmt(this.sim.d.qpos[1], 2)})   qvel = (${fmt(this.sim.d.qvel[0], 2)}, ${fmt(this.sim.d.qvel[1], 2)})`,
      `integrator = RK4    timestep = 2 ms    t = ${this.sim.d.time.toFixed(1)} s`,
    ], bars: [{ label: 'E_pot', v: e[0], col: '#1F4FA3' }, { label: 'E_kin', v: e[1], col: '#D7262E' }], barMax: Math.abs(E) + 0.2 };
  }
}

// --- 8: Kiste mit Geoms --------------------------------------------------------
class Bin extends SimScene {
  async setup() {
    const wall = (x, y, sx, sy) => `<geom type="box" pos="${x} ${y} .06" size="${sx} ${sy} .06" rgba=".55 .65 .8 .45"/>`;
    const shapes = ['sphere" size=".03', 'capsule" size=".018 .03', 'ellipsoid" size=".04 .025 .02', 'cylinder" size=".028 .022', 'box" size=".028 .022 .018'];
    let b = '';
    for (let i = 0; i < 20; i++) b += `<body pos="0 0 ${0.4 + i * 0.07}"><freejoint/><geom type="${shapes[i % 5]}" rgba="${PAL[i % 6]}"/></body>`;
    b += `<body name="geist" pos="0 0 1"><freejoint/><geom type="sphere" size=".045" rgba=".8 .9 1 .35" contype="0" conaffinity="0"/></body>`;
    await this.load(`<mujoco><option timestep="0.002"/><worldbody>${FLOOR}${wall(0, .2, .2, .01)}${wall(0, -.2, .2, .01)}${wall(.2, 0, .01, .19)}${wall(-.2, 0, .01, .19)}${b}</worldbody></mujoco>`);
    this.bodies = freeBodies(this.sim); this.ghost = this.sim.id('BODY', 'geist');
    this.bodies = this.bodies.filter(x => x !== this.ghost);
    this.dots = this.add(contactDots(128)); this.spawn(); this.next = 12;
    this.label('contype=0\nconaffinity=0', V(0.3, -0.25, 0.5), { height: 0.07 });
    this.label('Wände: box-Geoms', V(-0.05, 0.22, 0.2), { height: 0.035 });
  }
  spawn() {
    const { m, d } = this.sim;
    this.bodies.forEach((b, i) => { randomizeFree(this.sim, [b], [-0.12, 0.12, -0.12, 0.12, 0.35 + i * 0.06, 0.36 + i * 0.06]); });
    this.resetGhost();
  }
  resetGhost() { const { m, d } = this.sim, j = m.body_jntadr[this.ghost], q = m.jnt_qposadr[j], v = m.jnt_dofadr[j]; d.qpos.set([0.3, -0.25, 0.9, 1, 0, 0, 0], q); for (let k = 0; k < 6; k++) d.qvel[v + k] = 0; }
  frame(dt) {
    super.frame(dt);
    if (this.t > this.next) { this.next = this.t + 12; this.spawn(); }
    const { m, d } = this.sim; if (d.xpos[3 * this.ghost + 2] < -0.75) this.resetGhost();
    updateContacts(this.sim, this.dots);
  }
  live() {
    const d = this.sim.d;
    return { lines: [`d.ncon = ${d.ncon} aktive Kontakte (rote Punkte)`, `ngeom = ${this.sim.m.ngeom}    nbody = ${this.sim.m.nbody}`, 'Typen: sphere · capsule · ellipsoid · cylinder · box', `Geist-Kugel z = ${fmt(d.xpos[3 * this.ghost + 2], 2)} m (fällt durch)`] };
  }
}

// --- 9: weicher Kontakt ----------------------------------------------------------
class Contact extends SimScene {
  async setup() {
    const set = [['0.01 0.2', '', C.o], ['0.02 1', '', C.y], ['0.05 1', 'solimp="0.5 0.95 0.05"', C.b]];
    let pads = '', balls = '';
    set.forEach(([sr, si, col], i) => {
      const x = -0.22 + i * 0.22;
      pads += `<geom type="box" pos="${x} -.15 -.0" size=".08 .08 .05" rgba=".4 .5 .65 .6" solref="${sr}" ${si} contype="1" conaffinity="1"/>`;
      balls += `<body pos="${x} -.15 .5"><freejoint/><geom type="sphere" size=".04" rgba="${col}" solref="${sr}" ${si} contype="2" conaffinity="1"/></body>`;
    });
    let ramps = '', blocks = '';
    [0.1, 0.4, 1.0].forEach((mu, i) => {
      const x = -0.22 + i * 0.22, a = 0.44;
      ramps += `<geom type="box" pos="${x} .16 .1" euler="${-a} 0 0" size=".06 .14 .006" rgba="${C.d}" friction=".05 .005 .0001" contype="1" conaffinity="1"/>`;
      blocks += `<body pos="${x} ${(0.16 - 0.09 * Math.cos(a) + 0.027 * Math.sin(a)).toFixed(4)} ${(0.1 + 0.09 * Math.sin(a) + 0.027 * Math.cos(a)).toFixed(4)}" euler="${-a} 0 0"><freejoint/><geom type="box" size=".025 .025 .02" rgba="${PAL[i + 2]}" friction="${mu} .005 .0001" contype="2" conaffinity="1"/></body>`;
    });
    await this.load(`<mujoco><compiler angle="radian"/><option timestep="0.002"/><worldbody><geom type="plane" size=".5 .5 .01" rgba="1 1 1 1" contype="1" conaffinity="1" pos="0 0 -.05"/>${pads}${ramps}${balls}${blocks}</worldbody></mujoco>`);
    ['hart\n0.01 0.2', 'Standard\n0.02 1', 'weich\n0.05 1'].forEach((t, i) => this.label(t, V(-0.22 + i * 0.22, -0.3, 0.16), { height: 0.06 }));
    ['μ = 0.1', 'μ = 0.4', 'μ = 1.0'].forEach((t, i) => this.label(t, V(-0.22 + i * 0.22, 0.32, 0.3), { height: 0.035 }));
    this.next = 6;
  }
  frame(dt) { super.frame(dt); if (this.t > this.next) { this.next = this.t + 6; this.sim.reset(); } }
}

// --- 10: Aktuatoren ---------------------------------------------------------------
class Actuators extends SimScene {
  async setup() {
    let posts = '', arms = '';
    ['motor', 'position', 'velocity'].forEach((n, i) => {
      const x = -0.25 + i * 0.25;
      posts += `<geom type="cylinder" fromto="${x} .07 0 ${x} .07 .37" size=".013" rgba="${C.d}" contype="0" conaffinity="0"/><geom type="cylinder" fromto="${x} .07 .35 ${x} 0 .35" size=".01" rgba="${C.d}" contype="0" conaffinity="0"/>`;
      arms += `<body name="${n}" pos="${x} 0 .35"><joint name="${n}" type="hinge" axis="0 1 0" damping="${i === 0 ? 0.08 : 0.01}"/>
        <geom type="capsule" fromto="0 0 0 0 0 -.18" size=".012" rgba="${C.w}" contype="0" conaffinity="0"/>
        <geom type="sphere" pos="0 0 -.18" size=".03" rgba="${PAL[i]}" contype="0" conaffinity="0"/></body>`;
    });
    await this.load(`<mujoco><option timestep="0.002"/><worldbody>${FLOOR}${posts}${arms}</worldbody>
      <actuator><motor joint="motor" gear="1" ctrlrange="-1 1"/><position joint="position" kp="8" kv="0.4" forcerange="-3 3"/><velocity joint="velocity" kv="0.6"/></actuator></mujoco>`);
    const gm = new THREE.MeshBasicMaterial({ color: 0x1F4FA3, transparent: true, opacity: 0.3, depthWrite: false });
    this.ghost = new THREE.Group(); this.ghost.position.set(0, 0, 0.35);
    const cap = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.18, 6, 12), gm); cap.position.z = -0.09; cap.rotation.x = Math.PI / 2;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.033, 16, 12), gm); tip.position.z = -0.18;
    this.ghost.add(cap, tip); this.add(this.ghost);
    ['motor\nτ = gear·ctrl', 'position\nτ = kp·(ctrl − q) − kv·qvel', 'velocity\nτ = kv·(ctrl − qvel)'].forEach((t, i) => this.label(t, V(-0.25 + i * 0.25, 0.02, 0.62), { height: 0.06 }));
    this.sim.preStep = s => { const t = s.d.time; s.d.ctrl[0] = 0.25; s.d.ctrl[1] = 1.2 * Math.sin(0.9 * t); s.d.ctrl[2] = 3.0; };
  }
  frame(dt) { super.frame(dt); this.ghost.rotation.y = this.sim.d.ctrl[1]; }
  live() {
    const d = this.sim.d;
    return { lines: ['           ctrl      Kraft      qvel', ...['motor   ', 'position', 'velocity'].map((n, i) => `${n}  ${fmt(d.ctrl[i], 2)}    ${fmt(d.actuator_force[i], 3)}    ${fmt(d.qvel[i], 2)}`), 'Kraft in Nm (d.actuator_force)'] };
  }
}

// --- 11: Sensoren -------------------------------------------------------------------
class Sensors extends SimScene {
  async setup() {
    await this.load(`<mujoco><option timestep="0.002"/><worldbody>${FLOOR}
      <geom type="cylinder" fromto="0 .1 0 0 .1 .5" size=".014" rgba="${C.d}" contype="0" conaffinity="0"/>
      <geom type="cylinder" fromto="0 .1 .48 0 0 .48" size=".01" rgba="${C.d}" contype="0" conaffinity="0"/>
      <body pos="0 0 .48"><joint name="pendel" type="hinge" axis="0 1 0" damping=".002"/>
        <geom type="capsule" fromto="0 0 0 0 0 -.3" size=".01" rgba="${C.w}"/>
        <body pos="0 0 -.3"><geom type="box" size=".03 .03 .02" rgba="${C.b}"/><site name="imu" pos="0 0 0"/></body>
      </body></worldbody>
      <sensor><jointpos name="winkel" joint="pendel"/><accelerometer name="acc" site="imu"/><gyro name="gyro" site="imu"/></sensor></mujoco>`);
    this.kick(); this.next = 16; this.hist = [];
    this.label('site "imu"\naccelerometer + gyro', V(0.18, 0, 0.3), { height: 0.06 });
  }
  kick() { this.sim.reset(); this.sim.d.qpos[0] = 1.1; this.sim.mj.mj_forward(this.sim.m, this.sim.d); }
  frame(dt) {
    super.frame(dt); if (this.t > this.next) { this.next = this.t + 16; this.kick(); }
    const s = this.sim.d.sensordata; this.hist.push([s[1], s[2], s[3], s[5]]); if (this.hist.length > 360) this.hist.shift();
  }
  live() {
    const s = this.sim.d.sensordata;
    return { lines: [`winkel = ${fmt(s[0], 2)} rad   acc = (${fmt(s[1], 1)}, ${fmt(s[2], 1)}, ${fmt(s[3], 1)}) m/s²   gyro_y = ${fmt(s[5], 2)} rad/s`],
      chart: { series: [{ name: 'acc x', col: '#D7262E', i: 0 }, { name: 'acc z', col: '#1F4FA3', i: 2 }, { name: 'gyro y', col: '#E0A800', i: 3 }], data: this.hist, range: [-20, 30] } };
  }
}

// --- 12: Pipeline (prozedural + kleine Sim) -------------------------------------------
class Pipeline extends SimScene {
  async setup() {
    await this.load(`<mujoco><option timestep="0.002"/><worldbody>${FLOOR}
      <body pos="0 -.05 .5"><freejoint/><geom type="sphere" size=".045" rgba="${C.o}" solref="0.01 0.2"/></body>
      <body pos=".12 -.1 .7"><freejoint/><geom type="box" size=".035 .035 .035" rgba="${C.b}"/></body></worldbody></mujoco>`);
    const stages = ['1 Kinematik', '2 Massenmatrix M', '3 Kollision', '4 Kräfte & Bias', '5 Constraint-Solver', '6 qacc', '7 Integration'];
    this.tiles = stages.map((s, i) => {
      const a = (-0.95 + i * (1.9 / 6));
      const grp = new THREE.Group(); grp.position.set(Math.sin(a) * 0.48, 0.38 + 0.02 * Math.cos(i), 0.05 + (1 - Math.cos(a)) * 0.2);
      // world-ish: place in dio (y-up) instead of sim root
      const sp = this.ctx.label(s, { height: 0.05, edge: '#141414' }); grp.add(sp);
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.018, 16, 12), new THREE.MeshBasicMaterial({ color: 0x141414 }));
      glow.position.y = -0.06; grp.add(glow);
      const a2 = -1.15 + i * (2.3 / 6); grp.position.set(Math.sin(a2) * 0.62, 0.42 + 0.13 * (i % 2), -Math.cos(a2) * 0.42 + 0.02);
      this.add(grp, this.ctx.dio); return { grp, sp, glow };
    });
    const pts = this.tiles.map(t => t.grp.position.clone().add(V(0, -0.06, 0)));
    this.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x141414 })), this.ctx.dio);
    this.cur = -1; this.next = 7;
  }
  frame(dt) {
    super.frame(dt);
    const k = Math.floor(this.t / 0.8) % 8;
    if (k !== this.cur) {
      this.cur = k;
      this.tiles.forEach((t, i) => { const on = i === k; t.glow.material.color.set(on ? 0xD7262E : 0x141414); t.grp.scale.setScalar(on ? 1.25 : 1); });
    }
    if (this.t > this.next) { this.next = this.t + 7; this.sim.reset(); }
  }
}

// --- 13: Domino ----------------------------------------------------------------------
class Domino extends SimScene {
  async setup() {
    const N = 24, pts = [];
    for (let i = 0; i < N; i++) { const s = i / (N - 1); pts.push([-0.32 + 0.64 * s, 0.12 * Math.sin(s * Math.PI * 1.6)]); }
    let doms = '';
    this.yaw0 = 0;
    for (let i = 0; i < N; i++) {
      const a = pts[Math.min(i + 1, N - 1)], b = pts[Math.max(i - 1, 0)], yaw = Math.atan2(a[1] - b[1], a[0] - b[0]);
      if (!i) this.yaw0 = yaw;
      doms += `<body pos="${pts[i][0].toFixed(4)} ${pts[i][1].toFixed(4)} .055" euler="0 0 ${yaw.toFixed(4)}"><freejoint/><geom type="box" size=".007 .028 .055" rgba="${PAL[Math.floor(i / 4) % 6]}" friction=".5"/></body>`;
    }
    await this.load(`<mujoco><compiler angle="radian"/><option timestep="0.002"/><worldbody>${FLOOR}${doms}</worldbody></mujoco>`);
    this.next = 1.0; this.pushed = false;
  }
  frame(dt) {
    super.frame(dt);
    if (this.t > this.next) {
      if (!this.pushed) { this.sim.d.qvel[0] = 0.6 * Math.cos(this.yaw0); this.sim.d.qvel[1] = 0.6 * Math.sin(this.yaw0); this.pushed = true; this.next = this.t + 8; }
      else { this.sim.reset(); this.pushed = false; this.next = this.t + 1.2; }
    }
  }
}

// --- 14: Ökosystem (prozedural) ---------------------------------------------------------
class Eco extends SimScene {
  async setup() {
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 2), new THREE.MeshStandardMaterial({ color: 0xD7262E, emissive: 0x6a0a0e, emissiveIntensity: 0.4, roughness: 0.35, flatShading: true }));
    core.position.y = 0.4; this.core = this.add(core, this.ctx.dio);
    this.add(this.ctx.label('MuJoCo (C)', { height: 0.07 }), this.ctx.dio).position.set(0, 0.56, 0);
    const items = ['Python-Bindings', 'MJX · JAX', 'MuJoCo Warp · GPU', 'Playground · RL', 'Menagerie · Modelle', 'mjlab', 'dm_control', 'Gymnasium', 'WASM / JS', 'LeRobot gym_hil', 'Isaac Lab (Newton)', 'Unity · C#'];
    this.orbit = new THREE.Group(); this.orbit.position.y = 0.4; this.add(this.orbit, this.ctx.dio);
    items.forEach((t, i) => {
      const a = i / items.length * Math.PI * 2, r = 0.5 + 0.07 * (i % 2), y = 0.16 * Math.sin(i * 1.7);
      const sp = this.ctx.label(t, { height: 0.06, edge: ['#D7262E', '#1F4FA3', '#F2B705'][i % 3] }); sp.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      this.orbit.add(sp);
      const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), sp.position.clone().multiplyScalar(0.9)]), new THREE.LineBasicMaterial({ color: 0x141414, transparent: true, opacity: 0.35 }));
      this.orbit.add(ln);
    });
  }
  frame(dt) { this.t += dt; this.orbit.rotation.y += dt * 0.12; this.core.rotation.y -= dt * 0.4; this.core.rotation.x += dt * 0.2; }
}

// --- 15/18: SO-101 --------------------------------------------------------------------
const ARM = ['shoulder_pan', 'shoulder_lift', 'elbow_flex', 'wrist_flex'];
const ALL = ['shoulder_pan', 'shoulder_lift', 'elbow_flex', 'wrist_flex', 'wrist_roll', 'gripper'];
const OPEN = 1.0, CLOSE = -0.12;
class So101 extends SimScene {
  constructor(ctx, idle) { super(ctx); this.idle = idle; }
  async setup() {
    const files = await this.ctx.so101Files();
    this.yaw = new THREE.Group(); this.yaw.rotation.y = Math.PI / 2; this.yaw.position.set(0, 0, 0.33); this.ctx.dio.add(this.yaw); this.extras.push(this.yaw);
    await this.load(files, 'scene_vr.xml', { cacheKey: 'so101', parent: this.yaw });
    const { mj, m, d } = this.sim;
    this.act = ALL.map(n => this.sim.id('ACTUATOR', n));
    this.jq = ALL.map(n => m.jnt_qposadr[this.sim.id('JOINT', n)]);
    this.ik = new SiteIK(mj, m, d, 'gripperframe', ARM, ARM);
    this.box = this.sim.id('BODY', 'box'); this.tray = [0.2, -0.14];
    this.q = ARM.map(() => 0); this.roll = 0; this.grip = OPEN;
    this.target = new THREE.Vector3(0.2, 0, 0.2);
    this.mode = this.idle ? 'idle' : 'demo'; this.seqT = 0; this.success = 0;
    this.marker = this.add(siteMarker(0.012, 0x1F4FA3)); this.marker.visible = false;
    if (!this.idle) { this.label('SO-101 · Menagerie', V(-0.05, 0.12, 0.42), { height: 0.04 }); this.label('Ablage', V(0.2, -0.14, 0.07), { height: 0.03, edge: '#1F4FA3' }); this.label('Würfel', V(0.22, 0.1, 0.1), { height: 0.03 }); }
    this.sim.preStep = s => {
      for (let k = 0; k < 4; k++) s.d.ctrl[this.act[k]] = this.q[k];
      s.d.ctrl[this.act[4]] = this.roll; s.d.ctrl[this.act[5]] = this.grip;
    };
    this.buildDemo();
  }
  buildDemo() {
    const bx = 0.22, by = 0.1, [px, py] = this.tray, Z = 0.02;
    this.way = [
      { p: [0.2, 0, 0.2], g: OPEN, t: 1.2 }, { p: [bx, by, 0.12], g: OPEN, t: 1.4 }, { p: [bx, by, Z], g: OPEN, t: 1.1 },
      { p: [bx, by, Z], g: CLOSE, t: 0.9 }, { p: [bx, by, 0.15], g: CLOSE, t: 1.1 }, { p: [px, py, 0.15], g: CLOSE, t: 1.4 },
      { p: [px, py, Z + 0.012], g: CLOSE, t: 1.1 }, { p: [px, py, Z + 0.012], g: OPEN, t: 0.7 }, { p: [px, py, 0.15], g: OPEN, t: 0.9 },
      { p: [0.2, 0, 0.2], g: OPEN, t: 1.2 }, { p: [0.2, 0, 0.2], g: OPEN, t: 1.0 },
    ];
    this.wayT = this.way.reduce((a, w) => a + w.t, 0);
  }
  get controls() { return this.idle ? [] : [{ id: 'demo', label: 'Demo', active: this.mode === 'demo' }, { id: 'teleop', label: 'Selbst steuern', active: this.mode === 'teleop' }, { id: 'reset', label: 'Würfel zurück' }]; }
  onControl(id) {
    if (id === 'demo') { this.resetBox(); this.mode = 'demo'; this.seqT = 0; }
    if (id === 'teleop') { this.mode = 'teleop'; this.grip = OPEN; this.target.set(0.2, 0, 0.18); }
    if (id === 'reset') this.resetBox();
  }
  resetBox() { const { m, d, mj } = this.sim; const j = m.body_jntadr[this.box], q = m.jnt_qposadr[j], v = m.jnt_dofadr[j]; d.qpos.set(m.qpos0.subarray(q, q + 7), q); for (let k = 0; k < 6; k++) d.qvel[v + k] = 0; mj.mj_forward(m, d); }
  boxPos() { const d = this.sim.d, b = 3 * this.box; return [d.xpos[b], d.xpos[b + 1], d.xpos[b + 2]]; }
  frame(dt) {
    this.t += dt;
    if (this.mode === 'demo') {
      this.seqT += dt; if (this.seqT > this.wayT) { this.seqT = 0; this.resetBox(); }
      let acc = 0, prev = this.way[this.way.length - 1];
      for (const w of this.way) {
        if (this.seqT <= acc + w.t) { const s = Math.min(1, (this.seqT - acc) / (w.t * 0.75)), e = s * s * (3 - 2 * s); this.target.set(...prev.p.map((v, k) => v + (w.p[k] - v) * e)); this.grip = prev.g + (w.g - prev.g) * e; break; }
        acc += w.t; prev = w;
      }
      this.solve(); this.roll = 0;
    } else if (this.mode === 'teleop') {
      const tp = this.ctx.teleopTarget?.(this);   // world-space target from controller
      if (tp) { const loc = this.sim.root.worldToLocal(tp.pos.clone()); loc.z = Math.max(0.012, loc.z); this.target.copy(loc); this.grip = OPEN + (CLOSE - OPEN) * tp.trigger; this.roll = tp.roll; }
      this.solve(); this.marker.visible = !!tp; this.marker.position.copy(this.target);
    } else if (this.mode === 'idle') {
      const t = this.t; this.q = [0.6 * Math.sin(0.3 * t), -0.4 + 0.3 * Math.sin(0.4 * t), 0.6 + 0.4 * Math.sin(0.5 * t), 0.7 + 0.3 * Math.sin(0.6 * t)];
      this.roll = 0.8 * Math.sin(0.25 * t); this.grip = 0.5 + 0.5 * Math.sin(0.8 * t);
    }
    this.sim.step(dt);
    if (this.mode !== 'idle') { const b = this.boxPos(); const ok = Math.hypot(b[0] - this.tray[0], b[1] - this.tray[1]) < 0.045 && b[2] < 0.06; if (ok && !this.wasOk) this.success++; this.wasOk = ok; }
  }
  solve() {
    const d = this.sim.d; const qs = ARM.map((n, k) => d.qpos[this.jq[k]]);
    this.q = this.ik.solve(this.q.some(x => x) ? this.q : qs, [this.target.x, this.target.y, this.target.z], 0, 1, [0, 0, -1], 0.35, 4);
  }
  live() {
    const d = this.sim.d, deg = r => (r * 180 / Math.PI).toFixed(0).padStart(5);
    const b = this.boxPos(), s = d.site_xpos.subarray(3 * this.ik.sid, 3 * this.ik.sid + 3);
    return { lines: [
      `pan ${deg(d.qpos[this.jq[0]])}°  lift ${deg(d.qpos[this.jq[1]])}°  elbow ${deg(d.qpos[this.jq[2]])}°`,
      `wrist ${deg(d.qpos[this.jq[3]])}°  roll ${deg(d.qpos[this.jq[4]])}°  gripper ${deg(d.qpos[this.jq[5]])}°`,
      `Greifer (${[0, 1, 2].map(i => fmt(s[i], 2)).join(',')})  Würfel (${b.map(x => fmt(x, 2)).join(',')})`,
      this.idle ? 'Modus: Leerlauf' : this.mode === 'teleop' ? `Selbst steuern · Grip + Trigger · Treffer: ${this.success}` : `Demo (IK) · abgelegt: ${this.success}×`,
    ] };
  }
}

// --- 16: Sandbox -----------------------------------------------------------------------------
class Sandbox extends SimScene {
  async setup() {
    let b = ''; let i = 0; const s = 0.028;
    for (let row = 0; row < 4; row++) for (let k = 0; k < 4 - row; k++) b += `<body name="p${i++}" pos="${0.12 + (k - (3 - row) / 2) * 2.05 * s} .12 ${s + row * 2 * s + 0.001}"><freejoint/><geom type="box" size="${s} ${s} ${s}" rgba="${PAL[row]}"/></body>`;
    const misc = [['sphere" size=".04', -0.2, -0.1], ['sphere" size=".03', -0.1, -0.18], ['capsule" size=".02 .05', -0.25, 0.12], ['cylinder" size=".04 .03', 0.0, -0.05], ['ellipsoid" size=".06 .035 .03', 0.2, -0.18], ['box" size=".08 .02 .02', -0.05, 0.22], ['sphere" size=".05', 0.28, 0.05]];
    misc.forEach(([g, x, y], k) => { b += `<body name="m${k}" pos="${x} ${y} .08"><freejoint/><geom type="${g}" rgba="${PAL[(k + 2) % 6]}"/></body>`; });
    await this.load(`<mujoco><option timestep="0.002"/><worldbody>
      <geom name="tisch" type="cylinder" pos="0 0 -.02" size=".62 .02" rgba="1 1 1 0"/>
      <geom type="plane" pos="0 0 -.72" size="5 5 .1" rgba="0 0 0 0"/>${b}</worldbody></mujoco>`);
    this.dots = this.add(contactDots(160)); this.showContacts = false; this.grav = 0;
    this.sim.grabbable = true;
  }
  get controls() {
    return [{ id: 'g0', label: 'Erde', active: this.grav === 0 }, { id: 'g1', label: 'Mond', active: this.grav === 1 }, { id: 'g2', label: 'Schwerelos', active: this.grav === 2 },
      { id: 'slow', label: 'Zeitlupe', active: this.sim.speed < 1 }, { id: 'con', label: 'Kontakte', active: this.showContacts }, { id: 'reset', label: 'Reset' }];
  }
  onControl(id) {
    const g = this.sim.m.opt.gravity;
    if (id[0] === 'g') { this.grav = +id[1]; g[2] = [-9.81, -1.62, 0][this.grav]; if (this.grav === 2) { /* sanft anschubsen */ const d = this.sim.d; for (let k = 0; k < this.sim.m.nv; k++) d.qvel[k] += (Math.random() - 0.5) * 0.05; } }
    if (id === 'slow') this.sim.speed = this.sim.speed < 1 ? 1 : 0.25;
    if (id === 'con') this.showContacts = !this.showContacts;
    if (id === 'reset') { this.sim.reset(); }
  }
  frame(dt) { super.frame(dt); if (this.showContacts) updateContacts(this.sim, this.dots); else this.dots.count = 0; }
  live() {
    const d = this.sim.d;
    return { lines: [`gravity = (0, 0, ${this.sim.m.opt.gravity[2].toFixed(2)}) m/s²`, `Zeitfaktor ${this.sim.speed}×    d.ncon = ${d.ncon}`, `gegriffen: ${this.sim.grabs.size ? [...this.sim.grabs.values()].map(g => this.ctx.mj.mj_id2name(this.sim.m, this.ctx.mj.mjtObj.mjOBJ_BODY.value, g.body)).join(', ') : '–'}`, 'Grip in der Nähe oder Strahl + Trigger'] };
  }
  dispose() { this.sim.m.opt.gravity[2] = -9.81; super.dispose(); }
}

export const SCENES = {
  falling: c => new Falling(c), chain: c => new Chain(c), hallo: c => new Hallo(c), arm: c => new Arm(c), joints: c => new Joints(c),
  double: c => new Double(c), bin: c => new Bin(c), contact: c => new Contact(c), actuators: c => new Actuators(c), sensors: c => new Sensors(c),
  pipeline: c => new Pipeline(c), domino: c => new Domino(c), eco: c => new Eco(c), so101: c => new So101(c, false), so101idle: c => new So101(c, true), sandbox: c => new Sandbox(c),
};
