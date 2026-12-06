import * as THREE from 'three';

const GEOM = { PLANE: 0, HFIELD: 1, SPHERE: 2, CAPSULE: 3, ELLIPSOID: 4, CYLINDER: 5, BOX: 6, MESH: 7 };
let planeTex = null;
function gridTexture() {
  if (planeTex) return planeTex;
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const c = cv.getContext('2d');
  c.fillStyle = '#efebe2'; c.fillRect(0, 0, 512, 512);
  c.strokeStyle = 'rgba(20,20,20,0.13)'; c.lineWidth = 2;
  for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 512); c.moveTo(0, i * 64); c.lineTo(512, i * 64); c.stroke(); }
  planeTex = new THREE.CanvasTexture(cv); planeTex.colorSpace = THREE.SRGBColorSpace;
  planeTex.wrapS = planeTex.wrapT = THREE.RepeatWrapping; planeTex.anisotropy = 8;
  return planeTex;
}

// Wraps one MuJoCo model + data and mirrors its geoms as Three.js meshes.
export class MjScene {
  constructor(mj, model, opt = {}) {
    this.mj = mj; this.m = model; this.d = new mj.MjData(model);
    this.opt = opt;
    this.root = new THREE.Group();           // model frame (z-up) inside a y-up world
    this.root.rotation.x = -Math.PI / 2;
    this.root.scale.setScalar(opt.scale || 1);
    this.meshes = []; this.speed = 1; this.acc = 0; this.paused = false;
    this.preStep = null; this.grabs = new Map();
    this.build();
    mj.mj_forward(this.m, this.d);
    this.sync();
  }
  build() {
    const { m } = this; const maxGroup = this.opt.maxGroup ?? 2;
    const sz = m.geom_size, rgba = m.geom_rgba, types = m.geom_type;
    const meshCache = new Map();
    for (let g = 0; g < m.ngeom; g++) {
      if (m.geom_group[g] > maxGroup) continue;
      const t = types[g]; const s = [sz[3 * g], sz[3 * g + 1], sz[3 * g + 2]];
      let col = [rgba[4 * g], rgba[4 * g + 1], rgba[4 * g + 2], rgba[4 * g + 3]];
      const mat = m.geom_matid[g];
      if (mat >= 0) col = Array.from(m.mat_rgba.subarray(4 * mat, 4 * mat + 4));
      if (col[3] === 0) continue;
      let geo;
      if (t === GEOM.PLANE) {
        const w = 1.2, h = 1.2;
        geo = new THREE.CircleGeometry(0.6, 72);
        const uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w / 0.25, uv.getY(k) * h / 0.25);
        const tex = gridTexture();
        const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
        mesh.receiveShadow = true; this.addMesh(mesh, g); continue;
      }
      if (t === GEOM.SPHERE) geo = new THREE.SphereGeometry(s[0], 28, 18);
      else if (t === GEOM.CAPSULE) { geo = new THREE.CapsuleGeometry(s[0], 2 * s[1], 8, 20); geo.rotateX(Math.PI / 2); }
      else if (t === GEOM.CYLINDER) { geo = new THREE.CylinderGeometry(s[0], s[0], 2 * s[1], 28); geo.rotateX(Math.PI / 2); }
      else if (t === GEOM.ELLIPSOID) { geo = new THREE.SphereGeometry(1, 28, 18); geo.scale(s[0], s[1], s[2]); }
      else if (t === GEOM.BOX) geo = new THREE.BoxGeometry(2 * s[0], 2 * s[1], 2 * s[2]);
      else if (t === GEOM.MESH) {
        const id = m.geom_dataid[g];
        if (!meshCache.has(id)) meshCache.set(id, this.meshGeometry(id));
        geo = meshCache.get(id);
      } else continue;
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(col[0], col[1], col[2]).convertSRGBToLinear(),
        roughness: t === GEOM.MESH ? 0.55 : 0.45, metalness: 0.05,
        transparent: col[3] < 1, opacity: col[3], depthWrite: col[3] >= 1,
      });
      const mesh = new THREE.Mesh(geo, material);
      mesh.castShadow = col[3] >= 1; mesh.receiveShadow = true;
      this.addMesh(mesh, g);
    }
  }
  meshGeometry(id) {
    const { m } = this;
    const va = m.mesh_vertadr[id], vn = m.mesh_vertnum[id], fa = m.mesh_faceadr[id], fn = m.mesh_facenum[id];
    const V = m.mesh_vert, F = m.mesh_face;
    const pos = new Float32Array(fn * 9);
    for (let f = 0; f < fn; f++) for (let k = 0; k < 3; k++) {
      const vi = F[3 * (fa + f) + k] + va;
      pos[9 * f + 3 * k] = V[3 * vi]; pos[9 * f + 3 * k + 1] = V[3 * vi + 1]; pos[9 * f + 3 * k + 2] = V[3 * vi + 2];
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.computeVertexNormals(); return geo;
  }
  addMesh(mesh, g) {
    mesh.matrixAutoUpdate = false; mesh.userData.geom = g; mesh.userData.body = this.m.geom_bodyid[g];
    this.root.add(mesh); this.meshes.push(mesh);
  }
  sync() {
    const xp = this.d.geom_xpos, xm = this.d.geom_xmat;
    for (const mesh of this.meshes) {
      const g = mesh.userData.geom, p = 3 * g, r = 9 * g;
      mesh.matrix.set(xm[r], xm[r + 1], xm[r + 2], xp[p], xm[r + 3], xm[r + 4], xm[r + 5], xp[p + 1], xm[r + 6], xm[r + 7], xm[r + 8], xp[p + 2], 0, 0, 0, 1);
      mesh.matrixWorldNeedsUpdate = true;
    }
  }
  // advance real time dt (seconds)
  step(dt) {
    if (this.paused) return;
    const ts = this.m.opt.timestep;
    this.acc += Math.min(dt, 0.05) * this.speed;
    let n = 0;
    while (this.acc >= ts && n < 60) {
      if (this.preStep) this.preStep(this);
      this.applyGrabs();
      this.mj.mj_step(this.m, this.d);
      this.acc -= ts; n++;
    }
    if (n >= 60) this.acc = 0;
    this.sync();
  }
  reset(key = -1) {
    if (key >= 0) this.mj.mj_resetDataKeyframe(this.m, this.d, key); else this.mj.mj_resetData(this.m, this.d);
    this.mj.mj_forward(this.m, this.d); this.sync();
  }
  // ---- grabbing: spring-damper pull on a free body via xfrc_applied ----
  grab(key, body, targetLocal, offsetLocal) { this.grabs.set(key, { body, target: targetLocal.clone(), offset: offsetLocal.clone() }); }
  moveGrab(key, targetLocal) { const g = this.grabs.get(key); if (g) g.target.copy(targetLocal); }
  release(key) {
    const g = this.grabs.get(key); if (!g) return;
    this.d.xfrc_applied.fill(0, 6 * g.body, 6 * g.body + 6); this.grabs.delete(key);
  }
  applyGrabs() {
    if (!this.grabs.size) return;
    const { m, d } = this; const gz = m.opt.gravity;
    for (const g of this.grabs.values()) {
      const b = g.body, mass = m.body_subtreemass ? m.body_subtreemass[b] : m.body_mass[b];
      const j = m.body_jntadr[b]; if (j < 0) continue;
      const dof = m.jnt_dofadr[j];
      const kp = 350, kd = 2 * Math.sqrt(kp) * 0.9;
      const f = 6 * b, c = 3 * b;
      for (let k = 0; k < 3; k++) {
        const err = g.target.getComponent(k) - g.offset.getComponent(k) - d.xipos[c + k];
        d.xfrc_applied[f + k] = mass * (kp * err - kd * d.qvel[dof + k] - gz[k]);
      }
      // angular damping (local omega -> world)
      const R = d.xmat, r = 9 * b, w = [d.qvel[dof + 3], d.qvel[dof + 4], d.qvel[dof + 5]];
      const kr = 0.02 * mass;
      for (let k = 0; k < 3; k++) d.xfrc_applied[f + 3 + k] = -kr * (R[r + 3 * k] * w[0] + R[r + 3 * k + 1] * w[1] + R[r + 3 * k + 2] * w[2]);
    }
  }
  bodyIsFree(b) { const j = this.m.body_jntadr[b]; return j >= 0 && this.m.jnt_type[j] === 0; }
  id(type, name) { return this.mj.mj_name2id(this.m, this.mj.mjtObj['mjOBJ_' + type].value, name); }
  dispose() {
    for (const mesh of this.meshes) { mesh.material.map?.dispose?.(); mesh.material.dispose(); }
    const geos = new Set(this.meshes.map(x => x.geometry)); geos.forEach(g => g.dispose());
    this.root.removeFromParent();
    try { this.d.delete(); } catch (e) { }
    if (!this.opt.keepModel) try { this.m.delete(); } catch (e) { }
  }
}

export function loadModel(mj, xmlOrFiles, main) {
  if (typeof xmlOrFiles === 'string') return mj.MjModel.from_xml_string(xmlOrFiles);
  const vfs = new mj.MjVFS();
  for (const [name, buf] of Object.entries(xmlOrFiles)) vfs.addBuffer(name, buf);
  const m = mj.MjModel.from_xml_path(main, vfs);
  vfs.delete?.();
  return m;
}
