import load from '@mujoco/mujoco';
import fs from 'fs';
import { SiteIK } from '../src/ik.js';
const mj = await load();
const dir='/home/claude/site/models/so101/';
const vfs = new mj.MjVFS();
for (const f of ['scene_box.xml','so101.xml']) vfs.addBuffer(f, new Uint8Array(fs.readFileSync(dir+f)));
for (const f of fs.readdirSync(dir+'assets')) vfs.addBuffer('assets/'+f, new Uint8Array(fs.readFileSync(dir+'assets/'+f)));
let t=Date.now();
const m = mj.MjModel.from_xml_path('scene_box.xml', vfs); console.log('compile', Date.now()-t);
const d = new mj.MjData(m); mj.mj_forward(m,d);
const J=['shoulder_pan','shoulder_lift','elbow_flex','wrist_flex','wrist_roll'];
const ik = new SiteIK(mj,m,d,'gripperframe',J,J);
const R = d.site_xmat.subarray(ik.sid*9, ik.sid*9+9);
console.log('site pos', Array.from(d.site_xpos.subarray(ik.sid*3,ik.sid*3+3)).map(x=>x.toFixed(3)));
console.log('site axes (columns x,y,z):'); for (let c=0;c<3;c++) console.log(c, [R[c],R[3+c],R[6+c]].map(x=>x.toFixed(2)));
// wrist body pos
const wb = mj.mj_name2id(m, mj.mjtObj.mjOBJ_BODY.value, 'gripper'); console.log('bodies', m.nbody);
for (let b=0;b<m.nbody;b++) console.log(b, mj.mj_id2name(m, mj.mjtObj.mjOBJ_BODY.value, b), Array.from(d.xpos.subarray(b*3,b*3+3)).map(x=>x.toFixed(3)).join(','));
