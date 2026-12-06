// Damped-least-squares IK for a MuJoCo site (position + one axis direction).
export class SiteIK {
  constructor(mj, m, d, siteName, jointNames, actNames) {
    this.mj = mj; this.m = m; this.d = d;
    this.sid = mj.mj_name2id(m, mj.mjtObj.mjOBJ_SITE.value, siteName);
    this.jq = jointNames.map(n => m.jnt_qposadr[mj.mj_name2id(m, mj.mjtObj.mjOBJ_JOINT.value, n)]);
    this.jv = jointNames.map(n => m.jnt_dofadr[mj.mj_name2id(m, mj.mjtObj.mjOBJ_JOINT.value, n)]);
    this.act = actNames.map(n => mj.mj_name2id(m, mj.mjtObj.mjOBJ_ACTUATOR.value, n));
    this.jp = new mj.DoubleBuffer(3 * m.nv);
    this.jr = new mj.DoubleBuffer(3 * m.nv);
    this.q = jointNames.map((_, i) => 0);
  }
  // Solve on a scratch copy of the arm configuration: returns joint targets.
  // target: [x,y,z] world; axisLocal: site-local axis index (0,1,2) & sign; axisWorld: desired dir
  solve(qStart, target, axisIdx, axisSign, axisWorld, wOri = 0.3, iters = 30, lambda = 0.05) {
    const { mj, m, d } = this;
    const n = this.jq.length;
    const q = qStart.slice();
    const saved = Float64Array.from(d.qpos);
    for (let it = 0; it < iters; it++) {
      for (let i = 0; i < n; i++) d.qpos[this.jq[i]] = q[i];
      mj.mj_kinematics(m, d); mj.mj_comPos(m, d);
      const p = d.site_xpos.subarray(this.sid * 3, this.sid * 3 + 3);
      const R = d.site_xmat.subarray(this.sid * 9, this.sid * 9 + 9);
      const ax = [R[axisIdx] * axisSign, R[3 + axisIdx] * axisSign, R[6 + axisIdx] * axisSign];
      const ep = [target[0] - p[0], target[1] - p[1], target[2] - p[2]];
      // orientation error: rotate ax toward axisWorld -> cross(ax, axisWorld)
      const eo = axisWorld ? [ax[1] * axisWorld[2] - ax[2] * axisWorld[1], ax[2] * axisWorld[0] - ax[0] * axisWorld[2], ax[0] * axisWorld[1] - ax[1] * axisWorld[0]] : [0, 0, 0];
      mj.mj_jacSite(m, d, this.jp, this.jr, this.sid);
      const Jp = this.jp.GetView(), Jr = this.jr.GetView();
      // rows: 3 pos + 3 ori(weighted)
      const rows = axisWorld ? 6 : 3;
      const J = []; const e = [];
      for (let r = 0; r < 3; r++) { J.push(this.jv.map(c => Jp[r * m.nv + c])); e.push(ep[r]); }
      if (axisWorld) for (let r = 0; r < 3; r++) { J.push(this.jv.map(c => Jr[r * m.nv + c] * wOri)); e.push(eo[r] * wOri); }
      // dq = J^T (J J^T + l^2 I)^-1 e
      const A = []; for (let i = 0; i < rows; i++) { A.push([]); for (let j = 0; j < rows; j++) { let s = 0; for (let k = 0; k < n; k++) s += J[i][k] * J[j][k]; A[i].push(s + (i === j ? lambda * lambda : 0)); } }
      const y = solveLin(A, e);
      let maxd = 0;
      for (let k = 0; k < n; k++) { let s = 0; for (let i = 0; i < rows; i++) s += J[i][k] * y[i]; q[k] += s; maxd = Math.max(maxd, Math.abs(s)); }
      for (let k = 0; k < n; k++) { const j = m.jnt_qposadr.indexOf(this.jq[k]); const lo = m.jnt_range[2 * j], hi = m.jnt_range[2 * j + 1]; if (m.jnt_limited ? m.jnt_limited[j] : true) q[k] = Math.min(hi, Math.max(lo, q[k])); }
      if (maxd < 1e-5) break;
    }
    d.qpos.set(saved); mj.mj_kinematics(m, d);
    return q;
  }
}
function solveLin(A, b) {
  const n = b.length; const M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    const v = M[c][c] || 1e-12;
    for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / v; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  return M.map((r, i) => r[n] / (r[i] || 1e-12));
}
