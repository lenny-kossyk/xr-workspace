var gr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_r={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ef=0,Nh=1,Tf=2;var Hr=1,Af=2,Ls=3,vr=0,Mn=1,Fi=2,Vr=0,Fs=1,Uh=2,Oh=3,kh=4,Rf=5;var Wr=100,Cf=101,Pf=102,If=103,Df=104,Lf=200,Ff=201,Nf=202,Uf=203,Bh=204,zh=205,Of=206,kf=207,Bf=208,zf=209,Gf=210,Hf=211,Vf=212,Wf=213,$f=214,sl=0,ol=1,al=2,xs=3,ll=4,cl=5,hl=6,ul=7,Gh=0,qf=1,Xf=2,Ni=0,Hh=1,Vh=2,Wh=3,$o=4,$h=5,qh=6,Xh=7;var jh=300,$r=301,Ns=302,kl=303,Bl=304,bs=1e3,Ci=1001,dl=1002,xn=1003,jf=1004;var qo=1005;var In=1006,zl=1007;var mi=1008;var zn=1009,Yh=1010,Kh=1011,Us=1012,Gl=1013,gi=1014,ii=1015,_i=1016,Hl=1017,Vl=1018,qr=1020,Zh=35902,Jh=35899,Qh=1021,eu=1022,vi=1023,Yi=1026,Ji=1027,Wl=1028,$l=1029,yr=1030,ql=1031;var Xl=1033,Xo=33776,jo=33777,Yo=33778,Ko=33779,jl=35840,Yl=35841,Kl=35842,Zl=35843,Jl=36196,Ql=37492,ec=37496,tc=37488,nc=37489,Zo=37490,ic=37491,rc=37808,sc=37809,oc=37810,ac=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,_c=37821,vc=36492,yc=36494,xc=36495,bc=36283,Sc=36284,Jo=36285,Mc=36286;var po=2300,fl=2301,il=2302,Th=2303,Ah=2400,Rh=2401,Ch=2402;var Yf=3200;var wc=0,Kf=1,Qi="",Jt="srgb",mo="srgb-linear",go="linear",Dt="srgb";var rl=7680;var Zf=519,Jf=512,Qf=513,ep=514,tu=515,tp=516,np=517,nu=518,iu=519,ru=35044;var su="300 es",ti=2e3,Ss=2001;function Sv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ip(){let i=_o("canvas");return i.style.display="block",i}var Gd={},Ms=null;function vo(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function rp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=rp(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=rp(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ho(...i){let e=i.join(" ");e in Gd||(Gd[e]=!0,Ye(...i))}function sp(i,e,t){return new Promise(function(n,r){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var op={[sl]:sl,[al]:hl,[ll]:ll,[xs]:cl,[ol]:ol,[hl]:al,[ul]:ul,[cl]:xs},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let o=0,l=r.length;o<l;o++)r[o].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hd=1234567,uo=Math.PI/180,ws=180/Math.PI;function xr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function ou(i,e){return(i%e+e)%e}function wv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ev(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function Tv(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function Av(i,e=1){return e-Math.abs(ou(i,e*2)-e)}function Rv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Iv(i,e){return i+Math.random()*(e-i)}function Dv(i){return i*(.5-Math.random())}function Lv(i){i!==void 0&&(Hd=i);let e=Hd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fv(i){return i*uo}function Nv(i){return i*ws}function Uv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ov(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kv(i,e,t,n,r){let o=Math.cos,l=Math.sin,h=o(t/2),d=l(t/2),f=o((e+n)/2),m=l((e+n)/2),_=o((e-n)/2),g=l((e-n)/2),x=o((n-e)/2),w=l((n-e)/2);switch(r){case"XYX":i.set(h*m,d*_,d*g,h*f);break;case"YZY":i.set(d*g,h*m,d*_,h*f);break;case"ZXZ":i.set(d*_,d*g,h*m,h*f);break;case"XZX":i.set(h*m,d*w,d*x,h*f);break;case"YXY":i.set(d*x,h*m,d*w,h*f);break;case"ZYZ":i.set(d*w,d*x,h*m,h*f);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lu(i,e){if(e.constructor===Float32Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cu(i,e){if(e.constructor===Float32Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Qo={DEG2RAD:uo,RAD2DEG:ws,generateUUID:xr,clamp:ft,euclideanModulo:ou,mapLinear:wv,inverseLerp:Ev,lerp:fo,damp:Tv,pingpong:Av,smoothstep:Rv,smootherstep:Cv,randInt:Pv,randFloat:Iv,randFloatSpread:Dv,seededRandom:Lv,degToRad:Fv,radToDeg:Nv,isPowerOfTwo:Uv,ceilPowerOfTwo:Ov,floorPowerOfTwo:au,setQuaternionFromProperEuler:kv,normalize:cu,denormalize:lu},qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),o=this.x-e.x,l=this.y-e.y;return this.x=o*n-l*r+e.x,this.y=o*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,o,l,h){let d=n[r+0],f=n[r+1],m=n[r+2],_=n[r+3],g=o[l+0],x=o[l+1],w=o[l+2],D=o[l+3];if(_!==D||d!==g||f!==x||m!==w){let b=d*g+f*x+m*w+_*D;b<0&&(g=-g,x=-x,w=-w,D=-D,b=-b);let v=1-h;if(b<.9995){let C=Math.acos(b),N=Math.sin(C);v=Math.sin(v*C)/N,h=Math.sin(h*C)/N,d=d*v+g*h,f=f*v+x*h,m=m*v+w*h,_=_*v+D*h}else{d=d*v+g*h,f=f*v+x*h,m=m*v+w*h,_=_*v+D*h;let C=1/Math.sqrt(d*d+f*f+m*m+_*_);d*=C,f*=C,m*=C,_*=C}}e[t]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,r,o,l){let h=n[r],d=n[r+1],f=n[r+2],m=n[r+3],_=o[l],g=o[l+1],x=o[l+2],w=o[l+3];return e[t]=h*w+m*_+d*x-f*g,e[t+1]=d*w+m*g+f*_-h*x,e[t+2]=f*w+m*x+h*g-d*_,e[t+3]=m*w-h*_-d*g-f*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,o=e._z,l=e._order,h=Math.cos,d=Math.sin,f=h(n/2),m=h(r/2),_=h(o/2),g=d(n/2),x=d(r/2),w=d(o/2);switch(l){case"XYZ":this._x=g*m*_+f*x*w,this._y=f*x*_-g*m*w,this._z=f*m*w+g*x*_,this._w=f*m*_-g*x*w;break;case"YXZ":this._x=g*m*_+f*x*w,this._y=f*x*_-g*m*w,this._z=f*m*w-g*x*_,this._w=f*m*_+g*x*w;break;case"ZXY":this._x=g*m*_-f*x*w,this._y=f*x*_+g*m*w,this._z=f*m*w+g*x*_,this._w=f*m*_-g*x*w;break;case"ZYX":this._x=g*m*_-f*x*w,this._y=f*x*_+g*m*w,this._z=f*m*w-g*x*_,this._w=f*m*_+g*x*w;break;case"YZX":this._x=g*m*_+f*x*w,this._y=f*x*_+g*m*w,this._z=f*m*w-g*x*_,this._w=f*m*_-g*x*w;break;case"XZY":this._x=g*m*_-f*x*w,this._y=f*x*_-g*m*w,this._z=f*m*w+g*x*_,this._w=f*m*_+g*x*w;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],o=t[8],l=t[1],h=t[5],d=t[9],f=t[2],m=t[6],_=t[10],g=n+h+_;if(g>0){let x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(m-d)*x,this._y=(o-f)*x,this._z=(l-r)*x}else if(n>h&&n>_){let x=2*Math.sqrt(1+n-h-_);this._w=(m-d)/x,this._x=.25*x,this._y=(r+l)/x,this._z=(o+f)/x}else if(h>_){let x=2*Math.sqrt(1+h-n-_);this._w=(o-f)/x,this._x=(r+l)/x,this._y=.25*x,this._z=(d+m)/x}else{let x=2*Math.sqrt(1+_-n-h);this._w=(l-r)/x,this._x=(o+f)/x,this._y=(d+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,o=e._z,l=e._w,h=t._x,d=t._y,f=t._z,m=t._w;return this._x=n*m+l*h+r*f-o*d,this._y=r*m+l*d+o*h-n*f,this._z=o*m+l*f+n*d-r*h,this._w=l*m-n*h-r*d-o*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,o=e._z,l=e._w,h=this.dot(e);h<0&&(n=-n,r=-r,o=-o,l=-l,h=-h);let d=1-t;if(h<.9995){let f=Math.acos(h),m=Math.sin(f);d=Math.sin(d*f)/m,t=Math.sin(t*f)/m,this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+o*t,this._w=this._w*d+l*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+o*t,this._w=this._w*d+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*r,this.y=o[1]*t+o[4]*n+o[7]*r,this.z=o[2]*t+o[5]*n+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=e.elements,l=1/(o[3]*t+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*r+o[12])*l,this.y=(o[1]*t+o[5]*n+o[9]*r+o[13])*l,this.z=(o[2]*t+o[6]*n+o[10]*r+o[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,o=e.x,l=e.y,h=e.z,d=e.w,f=2*(l*r-h*n),m=2*(h*t-o*r),_=2*(o*n-l*t);return this.x=t+d*f+l*_-h*m,this.y=n+d*m+h*f-o*_,this.z=r+d*_+o*m-l*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r,this.y=o[1]*t+o[5]*n+o[9]*r,this.z=o[2]*t+o[6]*n+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,o=e.z,l=t.x,h=t.y,d=t.z;return this.x=r*d-o*h,this.y=o*l-n*d,this.z=n*h-r*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new H,Vd=new hn,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,o,l,h,d,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,l,h,d,f)}set(e,t,n,r,o,l,h,d,f){let m=this.elements;return m[0]=e,m[1]=r,m[2]=h,m[3]=t,m[4]=o,m[5]=d,m[6]=n,m[7]=l,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,l=n[0],h=n[3],d=n[6],f=n[1],m=n[4],_=n[7],g=n[2],x=n[5],w=n[8],D=r[0],b=r[3],v=r[6],C=r[1],N=r[4],I=r[7],k=r[2],F=r[5],S=r[8];return o[0]=l*D+h*C+d*k,o[3]=l*b+h*N+d*F,o[6]=l*v+h*I+d*S,o[1]=f*D+m*C+_*k,o[4]=f*b+m*N+_*F,o[7]=f*v+m*I+_*S,o[2]=g*D+x*C+w*k,o[5]=g*b+x*N+w*F,o[8]=g*v+x*I+w*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8];return t*l*m-t*h*f-n*o*m+n*h*d+r*o*f-r*l*d}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8],_=m*l-h*f,g=h*d-m*o,x=f*o-l*d,w=t*_+n*g+r*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/w;return e[0]=_*D,e[1]=(r*f-m*n)*D,e[2]=(h*n-r*l)*D,e[3]=g*D,e[4]=(m*t-r*d)*D,e[5]=(r*o-h*t)*D,e[6]=x*D,e[7]=(n*d-f*t)*D,e[8]=(l*t-n*o)*D,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,o,l,h){let d=Math.cos(o),f=Math.sin(o);return this.set(n*d,n*f,-n*(d*l+f*h)+l+e,-r*f,r*d,-r*(-f*l+d*h)+h+t,0,0,1),this}scale(e,t){return ho("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(e,t)),this}rotate(e){return ho("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-e)),this}translate(e,t){return ho("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sh=new it,Wd=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bv(){let i={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(r,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Dt&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Dt&&(r.r=ys(r.r),r.g=ys(r.g),r.b=ys(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qi?go:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mo]:{primaries:e,whitePoint:n,transfer:go,toXYZ:Wd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:Wd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var gt=Bv();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=_o("canvas")),ts.width=e.width,ts.height=e.height;let r=ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let l=0;l<o.length;l++)o[l]=ji(o[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zv=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let l=0,h=r.length;l<h;l++)r[l].isDataTexture?o.push(oh(r[l].image)):o.push(oh(r[l]))}else o=oh(r);n.url=o}return t||(e.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Gv=0,ah=new H,Dn=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,r=Ci,o=In,l=mi,h=vi,d=zn,f=i.DEFAULT_ANISOTROPY,m=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=xr(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=l,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=d,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bs:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bs:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=jh;Dn.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*o,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*o,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*o,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,o,d=e.elements,f=d[0],m=d[4],_=d[8],g=d[1],x=d[5],w=d[9],D=d[2],b=d[6],v=d[10];if(Math.abs(m-g)<.01&&Math.abs(_-D)<.01&&Math.abs(w-b)<.01){if(Math.abs(m+g)<.1&&Math.abs(_+D)<.1&&Math.abs(w+b)<.1&&Math.abs(f+x+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(f+1)/2,I=(x+1)/2,k=(v+1)/2,F=(m+g)/4,S=(_+D)/4,E=(w+b)/4;return N>I&&N>k?N<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(N),r=F/n,o=S/n):I>k?I<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(I),n=F/r,o=E/r):k<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(k),n=S/o,r=E/o),this.set(n,r,o,t),this}let C=Math.sqrt((b-w)*(b-w)+(_-D)*(_-D)+(g-m)*(g-m));return Math.abs(C)<.001&&(C=1),this.x=(b-w)/C,this.y=(_-D)/C,this.z=(g-m)/C,this.w=Math.acos((f+x+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=new Dn({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yo=class extends Dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends Dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,o,l,h,d,f,m,_,g,x,w,D,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,l,h,d,f,m,_,g,x,w,D,b)}set(e,t,n,r,o,l,h,d,f,m,_,g,x,w,D,b){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=r,v[1]=o,v[5]=l,v[9]=h,v[13]=d,v[2]=f,v[6]=m,v[10]=_,v[14]=g,v[3]=x,v[7]=w,v[11]=D,v[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ns.setFromMatrixColumn(e,0).length(),o=1/ns.setFromMatrixColumn(e,1).length(),l=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,o=e.z,l=Math.cos(n),h=Math.sin(n),d=Math.cos(r),f=Math.sin(r),m=Math.cos(o),_=Math.sin(o);if(e.order==="XYZ"){let g=l*m,x=l*_,w=h*m,D=h*_;t[0]=d*m,t[4]=-d*_,t[8]=f,t[1]=x+w*f,t[5]=g-D*f,t[9]=-h*d,t[2]=D-g*f,t[6]=w+x*f,t[10]=l*d}else if(e.order==="YXZ"){let g=d*m,x=d*_,w=f*m,D=f*_;t[0]=g+D*h,t[4]=w*h-x,t[8]=l*f,t[1]=l*_,t[5]=l*m,t[9]=-h,t[2]=x*h-w,t[6]=D+g*h,t[10]=l*d}else if(e.order==="ZXY"){let g=d*m,x=d*_,w=f*m,D=f*_;t[0]=g-D*h,t[4]=-l*_,t[8]=w+x*h,t[1]=x+w*h,t[5]=l*m,t[9]=D-g*h,t[2]=-l*f,t[6]=h,t[10]=l*d}else if(e.order==="ZYX"){let g=l*m,x=l*_,w=h*m,D=h*_;t[0]=d*m,t[4]=w*f-x,t[8]=g*f+D,t[1]=d*_,t[5]=D*f+g,t[9]=x*f-w,t[2]=-f,t[6]=h*d,t[10]=l*d}else if(e.order==="YZX"){let g=l*d,x=l*f,w=h*d,D=h*f;t[0]=d*m,t[4]=D-g*_,t[8]=w*_+x,t[1]=_,t[5]=l*m,t[9]=-h*m,t[2]=-f*m,t[6]=x*_+w,t[10]=g-D*_}else if(e.order==="XZY"){let g=l*d,x=l*f,w=h*d,D=h*f;t[0]=d*m,t[4]=-_,t[8]=f*m,t[1]=g*_+D,t[5]=l*m,t[9]=x*_-w,t[2]=w*_-x,t[6]=h*m,t[10]=D*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hv,e,Vv)}lookAt(e,t,n){let r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),sr.crossVectors(n,Vn),sr.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),sr.crossVectors(n,Vn)),sr.normalize(),Ca.crossVectors(Vn,sr),r[0]=sr.x,r[4]=Ca.x,r[8]=Vn.x,r[1]=sr.y,r[5]=Ca.y,r[9]=Vn.y,r[2]=sr.z,r[6]=Ca.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,l=n[0],h=n[4],d=n[8],f=n[12],m=n[1],_=n[5],g=n[9],x=n[13],w=n[2],D=n[6],b=n[10],v=n[14],C=n[3],N=n[7],I=n[11],k=n[15],F=r[0],S=r[4],E=r[8],V=r[12],B=r[1],q=r[5],O=r[9],Z=r[13],z=r[2],ie=r[6],re=r[10],te=r[14],we=r[3],ae=r[7],me=r[11],ve=r[15];return o[0]=l*F+h*B+d*z+f*we,o[4]=l*S+h*q+d*ie+f*ae,o[8]=l*E+h*O+d*re+f*me,o[12]=l*V+h*Z+d*te+f*ve,o[1]=m*F+_*B+g*z+x*we,o[5]=m*S+_*q+g*ie+x*ae,o[9]=m*E+_*O+g*re+x*me,o[13]=m*V+_*Z+g*te+x*ve,o[2]=w*F+D*B+b*z+v*we,o[6]=w*S+D*q+b*ie+v*ae,o[10]=w*E+D*O+b*re+v*me,o[14]=w*V+D*Z+b*te+v*ve,o[3]=C*F+N*B+I*z+k*we,o[7]=C*S+N*q+I*ie+k*ae,o[11]=C*E+N*O+I*re+k*me,o[15]=C*V+N*Z+I*te+k*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],o=e[12],l=e[1],h=e[5],d=e[9],f=e[13],m=e[2],_=e[6],g=e[10],x=e[14],w=e[3],D=e[7],b=e[11],v=e[15],C=d*x-f*g,N=h*x-f*_,I=h*g-d*_,k=l*x-f*m,F=l*g-d*m,S=l*_-h*m;return t*(D*C-b*N+v*I)-n*(w*C-b*k+v*F)+r*(w*N-D*k+v*S)-o*(w*I-D*F+b*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],o=e[1],l=e[5],h=e[9],d=e[2],f=e[6],m=e[10];return t*(l*m-h*f)-n*(o*m-h*d)+r*(o*f-l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8],_=e[9],g=e[10],x=e[11],w=e[12],D=e[13],b=e[14],v=e[15],C=t*h-n*l,N=t*d-r*l,I=t*f-o*l,k=n*d-r*h,F=n*f-o*h,S=r*f-o*d,E=m*D-_*w,V=m*b-g*w,B=m*v-x*w,q=_*b-g*D,O=_*v-x*D,Z=g*v-x*b,z=C*Z-N*O+I*q+k*B-F*V+S*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/z;return e[0]=(h*Z-d*O+f*q)*ie,e[1]=(r*O-n*Z-o*q)*ie,e[2]=(D*S-b*F+v*k)*ie,e[3]=(g*F-_*S-x*k)*ie,e[4]=(d*B-l*Z-f*V)*ie,e[5]=(t*Z-r*B+o*V)*ie,e[6]=(b*I-w*S-v*N)*ie,e[7]=(m*S-g*I+x*N)*ie,e[8]=(l*O-h*B+f*E)*ie,e[9]=(n*B-t*O-o*E)*ie,e[10]=(w*F-D*I+v*C)*ie,e[11]=(_*I-m*F-x*C)*ie,e[12]=(h*V-l*q-d*E)*ie,e[13]=(t*q-n*V+r*E)*ie,e[14]=(D*N-w*k-b*C)*ie,e[15]=(m*k-_*N+g*C)*ie,this}scale(e){let t=this.elements,n=e.x,r=e.y,o=e.z;return t[0]*=n,t[4]*=r,t[8]*=o,t[1]*=n,t[5]*=r,t[9]*=o,t[2]*=n,t[6]*=r,t[10]*=o,t[3]*=n,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),o=1-n,l=e.x,h=e.y,d=e.z,f=o*l,m=o*h;return this.set(f*l+n,f*h-r*d,f*d+r*h,0,f*h+r*d,m*h+n,m*d-r*l,0,f*d-r*h,m*d+r*l,o*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,o,l){return this.set(1,n,o,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,o=t._x,l=t._y,h=t._z,d=t._w,f=o+o,m=l+l,_=h+h,g=o*f,x=o*m,w=o*_,D=l*m,b=l*_,v=h*_,C=d*f,N=d*m,I=d*_,k=n.x,F=n.y,S=n.z;return r[0]=(1-(D+v))*k,r[1]=(x+I)*k,r[2]=(w-N)*k,r[3]=0,r[4]=(x-I)*F,r[5]=(1-(g+v))*F,r[6]=(b+C)*F,r[7]=0,r[8]=(w+N)*S,r[9]=(b-C)*S,r[10]=(1-(g+D))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let l=ns.set(r[0],r[1],r[2]).length(),h=ns.set(r[4],r[5],r[6]).length(),d=ns.set(r[8],r[9],r[10]).length();o<0&&(l=-l),li.copy(this);let f=1/l,m=1/h,_=1/d;return li.elements[0]*=f,li.elements[1]*=f,li.elements[2]*=f,li.elements[4]*=m,li.elements[5]*=m,li.elements[6]*=m,li.elements[8]*=_,li.elements[9]*=_,li.elements[10]*=_,t.setFromRotationMatrix(li),n.x=l,n.y=h,n.z=d,this}makePerspective(e,t,n,r,o,l,h=ti,d=!1){let f=this.elements,m=2*o/(t-e),_=2*o/(n-r),g=(t+e)/(t-e),x=(n+r)/(n-r),w,D;if(d)w=o/(l-o),D=l*o/(l-o);else if(h===ti)w=-(l+o)/(l-o),D=-2*l*o/(l-o);else if(h===Ss)w=-l/(l-o),D=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=_,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=w,f[14]=D,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,r,o,l,h=ti,d=!1){let f=this.elements,m=2/(t-e),_=2/(n-r),g=-(t+e)/(t-e),x=-(n+r)/(n-r),w,D;if(d)w=1/(l-o),D=l/(l-o);else if(h===ti)w=-2/(l-o),D=-(l+o)/(l-o);else if(h===Ss)w=-1/(l-o),D=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=_,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=w,f[14]=D,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new H,li=new xt,Hv=new H(0,0,0),Vv=new H(1,1,1),sr=new H,Ca=new H,Vn=new H,qd=new xt,Xd=new hn,Xn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,o=r[0],l=r[4],h=r[8],d=r[1],f=r[5],m=r[9],_=r[2],g=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-_,o),this._z=0);break;case"ZXY":this._x=Math.asin(ft(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-ft(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-_,o)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-m,x),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wv=0,jd=new H,is=new hn,Hi=new xt,Pa=new H,eo=new H,$v=new H,qv=new hn,Yd=new H(1,0,0),Kd=new H(0,1,0),Zd=new H(0,0,1),Jd={type:"added"},Xv={type:"removed"},rs={type:"childadded",child:null},lh={type:"childremoved",child:null},un=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Xn,n=new hn,r=new H(1,1,1);function o(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new it}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return jd.copy(e).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(eo,Pa,this.up):Hi.lookAt(Pa,eo,this.up),this.quaternion.setFromRotationMatrix(Hi),r&&(Hi.extractRotation(r.matrixWorld),is.setFromRotationMatrix(Hi),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),rs.child=e,this.dispatchEvent(rs),rs.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xv),lh.child=e,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,$v),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,qv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*r,o[13]+=n-o[1]*t-o[5]*n-o[9]*r,o[14]+=r-o[2]*t-o[6]*n-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(h=>({...h})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let d=h.shapes;if(Array.isArray(d))for(let f=0,m=d.length;f<m;f++){let _=d[f];o(e.shapes,_)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let d=0,f=this.material.length;d<f;d++)h.push(o(e.materials,this.material[d]));r.material=h}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){let d=this.animations[h];r.animations.push(o(e.animations,d))}}if(t){let h=l(e.geometries),d=l(e.materials),f=l(e.textures),m=l(e.images),_=l(e.shapes),g=l(e.skeletons),x=l(e.animations),w=l(e.nodes);h.length>0&&(n.geometries=h),d.length>0&&(n.materials=d),f.length>0&&(n.textures=f),m.length>0&&(n.images=m),_.length>0&&(n.shapes=_),g.length>0&&(n.skeletons=g),x.length>0&&(n.animations=x),w.length>0&&(n.nodes=w)}return n.object=r,n;function l(h){let d=[];for(let f in h){let m=h[f];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new H(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},jv={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,o=null,l=null,h=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){l=!0;for(let D of e.hand.values()){let b=t.getJointPose(D,n),v=this._getHandJoint(f,D);b!==null&&(v.matrix.fromArray(b.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=b.radius),v.visible=b!==null}let m=f.joints["index-finger-tip"],_=f.joints["thumb-tip"],g=m.position.distanceTo(_.position),x=.02,w=.005;f.inputState.pinching&&g>x+w?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&g<=x-w&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(jv)))}return h!==null&&(h.visible=r!==null),d!==null&&(d.visible=o!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=ou(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,l=2*n-o;this.r=ch(l,o,e+1/3),this.g=ch(l,o,e),this.b=ch(l,o,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Jt){function n(o){o!==void 0&&parseFloat(o)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,l=r[1],h=r[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(o,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=ap[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return gt.workingToColorSpace(Tn.copy(this),e),Math.round(ft(Tn.r*255,0,255))*65536+Math.round(ft(Tn.g*255,0,255))*256+Math.round(ft(Tn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,r=Tn.g,o=Tn.b,l=Math.max(n,r,o),h=Math.min(n,r,o),d,f,m=(h+l)/2;if(h===l)d=0,f=0;else{let _=l-h;switch(f=m<=.5?_/(l+h):_/(2-l-h),l){case n:d=(r-o)/_+(r<o?6:0);break;case r:d=(o-n)/_+2;break;case o:d=(n-r)/_+4;break}d/=6}return e.h=d,e.s=f,e.l=m,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Jt){gt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,r=Tn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(Ia);let n=fo(or.h,Ia.h,t),r=fo(or.s,Ia.s,t),o=fo(or.l,Ia.l,t);return this.setHSL(n,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*r,this.g=o[1]*t+o[4]*n+o[7]*r,this.b=o[2]*t+o[5]*n+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new rt;rt.NAMES=ap;var Rs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xo=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new H,Vi=new H,hh=new H,Wi=new H,ss=new H,os=new H,Qd=new H,uh=new H,dh=new H,fh=new H,ph=new $t,mh=new $t,gh=new $t,Xi=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ci.subVectors(e,t),r.cross(ci);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,n,r,o){ci.subVectors(r,t),Vi.subVectors(n,t),hh.subVectors(e,t);let l=ci.dot(ci),h=ci.dot(Vi),d=ci.dot(hh),f=Vi.dot(Vi),m=Vi.dot(hh),_=l*f-h*h;if(_===0)return o.set(0,0,0),null;let g=1/_,x=(f*d-h*m)*g,w=(l*m-h*d)*g;return o.set(1-x-w,w,x)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,r,o,l,h,d){return this.getBarycoord(e,t,n,r,Wi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,Wi.x),d.addScaledVector(l,Wi.y),d.addScaledVector(h,Wi.z),d)}static getInterpolatedAttribute(e,t,n,r,o,l){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(e,t),mh.fromBufferAttribute(e,n),gh.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(ph,o.x),l.addScaledVector(mh,o.y),l.addScaledVector(gh,o.z),l}static isFrontFacing(e,t,n,r){return ci.subVectors(n,t),Vi.subVectors(e,t),ci.cross(Vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ci.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,o=this.c,l,h;ss.subVectors(r,n),os.subVectors(o,n),uh.subVectors(e,n);let d=ss.dot(uh),f=os.dot(uh);if(d<=0&&f<=0)return t.copy(n);dh.subVectors(e,r);let m=ss.dot(dh),_=os.dot(dh);if(m>=0&&_<=m)return t.copy(r);let g=d*_-m*f;if(g<=0&&d>=0&&m<=0&&d-m>0)return l=d/(d-m),t.copy(n).addScaledVector(ss,l);fh.subVectors(e,o);let x=ss.dot(fh),w=os.dot(fh);if(w>=0&&x<=w)return t.copy(o);let D=x*f-d*w;if(D<=0&&f>=0&&w<=0)return h=f/(f-w),t.copy(n).addScaledVector(os,h);let b=m*w-x*_;if(b<=0&&_-m>=0&&x-w>=0)return Qd.subVectors(o,r),h=(_-m)/(_-m+(x-w)),t.copy(r).addScaledVector(Qd,h);let v=1/(b+D+g);return l=D*v,h=g*v,t.copy(n).addScaledVector(ss,l).addScaledVector(os,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,h=o.count;l<h;l++)e.isMesh===!0?e.getVertexPosition(l,hi):hi.fromBufferAttribute(o,l),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let r=e.children;for(let o=0,l=r.length;o<l;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),La.subVectors(this.max,to),as.subVectors(e.a,to),ls.subVectors(e.b,to),cs.subVectors(e.c,to),ar.subVectors(ls,as),lr.subVectors(cs,ls),Nr.subVectors(as,cs);let t=[0,-ar.z,ar.y,0,-lr.z,lr.y,0,-Nr.z,Nr.y,ar.z,0,-ar.x,lr.z,0,-lr.x,Nr.z,0,-Nr.x,-ar.y,ar.x,0,-lr.y,lr.x,0,-Nr.y,Nr.x,0];return!_h(t,as,ls,cs,La)||(t=[1,0,0,0,1,0,0,0,1],!_h(t,as,ls,cs,La))?!1:(Fa.crossVectors(ar,lr),t=[Fa.x,Fa.y,Fa.z],_h(t,as,ls,cs,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new H,new H,new H,new H,new H,new H,new H,new H],hi=new H,Da=new Pi,as=new H,ls=new H,cs=new H,ar=new H,lr=new H,Nr=new H,to=new H,La=new H,Fa=new H,Ur=new H;function _h(i,e,t,n,r){for(let o=0,l=i.length-3;o<=l;o+=3){Ur.fromArray(i,o);let h=r.x*Math.abs(Ur.x)+r.y*Math.abs(Ur.y)+r.z*Math.abs(Ur.z),d=e.dot(Ur),f=t.dot(Ur),m=n.dot(Ur);if(Math.max(-Math.max(d,f,m),Math.min(d,f,m))>h)return!1}return!0}var an=new H,Na=new qe,Yv=0,An=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ru,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?Ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cu(e,this.array)}};var bo=class extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kv=new Pi,no=new H,vh=new H,Ii=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kv.setFromPoints(e).getCenter(n);let r=0;for(let o=0,l=e.length;o<l;o++)r=Math.max(r,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(no,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(vh)),this.expandByPoint(no.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zv=0,ei=new xt,yh=new un,hs=new H,Wn=new Pi,io=new Pi,yn=new H,kt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sv(e)?So:bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new it().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,o=e.length;r<o;r++){let l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let o=t[n];Wn.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let o=0,l=t.length;o<l;o++){let h=t[o];io.setFromBufferAttribute(h),this.morphTargetsRelative?(yn.addVectors(Wn.min,io.min),Wn.expandByPoint(yn),yn.addVectors(Wn.max,io.max),Wn.expandByPoint(yn)):(Wn.expandByPoint(io.min),Wn.expandByPoint(io.max))}Wn.getCenter(n);let r=0;for(let o=0,l=e.count;o<l;o++)yn.fromBufferAttribute(e,o),r=Math.max(r,n.distanceToSquared(yn));if(t)for(let o=0,l=t.length;o<l;o++){let h=t[o],d=this.morphTargetsRelative;for(let f=0,m=h.count;f<m;f++)yn.fromBufferAttribute(h,f),d&&(hs.fromBufferAttribute(e,f),yn.add(hs)),r=Math.max(r,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,o=t.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let h=[],d=[],f=new Uint8Array(n.count);for(let V=0;V<n.count;V++)h[V]=new H,d[V]=new H;let m=new H,_=new H,g=new H,x=new qe,w=new qe,D=new qe,b=new H,v=new H;function C(V,B,q){f[V]=f[B]=f[q]=1,m.fromBufferAttribute(n,V),_.fromBufferAttribute(n,B),g.fromBufferAttribute(n,q),x.fromBufferAttribute(o,V),w.fromBufferAttribute(o,B),D.fromBufferAttribute(o,q),_.sub(m),g.sub(m),w.sub(x),D.sub(x);let O=1/(w.x*D.y-D.x*w.y);isFinite(O)&&(b.copy(_).multiplyScalar(D.y).addScaledVector(g,-w.y).multiplyScalar(O),v.copy(g).multiplyScalar(w.x).addScaledVector(_,-D.x).multiplyScalar(O),h[V].add(b),h[B].add(b),h[q].add(b),d[V].add(v),d[B].add(v),d[q].add(v))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let V=0,B=N.length;V<B;++V){let q=N[V],O=q.start,Z=q.count;for(let z=O,ie=O+Z;z<ie;z+=3)C(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let I=new H,k=new H,F=new H,S=new H;function E(V){F.fromBufferAttribute(r,V),S.copy(F);let B=h[V];I.copy(B),I.sub(F.multiplyScalar(F.dot(B))).normalize(),k.crossVectors(S,B);let O=k.dot(d[V])<0?-1:1;l.setXYZW(V,I.x,I.y,I.z,O)}for(let V=0,B=n.count;V<B;++V)f[V]&&E(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,x=n.count;g<x;g++)n.setXYZ(g,0,0,0);let r=new H,o=new H,l=new H,h=new H,d=new H,f=new H,m=new H,_=new H;if(e)for(let g=0,x=e.count;g<x;g+=3){let w=e.getX(g+0),D=e.getX(g+1),b=e.getX(g+2);r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,D),l.fromBufferAttribute(t,b),m.subVectors(l,o),_.subVectors(r,o),m.cross(_),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,D),f.fromBufferAttribute(n,b),h.add(m),d.add(m),f.add(m),n.setXYZ(w,h.x,h.y,h.z),n.setXYZ(D,d.x,d.y,d.z),n.setXYZ(b,f.x,f.y,f.z)}else for(let g=0,x=t.count;g<x;g+=3)r.fromBufferAttribute(t,g+0),o.fromBufferAttribute(t,g+1),l.fromBufferAttribute(t,g+2),m.subVectors(l,o),_.subVectors(r,o),m.cross(_),n.setXYZ(g+0,m.x,m.y,m.z),n.setXYZ(g+1,m.x,m.y,m.z),n.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(h,d){let f=h.array,m=h.itemSize,_=h.normalized,g=new f.constructor(d.length*m),x=0,w=0;for(let D=0,b=d.length;D<b;D++){h.isInterleavedBufferAttribute?x=d[D]*h.data.stride+h.offset:x=d[D]*m;for(let v=0;v<m;v++)g[w++]=f[x++]}return new An(g,m,_)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let h in r){let d=r[h],f=e(d,n);t.setAttribute(h,f)}let o=this.morphAttributes;for(let h in o){let d=[],f=o[h];for(let m=0,_=f.length;m<_;m++){let g=f[m],x=e(g,n);d.push(x)}t.morphAttributes[h]=d}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,d=l.length;h<d;h++){let f=l[h];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let d in n){let f=n[d];e.data.attributes[d]=f.toJSON(e.data)}let r={},o=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],m=[];for(let _=0,g=f.length;_<g;_++){let x=f[_];m.push(x.toJSON(e.data))}m.length>0&&(r[d]=m,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let f in r){let m=r[f];this.setAttribute(f,m.clone(t))}let o=e.morphAttributes;for(let f in o){let m=[],_=o[f];for(let g=0,x=_.length;g<x;g++)m.push(_[g].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let f=0,m=l.length;f<m;f++){let _=l[f];this.addGroup(_.start,_.count,_.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_l=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ru,this.updateRanges=[],this.version=0,this.uuid=xr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ef(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new H,Mo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Ec(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return new An(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cu(e,this.data.array)}},xh=new H,Jv=new H,Qv=new it,$n=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xh.subVectors(n,t).cross(Jv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xh),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qv.getNormalMatrix(e),r=this.coplanarPoint(xh).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ey=0,di=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Fs,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=zh,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){let l=[];for(let h in o){let d=o[h];delete d.metadata,l.push(d)}return l}if(t){let o=r(e.textures),l=r(e.images);o.length>0&&(n.textures=o),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cs=class extends di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,ro=new H,ds=new H,fs=new H,ps=new qe,so=new qe,lp=new xt,Ua=new H,oo=new H,Oa=new H,tf=new qe,bh=new qe,nf=new qe,wo=class extends un{constructor(e=new Cs){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _l(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new Mo(n,3,0,!1)),us.setAttribute("uv",new Mo(n,2,3,!1))}this.geometry=us,this.material=e,this.center=new qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),lp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);let n=this.material.rotation,r,o;n!==0&&(o=Math.cos(n),r=Math.sin(n));let l=this.center;ka(Ua.set(-.5,-.5,0),fs,l,ds,r,o),ka(oo.set(.5,-.5,0),fs,l,ds,r,o),ka(Oa.set(.5,.5,0),fs,l,ds,r,o),tf.set(0,0),bh.set(1,0),nf.set(1,1);let h=e.ray.intersectTriangle(Ua,oo,Oa,!1,ro);if(h===null&&(ka(oo.set(-.5,.5,0),fs,l,ds,r,o),bh.set(0,1),h=e.ray.intersectTriangle(Ua,Oa,oo,!1,ro),h===null))return;let d=e.ray.origin.distanceTo(ro);d<e.near||d>e.far||t.push({distance:d,point:ro.clone(),uv:Xi.getInterpolation(ro,Ua,oo,Oa,tf,bh,nf,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ka(i,e,t,n,r,o){ps.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(so.x=o*ps.x-r*ps.y,so.y=r*ps.x+o*ps.y):so.copy(ps),i.copy(e),i.x+=so.x,i.y+=so.y,i.applyMatrix4(lp)}var qi=new H,Sh=new H,Ba=new H,za=new H,Ki=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sh.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),za.copy(this.origin).sub(Sh);let o=e.distanceTo(t)*.5,l=-this.direction.dot(Ba),h=za.dot(this.direction),d=-za.dot(Ba),f=za.lengthSq(),m=Math.abs(1-l*l),_,g,x,w;if(m>0)if(_=l*d-h,g=l*h-d,w=o*m,_>=0)if(g>=-w)if(g<=w){let D=1/m;_*=D,g*=D,x=_*(_+l*g+2*h)+g*(l*_+g+2*d)+f}else g=o,_=Math.max(0,-(l*g+h)),x=-_*_+g*(g+2*d)+f;else g=-o,_=Math.max(0,-(l*g+h)),x=-_*_+g*(g+2*d)+f;else g<=-w?(_=Math.max(0,-(-l*o+h)),g=_>0?-o:Math.min(Math.max(-o,-d),o),x=-_*_+g*(g+2*d)+f):g<=w?(_=0,g=Math.min(Math.max(-o,-d),o),x=g*(g+2*d)+f):(_=Math.max(0,-(l*o+h)),g=_>0?o:Math.min(Math.max(-o,-d),o),x=-_*_+g*(g+2*d)+f);else g=l>0?-o:o,_=Math.max(0,-(l*g+h)),x=-_*_+g*(g+2*d)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,_),r&&r.copy(Sh).addScaledVector(Ba,g),x}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),r=qi.dot(qi)-n*n,o=e.radius*e.radius;if(r>o)return null;let l=Math.sqrt(o-r),h=n-l,d=n+l;return d<0?null:h<0?this.at(d,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,o,l,h,d,f=1/this.direction.x,m=1/this.direction.y,_=1/this.direction.z,g=this.origin;return f>=0?(n=(e.min.x-g.x)*f,r=(e.max.x-g.x)*f):(n=(e.max.x-g.x)*f,r=(e.min.x-g.x)*f),m>=0?(o=(e.min.y-g.y)*m,l=(e.max.y-g.y)*m):(o=(e.max.y-g.y)*m,l=(e.min.y-g.y)*m),n>l||o>r||((o>n||isNaN(n))&&(n=o),(l<r||isNaN(r))&&(r=l),_>=0?(h=(e.min.z-g.z)*_,d=(e.max.z-g.z)*_):(h=(e.max.z-g.z)*_,d=(e.min.z-g.z)*_),n>d||h>r)||((h>n||n!==n)&&(n=h),(d<r||r!==r)&&(r=d),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,r,o){let l=this.origin,h=this.direction,d=h.x,f=h.y,m=h.z,_=e.x-l.x,g=e.y-l.y,x=e.z-l.z,w=t.x-l.x,D=t.y-l.y,b=t.z-l.z,v=n.x-l.x,C=n.y-l.y,N=n.z-l.z,I=Math.abs(d),k=Math.abs(f),F=Math.abs(m),S,E,V,B,q,O,Z,z,ie,re,te,we;if(I>=k&&I>=F?(V=d,O=_,ie=w,we=v,d>=0?(S=f,E=m,B=g,q=x,Z=D,z=b,re=C,te=N):(S=m,E=f,B=x,q=g,Z=b,z=D,re=N,te=C)):k>=F?(V=f,O=g,ie=D,we=C,f>=0?(S=m,E=d,B=x,q=_,Z=b,z=w,re=N,te=v):(S=d,E=m,B=_,q=x,Z=w,z=b,re=v,te=N)):(V=m,O=x,ie=b,we=N,m>=0?(S=d,E=f,B=_,q=g,Z=w,z=D,re=v,te=C):(S=f,E=d,B=g,q=_,Z=D,z=w,re=C,te=v)),V===0)return null;let ae=S/V,me=E/V,ve=1/V,We=B-ae*O,Qe=q-me*O,ue=Z-ae*ie,Le=z-me*ie,Oe=re-ae*we,ke=te-me*we,Te=Oe*Le-ke*ue,Ke=We*ke-Qe*Oe,Nt=ue*Qe-Le*We;if(r){if(Te<0||Ke<0||Nt<0)return null}else if((Te<0||Ke<0||Nt<0)&&(Te>0||Ke>0||Nt>0))return null;let ge=Te+Ke+Nt;if(ge===0)return null;let Ue=ve*(Te*O+Ke*ie+Nt*we);return(ge>0?Ue<0:Ue>0)?null:this.at(Ue/ge,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rf=new xt,Or=new Ki,Ga=new Ii,sf=new H,Ha=new H,Va=new H,Wa=new H,Mh=new H,$a=new H,of=new H,qa=new H,Lt=class extends un{constructor(e=new kt,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let h=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,o=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let h=this.morphTargetInfluences;if(o&&h){$a.set(0,0,0);for(let d=0,f=o.length;d<f;d++){let m=h[d],_=o[d];m!==0&&(Mh.fromBufferAttribute(_,e),l?$a.addScaledVector(Mh,m):$a.addScaledVector(Mh.sub(t),m))}t.add($a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(o),Or.copy(e.ray).recast(e.near),!(Ga.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Ga,sf)===null||Or.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(rf.copy(o).invert(),Or.copy(e.ray).applyMatrix4(rf),!(n.boundingBox!==null&&Or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,n){let r,o=this.geometry,l=this.material,h=o.index,d=o.attributes.position,f=o.attributes.uv,m=o.attributes.uv1,_=o.attributes.normal,g=o.groups,x=o.drawRange;if(h!==null)if(Array.isArray(l))for(let w=0,D=g.length;w<D;w++){let b=g[w],v=l[b.materialIndex],C=Math.max(b.start,x.start),N=Math.min(h.count,Math.min(b.start+b.count,x.start+x.count));for(let I=C,k=N;I<k;I+=3){let F=h.getX(I),S=h.getX(I+1),E=h.getX(I+2);r=Xa(this,v,e,n,f,m,_,F,S,E),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=b.materialIndex,t.push(r))}}else{let w=Math.max(0,x.start),D=Math.min(h.count,x.start+x.count);for(let b=w,v=D;b<v;b+=3){let C=h.getX(b),N=h.getX(b+1),I=h.getX(b+2);r=Xa(this,l,e,n,f,m,_,C,N,I),r&&(r.faceIndex=Math.floor(b/3),t.push(r))}}else if(d!==void 0)if(Array.isArray(l))for(let w=0,D=g.length;w<D;w++){let b=g[w],v=l[b.materialIndex],C=Math.max(b.start,x.start),N=Math.min(d.count,Math.min(b.start+b.count,x.start+x.count));for(let I=C,k=N;I<k;I+=3){let F=I,S=I+1,E=I+2;r=Xa(this,v,e,n,f,m,_,F,S,E),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=b.materialIndex,t.push(r))}}else{let w=Math.max(0,x.start),D=Math.min(d.count,x.start+x.count);for(let b=w,v=D;b<v;b+=3){let C=b,N=b+1,I=b+2;r=Xa(this,l,e,n,f,m,_,C,N,I),r&&(r.faceIndex=Math.floor(b/3),t.push(r))}}}};function ty(i,e,t,n,r,o,l,h){let d;if(e.side===Mn?d=n.intersectTriangle(l,o,r,!0,h):d=n.intersectTriangle(r,o,l,e.side===vr,h),d===null)return null;qa.copy(h),qa.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(qa);return f<t.near||f>t.far?null:{distance:f,point:qa.clone(),object:i}}function Xa(i,e,t,n,r,o,l,h,d,f){i.getVertexPosition(h,Ha),i.getVertexPosition(d,Va),i.getVertexPosition(f,Wa);let m=ty(i,e,t,n,Ha,Va,Wa,of);if(m){let _=new H;Xi.getBarycoord(of,Ha,Va,Wa,_),r&&(m.uv=Xi.getInterpolatedAttribute(r,h,d,f,_,new qe)),o&&(m.uv1=Xi.getInterpolatedAttribute(o,h,d,f,_,new qe)),l&&(m.normal=Xi.getInterpolatedAttribute(l,h,d,f,_,new H),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let g={a:h,b:d,c:f,normal:new H,materialIndex:0};Xi.getNormal(Ha,Va,Wa,g.normal),m.face=g,m.barycoord=_}return m}var Eo=class extends Dn{constructor(e=null,t=1,n=1,r,o,l,h,d,f=xn,m=xn,_,g){super(null,l,h,d,f,m,r,o,_,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var To=class extends An{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new xt,af=new xt,ja=[],lf=new Pi,ny=new xt,ao=new Lt,lo=new Ii,Ao=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new To(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ny)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),lf.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),lo.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=n.length+1,l=e*o+1;for(let h=0;h<n.length;h++)n[h]=r[l+h]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(n),e.ray.intersectsSphere(lo)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,ms),af.multiplyMatrices(n,ms),ao.matrixWorld=af,ao.raycast(e,ja);for(let l=0,h=ja.length;l<h;l++){let d=ja[l];d.instanceId=o,d.object=this,t.push(d)}ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new To(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Eo(new Float32Array(r*this.count),r,this.count,Wl,ii));let o=this.morphTexture.source.data.data,l=0;for(let f=0;f<n.length;f++)l+=n[f];let h=this.geometry.morphTargetsRelative?1:1-l,d=r*e;return o[d]=h,o.set(n,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kr=new Ii,iy=new qe(.5,.5),Ya=new H,hr=class{constructor(e=new $n,t=new $n,n=new $n,r=new $n,o=new $n,l=new $n){this.planes=[e,t,n,r,o,l]}set(e,t,n,r,o,l){let h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(n),h[3].copy(r),h[4].copy(o),h[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let r=this.planes,o=e.elements,l=o[0],h=o[1],d=o[2],f=o[3],m=o[4],_=o[5],g=o[6],x=o[7],w=o[8],D=o[9],b=o[10],v=o[11],C=o[12],N=o[13],I=o[14],k=o[15];if(r[0].setComponents(f-l,x-m,v-w,k-C).normalize(),r[1].setComponents(f+l,x+m,v+w,k+C).normalize(),r[2].setComponents(f+h,x+_,v+D,k+N).normalize(),r[3].setComponents(f-h,x-_,v-D,k-N).normalize(),n)r[4].setComponents(d,g,b,I).normalize(),r[5].setComponents(f-d,x-g,v-b,k-I).normalize();else if(r[4].setComponents(f-d,x-g,v-b,k-I).normalize(),t===ti)r[5].setComponents(f+d,x+g,v+b,k+I).normalize();else if(t===Ss)r[5].setComponents(d,g,b,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=iy.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ya.x=r.normal.x>0?e.max.x:e.min.x,Ya.y=r.normal.y>0?e.max.y:e.min.y,Ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new xt,vl=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let o=t[r];cf.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[r]===void 0&&(n[r]=new hr),n[r].setFromProjectionMatrix(cf,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var fi=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yl=new H,xl=new H,hf=new xt,co=new Ki,Ka=new Ii,wh=new H,uf=new H,Di=class extends un{constructor(e=new kt,t=new fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,o=t.count;r<o;r++)yl.fromBufferAttribute(t,r-1),xl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=yl.distanceTo(xl);e.setAttribute("lineDistance",new _t(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),Ka.radius+=o,e.ray.intersectsSphere(Ka)===!1)return;hf.copy(r).invert(),co.copy(e.ray).applyMatrix4(hf);let h=o/((this.scale.x+this.scale.y+this.scale.z)/3),d=h*h,f=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){let x=Math.max(0,l.start),w=Math.min(m.count,l.start+l.count);for(let D=x,b=w-1;D<b;D+=f){let v=m.getX(D),C=m.getX(D+1),N=Za(this,e,co,d,v,C,D);N&&t.push(N)}if(this.isLineLoop){let D=m.getX(w-1),b=m.getX(x),v=Za(this,e,co,d,D,b,w-1);v&&t.push(v)}}else{let x=Math.max(0,l.start),w=Math.min(g.count,l.start+l.count);for(let D=x,b=w-1;D<b;D+=f){let v=Za(this,e,co,d,D,D+1,D);v&&t.push(v)}if(this.isLineLoop){let D=Za(this,e,co,d,w-1,x,w-1);D&&t.push(D)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let h=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function Za(i,e,t,n,r,o,l){let h=i.geometry.attributes.position;if(yl.fromBufferAttribute(h,r),xl.fromBufferAttribute(h,o),t.distanceSqToSegment(yl,xl,wh,uf)>n)return;wh.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(wh);if(!(f<e.near||f>e.far))return{distance:f,point:uf.clone().applyMatrix4(i.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:i}}var df=new H,ff=new H,bl=class extends Di{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,o=t.count;r<o;r+=2)df.fromBufferAttribute(t,r),ff.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+df.distanceTo(ff);e.setAttribute("lineDistance",new _t(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ps=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pf=new xt,Ph=new Ki,Ja=new Ii,Qa=new H,Ro=class extends un{constructor(e=new kt,t=new Ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Ja.radius+=o,e.ray.intersectsSphere(Ja)===!1)return;pf.copy(r).invert(),Ph.copy(e.ray).applyMatrix4(pf);let h=o/((this.scale.x+this.scale.y+this.scale.z)/3),d=h*h,f=n.index,_=n.attributes.position;if(f!==null){let g=Math.max(0,l.start),x=Math.min(f.count,l.start+l.count);for(let w=g,D=x;w<D;w++){let b=f.getX(w);Qa.fromBufferAttribute(_,b),mf(Qa,b,d,r,e,t,this)}}else{let g=Math.max(0,l.start),x=Math.min(_.count,l.start+l.count);for(let w=g,D=x;w<D;w++)Qa.fromBufferAttribute(_,w),mf(Qa,w,d,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let h=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function mf(i,e,t,n,r,o,l){let h=Ph.distanceSqToPoint(i);if(h<t){let d=new H;Ph.closestPointToPoint(i,d),d.applyMatrix4(n);let f=r.ray.origin.distanceTo(d);if(f<r.near||f>r.far)return;o.push({distance:f,distanceToRay:Math.sqrt(h),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}var Co=class extends Dn{constructor(e=[],t=$r,n,r,o,l,h,d,f,m){super(e,t,n,r,o,l,h,d,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pi=class extends Dn{constructor(e,t,n,r,o,l,h,d,f){super(e,t,n,r,o,l,h,d,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Dn{constructor(e,t,n=gi,r,o,l,h=xn,d=xn,f,m=Yi,_=1){if(m!==Yi&&m!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:_};super(g,r,o,l,h,d,m,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Po=class extends Zi{constructor(e,t=gi,n=$r,r,o,l=xn,h=xn,d,f=Yi){let m={width:e,height:e,depth:1},_=[m,m,m,m,m,m];super(e,e,t,n,r,o,l,h,d,f),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Io=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ur=class i extends kt{constructor(e=1,t=1,n=1,r=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:o,depthSegments:l};let h=this;r=Math.floor(r),o=Math.floor(o),l=Math.floor(l);let d=[],f=[],m=[],_=[],g=0,x=0;w("z","y","x",-1,-1,n,t,e,l,o,0),w("z","y","x",1,-1,n,t,-e,l,o,1),w("x","z","y",1,1,e,n,t,r,l,2),w("x","z","y",1,-1,e,n,-t,r,l,3),w("x","y","z",1,-1,e,t,n,r,o,4),w("x","y","z",-1,-1,e,t,-n,r,o,5),this.setIndex(d),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(_,2));function w(D,b,v,C,N,I,k,F,S,E,V){let B=I/S,q=k/E,O=I/2,Z=k/2,z=F/2,ie=S+1,re=E+1,te=0,we=0,ae=new H;for(let me=0;me<re;me++){let ve=me*q-Z;for(let We=0;We<ie;We++){let Qe=We*B-O;ae[D]=Qe*C,ae[b]=ve*N,ae[v]=z,f.push(ae.x,ae.y,ae.z),ae[D]=0,ae[b]=0,ae[v]=F>0?1:-1,m.push(ae.x,ae.y,ae.z),_.push(We/S),_.push(1-me/E),te+=1}}for(let me=0;me<E;me++)for(let ve=0;ve<S;ve++){let We=g+ve+ie*me,Qe=g+ve+ie*(me+1),ue=g+(ve+1)+ie*(me+1),Le=g+(ve+1)+ie*me;d.push(We,Qe,Le),d.push(Qe,ue,Le),we+=6}h.addGroup(x,we,V),x+=we,g+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Br=class i extends kt{constructor(e=1,t=1,n=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:o},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));let l=[],h=[],d=[],f=[],m=t/2,_=Math.PI/2*e,g=t,x=2*_+g,w=n*2+o,D=r+1,b=new H,v=new H;for(let C=0;C<=w;C++){let N=0,I=0,k=0,F=0;if(C<=n){let V=C/n,B=V*Math.PI/2;I=-m-e*Math.cos(B),k=e*Math.sin(B),F=-e*Math.cos(B),N=V*_}else if(C<=n+o){let V=(C-n)/o;I=-m+V*t,k=e,F=0,N=_+V*g}else{let V=(C-n-o)/n,B=V*Math.PI/2;I=m+e*Math.sin(B),k=e*Math.cos(B),F=e*Math.sin(B),N=_+g+V*_}let S=Math.max(0,Math.min(1,N/x)),E=0;C===0?E=.5/r:C===w&&(E=-.5/r);for(let V=0;V<=r;V++){let B=V/r,q=B*Math.PI*2,O=Math.sin(q),Z=Math.cos(q);v.x=-k*Z,v.y=I,v.z=k*O,h.push(v.x,v.y,v.z),b.set(-k*Z,F,k*O),b.normalize(),d.push(b.x,b.y,b.z),f.push(B+E,S)}if(C>0){let V=(C-1)*D;for(let B=0;B<r;B++){let q=V+B,O=V+B+1,Z=C*D+B,z=C*D+B+1;l.push(q,O,Z),l.push(O,z,Z)}}}this.setIndex(l),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},zr=class i extends kt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let o=[],l=[],h=[],d=[],f=new H,m=new qe;l.push(0,0,0),h.push(0,0,1),d.push(.5,.5);for(let _=0,g=3;_<=t;_++,g+=3){let x=n+_/t*r;f.x=e*Math.cos(x),f.y=e*Math.sin(x),l.push(f.x,f.y,f.z),h.push(0,0,1),m.x=(l[g]/e+1)/2,m.y=(l[g+1]/e+1)/2,d.push(m.x,m.y)}for(let _=1;_<=t;_++)o.push(_,_+1,0);this.setIndex(o),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dr=class i extends kt{constructor(e=1,t=1,n=1,r=32,o=1,l=!1,h=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:h,thetaLength:d};let f=this;r=Math.floor(r),o=Math.floor(o);let m=[],_=[],g=[],x=[],w=0,D=[],b=n/2,v=0;C(),l===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(m),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(g,3)),this.setAttribute("uv",new _t(x,2));function C(){let I=new H,k=new H,F=0,S=(t-e)/n;for(let E=0;E<=o;E++){let V=[],B=E/o,q=B*(t-e)+e;for(let O=0;O<=r;O++){let Z=O/r,z=Z*d+h,ie=Math.sin(z),re=Math.cos(z);k.x=q*ie,k.y=-B*n+b,k.z=q*re,_.push(k.x,k.y,k.z),I.set(ie,S,re).normalize(),g.push(I.x,I.y,I.z),x.push(Z,1-B),V.push(w++)}D.push(V)}for(let E=0;E<r;E++)for(let V=0;V<o;V++){let B=D[V][E],q=D[V+1][E],O=D[V+1][E+1],Z=D[V][E+1];(e>0||V!==0)&&(m.push(B,q,Z),F+=3),(t>0||V!==o-1)&&(m.push(q,O,Z),F+=3)}f.addGroup(v,F,0),v+=F}function N(I){let k=w,F=new qe,S=new H,E=0,V=I===!0?e:t,B=I===!0?1:-1;for(let O=1;O<=r;O++)_.push(0,b*B,0),g.push(0,B,0),x.push(.5,.5),w++;let q=w;for(let O=0;O<=r;O++){let z=O/r*d+h,ie=Math.cos(z),re=Math.sin(z);S.x=V*re,S.y=b*B,S.z=V*ie,_.push(S.x,S.y,S.z),g.push(0,B,0),F.x=ie*.5+.5,F.y=re*.5*B+.5,x.push(F.x,F.y),w++}for(let O=0;O<r;O++){let Z=k+O,z=q+O;I===!0?m.push(z,z+1,Z):m.push(z+1,z,Z),E+=3}f.addGroup(v,E,I===!0?1:2),v+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Do=class i extends dr{constructor(e=1,t=1,n=32,r=1,o=!1,l=0,h=Math.PI*2){super(0,e,t,n,r,o,l,h),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:h}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sl=class i extends kt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let o=[],l=[];h(r),f(n),m(),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(o.slice(),3)),this.setAttribute("uv",new _t(l,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function h(C){let N=new H,I=new H,k=new H;for(let F=0;F<t.length;F+=3)x(t[F+0],N),x(t[F+1],I),x(t[F+2],k),d(N,I,k,C)}function d(C,N,I,k){let F=k+1,S=[];for(let E=0;E<=F;E++){S[E]=[];let V=C.clone().lerp(I,E/F),B=N.clone().lerp(I,E/F),q=F-E;for(let O=0;O<=q;O++)O===0&&E===F?S[E][O]=V:S[E][O]=V.clone().lerp(B,O/q)}for(let E=0;E<F;E++)for(let V=0;V<2*(F-E)-1;V++){let B=Math.floor(V/2);V%2===0?(g(S[E][B+1]),g(S[E+1][B]),g(S[E][B])):(g(S[E][B+1]),g(S[E+1][B+1]),g(S[E+1][B]))}}function f(C){let N=new H;for(let I=0;I<o.length;I+=3)N.x=o[I+0],N.y=o[I+1],N.z=o[I+2],N.normalize().multiplyScalar(C),o[I+0]=N.x,o[I+1]=N.y,o[I+2]=N.z}function m(){let C=new H;for(let N=0;N<o.length;N+=3){C.x=o[N+0],C.y=o[N+1],C.z=o[N+2];let I=b(C)/2/Math.PI+.5,k=v(C)/Math.PI+.5;l.push(I,1-k)}w(),_()}function _(){for(let C=0;C<l.length;C+=6){let N=l[C+0],I=l[C+2],k=l[C+4],F=Math.max(N,I,k),S=Math.min(N,I,k);F>.9&&S<.1&&(N<.2&&(l[C+0]+=1),I<.2&&(l[C+2]+=1),k<.2&&(l[C+4]+=1))}}function g(C){o.push(C.x,C.y,C.z)}function x(C,N){let I=C*3;N.x=e[I+0],N.y=e[I+1],N.z=e[I+2]}function w(){let C=new H,N=new H,I=new H,k=new H,F=new qe,S=new qe,E=new qe;for(let V=0,B=0;V<o.length;V+=9,B+=6){C.set(o[V+0],o[V+1],o[V+2]),N.set(o[V+3],o[V+4],o[V+5]),I.set(o[V+6],o[V+7],o[V+8]),F.set(l[B+0],l[B+1]),S.set(l[B+2],l[B+3]),E.set(l[B+4],l[B+5]),k.copy(C).add(N).add(I).divideScalar(3);let q=b(k);D(F,B+0,C,q),D(S,B+2,N,q),D(E,B+4,I,q)}}function D(C,N,I,k){k<0&&C.x===1&&(l[N]=C.x-1),I.x===0&&I.z===0&&(l[N]=k/2/Math.PI+.5)}function b(C){return Math.atan2(C.z,-C.x)}function v(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Lo=class i extends Sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Gr=class i extends kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let o=e/2,l=t/2,h=Math.floor(n),d=Math.floor(r),f=h+1,m=d+1,_=e/h,g=t/d,x=[],w=[],D=[],b=[];for(let v=0;v<m;v++){let C=v*g-l;for(let N=0;N<f;N++){let I=N*_-o;w.push(I,-C,0),D.push(0,0,1),b.push(N/h),b.push(1-v/d)}}for(let v=0;v<d;v++)for(let C=0;C<h;C++){let N=C+f*v,I=C+f*(v+1),k=C+1+f*(v+1),F=C+1+f*v;x.push(N,I,F),x.push(I,k,F)}this.setIndex(x),this.setAttribute("position",new _t(w,3)),this.setAttribute("normal",new _t(D,3)),this.setAttribute("uv",new _t(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bn=class i extends kt{constructor(e=1,t=32,n=16,r=0,o=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:o,thetaStart:l,thetaLength:h},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let d=Math.min(l+h,Math.PI),f=0,m=[],_=new H,g=new H,x=[],w=[],D=[],b=[];for(let v=0;v<=n;v++){let C=[],N=v/n,I=l+N*h,k=e*Math.cos(I),F=Math.sqrt(e*e-k*k),S=0;v===0&&l===0?S=.5/t:v===n&&d===Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){let V=E/t,B=r+V*o;_.x=-F*Math.cos(B),_.y=k,_.z=F*Math.sin(B),w.push(_.x,_.y,_.z),g.copy(_).normalize(),D.push(g.x,g.y,g.z),b.push(V+S,1-N),C.push(f++)}m.push(C)}for(let v=0;v<n;v++)for(let C=0;C<t;C++){let N=m[v][C+1],I=m[v][C],k=m[v+1][C],F=m[v+1][C+1];(v!==0||l>0)&&x.push(N,I,F),(v!==n-1||d<Math.PI)&&x.push(I,k,F)}this.setIndex(x),this.setAttribute("position",new _t(w,3)),this.setAttribute("normal",new _t(D,3)),this.setAttribute("uv",new _t(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fo=class i extends kt{constructor(e=1,t=.4,n=12,r=48,o=Math.PI*2,l=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:o,thetaStart:l,thetaLength:h},n=Math.floor(n),r=Math.floor(r);let d=[],f=[],m=[],_=[],g=new H,x=new H,w=new H;for(let D=0;D<=n;D++){let b=l+D/n*h;for(let v=0;v<=r;v++){let C=v/r*o;x.x=(e+t*Math.cos(b))*Math.cos(C),x.y=(e+t*Math.cos(b))*Math.sin(C),x.z=t*Math.sin(b),f.push(x.x,x.y,x.z),g.x=e*Math.cos(C),g.y=e*Math.sin(C),w.subVectors(x,g).normalize(),m.push(w.x,w.y,w.z),_.push(v/r),_.push(D/n)}}for(let D=1;D<=n;D++)for(let b=1;b<=r;b++){let v=(r+1)*D+b-1,C=(r+1)*(D-1)+b-1,N=(r+1)*(D-1)+b,I=(r+1)*D+b;d.push(v,C,I),d.push(C,N,I)}this.setIndex(d),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(gf(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(gf(r[0])){let o=[];for(let l=0,h=r.length;l<h;l++)o[l]=r[l].clone();e[t][n]=o}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=Xr(i[t]);for(let r in n)e[r]=n[r]}return e}function gf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ry(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var cp={clone:Xr,merge:Rn},sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sy,this.fragmentShader=oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=ry(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(r.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new H().fromArray(r.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(r.value);break;case"m3":this.uniforms[n].value=new it().fromArray(r.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends Li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ni=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wl=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},El=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],o=t[n-1];e:{t:{let l;n:{i:if(!(e<r)){for(let h=n+2;;){if(r===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(o=r,r=t[++n],e<r)break t}l=t.length;break n}if(!(e>=o)){let h=t[1];e<h&&(n=2,o=h);for(let d=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(r=o,o=t[--n-1],e>=o)break t}l=n,n=0;break n}break e}for(;n<l;){let h=n+l>>>1;e<t[h]?l=h:n=h+1}if(r=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=e*r;for(let l=0;l!==r;++l)t[l]=n[o+l];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends fr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(e,t,n){let r=this.parameterPositions,o=e-2,l=e+1,h=r[o],d=r[l];if(h===void 0)switch(this.getSettings_().endingStart){case Rh:o=e,h=2*t-n;break;case Ch:o=r.length-2,h=t+r[o]-r[o+1];break;default:o=e,h=n}if(d===void 0)switch(this.getSettings_().endingEnd){case Rh:l=e,d=2*n-t;break;case Ch:l=1,d=n+r[1]-r[0];break;default:l=e-1,d=t}let f=(n-t)*.5,m=this.valueSize;this._weightPrev=f/(t-h),this._weightNext=f/(d-n),this._offsetPrev=o*m,this._offsetNext=l*m}interpolate_(e,t,n,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=this._offsetPrev,_=this._offsetNext,g=this._weightPrev,x=this._weightNext,w=(n-t)/(r-t),D=w*w,b=D*w,v=-g*b+2*g*D-g*w,C=(1+g)*b+(-1.5-2*g)*D+(-.5+g)*w+1,N=(-1-x)*b+(1.5+x)*D+.5*w,I=x*b-x*D;for(let k=0;k!==h;++k)o[k]=v*l[m+k]+C*l[f+k]+N*l[d+k]+I*l[_+k];return o}},Al=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=(n-t)/(r-t),_=1-m;for(let g=0;g!==h;++g)o[g]=l[f+g]*_+l[d+g]*m;return o}},Rl=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends fr{interpolate_(e,t,n,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=this.inTangents,_=this.outTangents;if(!m||!_){let w=(n-t)/(r-t),D=1-w;for(let b=0;b!==h;++b)o[b]=l[f+b]*D+l[d+b]*w;return o}let g=h*2,x=e-1;for(let w=0;w!==h;++w){let D=l[f+w],b=l[d+w],v=x*g+w*2,C=_[v],N=_[v+1],I=e*g+w*2,k=m[I],F=m[I+1],S=ly(n,t,C,k,r);o[w]=hp(S,D,N,F,b)}return o}};function hp(i,e,t,n,r){let o=1-i;return o*o*o*e+3*o*o*i*t+3*o*i*i*n+i*i*i*r}function ay(i,e,t,n,r){let o=1-i;return 3*o*o*(t-e)+6*o*i*(n-t)+3*i*i*(r-n)}function ly(i,e,t,n,r){let o=(i-e)/(r-e);for(let l=0;l<8;l++){let h=hp(o,e,t,n,r)-i;if(Math.abs(h)<1e-10)break;let d=ay(o,e,t,n,r);if(Math.abs(d)<1e-10)break;o=Math.max(0,Math.min(1,o-h/d))}return o}var jn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),el(e.settings)&&(n.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case po:t=this.InterpolantFactoryMethodDiscrete;break;case fl:t=this.InterpolantFactoryMethodLinear;break;case il:t=this.InterpolantFactoryMethodSmooth;break;case Th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;el(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;el(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,o=0,l=r-1;for(;o!==r&&n[o]<e;)++o;for(;l!==-1&&n[l]>t;)--l;if(++l,o!==0||l!==r){o>=l&&(l=Math.max(l,1),o=l-1);let h=this.getValueSize();this.times=n.slice(o,l),this.values=this.values.slice(o*h,l*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,o=n.length;o===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let h=0;h!==o;h++){let d=n[h];if(typeof d=="number"&&isNaN(d)){Je("KeyframeTrack: Time is not a valid number.",this,h,d),e=!1;break}if(l!==null&&l>d){Je("KeyframeTrack: Out of order keys.",this,h,d,l),e=!1;break}l=d}if(r!==void 0&&Mv(r))for(let h=0,d=r.length;h!==d;++h){let f=r[h];if(isNaN(f)){Je("KeyframeTrack: Value is not a valid number.",this,h,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===il,o=e.length-1,l=1;for(let h=1;h<o;++h){let d=!1,f=e[h],m=e[h+1];if(f!==m&&(h!==1||f!==e[0]))if(r)d=!0;else{let _=h*n,g=_-n,x=_+n;for(let w=0;w!==n;++w){let D=t[_+w];if(D!==t[g+w]||D!==t[x+w]){d=!0;break}}}if(d){if(h!==l){e[l]=e[h];let _=h*n,g=l*n;for(let x=0;x!==n;++x)t[g+x]=t[_+x]}++l}}if(o>0){e[l]=e[o];for(let h=o*n,d=l*n,f=0;f!==n;++f)t[d+f]=t[h+f];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,el(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function _f(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=fl;var pr=class extends jn{constructor(e,t,n){super(e,t,n)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=po;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends jn{constructor(e,t,n,r){super(e,t,n,r)}};Pl.prototype.ValueTypeName="color";var Il=class extends jn{constructor(e,t,n,r){super(e,t,n,r)}};Il.prototype.ValueTypeName="number";var Dl=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=(n-t)/(r-t),f=e*h;for(let m=f+h;f!==m;f+=4)hn.slerpFlat(o,0,l,f-h,l,f,d);return o}},No=class extends jn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends jn{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=po;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends jn{constructor(e,t,n,r){super(e,t,n,r)}};Ll.prototype.ValueTypeName="vector";var Fl=class{constructor(e,t,n){let r=this,o=!1,l=0,h=0,d,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(m){h++,o===!1&&r.onStart!==void 0&&r.onStart(m,l,h),o=!0},this.itemEnd=function(m){l++,r.onProgress!==void 0&&r.onProgress(m,l,h),l===h&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(m){r.onError!==void 0&&r.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,_){return f.push(m,_),this},this.removeHandler=function(m){let _=f.indexOf(m);return _!==-1&&f.splice(_,2),this},this.getHandler=function(m){for(let _=0,g=f.length;_<g;_+=2){let x=f[_],w=f[_+1];if(x.global&&(x.lastIndex=0),x.test(m))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},up=new Fl,Nl=class{constructor(e){this.manager=e!==void 0?e:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,o){n.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Oo=class extends Uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Eh=new xt,yf=new H,xf=new H,Ul=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Eh,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,l=r?r.z/o.x:1,h=r?r.w/o.y:1,d=r?r.x/o.x:0,f=r?r.y/o.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*l,0,0,.5*l+d,0,.5*h,0,.5*h+f,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+d,0,.5*h,0,.5*h+f,0,0,.5,.5,0,0,0,1),t.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tl=new H,nl=new hn,Ri=new H,ko=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tl,nl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(tl,nl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cr=new H,bf=new qe,Sf=new qe,Pn=class extends ko{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,bf,Sf),t.subVectors(Sf,bf)}setViewOffset(e,t,n,r,o,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,o=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let d=l.fullWidth,f=l.fullHeight;o+=l.offsetX*r/d,t-=l.offsetY*n/f,r*=l.width/d,n*=l.height/f}let h=this.filmOffset;h!==0&&(o+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bo=class extends ko{constructor(e=-1,t=1,n=1,r=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=n-e,l=n+e,h=r+t,d=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,l=o+f*this.view.width,h-=m*this.view.offsetY,d=h-m*this.view.height}this.projectionMatrix.makeOrthographic(o,l,h,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ih=class extends Ul{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zo=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=-90,vs=1,Is=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pn(_s,vs,e,t);r.layers=this.layers,this.add(r);let o=new Pn(_s,vs,e,t);o.layers=this.layers,this.add(o);let l=new Pn(_s,vs,e,t);l.layers=this.layers,this.add(l);let h=new Pn(_s,vs,e,t);h.layers=this.layers,this.add(h);let d=new Pn(_s,vs,e,t);d.layers=this.layers,this.add(d);let f=new Pn(_s,vs,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,o,l,h,d]=t;for(let f of t)this.remove(f);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,l,h,d,f,m]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let D=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,3,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=D,e.setRenderTarget(n,5,r),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(_,g,x),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},Ol=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uu="\\[\\]\\.:\\/",cy=new RegExp("["+uu+"]","g"),du="[^"+uu+"]",hy="[^"+uu.replace("\\.","")+"]",uy=/((?:WC+[\/:])*)/.source.replace("WC",du),dy=/(WCOD+)?/.source.replace("WCOD",hy),fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),py=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),my=new RegExp("^"+uy+dy+fy+py+"$"),gy=["material","materials","bones","map"],Dh=class{constructor(e,t,n){let r=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cy,"")}static parseTrackName(e){let t=my.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=n.nodeName.substring(r+1);gy.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let l=0;l<o.length;l++){let h=o[l];if(h.name===t||h.uuid===t)return h;let d=n(h.children);if(d)return d}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===f){f=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let l=e[r];if(l===void 0){let f=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}d=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(d=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Dh;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ww=new Float32Array(1);var Mf=new xt,Go=class{constructor(e,t,n=0,r=1/0){this.ray=new Ki(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mf),this}intersectObject(e,t=!0,n=[]){return Lh(e,this,n,t),n.sort(wf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,o=e.length;r<o;r++)Lh(e[r],this,n,t);return n.sort(wf),n}};function wf(i,e){return i.distance-e.distance}function Lh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let o=i.children;for(let l=0,h=o.length;l<h;l++)Lh(o[l],e,t,!0)}}var Ho=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ye("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Ds=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let o=this.elements;return o[0]=e,o[2]=t,o[1]=n,o[3]=r,this}};var Vo=class extends bl{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new kt;r.setAttribute("position",new _t(t,3)),r.setAttribute("color",new _t(n,3));let o=new fi({vertexColors:!0,toneMapped:!1});super(r,o),this.type="AxesHelper"}setColors(e,t,n){let r=new rt,o=this.geometry.attributes.color.array;return r.set(e),r.toArray(o,0),r.toArray(o,3),r.set(t),r.toArray(o,6),r.toArray(o,9),r.set(n),r.toArray(o,12),r.toArray(o,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Wo=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function fu(i,e,t,n){let r=_y(n);switch(t){case Qh:return i*e;case Wl:return i*e/r.components*r.byteLength;case $l:return i*e/r.components*r.byteLength;case yr:return i*e*2/r.components*r.byteLength;case ql:return i*e*2/r.components*r.byteLength;case eu:return i*e*3/r.components*r.byteLength;case vi:return i*e*4/r.components*r.byteLength;case Xl:return i*e*4/r.components*r.byteLength;case Xo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Zl:return Math.max(i,16)*Math.max(e,8)/4;case jl:case Kl:return Math.max(i,8)*Math.max(e,8)/2;case Jl:case Ql:case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case Zo:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vc:case yc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jo:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _y(i){switch(i){case zn:case Yh:return{byteLength:1,components:1};case Us:case Kh:case _i:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case gi:case Gl:case ii:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lp(){let i=null,e=!1,t=null,n=null;function r(o,l){n=i.requestAnimationFrame(r),t(o,l)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function yy(i){let e=new WeakMap;function t(h,d){let f=h.array,m=h.usage,_=f.byteLength,g=i.createBuffer();i.bindBuffer(d,g),i.bufferData(d,f,m),h.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=i.HALF_FLOAT;else if(f instanceof Uint16Array)h.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:_}}function n(h,d,f){let m=d.array,_=d.updateRanges;if(i.bindBuffer(f,h),_.length===0)i.bufferSubData(f,0,m);else{_.sort((x,w)=>x.start-w.start);let g=0;for(let x=1;x<_.length;x++){let w=_[g],D=_[x];D.start<=w.start+w.count+1?w.count=Math.max(w.count,D.start+D.count-w.start):(++g,_[g]=D)}_.length=g+1;for(let x=0,w=_.length;x<w;x++){let D=_[x];i.bufferSubData(f,D.start*m.BYTES_PER_ELEMENT,m,D.start,D.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let d=e.get(h);d&&(i.deleteBuffer(d.buffer),e.delete(h))}function l(h,d){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let m=e.get(h);(!m||m.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let f=e.get(h);if(f===void 0)e.set(h,t(h,d));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,h,d),f.version=h.version}}return{get:r,remove:o,update:l}}var xy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,by=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,My=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ty=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ay=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ry=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Cy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ly=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Fy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,By=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Vy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Jy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ox=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ux=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_x=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ib=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,rb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ob=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ab=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ub=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,db=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Tb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ab=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Db=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Fb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ub=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ob=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$b=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:xy,alphahash_pars_fragment:by,alphamap_fragment:Sy,alphamap_pars_fragment:My,alphatest_fragment:wy,alphatest_pars_fragment:Ey,aomap_fragment:Ty,aomap_pars_fragment:Ay,batching_pars_vertex:Ry,batching_vertex:Cy,begin_vertex:Py,beginnormal_vertex:Iy,bsdfs:Dy,iridescence_fragment:Ly,bumpmap_pars_fragment:Fy,clipping_planes_fragment:Ny,clipping_planes_pars_fragment:Uy,clipping_planes_pars_vertex:Oy,clipping_planes_vertex:ky,color_fragment:By,color_pars_fragment:zy,color_pars_vertex:Gy,color_vertex:Hy,common:Vy,defaultnormal_vertex:Wy,displacementmap_pars_vertex:$y,displacementmap_vertex:qy,emissivemap_fragment:Xy,emissivemap_pars_fragment:jy,colorspace_fragment:Yy,colorspace_pars_fragment:Ky,envmap_fragment:Zy,envmap_common_pars_fragment:Jy,envmap_pars_fragment:Qy,envmap_pars_vertex:ex,envmap_physical_pars_fragment:ux,envmap_vertex:tx,fog_vertex:nx,fog_pars_vertex:ix,fog_fragment:rx,fog_pars_fragment:sx,gradientmap_pars_fragment:ox,lightmap_pars_fragment:ax,lights_lambert_fragment:lx,lights_lambert_pars_fragment:cx,lights_pars_begin:hx,lights_toon_fragment:dx,lights_toon_pars_fragment:fx,lights_phong_fragment:px,lights_phong_pars_fragment:mx,lights_physical_fragment:gx,lights_physical_pars_fragment:_x,lights_fragment_begin:vx,lights_fragment_maps:yx,lights_fragment_end:xx,lightprobes_pars_fragment:bx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:Mx,logdepthbuf_pars_vertex:wx,logdepthbuf_vertex:Ex,map_fragment:Tx,map_pars_fragment:Ax,map_particle_fragment:Rx,map_particle_pars_fragment:Cx,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Dx,morphcolor_vertex:Lx,morphnormal_vertex:Fx,morphtarget_pars_vertex:Nx,morphtarget_vertex:Ux,normal_fragment_begin:Ox,normal_fragment_maps:kx,normal_pars_fragment:Bx,normal_pars_vertex:zx,normal_vertex:Gx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:Vx,clearcoat_normal_fragment_maps:Wx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:qx,opaque_fragment:Xx,packing:jx,premultiplied_alpha_fragment:Yx,project_vertex:Kx,dithering_fragment:Zx,dithering_pars_fragment:Jx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:eb,shadowmap_pars_fragment:tb,shadowmap_pars_vertex:nb,shadowmap_vertex:ib,shadowmask_pars_fragment:rb,skinbase_vertex:sb,skinning_pars_vertex:ob,skinning_vertex:ab,skinnormal_vertex:lb,specularmap_fragment:cb,specularmap_pars_fragment:hb,tonemapping_fragment:ub,tonemapping_pars_fragment:db,transmission_fragment:fb,transmission_pars_fragment:pb,uv_pars_fragment:mb,uv_pars_vertex:gb,uv_vertex:_b,worldpos_vertex:vb,background_vert:yb,background_frag:xb,backgroundCube_vert:bb,backgroundCube_frag:Sb,cube_vert:Mb,cube_frag:wb,depth_vert:Eb,depth_frag:Tb,distance_vert:Ab,distance_frag:Rb,equirect_vert:Cb,equirect_frag:Pb,linedashed_vert:Ib,linedashed_frag:Db,meshbasic_vert:Lb,meshbasic_frag:Fb,meshlambert_vert:Nb,meshlambert_frag:Ub,meshmatcap_vert:Ob,meshmatcap_frag:kb,meshnormal_vert:Bb,meshnormal_frag:zb,meshphong_vert:Gb,meshphong_frag:Hb,meshphysical_vert:Vb,meshphysical_frag:Wb,meshtoon_vert:$b,meshtoon_frag:qb,points_vert:Xb,points_frag:jb,shadow_vert:Yb,shadow_frag:Kb,sprite_vert:Zb,sprite_frag:Jb},Ne={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Oi={basic:{uniforms:Rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Rn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Rn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Rn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Rn([Ne.points,Ne.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Rn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Rn([Ne.common,Ne.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Rn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Rn([Ne.sprite,Ne.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Rn([Ne.common,Ne.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Rn([Ne.lights,Ne.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Oi.physical={uniforms:Rn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Tc={r:0,b:0,g:0},Qb=new xt,Fp=new it;Fp.set(-1,0,0,0,1,0,0,0,1);function eS(i,e,t,n,r,o){let l=new rt(0),h=r===!0?0:1,d,f,m=null,_=0,g=null;function x(C){let N=C.isScene===!0?C.background:null;if(N&&N.isTexture){let I=C.backgroundBlurriness>0;N=e.get(N,I)}return N}function w(C){let N=!1,I=x(C);I===null?b(l,h):I&&I.isColor&&(b(I,1),N=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?t.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(i.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function D(C,N){let I=x(N);I&&I.isCubeTexture?(f===void 0&&(f=new Lt(new ur(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Xr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(k,F,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=I,f.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Qb.makeRotationFromEuler(N.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Fp),f.material.toneMapped=gt.getTransfer(I.colorSpace)!==Dt,(m!==I||_!==I.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,m=I,_=I.version,g=i.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null)):I&&I.isTexture&&(d===void 0&&(d=new Lt(new Gr(2,2),new Li({name:"BackgroundMaterial",uniforms:Xr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=I,d.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,d.material.toneMapped=gt.getTransfer(I.colorSpace)!==Dt,I.matrixAutoUpdate===!0&&I.updateMatrix(),d.material.uniforms.uvTransform.value.copy(I.matrix),(m!==I||_!==I.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,m=I,_=I.version,g=i.toneMapping),d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null))}function b(C,N){C.getRGB(Tc,hu(i)),t.buffers.color.setClear(Tc.r,Tc.g,Tc.b,N,o)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(C,N=1){l.set(C),h=N,b(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(C){h=C,b(l,h)},render:w,addToRenderList:D,dispose:v}}function tS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null),o=r,l=!1;function h(q,O,Z,z,ie){let re=!1,te=_(q,z,Z,O);o!==te&&(o=te,f(o.object)),re=x(q,z,Z,ie),re&&w(q,z,Z,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(re||l)&&(l=!1,I(q,O,Z,z),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function d(){return i.createVertexArray()}function f(q){return i.bindVertexArray(q)}function m(q){return i.deleteVertexArray(q)}function _(q,O,Z,z){let ie=z.wireframe===!0,re=n[O.id];re===void 0&&(re={},n[O.id]=re);let te=q.isInstancedMesh===!0?q.id:0,we=re[te];we===void 0&&(we={},re[te]=we);let ae=we[Z.id];ae===void 0&&(ae={},we[Z.id]=ae);let me=ae[ie];return me===void 0&&(me=g(d()),ae[ie]=me),me}function g(q){let O=[],Z=[],z=[];for(let ie=0;ie<t;ie++)O[ie]=0,Z[ie]=0,z[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Z,attributeDivisors:z,object:q,attributes:{},index:null}}function x(q,O,Z,z){let ie=o.attributes,re=O.attributes,te=0,we=Z.getAttributes();for(let ae in we)if(we[ae].location>=0){let ve=ie[ae],We=re[ae];if(We===void 0&&(ae==="instanceMatrix"&&q.instanceMatrix&&(We=q.instanceMatrix),ae==="instanceColor"&&q.instanceColor&&(We=q.instanceColor)),ve===void 0||ve.attribute!==We||We&&ve.data!==We.data)return!0;te++}return o.attributesNum!==te||o.index!==z}function w(q,O,Z,z){let ie={},re=O.attributes,te=0,we=Z.getAttributes();for(let ae in we)if(we[ae].location>=0){let ve=re[ae];ve===void 0&&(ae==="instanceMatrix"&&q.instanceMatrix&&(ve=q.instanceMatrix),ae==="instanceColor"&&q.instanceColor&&(ve=q.instanceColor));let We={};We.attribute=ve,ve&&ve.data&&(We.data=ve.data),ie[ae]=We,te++}o.attributes=ie,o.attributesNum=te,o.index=z}function D(){let q=o.newAttributes;for(let O=0,Z=q.length;O<Z;O++)q[O]=0}function b(q){v(q,0)}function v(q,O){let Z=o.newAttributes,z=o.enabledAttributes,ie=o.attributeDivisors;Z[q]=1,z[q]===0&&(i.enableVertexAttribArray(q),z[q]=1),ie[q]!==O&&(i.vertexAttribDivisor(q,O),ie[q]=O)}function C(){let q=o.newAttributes,O=o.enabledAttributes;for(let Z=0,z=O.length;Z<z;Z++)O[Z]!==q[Z]&&(i.disableVertexAttribArray(Z),O[Z]=0)}function N(q,O,Z,z,ie,re,te){te===!0?i.vertexAttribIPointer(q,O,Z,ie,re):i.vertexAttribPointer(q,O,Z,z,ie,re)}function I(q,O,Z,z){D();let ie=z.attributes,re=Z.getAttributes(),te=O.defaultAttributeValues;for(let we in re){let ae=re[we];if(ae.location>=0){let me=ie[we];if(me===void 0&&(we==="instanceMatrix"&&q.instanceMatrix&&(me=q.instanceMatrix),we==="instanceColor"&&q.instanceColor&&(me=q.instanceColor)),me!==void 0){let ve=me.normalized,We=me.itemSize,Qe=e.get(me);if(Qe===void 0)continue;let ue=Qe.buffer,Le=Qe.type,Oe=Qe.bytesPerElement,ke=Le===i.INT||Le===i.UNSIGNED_INT||me.gpuType===Gl;if(me.isInterleavedBufferAttribute){let Te=me.data,Ke=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Nt=me.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let ge=0;ge<ae.locationSize;ge++)v(ae.location+ge,Te.meshPerAttribute);q.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ge=0;ge<ae.locationSize;ge++)b(ae.location+ge);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ge=0;ge<ae.locationSize;ge++)N(ae.location+ge,We/ae.locationSize,Le,ve,Ke*Oe,(Nt+We/ae.locationSize*ge)*Oe,ke)}else{if(me.isInstancedBufferAttribute){for(let Te=0;Te<ae.locationSize;Te++)v(ae.location+Te,me.meshPerAttribute);q.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Te=0;Te<ae.locationSize;Te++)b(ae.location+Te);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Te=0;Te<ae.locationSize;Te++)N(ae.location+Te,We/ae.locationSize,Le,ve,We*Oe,We/ae.locationSize*Te*Oe,ke)}}else if(te!==void 0){let ve=te[we];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(ae.location,ve);break;case 3:i.vertexAttrib3fv(ae.location,ve);break;case 4:i.vertexAttrib4fv(ae.location,ve);break;default:i.vertexAttrib1fv(ae.location,ve)}}}}C()}function k(){V();for(let q in n){let O=n[q];for(let Z in O){let z=O[Z];for(let ie in z){let re=z[ie];for(let te in re)m(re[te].object),delete re[te];delete z[ie]}}delete n[q]}}function F(q){if(n[q.id]===void 0)return;let O=n[q.id];for(let Z in O){let z=O[Z];for(let ie in z){let re=z[ie];for(let te in re)m(re[te].object),delete re[te];delete z[ie]}}delete n[q.id]}function S(q){for(let O in n){let Z=n[O];for(let z in Z){let ie=Z[z];if(ie[q.id]===void 0)continue;let re=ie[q.id];for(let te in re)m(re[te].object),delete re[te];delete ie[q.id]}}}function E(q){for(let O in n){let Z=n[O],z=q.isInstancedMesh===!0?q.id:0,ie=Z[z];if(ie!==void 0){for(let re in ie){let te=ie[re];for(let we in te)m(te[we].object),delete te[we];delete ie[re]}delete Z[z],Object.keys(Z).length===0&&delete n[O]}}}function V(){B(),l=!0,o!==r&&(o=r,f(o.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:h,reset:V,resetDefaultState:B,dispose:k,releaseStatesOfGeometry:F,releaseStatesOfObject:E,releaseStatesOfProgram:S,initAttributes:D,enableAttribute:b,disableUnusedAttributes:C}}function nS(i,e,t){let n;function r(d){n=d}function o(d,f){i.drawArrays(n,d,f),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawArraysInstanced(n,d,f,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,f,0,m);let g=0;for(let x=0;x<m;x++)g+=f[x];t.update(g,n,1)}this.setMode=r,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function iS(i,e,t,n){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(S){return!(S!==vi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(S){let E=S===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==zn&&S!==ii&&!E&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",m=d(f);m!==f&&(Ye("WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=i.getParameter(i.MAX_SAMPLES),F=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:l,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:w,maxTextureSize:D,maxCubemapSize:b,maxAttributes:v,maxVertexUniforms:C,maxVaryings:N,maxFragmentUniforms:I,maxSamples:k,samples:F}}function rS(i){let e=this,t=null,n=0,r=!1,o=!1,l=new $n,h=new it,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){let x=_.length!==0||g||n!==0||r;return r=g,n=_.length,x},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(_,g){t=m(_,g,0)},this.setState=function(_,g,x){let w=_.clippingPlanes,D=_.clipIntersection,b=_.clipShadows,v=i.get(_);if(!r||w===null||w.length===0||o&&!b)o?m(null):f();else{let C=o?0:n,N=C*4,I=v.clippingState||null;d.value=I,I=m(w,g,N,x);for(let k=0;k!==N;++k)I[k]=t[k];v.clippingState=I,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=C}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(_,g,x,w){let D=_!==null?_.length:0,b=null;if(D!==0){if(b=d.value,w!==!0||b===null){let v=x+D*4,C=g.matrixWorldInverse;h.getNormalMatrix(C),(b===null||b.length<v)&&(b=new Float32Array(v));for(let N=0,I=x;N!==D;++N,I+=4)l.copy(_[N]).applyMatrix4(C,h),l.normal.toArray(b,I),b[I+3]=l.constant}d.value=b,d.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,b}}var na=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Co(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ur(5,5,5),o=new Li({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Vr});o.uniforms.tEquirect.value=t;let l=new Lt(r,o),h=t.minFilter;return t.minFilter===mi&&(t.minFilter=In),new Is(1,10,this).update(e,l),t.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let o=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(o)}},dp=256,sS=3,oS=20,Np=256,Up=16,aS=3,lS=new H,cS=new rt,Rc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Is(1,10,null),this._boxMesh=new Lt(new ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,o={}){let{size:l=256,position:h=lS}=o,d=this._renderer;this._setSize(l);let f=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let _=d.autoClear,g=d.autoClearColor,x=d.autoClearDepth,w=d.autoClearStencil,D=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,D===null&&(e.background=d.getClearColor(cS));let b=new Is(n,r,m);return b.position.copy(h),b.update(d,e),d.autoClear=_,d.autoClearColor=g,d.autoClearDepth=x,d.autoClearStencil=w,e.background=D,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dp,au(e))}_fromTexture(e,t){e.mapping===$r||e.mapping===Ns?this._setSize(e.image.length===0?dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fp(e,!1,!1),n=Math.log2(e)-sS;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,o=this._cubeCamera;r.material=n,o.renderTarget=e,o.activeMipmapLevel=t;let l=e.width>>t;e.viewport.set(0,0,l,l),o.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$r||e.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hS(),this._integrationMaterial=uS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Up);for(let l=0;l<=n;l++){let h=i.lodToRoughness(l,n);if(l>n-aS)o.roughness.value=h,this._renderCube(e,l,this._integrationMaterial);else{let d=h>0?Math.log2(t)+.5*Math.log2(6/(Np*Math.pow(h,4)))+.5:0;r.roughness.value=h,r.lodBias.value=d,this._renderCube(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dS());let n=this._blurMaterial,r=n.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(o,0,n)}};function fp(i,e,t){return new na(i,{minFilter:mi,generateMipmaps:e,type:_i,colorSpace:mo,depthBuffer:t})}function ia(i,e,t){return new Li({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Mn,blending:Vr,depthTest:!1,depthWrite:!1})}function hS(){return ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Np}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uS(){return ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Up}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dS(){return ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function pp(){return ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mp(){return ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fS(i){let e=new WeakMap,t=new WeakMap,n=null;function r(g,x=!1){return g==null?null:x?l(g):o(g)}function o(g){if(g&&g.isTexture){let x=g.mapping;if(x===kl||x===Bl)if(e.has(g)){let w=e.get(g).texture;return h(w,g.mapping)}else{let w=g.image;if(w&&w.height>0){let D=new na(w.height);return D.fromEquirectangularTexture(i,g),e.set(g,D),g.addEventListener("dispose",f),h(D.texture,g.mapping)}else return null}}return g}function l(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let x=g.mapping,w=x===kl||x===Bl,D=x===$r||x===Ns;if(w||D){let b=t.get(g),v=b!==void 0?b.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return n===null&&(n=new Rc(i)),b=w?n.fromEquirectangular(g,b):n.fromCubemap(g,b),b.texture.pmremVersion=g.pmremVersion,t.set(g,b),b.texture;if(b!==void 0)return b.texture;{let C=g.image;return w&&C&&C.height>0||D&&C&&d(C)?(n===null&&(n=new Rc(i)),b=w?n.fromEquirectangular(g):n.fromCubemap(g),b.texture.pmremVersion=g.pmremVersion,t.set(g,b),g.addEventListener("dispose",m),b.texture):null}}}return g}function h(g,x){return x===kl?g.mapping=$r:x===Bl&&(g.mapping=Ns),g}function d(g){let x=0,w=6;for(let D=0;D<w;D++)g[D]!==void 0&&x++;return x===w}function f(g){let x=g.target;x.removeEventListener("dispose",f);let w=e.get(x);w!==void 0&&(e.delete(x),w.dispose())}function m(g){let x=g.target;x.removeEventListener("dispose",m);let w=t.get(x);w!==void 0&&(t.delete(x),w.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:_}}function pS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ho("WebGLRenderer: "+n+" extension not supported."),r}}}function mS(i,e,t,n){let r={},o=new WeakMap,l=new FinalizationRegistry(w=>delete r[w]);function h(w){d(w.target)}function d(w){w.index!==null&&e.remove(w.index);for(let b in w.attributes)e.remove(w.attributes[b]);w.removeEventListener("dispose",h),delete r[w.id],l.unregister(w);let D=o.get(w);D&&(e.remove(D),o.delete(w)),n.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function f(w,D){return r[D.id]!==void 0||(D.addEventListener("dispose",h),r[D.id]=new WeakRef(D),l.register(D,D.id,D),t.memory.geometries++),D}function m(w){let D=w.attributes;for(let b in D)e.update(D[b],i.ARRAY_BUFFER)}function _(w){let D=w.index,b=w.attributes.position,v=0;if(b===void 0)return;let C=D!==null?D.array.length:b.array.length/3-1,N=b.count>=65535?So:bo,I=new N(Math.ceil(C/3)*6,1),k=I.array;if(D!==null){let S=D.array;v=D.version;for(let E=0,V=0;E<C;E+=3){let B=S[E+0],q=S[E+1],O=S[E+2];k[V++]=B,k[V++]=q,k[V++]=q,k[V++]=O,k[V++]=O,k[V++]=B}}else{v=b.version;for(let S=0,E=0;S<C;S+=3){let V=S+0,B=S+1,q=S+2;k[E++]=V,k[E++]=B,k[E++]=B,k[E++]=q,k[E++]=q,k[E++]=V}}I.version=v;let F=o.get(w);F&&e.remove(F),o.set(w,I)}function g(w){let D=o.get(w);if(D){let b=w.index;b!==null&&D.version<b.version&&_(w)}else _(w);return o.get(w)}function x(){for(let w in r){let D=r[w].deref();D!==void 0&&d(D)}}return{get:f,update:m,getWireframeAttribute:g,dispose:x}}function gS(i,e,t){let n;function r(_){n=_}let o,l;function h(_){o=_.type,l=_.bytesPerElement}function d(_,g){i.drawElements(n,g,o,_*l),t.update(g,n,1)}function f(_,g,x){x!==0&&(i.drawElementsInstanced(n,g,o,_*l,x),t.update(g,n,x))}function m(_,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,_,0,x);let D=0;for(let b=0;b<x;b++)D+=g[b];t.update(D,n,1)}this.setMode=r,this.setIndex=h,this.render=d,this.renderInstances=f,this.renderMultiDraw=m}function _S(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,l,h){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=h*(o/3);break;case i.LINES:t.lines+=h*(o/2);break;case i.LINE_STRIP:t.lines+=h*(o-1);break;case i.LINE_LOOP:t.lines+=h*o;break;case i.POINTS:t.points+=h*o;break;default:Je("WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function vS(i,e,t){let n=new WeakMap,r=new $t;function o(l,h,d){let f=l.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=m!==void 0?m.length:0,g=n.get(h);if(g===void 0||g.count!==_){let V=function(){S.dispose(),n.delete(h),h.removeEventListener("dispose",V)};g!==void 0&&g.texture.dispose();let x=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,D=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],v=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],N=0;x===!0&&(N=1),w===!0&&(N=2),D===!0&&(N=3);let I=h.attributes.position.count*N,k=1;I>e.maxTextureSize&&(k=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let F=new Float32Array(I*k*4*_),S=new yo(F,I,k,_);S.type=ii,S.needsUpdate=!0;let E=N*4;for(let B=0;B<_;B++){let q=b[B],O=v[B],Z=C[B],z=I*k*4*B;for(let ie=0;ie<q.count;ie++){let re=ie*E;x===!0&&(r.fromBufferAttribute(q,ie),F[z+re+0]=r.x,F[z+re+1]=r.y,F[z+re+2]=r.z,F[z+re+3]=0),w===!0&&(r.fromBufferAttribute(O,ie),F[z+re+4]=r.x,F[z+re+5]=r.y,F[z+re+6]=r.z,F[z+re+7]=0),D===!0&&(r.fromBufferAttribute(Z,ie),F[z+re+8]=r.x,F[z+re+9]=r.y,F[z+re+10]=r.z,F[z+re+11]=Z.itemSize===4?r.w:1)}}g={count:_,texture:S,size:new qe(I,k)},n.set(h,g),h.addEventListener("dispose",V)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let x=0;for(let D=0;D<f.length;D++)x+=f[D];let w=h.morphTargetsRelative?1:1-x;d.getUniforms().setValue(i,"morphTargetBaseInfluence",w),d.getUniforms().setValue(i,"morphTargetInfluences",f)}d.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:o}}function yS(i,e,t,n,r){let o=new WeakMap;function l(f){let m=r.render.frame,_=f.geometry,g=e.get(f,_);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),o.get(f)!==m&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),o.set(f,m))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==m&&(x.update(),o.set(x,m))}return g}function h(){o=new WeakMap}function d(f){let m=f.target;m.removeEventListener("dispose",d),n.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:h}}var xS={[Hh]:"LINEAR_TONE_MAPPING",[Vh]:"REINHARD_TONE_MAPPING",[Wh]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};function bS(i,e,t,n,r,o){let l=new qn(e,t,{type:i,depthBuffer:r,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,d=null,f=null,m=new kt;m.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new _t([0,2,0,0,2,0],2));let _=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new Lt(m,_),x=new Bo(-1,1,1,-1,0,1),w=null,D=null,b=!1,v,C=null,N=[],I=!1;this.setSize=function(k,F){l.setSize(k,F),h!==null&&h.setSize(k,F),d!==null&&d.setSize(k,F);for(let S=0;S<N.length;S++){let E=N[S];E.setSize&&E.setSize(k,F)}},this.setEffects=function(k){N=k,I=N.length>0&&N[0].isRenderPass===!0;let F=l.width,S=l.height;N.length>0&&h===null&&(h=new qn(F,S,{type:_i,depthBuffer:!1,stencilBuffer:!1}),d=new qn(F,S,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&N.some(V=>V.needsDepthTexture===!0);E!==(l.depthTexture!==null)&&(E===!0&&f===null&&(f=new Zi(F,S),o===!0&&(f.format=Ji,f.type=qr)),l.dispose(),l.depthTexture=E?f:null,l.resolveDepthBuffer=E,l.storeMultisampledDepthBuffer=E);for(let V=0;V<N.length;V++){let B=N[V];B.setSize&&B.setSize(F,S),E&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(f)}},this.begin=function(k,F){if(b||k.toneMapping===Ni&&N.length===0)return!1;if(C=F,F!==null){let S=F.width,E=F.height;(l.width!==S||l.height!==E)&&this.setSize(S,E)}return I===!1&&k.setRenderTarget(l),v=k.toneMapping,k.toneMapping=Ni,!0},this.hasRenderPass=function(){return I},this.end=function(k,F){k.toneMapping=v,b=!0;let S=l,E=h;for(let V=0;V<N.length;V++){let B=N[V];B.enabled!==!1&&(B.render(k,E,S,F),B.needsSwap!==!1&&(S=E,E=E===h?d:h))}if(w!==k.outputColorSpace||D!==k.toneMapping){w=k.outputColorSpace,D=k.toneMapping,_.defines={},gt.getTransfer(w)===Dt&&(_.defines.SRGB_TRANSFER="");let V=xS[D];V&&(_.defines[V]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=S.texture,k.setRenderTarget(C),k.render(g,x),C=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),d!==null&&d.dispose(),m.dispose(),_.dispose()}}var Op=new Dn,kp=new Zi(1,1),Bp=new Po(1),zp=new yo,Gp=new gl,Hp=new Co,gp=[],_p=[],vp=new Float32Array(16),yp=new Float32Array(9),xp=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,o=gp[r];if(o===void 0&&(o=new Float32Array(r),gp[r]=o),e!==0){n.toArray(o,0);for(let l=1,h=0;l!==e;++l)h+=t,i[l].toArray(o,h)}return o}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pc(i,e){let t=_p[e];t===void 0&&(t=new Int32Array(e),_p[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function SS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function MS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function wS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function ES(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function TS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;xp.set(n),i.uniformMatrix2fv(this.addr,!1,xp),fn(t,n)}}function AS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;yp.set(n),i.uniformMatrix3fv(this.addr,!1,yp),fn(t,n)}}function RS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;vp.set(n),i.uniformMatrix4fv(this.addr,!1,vp),fn(t,n)}}function CS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function PS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function IS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function DS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function LS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function FS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function NS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function US(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function OS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_2D_SHADOW?o=Ic(kp):o=Op,t.setTexture2D(e||o,r)}function kS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Gp,r)}function BS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ic(Bp):o=Hp,t.setTextureCube(e||o,r)}function zS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||zp,r)}function GS(i){switch(i){case 5126:return SS;case 35664:return MS;case 35665:return wS;case 35666:return ES;case 35674:return TS;case 35675:return AS;case 35676:return RS;case 5124:case 35670:return CS;case 35667:case 35671:return PS;case 35668:case 35672:return IS;case 35669:case 35673:return DS;case 5125:return LS;case 36294:return FS;case 36295:return NS;case 36296:return US;case 35678:case 36198:case 36298:case 36306:case 35682:return OS;case 35679:case 36299:case 36307:return kS;case 35680:case 36300:case 36308:case 36293:return BS;case 36289:case 36303:case 36311:case 36292:return zS}}function HS(i,e){i.uniform1fv(this.addr,e)}function VS(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function WS(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function $S(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function qS(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function XS(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jS(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function YS(i,e){i.uniform1iv(this.addr,e)}function KS(i,e){i.uniform2iv(this.addr,e)}function ZS(i,e){i.uniform3iv(this.addr,e)}function JS(i,e){i.uniform4iv(this.addr,e)}function QS(i,e){i.uniform1uiv(this.addr,e)}function eM(i,e){i.uniform2uiv(this.addr,e)}function tM(i,e){i.uniform3uiv(this.addr,e)}function nM(i,e){i.uniform4uiv(this.addr,e)}function iM(i,e,t){let n=this.cache,r=e.length,o=Pc(t,r);dn(n,o)||(i.uniform1iv(this.addr,o),fn(n,o));let l;this.type===i.SAMPLER_2D_SHADOW?l=Ic(kp):l=Op;for(let h=0;h!==r;++h)t.setTexture2D(e[h]||l,o[h])}function rM(i,e,t){let n=this.cache,r=e.length,o=Pc(t,r);dn(n,o)||(i.uniform1iv(this.addr,o),fn(n,o));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||Gp,o[l])}function sM(i,e,t){let n=this.cache,r=e.length,o=Pc(t,r);dn(n,o)||(i.uniform1iv(this.addr,o),fn(n,o));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=Ic(Bp):l=Hp;for(let h=0;h!==r;++h)t.setTextureCube(e[h]||l,o[h])}function oM(i,e,t){let n=this.cache,r=e.length,o=Pc(t,r);dn(n,o)||(i.uniform1iv(this.addr,o),fn(n,o));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||zp,o[l])}function aM(i){switch(i){case 5126:return HS;case 35664:return VS;case 35665:return WS;case 35666:return $S;case 35674:return qS;case 35675:return XS;case 35676:return jS;case 5124:case 35670:return YS;case 35667:case 35671:return KS;case 35668:case 35672:return ZS;case 35669:case 35673:return JS;case 5125:return QS;case 36294:return eM;case 36295:return tM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return oM}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=GS(t.type)}},_u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aM(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let o=0,l=r.length;o!==l;++o){let h=r[o];h.setValue(e,t[h.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function bp(i,e){i.seq.push(e),i.map[e.id]=e}function lM(i,e,t){let n=i.name,r=n.length;for(pu.lastIndex=0;;){let o=pu.exec(n),l=pu.lastIndex,h=o[1],d=o[2]==="]",f=o[3];if(d&&(h=h|0),f===void 0||f==="["&&l+2===r){bp(t,f===void 0?new gu(h,i,e):new _u(h,i,e));break}else{let _=t.map[h];_===void 0&&(_=new vu(h),bp(t,_)),t=_}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let h=e.getActiveUniform(t,l),d=e.getUniformLocation(t,h.name);lM(h,d,this)}let r=[],o=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(l):o.push(l);r.length>0&&(this.seq=r.concat(o))}setValue(e,t,n,r){let o=this.map[t];o!==void 0&&o.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let o=0,l=t.length;o!==l;++o){let h=t[o],d=n[h.id];d.needsUpdate!==!1&&h.setValue(e,d.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,o=e.length;r!==o;++r){let l=e[r];l.id in t&&n.push(l)}return n}};function Sp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cM=37297,hM=0;function uM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let l=r;l<o;l++){let h=l+1;n.push(`${h===e?">":" "} ${h}: ${t[l]}`)}return n.join(`
`)}var Mp=new it;function dM(i){gt._getMatrix(Mp,gt.workingColorSpace,i);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case go:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let h=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+uM(i.getShaderSource(e),h)}else return o}function fM(i,e){let t=dM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pM={[Hh]:"Linear",[Vh]:"Reinhard",[Wh]:"Cineon",[$o]:"ACESFilmic",[qh]:"AgX",[Xh]:"Neutral",[$h]:"Custom"};function mM(i,e){let t=pM[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new H;function gM(){gt.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function vM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let o=i.getActiveAttrib(e,r),l=o.name,h=1;o.type===i.FLOAT_MAT2&&(h=2),o.type===i.FLOAT_MAT3&&(h=3),o.type===i.FLOAT_MAT4&&(h=4),t[l]={type:o.type,location:i.getAttribLocation(e,l),locationSize:h}}return t}function ta(i){return i!==""}function Ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xM=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(xM,bM)}function bM(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yu(t)}var SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(i){return i.replace(SM,MM)}function MM(i,e,t,n){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Rp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var wM={[Hr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function EM(i){return wM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TM={[Ns]:"ENVMAP_MODE_REFRACTION"};function AM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":TM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RM={[Gh]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Xf]:"ENVMAP_BLENDING_ADD"};function CM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":RM[i.combine]||"ENVMAP_BLENDING_NONE"}function PM(i,e,t,n){let r=i.getContext(),o=t.defines,l=t.vertexShader,h=t.fragmentShader,d=EM(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=AM(t),_=CM(t),g=_M(t),x=vM(o),w=r.createProgram(),D,b,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(D=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ta).join(`
`),D.length>0&&(D+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ta).join(`
`),b.length>0&&(b+=`
`)):(D=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),b=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?mM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,fM("linearToOutputTexel",t.outputColorSpace),gM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),l=yu(l),l=Ep(l,t),l=Tp(l,t),h=yu(h),h=Ep(h,t),h=Tp(h,t),l=Ap(l),h=Ap(h),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,D=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,b=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let C=v+D+l,N=v+b+h,I=Sp(r,r.VERTEX_SHADER,C),k=Sp(r,r.FRAGMENT_SHADER,N);r.attachShader(w,I),r.attachShader(w,k),t.index0AttributeName!==void 0?r.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(w,0,"position"),r.linkProgram(w);function F(B){if(i.debug.checkShaderErrors){let q=r.getProgramInfoLog(w)||"",O=r.getShaderInfoLog(I)||"",Z=r.getShaderInfoLog(k)||"",z=q.trim(),ie=O.trim(),re=Z.trim(),te=!0,we=!0;if(r.getProgramParameter(w,r.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,w,I,k);else{let ae=wp(r,I,"vertex"),me=wp(r,k,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(w,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+z+`
`+ae+`
`+me)}else z!==""?Ye("WebGLProgram: Program Info Log:",z):(ie===""||re==="")&&(we=!1);we&&(B.diagnostics={runnable:te,programLog:z,vertexShader:{log:ie,prefix:D},fragmentShader:{log:re,prefix:b}})}r.deleteShader(I),r.deleteShader(k),S=new Os(r,w),E=yM(r,w)}let S;this.getUniforms=function(){return S===void 0&&F(this),S};let E;this.getAttributes=function(){return E===void 0&&F(this),E};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=r.getProgramParameter(w,cM)),V},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hM++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=I,this.fragmentShader=k,this}var IM=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bu(e),t.set(e,n)),n}},bu=class{constructor(e){this.id=IM++,this.code=e,this.usedTimes=0}};function DM(i){return i===yr||i===Zo||i===Jo}function LM(i,e,t,n,r,o){let l=new Ts,h=new xu,d=new Set,f=[],m=new Map,_=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return d.add(S),S===0?"uv":`uv${S}`}function w(S,E,V,B,q,O){let Z=B.fog,z=q.geometry,ie=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,re=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,te=e.get(S.envMap||ie,re),we=g[S.type],ae=n.precision;S.precision!==null&&(ae=n.getMaxPrecision(S.precision),ae!==S.precision&&Ye("WebGLProgram.getParameters:",S.precision,"not supported, using",ae,"instead."));let me=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ve=me!==void 0?me.length:0,We=0;z.morphAttributes.position!==void 0&&(We=1),z.morphAttributes.normal!==void 0&&(We=2),z.morphAttributes.color!==void 0&&(We=3);let Qe,ue,Le,Oe;if(we){let Ce=Oi[we];Qe=Ce.vertexShader,ue=Ce.fragmentShader}else{Qe=S.vertexShader,ue=S.fragmentShader;let Ce=h.getVertexShaderStage(S),St=h.getFragmentShaderStage(S);h.update(S,Ce,St),Le=Ce.id,Oe=St.id}let ke=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Ke=q.isInstancedMesh===!0,Nt=q.isBatchedMesh===!0,ge=!!S.map,Ue=!!S.matcap,Ct=!!te,at=Ct&&te.isPMREMTexture===!0,Ut=!!S.aoMap,Kt=!!S.lightMap,en=!!S.bumpMap&&S.wireframe===!1,Bt=!!S.normalMap,Zn=!!S.displacementMap,tn=!!S.emissiveMap,Un=!!S.metalnessMap,nn=!!S.roughnessMap,gn=S.anisotropy>0,X=S.clearcoat>0,rn=S.diffuseRoughness>0,Ot=S.dispersion>0,Ft=S.retroreflectivity>0,Se=S.iridescence>0,Mt=S.sheen>0,Xe=S.transmission>0,et=gn&&!!S.anisotropyMap,U=X&&!!S.clearcoatMap,A=X&&!!S.clearcoatNormalMap,ee=X&&!!S.clearcoatRoughnessMap,Me=rn&&!!S.diffuseRoughnessMap,pe=Se&&!!S.iridescenceMap,Ae=Se&&!!S.iridescenceThicknessMap,Ie=Mt&&!!S.sheenColorMap,le=Mt&&!!S.sheenRoughnessMap,ce=!!S.specularMap,Re=!!S.specularColorMap,G=!!S.specularIntensityMap,de=Xe&&!!S.transmissionMap,se=Xe&&!!S.thicknessMap,Ee=!!S.gradientMap,Y=!!S.alphaMap,K=S.alphaTest>0,He=!!S.alphaHash,st=!!S.extensions,ye=Ni;S.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Ve=at?te.isCompressedCubeTexture?te.image[0].mipmaps:te.mipmaps:null,ot={shaderID:we,shaderType:S.type,shaderName:S.name,vertexShader:Qe,fragmentShader:ue,defines:S.defines,customVertexShaderID:Le,customFragmentShaderID:Oe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:ae,batching:Nt,batchingColor:Nt&&q._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&q.instanceColor!==null,instancingMorph:Ke&&q.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:ge,matcap:Ue,envMap:Ct,envMapMode:Ct&&te.mapping,envMapPMREM:at,envMapMaxLod:at?Ve.length-1:null,envMapSize:at?Ve[0].width:null,aoMap:Ut,lightMap:Kt,bumpMap:en,normalMap:Bt,displacementMap:Zn,emissiveMap:tn,normalMapObjectSpace:Bt&&S.normalMapType===Kf,normalMapTangentSpace:Bt&&S.normalMapType===wc,packedNormalMap:Bt&&S.normalMapType===wc&&DM(S.normalMap.format),metalnessMap:Un,roughnessMap:nn,anisotropy:gn,anisotropyMap:et,clearcoat:X,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:ee,diffuseRoughness:rn,diffuseRoughnessMap:Me,dispersion:Ot,retroreflection:Ft,iridescence:Se,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:Mt,sheenColorMap:Ie,sheenRoughnessMap:le,specularMap:ce,specularColorMap:Re,specularIntensityMap:G,transmission:Xe,transmissionMap:de,thicknessMap:se,gradientMap:Ee,opaque:S.transparent===!1&&S.blending===Fs&&S.alphaToCoverage===!1,alphaMap:Y,alphaTest:K,alphaHash:He,combine:S.combine,mapUv:ge&&x(S.map.channel),aoMapUv:Ut&&x(S.aoMap.channel),lightMapUv:Kt&&x(S.lightMap.channel),bumpMapUv:en&&x(S.bumpMap.channel),normalMapUv:Bt&&x(S.normalMap.channel),displacementMapUv:Zn&&x(S.displacementMap.channel),emissiveMapUv:tn&&x(S.emissiveMap.channel),metalnessMapUv:Un&&x(S.metalnessMap.channel),roughnessMapUv:nn&&x(S.roughnessMap.channel),anisotropyMapUv:et&&x(S.anisotropyMap.channel),clearcoatMapUv:U&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&x(S.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:le&&x(S.sheenRoughnessMap.channel),specularMapUv:ce&&x(S.specularMap.channel),specularColorMapUv:Re&&x(S.specularColorMap.channel),specularIntensityMapUv:G&&x(S.specularIntensityMap.channel),transmissionMapUv:de&&x(S.transmissionMap.channel),thicknessMapUv:se&&x(S.thicknessMap.channel),alphaMapUv:Y&&x(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Bt||gn),vertexNormals:!!z.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!z.attributes.uv&&(ge||Y),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||z.attributes.normal===void 0&&Bt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Te,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:We,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:ge&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===Dt,decodeVideoTextureEmissive:tn&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===Dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fi,flipSided:S.side===Mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:st&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&S.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ot.vertexUv1s=d.has(1),ot.vertexUv2s=d.has(2),ot.vertexUv3s=d.has(3),d.clear(),ot}function D(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let V in S.defines)E.push(V),E.push(S.defines[V]);return S.isRawShaderMaterial===!1&&(b(E,S),v(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function b(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapPMREM),S.push(E.envMapMaxLod),S.push(E.envMapSize),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.diffuseRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.numSunLights),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numSunLightShadows),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.numLightProbeGrids),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function v(S,E){l.disableAll(),E.instancing&&l.enable(0),E.instancingColor&&l.enable(1),E.instancingMorph&&l.enable(2),E.matcap&&l.enable(3),E.envMap&&l.enable(4),E.normalMapObjectSpace&&l.enable(5),E.normalMapTangentSpace&&l.enable(6),E.clearcoat&&l.enable(7),E.iridescence&&l.enable(8),E.alphaTest&&l.enable(9),E.vertexColors&&l.enable(10),E.vertexAlphas&&l.enable(11),E.vertexUv1s&&l.enable(12),E.vertexUv2s&&l.enable(13),E.vertexUv3s&&l.enable(14),E.vertexTangents&&l.enable(15),E.anisotropy&&l.enable(16),E.alphaHash&&l.enable(17),E.batching&&l.enable(18),E.dispersion&&l.enable(19),E.retroreflection&&l.enable(24),E.diffuseRoughness&&l.enable(25),E.batchingColor&&l.enable(20),E.gradientMap&&l.enable(21),E.packedNormalMap&&l.enable(22),E.vertexNormals&&l.enable(23),S.push(l.mask),l.disableAll(),E.fog&&l.enable(0),E.useFog&&l.enable(1),E.flatShading&&l.enable(2),E.logarithmicDepthBuffer&&l.enable(3),E.reversedDepthBuffer&&l.enable(4),E.skinning&&l.enable(5),E.morphTargets&&l.enable(6),E.morphNormals&&l.enable(7),E.morphColors&&l.enable(8),E.premultipliedAlpha&&l.enable(9),E.shadowMapEnabled&&l.enable(10),E.doubleSided&&l.enable(11),E.flipSided&&l.enable(12),E.useDepthPacking&&l.enable(13),E.dithering&&l.enable(14),E.transmission&&l.enable(15),E.sheen&&l.enable(16),E.opaque&&l.enable(17),E.pointsUvs&&l.enable(18),E.decodeVideoTexture&&l.enable(19),E.decodeVideoTextureEmissive&&l.enable(20),E.alphaToCoverage&&l.enable(21),E.numLightProbeGrids>0&&l.enable(22),E.hasPositionAttribute&&l.enable(23),S.push(l.mask)}function C(S){let E=g[S.type],V;if(E){let B=Oi[E];V=cp.clone(B.uniforms)}else V=S.uniforms;return V}function N(S,E){let V=m.get(E);return V!==void 0?++V.usedTimes:(V=new PM(i,E,S,r),f.push(V),m.set(E,V)),V}function I(S){if(--S.usedTimes===0){let E=f.indexOf(S);f[E]=f[f.length-1],f.pop(),m.delete(S.cacheKey),S.destroy()}}function k(S){h.remove(S)}function F(){h.dispose()}return{getParameters:w,getProgramCacheKey:D,getUniforms:C,acquireProgram:N,releaseProgram:I,releaseShaderCache:k,programs:f,dispose:F}}function FM(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let h=i.get(l);return h===void 0&&(h={},i.set(l,h)),h}function n(l){i.delete(l)}function r(l,h,d){i.get(l)[h]=d}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:o}}function NM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pp(){let i=[],e=0,t=[],n=[],r=[];function o(){e=0,t.length=0,n.length=0,r.length=0}function l(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function h(g,x,w,D,b,v){let C=i[e];return C===void 0?(C={id:g.id,object:g,geometry:x,material:w,materialVariant:l(g),groupOrder:D,renderOrder:g.renderOrder,z:b,group:v},i[e]=C):(C.id=g.id,C.object=g,C.geometry=x,C.material=w,C.materialVariant=l(g),C.groupOrder=D,C.renderOrder=g.renderOrder,C.z=b,C.group=v),e++,C}function d(g,x,w,D,b,v,C){C.reversedDepth===!0&&(b=-b);let N=h(g,x,w,D,b,v);w.transmission>0?n.push(N):w.transparent===!0?r.push(N):t.push(N)}function f(g,x,w,D,b,v){let C=h(g,x,w,D,b,v);w.transmission>0?n.unshift(C):w.transparent===!0?r.unshift(C):t.unshift(C)}function m(g,x){t.length>1&&t.sort(g||NM),n.length>1&&n.sort(x||Cp),r.length>1&&r.sort(x||Cp)}function _(){for(let g=e,x=i.length;g<x;g++){let w=i[g];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:n,transparent:r,init:o,push:d,unshift:f,finish:_,sort:m}}function UM(){let i=new WeakMap;function e(n,r){let o=i.get(n),l;return o===void 0?(l=new Pp,i.set(n,[l])):r>=o.length?(l=new Pp,o.push(l)):l=o[r],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function OM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new rt};break;case"SpotLight":t={position:new H,direction:new H,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function kM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var BM=0;function zM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function GM(i){let e=new OM,t=kM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new H);let r=new H,o=new xt,l=new xt;function h(f){let m=0,_=0,g=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let x=0,w=0,D=0,b=0,v=0,C=0,N=0,I=0,k=0,F=0,S=0,E=0,V=0,B=0;f.sort(zM);for(let O=0,Z=f.length;O<Z;O++){let z=f[O],ie=z.color,re=z.intensity,te=z.distance,we=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===yr?we=z.shadow.map.texture:we=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)m+=ie.r*re,_+=ie.g*re,g+=ie.b*re;else if(z.isLightProbe){for(let ae=0;ae<9;ae++)n.probe[ae].addScaledVector(z.sh.coefficients[ae],re);B++}else if(z.isSunLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let me=z.shadow,ve=t.get(z);ve.shadowIntensity=me.intensity,ve.shadowBias=me.bias,ve.shadowNormalBias=me.normalBias,ve.shadowRadius=me.radius,ve.shadowMapSize.copy(me.mapSize).multiply(me.getFrameExtents()),n.sunShadow[w]=ve,n.sunShadowMap[w]=we;let We=me.getViewportCount();for(let Qe=0;Qe<We;Qe++)n.sunShadowMatrix[D+Qe]=me.getMatrix(Qe),n.sunShadowCascade[D+Qe]=me._cascadeData[Qe];D+=We,w++}n.sun[x]=ae,x++}else if(z.isDirectionalLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let me=z.shadow,ve=t.get(z);ve.shadowIntensity=me.intensity,ve.shadowBias=me.bias,ve.shadowNormalBias=me.normalBias,ve.shadowRadius=me.radius,ve.shadowMapSize=me.mapSize,n.directionalShadow[b]=ve,n.directionalShadowMap[b]=we,n.directionalShadowMatrix[b]=z.shadow.matrix,k++}n.directional[b]=ae,b++}else if(z.isSpotLight){let ae=e.get(z);ae.position.setFromMatrixPosition(z.matrixWorld),ae.color.copy(ie).multiplyScalar(re),ae.distance=te,ae.coneCos=Math.cos(z.angle),ae.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ae.decay=z.decay,n.spot[C]=ae;let me=z.shadow;if(z.map&&(n.spotLightMap[E]=z.map,E++,me.updateMatrices(z),z.castShadow&&V++),n.spotLightMatrix[C]=me.matrix,z.castShadow){let ve=t.get(z);ve.shadowIntensity=me.intensity,ve.shadowBias=me.bias,ve.shadowNormalBias=me.normalBias,ve.shadowRadius=me.radius,ve.shadowMapSize=me.mapSize,n.spotShadow[C]=ve,n.spotShadowMap[C]=we,S++}C++}else if(z.isRectAreaLight){let ae=e.get(z);ae.color.copy(ie).multiplyScalar(re),ae.halfWidth.set(z.width*.5,0,0),ae.halfHeight.set(0,z.height*.5,0),n.rectArea[N]=ae,N++}else if(z.isPointLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),ae.distance=z.distance,ae.decay=z.decay,z.castShadow){let me=z.shadow,ve=t.get(z);ve.shadowIntensity=me.intensity,ve.shadowBias=me.bias,ve.shadowNormalBias=me.normalBias,ve.shadowRadius=me.radius,ve.shadowMapSize=me.mapSize,ve.shadowCameraNear=me.camera.near,ve.shadowCameraFar=me.camera.far,n.pointShadow[v]=ve,n.pointShadowMap[v]=we,n.pointShadowMatrix[v]=z.shadow.matrix,F++}n.point[v]=ae,v++}else if(z.isHemisphereLight){let ae=e.get(z);ae.skyColor.copy(z.color).multiplyScalar(re),ae.groundColor.copy(z.groundColor).multiplyScalar(re),n.hemi[I]=ae,I++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=_,n.ambient[2]=g;let q=n.hash;(q.sunLength!==x||q.directionalLength!==b||q.pointLength!==v||q.spotLength!==C||q.rectAreaLength!==N||q.hemiLength!==I||q.numSunShadows!==w||q.numDirectionalShadows!==k||q.numPointShadows!==F||q.numSpotShadows!==S||q.numSpotMaps!==E||q.numLightProbes!==B)&&(n.sun.length=x,n.directional.length=b,n.spot.length=C,n.rectArea.length=N,n.point.length=v,n.hemi.length=I,n.sunShadow.length=w,n.sunShadowMap.length=w,n.sunShadowMatrix.length=D,n.sunShadowCascade.length=D,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.directionalShadowMatrix.length=k,n.pointShadow.length=F,n.pointShadowMap.length=F,n.pointShadowMatrix.length=F,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+E-V,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=V,n.numLightProbes=B,q.sunLength=x,q.directionalLength=b,q.pointLength=v,q.spotLength=C,q.rectAreaLength=N,q.hemiLength=I,q.numSunShadows=w,q.numDirectionalShadows=k,q.numPointShadows=F,q.numSpotShadows=S,q.numSpotMaps=E,q.numLightProbes=B,n.version=BM++)}function d(f,m){let _=0,g=0,x=0,w=0,D=0,b=0,v=m.matrixWorldInverse;for(let C=0,N=f.length;C<N;C++){let I=f[C];if(I.isSunLight){let k=n.sun[_];k.direction.setFromMatrixPosition(I.matrixWorld),k.direction.transformDirection(v),_++}else if(I.isDirectionalLight){let k=n.directional[g];k.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),k.direction.sub(r),k.direction.transformDirection(v),g++}else if(I.isSpotLight){let k=n.spot[w];k.position.setFromMatrixPosition(I.matrixWorld),k.position.applyMatrix4(v),k.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),k.direction.sub(r),k.direction.transformDirection(v),w++}else if(I.isRectAreaLight){let k=n.rectArea[D];k.position.setFromMatrixPosition(I.matrixWorld),k.position.applyMatrix4(v),l.identity(),o.copy(I.matrixWorld),o.premultiply(v),l.extractRotation(o),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),k.halfWidth.applyMatrix4(l),k.halfHeight.applyMatrix4(l),D++}else if(I.isPointLight){let k=n.point[x];k.position.setFromMatrixPosition(I.matrixWorld),k.position.applyMatrix4(v),x++}else if(I.isHemisphereLight){let k=n.hemi[b];k.direction.setFromMatrixPosition(I.matrixWorld),k.direction.transformDirection(v),b++}}}return{setup:h,setupView:d,state:n}}function Ip(i){let e=new GM(i),t=[],n=[],r=[];function o(_){m.camera=_,t.length=0,n.length=0,r.length=0}function l(_){_.isLightProbeGrid?r.push(_):t.push(_)}function h(_){n.push(_)}function d(){e.setup(t),r.sort((_,g)=>_.priority-g.priority||_.id-g.id)}function f(_){e.setupView(t,_)}let m={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:m,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:h}}function HM(i){let e=new WeakMap;function t(r,o=0){let l=e.get(r),h;return l===void 0?(h=new Ip(i),e.set(r,[h])):o>=l.length?(h=new Ip(i),l.push(h)):h=l[o],h}function n(){e=new WeakMap}return{get:t,dispose:n}}var VM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$M=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],qM=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Dp=new xt,ea=new H,mu=new H;function XM(i,e,t){let n=new hr,r=new qe,o=new qe,l=new $t,h=new wl,d=new El,f={},m=t.maxTextureSize,_={[vr]:Mn,[Mn]:vr,[Fi]:Fi},g=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:VM,fragmentShader:WM}),x=g.clone();x.defines.HORIZONTAL_PASS=1;let w=new kt;w.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let D=new Lt(w,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let v=this.type;this.render=function(F,S,E){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||F.length===0)return;this.type===Af&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let V=i.getRenderTarget(),B=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Vr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Z=v!==this.type;Z&&S.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(ie=>ie.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,ie=F.length;z<ie;z++){let re=F[z],te=re.shadow;if(te===void 0){Ye("WebGLShadowMap:",re,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;r.copy(te.mapSize);let we=te.getFrameExtents();r.multiply(we),o.copy(te.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(o.x=Math.floor(m/we.x),r.x=o.x*we.x,te.mapSize.x=o.x),r.y>m&&(o.y=Math.floor(m/we.y),r.y=o.y*we.y,te.mapSize.y=o.y));let ae=i.state.buffers.depth.getReversed();if(te.camera._reversedDepth=ae,te.map===null||Z===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===Ls){if(re.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new qn(r.x,r.y,{format:yr,type:_i,minFilter:In,magFilter:In,generateMipmaps:!1}),te.map.texture.name=re.name+".shadowMap",te.map.depthTexture=new Zi(r.x,r.y,ii),te.map.depthTexture.name=re.name+".shadowMapDepth",te.map.depthTexture.format=Yi,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=xn,te.map.depthTexture.magFilter=xn}else re.isPointLight?(te.map=new na(r.x),te.map.depthTexture=new Po(r.x,gi)):(te.map=new qn(r.x,r.y),te.map.depthTexture=new Zi(r.x,r.y,gi)),te.map.depthTexture.name=re.name+".shadowMap",te.map.depthTexture.format=Yi,this.type===Hr?(te.map.depthTexture.compareFunction=ae?nu:tu,te.map.depthTexture.minFilter=In,te.map.depthTexture.magFilter=In):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=xn,te.map.depthTexture.magFilter=xn);te.camera.updateProjectionMatrix()}te.map.isWebGLCubeRenderTarget!==!0&&(te.map.width!==r.x||te.map.height!==r.y)&&te.map.setSize(r.x,r.y);let me=te.map.isWebGLCubeRenderTarget?6:te.getViewportCount();re.isPointLight!==!0&&te.updateMatrices(re,E);let ve=(te.camera.layers.mask&4294967294)!==0?te.camera.layers:E.layers;for(let We=0;We<me;We++){let Qe=te.getCamera(We);if(re.isPointLight){let ue=te.camera,Le=te.matrix,Oe=re.distance||ue.far;Oe!==ue.far&&(ue.far=Oe,ue.updateProjectionMatrix()),ea.setFromMatrixPosition(re.matrixWorld),ue.position.copy(ea),mu.copy(ue.position),mu.add($M[We]),ue.up.copy(qM[We]),ue.lookAt(mu),ue.updateMatrixWorld(),Le.makeTranslation(-ea.x,-ea.y,-ea.z),Dp.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),te._frustum.setFromProjectionMatrix(Dp,ue.coordinateSystem,ue.reversedDepth)}if(te.map.isWebGLCubeRenderTarget)i.setRenderTarget(te.map,We),i.clear();else{We===0&&(i.setRenderTarget(te.map),i.clear());let ue=te.getViewport(We);l.set(o.x*ue.x,o.y*ue.y,o.x*ue.z,o.y*ue.w),O.viewport(l)}n=te.getFrustum(We),I(S,E,Qe,re,ve,this.type)}te.isPointLightShadow!==!0&&this.type===Ls&&C(te,E),te.needsUpdate=!1}v=this.type,b.needsUpdate=!1,i.setRenderTarget(V,B,q)};function C(F,S){let E=e.update(D);g.defines.VSM_SAMPLES!==F.blurSamples&&(g.defines.VSM_SAMPLES=F.blurSamples,x.defines.VSM_SAMPLES=F.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),F.mapPass===null?F.mapPass=new qn(r.x,r.y,{format:yr,type:_i}):(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)&&F.mapPass.setSize(F.map.width,F.map.height),g.uniforms.shadow_pass.value=F.map.depthTexture,g.uniforms.resolution.value.set(F.map.width,F.map.height),g.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(S,null,E,g,D,null),x.uniforms.shadow_pass.value=F.mapPass.texture,x.uniforms.resolution.value.set(F.map.width,F.map.height),x.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(S,null,E,x,D,null)}function N(F,S,E,V){let B=null,q=E.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(q!==void 0)B=q;else if(B=E.isPointLight===!0?d:h,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let O=B.uuid,Z=S.uuid,z=f[O];z===void 0&&(z={},f[O]=z);let ie=z[Z];ie===void 0&&(ie=B.clone(),z[Z]=ie,S.addEventListener("dispose",k)),B=ie}if(B.visible=S.visible,B.wireframe=S.wireframe,V===Ls?B.side=S.shadowSide!==null?S.shadowSide:S.side:B.side=S.shadowSide!==null?S.shadowSide:_[S.side],B.alphaMap=S.alphaMap,B.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,B.map=S.map,B.clipShadows=S.clipShadows,B.clippingPlanes=S.clippingPlanes,B.clipIntersection=S.clipIntersection,B.displacementMap=S.displacementMap,B.displacementScale=S.displacementScale,B.displacementBias=S.displacementBias,B.wireframeLinewidth=S.wireframeLinewidth,B.linewidth=S.linewidth,E.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let O=i.properties.get(B);O.light=E}return B}function I(F,S,E,V,B,q){if(F.visible===!1)return;if(F.layers.test(B)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&q===Ls)&&(!F.frustumCulled||F.intersectsFrustum(n))){F.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,F.matrixWorld);let z=e.update(F),ie=F.material;if(Array.isArray(ie)){let re=z.groups;for(let te=0,we=re.length;te<we;te++){let ae=re[te],me=ie[ae.materialIndex];if(me&&me.visible){let ve=N(F,me,V,q);F.onBeforeShadow(i,F,S,E,z,ve,ae),i.renderBufferDirect(E,null,z,ve,F,ae),F.onAfterShadow(i,F,S,E,z,ve,ae)}}}else if(ie.visible){let re=N(F,ie,V,q);F.onBeforeShadow(i,F,S,E,z,re,null),i.renderBufferDirect(E,null,z,re,F,null),F.onAfterShadow(i,F,S,E,z,re,null)}}let Z=F.children;for(let z=0,ie=Z.length;z<ie;z++)I(Z[z],S,E,V,B,q)}function k(F){F.target.removeEventListener("dispose",k);for(let E in f){let V=f[E],B=F.target.uuid;B in V&&(V[B].dispose(),delete V[B])}}}function jM(i,e){function t(){let G=!1,de=new $t,se=null,Ee=new $t(0,0,0,0);return{setMask:function(Y){se!==Y&&!G&&(i.colorMask(Y,Y,Y,Y),se=Y)},setLocked:function(Y){G=Y},setClear:function(Y,K,He,st,ye){ye===!0&&(Y*=st,K*=st,He*=st),de.set(Y,K,He,st),Ee.equals(de)===!1&&(i.clearColor(Y,K,He,st),Ee.copy(de))},reset:function(){G=!1,se=null,Ee.set(-1,0,0,0)}}}function n(){let G=!1,de=!1,se=null,Ee=null,Y=null;return{setReversed:function(K){if(de!==K){let He=e.get("EXT_clip_control");K?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),de=K;let st=Y;Y=null,this.setClear(st)}},getReversed:function(){return de},setTest:function(K){K?Te(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(K){se!==K&&!G&&(i.depthMask(K),se=K)},setFunc:function(K){if(de&&(K=op[K]),Ee!==K){switch(K){case sl:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case hl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=K}},setLocked:function(K){G=K},setClear:function(K){Y!==K&&(Y=K,de&&(K=1-K),i.clearDepth(K))},reset:function(){G=!1,se=null,Ee=null,Y=null,de=!1}}}function r(){let G=!1,de=null,se=null,Ee=null,Y=null,K=null,He=null,st=null,ye=null;return{setTest:function(Ve){G||(Ve?Te(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(Ve){de!==Ve&&!G&&(i.stencilMask(Ve),de=Ve)},setFunc:function(Ve,ot,Ce){(se!==Ve||Ee!==ot||Y!==Ce)&&(i.stencilFunc(Ve,ot,Ce),se=Ve,Ee=ot,Y=Ce)},setOp:function(Ve,ot,Ce){(K!==Ve||He!==ot||st!==Ce)&&(i.stencilOp(Ve,ot,Ce),K=Ve,He=ot,st=Ce)},setLocked:function(Ve){G=Ve},setClear:function(Ve){ye!==Ve&&(i.clearStencil(Ve),ye=Ve)},reset:function(){G=!1,de=null,se=null,Ee=null,Y=null,K=null,He=null,st=null,ye=null}}}let o=new t,l=new n,h=new r,d={},f=new WeakMap,m={},_={},g={},x=new WeakMap,w=[],D=null,b=!1,v=null,C=null,N=null,I=null,k=null,F=null,S=null,E=new rt(0,0,0),V=0,B=!1,q=null,O=null,Z=null,z=null,ie=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,we=0,ae=i.getParameter(i.VERSION);ae.indexOf("WebGL")!==-1?(we=parseFloat(/^WebGL (\d)/.exec(ae)[1]),te=we>=1):ae.indexOf("OpenGL ES")!==-1&&(we=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),te=we>=2);let me=null,ve={},We=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),ue=new $t().fromArray(We),Le=new $t().fromArray(Qe);function Oe(G,de,se,Ee){let Y=new Uint8Array(4),K=i.createTexture();i.bindTexture(G,K),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<se;He++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(de+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return K}let ke={};ke[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Te(i.DEPTH_TEST),l.setFunc(xs),en(!1),Bt(Nh),Te(i.CULL_FACE),Ut(Vr);function Te(G){m[G]!==!0&&(i.enable(G),m[G]=!0)}function Ke(G){m[G]!==!1&&(i.disable(G),m[G]=!1)}function Nt(G,de){return g[G]!==de?(i.bindFramebuffer(G,de),g[G]=de,G===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=de),G===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=de),!0):!1}function ge(G,de){let se=w,Ee=!1;if(G){se=x.get(de),se===void 0&&(se=[],x.set(de,se));let Y=G.textures;if(se.length!==Y.length||se[0]!==i.COLOR_ATTACHMENT0){for(let K=0,He=Y.length;K<He;K++)se[K]=i.COLOR_ATTACHMENT0+K;se.length=Y.length,Ee=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(se)}function Ue(G){return D!==G?(i.useProgram(G),D=G,!0):!1}let Ct={[Wr]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};Ct[If]=i.MIN,Ct[Df]=i.MAX;let at={[Lf]:i.ZERO,[Ff]:i.ONE,[Nf]:i.SRC_COLOR,[Bh]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[Uf]:i.ONE_MINUS_SRC_COLOR,[zh]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[$f]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(G,de,se,Ee,Y,K,He,st,ye,Ve){if(G===Vr){b===!0&&(Ke(i.BLEND),b=!1);return}if(b===!1&&(Te(i.BLEND),b=!0),G!==Rf){if(G!==v||Ve!==B){if((C!==Wr||k!==Wr)&&(i.blendEquation(i.FUNC_ADD),C=Wr,k=Wr),Ve)switch(G){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uh:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",G);break}else switch(G){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oh:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",G);break}N=null,I=null,F=null,S=null,E.set(0,0,0),V=0,v=G,B=Ve}return}Y=Y||de,K=K||se,He=He||Ee,(de!==C||Y!==k)&&(i.blendEquationSeparate(Ct[de],Ct[Y]),C=de,k=Y),(se!==N||Ee!==I||K!==F||He!==S)&&(i.blendFuncSeparate(at[se],at[Ee],at[K],at[He]),N=se,I=Ee,F=K,S=He),(st.equals(E)===!1||ye!==V)&&(i.blendColor(st.r,st.g,st.b,ye),E.copy(st),V=ye),v=G,B=!1}function Kt(G,de){G.side===Fi?Ke(i.CULL_FACE):Te(i.CULL_FACE);let se=G.side===Mn;de&&(se=!se),en(se),G.blending===Fs&&G.transparent===!1?Ut(Vr):Ut(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),o.setMask(G.colorWrite);let Ee=G.stencilWrite;h.setTest(Ee),Ee&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),tn(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function en(G){q!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),q=G)}function Bt(G){G!==Ef?(Te(i.CULL_FACE),G!==O&&(G===Nh?i.cullFace(i.BACK):G===Tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),O=G}function Zn(G){G!==Z&&(te&&i.lineWidth(G),Z=G)}function tn(G,de,se){G?(Te(i.POLYGON_OFFSET_FILL),(z!==de||ie!==se)&&(z=de,ie=se,l.getReversed()&&(de=-de,se=-se),i.polygonOffset(de,se))):Ke(i.POLYGON_OFFSET_FILL)}function Un(G){G?Te(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function nn(G){G===void 0&&(G=i.TEXTURE0+re-1),me!==G&&(i.activeTexture(G),me=G)}function gn(G,de,se){se===void 0&&(me===null?se=i.TEXTURE0+re-1:se=me);let Ee=ve[se];Ee===void 0&&(Ee={type:void 0,texture:void 0},ve[se]=Ee),(Ee.type!==G||Ee.texture!==de)&&(me!==se&&(i.activeTexture(se),me=se),i.bindTexture(G,de||ke[G]),Ee.type=G,Ee.texture=de)}function X(){let G=ve[me];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function rn(){try{i.compressedTexImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function Ot(){try{i.compressedTexImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function Ft(){try{i.texSubImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function Se(){try{i.texSubImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function et(){try{i.texStorage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function U(){try{i.texStorage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function A(){try{i.texImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function ee(){try{i.texImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function Me(G){return _[G]!==void 0?_[G]:i.getParameter(G)}function pe(G,de){_[G]!==de&&(i.pixelStorei(G,de),_[G]=de)}function Ae(G){ue.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ue.copy(G))}function Ie(G){Le.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Le.copy(G))}function le(G,de){let se=f.get(de);se===void 0&&(se=new WeakMap,f.set(de,se));let Ee=se.get(G);Ee===void 0&&(Ee=i.getUniformBlockIndex(de,G.name),i.uniformBlockBinding(de,Ee,Ee),se.set(G,Ee))}function ce(G,de,se){let Y=f.get(de).get(G);d[Y]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Y,se),d[Y]=se)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},_={},me=null,ve={},g={},d={},x=new WeakMap,w=[],D=null,b=!1,v=null,C=null,N=null,I=null,k=null,F=null,S=null,E=new rt(0,0,0),V=0,B=!1,q=null,O=null,Z=null,z=null,ie=null,ue.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Te,disable:Ke,bindFramebuffer:Nt,drawBuffers:ge,useProgram:Ue,setBlending:Ut,setMaterial:Kt,setFlipSided:en,setCullFace:Bt,setLineWidth:Zn,setPolygonOffset:tn,setScissorTest:Un,activeTexture:nn,bindTexture:gn,unbindTexture:X,compressedTexImage2D:rn,compressedTexImage3D:Ot,texImage2D:A,texImage3D:ee,pixelStorei:pe,getParameter:Me,updateUBOMapping:le,uniformBlockBinding:ce,texStorage2D:et,texStorage3D:U,texSubImage2D:Ft,texSubImage3D:Se,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Xe,scissor:Ae,viewport:Ie,reset:Re}}function YM(i,e,t,n,r,o,l){let h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new qe,m=new WeakMap,_=new Set,g,x=new WeakMap,w=new Set,D=new FinalizationRegistry(U=>w.delete(U)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,A){return b?new OffscreenCanvas(U,A):_o("canvas")}function C(U,A,ee){let Me=1,pe=et(U);if((pe.width>ee||pe.height>ee)&&(Me=ee/Math.max(pe.width,pe.height)),Me<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ae=Math.floor(Me*pe.width),Ie=Math.floor(Me*pe.height);g===void 0&&(g=v(Ae,Ie));let le=A?v(Ae,Ie):g;return le.width=Ae,le.height=Ie,le.getContext("2d").drawImage(U,0,0,Ae,Ie),Ye("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ae+"x"+Ie+")."),le}else return"data"in U&&Ye("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),U;return U}function N(U){return U.generateMipmaps}function I(U){i.generateMipmap(U)}function k(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(U,A,ee,Me,pe,Ae=!1){if(U!==null){if(i[U]!==void 0)return i[U];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ie;Me&&(Ie=e.get("EXT_texture_norm16"),Ie||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=A;if(A===i.RED&&(ee===i.FLOAT&&(le=i.R32F),ee===i.HALF_FLOAT&&(le=i.R16F),ee===i.UNSIGNED_BYTE&&(le=i.R8),ee===i.UNSIGNED_SHORT&&Ie&&(le=Ie.R16_EXT),ee===i.SHORT&&Ie&&(le=Ie.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.R8UI),ee===i.UNSIGNED_SHORT&&(le=i.R16UI),ee===i.UNSIGNED_INT&&(le=i.R32UI),ee===i.BYTE&&(le=i.R8I),ee===i.SHORT&&(le=i.R16I),ee===i.INT&&(le=i.R32I)),A===i.RG&&(ee===i.FLOAT&&(le=i.RG32F),ee===i.HALF_FLOAT&&(le=i.RG16F),ee===i.UNSIGNED_BYTE&&(le=i.RG8),ee===i.UNSIGNED_SHORT&&Ie&&(le=Ie.RG16_EXT),ee===i.SHORT&&Ie&&(le=Ie.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.RG8UI),ee===i.UNSIGNED_SHORT&&(le=i.RG16UI),ee===i.UNSIGNED_INT&&(le=i.RG32UI),ee===i.BYTE&&(le=i.RG8I),ee===i.SHORT&&(le=i.RG16I),ee===i.INT&&(le=i.RG32I)),A===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(le=i.RGB16UI),ee===i.UNSIGNED_INT&&(le=i.RGB32UI),ee===i.BYTE&&(le=i.RGB8I),ee===i.SHORT&&(le=i.RGB16I),ee===i.INT&&(le=i.RGB32I)),A===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),ee===i.UNSIGNED_INT&&(le=i.RGBA32UI),ee===i.BYTE&&(le=i.RGBA8I),ee===i.SHORT&&(le=i.RGBA16I),ee===i.INT&&(le=i.RGBA32I)),A===i.RGB&&(ee===i.UNSIGNED_SHORT&&Ie&&(le=Ie.RGB16_EXT),ee===i.SHORT&&Ie&&(le=Ie.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),A===i.RGBA){let ce=Ae?go:gt.getTransfer(pe);ee===i.FLOAT&&(le=i.RGBA32F),ee===i.HALF_FLOAT&&(le=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(le=ce===Dt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Ie&&(le=Ie.RGBA16_EXT),ee===i.SHORT&&Ie&&(le=Ie.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function S(U,A){let ee;return U?A===null||A===gi||A===qr?ee=i.DEPTH24_STENCIL8:A===ii?ee=i.DEPTH32F_STENCIL8:A===Us&&(ee=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===gi||A===qr?ee=i.DEPTH_COMPONENT24:A===ii?ee=i.DEPTH_COMPONENT32F:A===Us&&(ee=i.DEPTH_COMPONENT16),ee}function E(U,A){return N(U)===!0||U.isFramebufferTexture&&U.minFilter!==xn&&U.minFilter!==In?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function V(U){let A=new WeakRef(U);n.get(U).__ref=A,w.add(A),D.register(U,A,A)}function B(U){let A=n.get(U).__ref;A!==void 0&&(w.delete(A),D.unregister(A))}function q(U){Z(U.target)}function O(U){z(U.target)}function Z(U){U.removeEventListener("dispose",q),B(U),re(U),U.isVideoTexture&&m.delete(U),U.isHTMLTexture&&_.delete(U)}function z(U){U.removeEventListener("dispose",O),B(U),we(U)}function ie(){for(let U of w){let A=U.deref();A!==void 0&&(A.isRenderTarget===!0?z(A):Z(A))}w.clear(),_.clear()}function re(U){let A=n.get(U);if(A.__webglInit===void 0)return;let ee=U.source,Me=x.get(ee);if(Me){let pe=Me[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&te(U),Object.keys(Me).length===0&&x.delete(ee)}n.remove(U)}function te(U){let A=n.get(U);i.deleteTexture(A.__webglTexture);let ee=U.source,Me=x.get(ee);delete Me[A.__cacheKey],l.memory.textures--}function we(U){let A=n.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ee=U.depthTexture;if(ee&&ee.renderTarget===U&&Z(ee),U.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(A.__webglFramebuffer[pe]))for(let Ae=0;Ae<A.__webglFramebuffer[pe].length;Ae++)i.deleteFramebuffer(A.__webglFramebuffer[pe][Ae]);else i.deleteFramebuffer(A.__webglFramebuffer[pe]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[pe])}else{if(Array.isArray(A.__webglFramebuffer))for(let pe=0;pe<A.__webglFramebuffer.length;pe++)i.deleteFramebuffer(A.__webglFramebuffer[pe]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pe=0;pe<A.__webglColorRenderbuffer.length;pe++)A.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[pe]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Me=U.textures;for(let pe=0,Ae=Me.length;pe<Ae;pe++){let Ie=n.get(Me[pe]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),l.memory.textures--),n.remove(Me[pe])}n.remove(U)}let ae=0;function me(){ae=0}function ve(){return ae}function We(U){ae=U}function Qe(){let U=ae;return U>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+r.maxTextures),ae+=1,U}function ue(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function Le(U,A){let ee=n.get(U);if(U.isVideoTexture&&Mt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ee.__version!==U.version){let Me=U.image;if(Me===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(ee,U,A);return}}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+A)}function Oe(U,A){let ee=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){Kt(ee,U,A);return}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+A)}function ke(U,A){let ee=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){Kt(ee,U,A);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+A)}function Te(U,A){let ee=n.get(U);if(U.version>0&&ee.__version!==U.version){en(ee,U,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+A)}let Ke={[bs]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},Nt={[xn]:i.NEAREST,[jf]:i.NEAREST_MIPMAP_NEAREST,[qo]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[zl]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},ge={[Jf]:i.NEVER,[iu]:i.ALWAYS,[Qf]:i.LESS,[tu]:i.LEQUAL,[ep]:i.EQUAL,[nu]:i.GEQUAL,[tp]:i.GREATER,[np]:i.NOTEQUAL};function Ue(U,A){if(A.type===ii&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===In||A.magFilter===zl||A.magFilter===qo||A.magFilter===mi||A.minFilter===In||A.minFilter===zl||A.minFilter===qo||A.minFilter===mi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,Ke[A.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Ke[A.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Ke[A.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Nt[A.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Nt[A.minFilter]),A.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ge[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===xn||A.minFilter!==qo&&A.minFilter!==mi||A.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ct(U,A){let ee=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",q),V(A));let Me=A.source,pe=x.get(Me);pe===void 0&&(pe={},x.set(Me,pe));let Ae=ue(A);if(Ae!==U.__cacheKey){pe[Ae]===void 0&&(pe[Ae]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,ee=!0),pe[Ae].usedTimes++;let Ie=pe[U.__cacheKey];Ie!==void 0&&(pe[U.__cacheKey].usedTimes--,Ie.usedTimes===0&&te(A)),U.__cacheKey=Ae,U.__webglTexture=pe[Ae].texture}return ee}function at(U,A,ee){return Math.floor(Math.floor(U/ee)/A)}function Ut(U,A,ee,Me){let Ae=U.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ee,Me,A.data);else{Ae.sort((G,de)=>G.start-de.start);let Ie=0;for(let G=1;G<Ae.length;G++){let de=Ae[Ie],se=Ae[G],Ee=de.start+de.count,Y=at(se.start,A.width,4),K=at(de.start,A.width,4);se.start<=Ee+1&&Y===K&&at(se.start+se.count-1,A.width,4)===Y?de.count=Math.max(de.count,se.start+se.count-de.start):(++Ie,Ae[Ie]=se)}Ae.length=Ie+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let G=0,de=Ae.length;G<de;G++){let se=Ae[G],Ee=Math.floor(se.start/4),Y=Math.ceil(se.count/4),K=Ee%A.width,He=Math.floor(Ee/A.width),st=Y,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,K,He,st,ye,ee,Me,A.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Kt(U,A,ee){let Me=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Me=i.TEXTURE_3D);let pe=Ct(U,A),Ae=A.source;t.bindTexture(Me,U.__webglTexture,i.TEXTURE0+ee);let Ie=n.get(Ae);if(Ae.version!==Ie.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ye=gt.getPrimaries(gt.workingColorSpace),Ve=A.colorSpace===Qi?null:gt.getPrimaries(A.colorSpace),ot=A.colorSpace===Qi||ye===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ce=C(A.image,!1,r.maxTextureSize);ce=Xe(A,ce);let Re=o.convert(A.format,A.colorSpace),G=o.convert(A.type),de=F(A.internalFormat,Re,G,A.normalized,A.colorSpace,A.isVideoTexture);Ue(Me,A);let se,Ee=A.mipmaps,Y=A.isVideoTexture!==!0,K=Ie.__version===void 0||pe===!0,He=Ae.dataReady,st=E(A,ce);if(A.isDepthTexture)de=S(A.format===Ji,A.type),K&&(Y?t.texStorage2D(i.TEXTURE_2D,1,de,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,de,ce.width,ce.height,0,Re,G,null));else if(A.isDataTexture)if(Ee.length>0){Y&&K&&t.texStorage2D(i.TEXTURE_2D,st,de,Ee[0].width,Ee[0].height);for(let ye=0,Ve=Ee.length;ye<Ve;ye++)se=Ee[ye],Y?He&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,se.width,se.height,Re,G,se.data):t.texImage2D(i.TEXTURE_2D,ye,de,se.width,se.height,0,Re,G,se.data);A.generateMipmaps=!1}else Y?(K&&t.texStorage2D(i.TEXTURE_2D,st,de,ce.width,ce.height),He&&Ut(A,ce,Re,G)):t.texImage2D(i.TEXTURE_2D,0,de,ce.width,ce.height,0,Re,G,ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Y&&K&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,de,Ee[0].width,Ee[0].height,ce.depth);for(let ye=0,Ve=Ee.length;ye<Ve;ye++)if(se=Ee[ye],A.format!==vi)if(Re!==null)if(Y){if(He)if(A.layerUpdates.size>0){let ot=fu(se.width,se.height,A.format,A.type);for(let Ce of A.layerUpdates){let St=se.data.subarray(Ce*ot/se.data.BYTES_PER_ELEMENT,(Ce+1)*ot/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Ce,se.width,se.height,1,Re,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,se.width,se.height,ce.depth,Re,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,de,se.width,se.height,ce.depth,0,se.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,se.width,se.height,ce.depth,Re,G,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,de,se.width,se.height,ce.depth,0,Re,G,se.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Y&&K&&t.texStorage2D(i.TEXTURE_2D,st,de,Ee[0].width,Ee[0].height);for(let ye=0,Ve=Ee.length;ye<Ve;ye++)se=Ee[ye],A.format!==vi?Re!==null?Y?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,se.width,se.height,Re,se.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,de,se.width,se.height,0,se.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?He&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,se.width,se.height,Re,G,se.data):t.texImage2D(i.TEXTURE_2D,ye,de,se.width,se.height,0,Re,G,se.data)}else if(A.isDataArrayTexture)if(Y){if(K&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,de,ce.width,ce.height,ce.depth),He)if(A.layerUpdates.size>0){let ye=fu(ce.width,ce.height,A.format,A.type);for(let Ve of A.layerUpdates){let ot=ce.data.subarray(Ve*ye/ce.data.BYTES_PER_ELEMENT,(Ve+1)*ye/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ve,ce.width,ce.height,1,Re,G,ot)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Re,G,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,ce.width,ce.height,ce.depth,0,Re,G,ce.data);else if(A.isData3DTexture)Y?(K&&t.texStorage3D(i.TEXTURE_3D,st,de,ce.width,ce.height,ce.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Re,G,ce.data)):t.texImage3D(i.TEXTURE_3D,0,de,ce.width,ce.height,ce.depth,0,Re,G,ce.data);else if(A.isFramebufferTexture){if(K)if(Y)t.texStorage2D(i.TEXTURE_2D,st,de,ce.width,ce.height);else{let ye=ce.width,Ve=ce.height;for(let ot=0;ot<st;ot++)t.texImage2D(i.TEXTURE_2D,ot,de,ye,Ve,0,Re,G,null),ye>>=1,Ve>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),ce.parentNode!==ye){ye.appendChild(ce),_.add(A),ye.onpaint=Ve=>{let ot=Ve.changedElements;for(let Ce of _)ot.includes(Ce.image)&&(Ce.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let ot=i.RGBA,Ce=i.RGBA,St=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,Ce,St,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Y&&K){let ye=et(Ee[0]);t.texStorage2D(i.TEXTURE_2D,st,de,ye.width,ye.height)}for(let ye=0,Ve=Ee.length;ye<Ve;ye++)se=Ee[ye],Y?He&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Re,G,se):t.texImage2D(i.TEXTURE_2D,ye,de,Re,G,se);A.generateMipmaps=!1}else if(Y){if(K){let ye=et(ce);t.texStorage2D(i.TEXTURE_2D,st,de,ye.width,ye.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,G,ce)}else t.texImage2D(i.TEXTURE_2D,0,de,Re,G,ce);N(A)&&A.mipmapsAutoUpdate===!0&&I(Me),Ie.__version=Ae.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function en(U,A,ee){if(A.image.length!==6)return;let Me=Ct(U,A),pe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+ee);let Ae=n.get(pe);if(pe.version!==Ae.__version||Me===!0){t.activeTexture(i.TEXTURE0+ee);let Ie=gt.getPrimaries(gt.workingColorSpace),le=A.colorSpace===Qi?null:gt.getPrimaries(A.colorSpace),ce=A.colorSpace===Qi||Ie===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Re=A.isCompressedTexture||A.image[0].isCompressedTexture,G=A.image[0]&&A.image[0].isDataTexture,de=[];for(let Ce=0;Ce<6;Ce++)!Re&&!G?de[Ce]=C(A.image[Ce],!0,r.maxCubemapSize):de[Ce]=G?A.image[Ce].image:A.image[Ce],de[Ce]=Xe(A,de[Ce]);let se=de[0],Ee=o.convert(A.format,A.colorSpace),Y=o.convert(A.type),K=F(A.internalFormat,Ee,Y,A.normalized,A.colorSpace),He=A.isVideoTexture!==!0,st=Ae.__version===void 0||Me===!0,ye=pe.dataReady,Ve=E(A,se);Ue(i.TEXTURE_CUBE_MAP,A);let ot;if(A.isDepthTexture){if(K=S(A.format===Ji,A.type),st)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,K,se.width,se.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,K,se.width,se.height,0,Ee,Y,null)}else if(Re){He&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,K,se.width,se.height);for(let Ce=0;Ce<6;Ce++){ot=de[Ce].mipmaps;for(let St=0;St<ot.length;St++){let sn=ot[St];A.format!==vi?Ee!==null?He?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St,0,0,sn.width,sn.height,Ee,sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St,K,sn.width,sn.height,0,sn.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St,0,0,sn.width,sn.height,Ee,Y,sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St,K,sn.width,sn.height,0,Ee,Y,sn.data)}}}else{if(ot=A.mipmaps,He&&st){ot.length>0&&Ve++;let Ce=et(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,K,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(G){He?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,de[Ce].width,de[Ce].height,Ee,Y,de[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,K,de[Ce].width,de[Ce].height,0,Ee,Y,de[Ce].data);for(let St=0;St<ot.length;St++){let Mi=ot[St].image[Ce].image;He?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St+1,0,0,Mi.width,Mi.height,Ee,Y,Mi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St+1,K,Mi.width,Mi.height,0,Ee,Y,Mi.data)}}else{He?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Ee,Y,de[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,K,Ee,Y,de[Ce]);for(let St=0;St<ot.length;St++){let sn=ot[St];He?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St+1,0,0,Ee,Y,sn.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St+1,K,Ee,Y,sn.image[Ce])}}}N(A)&&A.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),Ae.__version=pe.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Bt(U,A,ee,Me,pe,Ae){let Ie=o.convert(ee.format,ee.colorSpace),le=o.convert(ee.type),ce=F(ee.internalFormat,Ie,le,ee.normalized,ee.colorSpace),Re=n.get(A),G=n.get(ee);if(G.__renderTarget=A,!Re.__hasExternalTextures){let de=Math.max(1,A.width>>Ae),se=Math.max(1,A.height>>Ae);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ae,ce,de,se,A.depth,0,Ie,le,null):t.texImage2D(pe,Ae,ce,de,se,0,Ie,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Se(A)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,pe,G.__webglTexture,0,Ft(A)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,pe,G.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(U,A,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,U),A.depthBuffer){let Me=A.depthTexture,pe=Me&&Me.isDepthTexture?Me.type:null,Ae=S(A.stencilBuffer,pe),Ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(A)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(A),Ae,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(A),Ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,U)}else{let Me=A.textures;for(let pe=0;pe<Me.length;pe++){let Ae=Me[pe],Ie=o.convert(Ae.format,Ae.colorSpace),le=o.convert(Ae.type),ce=F(Ae.internalFormat,Ie,le,Ae.normalized,Ae.colorSpace);Se(A)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(A),ce,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(A),ce,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ce,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tn(U,A,ee){let Me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(A.depthTexture);pe.__renderTarget=A;let Ae=Me?A.depthTexture.image[0]:A.depthTexture.image;(!pe.__webglTexture||Ae.width!==A.width||Ae.height!==A.height)&&(Ae.width=A.width,Ae.height=A.height,A.depthTexture.needsUpdate=!0),Me?Te(A.depthTexture,0):Le(A.depthTexture,0);let Ie=pe.__webglTexture,le=Ft(A),ce=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Re=A.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Yi)Se(A)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ce,Ie,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ce,Ie,0);else if(A.depthTexture.format===Ji)Se(A)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ce,Ie,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ce,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Un(U){let A=n.get(U),ee=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let Me=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Me){let pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Me.removeEventListener("dispose",pe)};Me.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=Me}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(ee)for(let Me=0;Me<6;Me++)tn(A.__webglFramebuffer[Me],U,Me);else U.texture.mipmaps.length>0?tn(A.__webglFramebuffer[0],U,0):tn(A.__webglFramebuffer,U,0);else if(ee){A.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Me]),A.__webglDepthbuffer[Me]===void 0)A.__webglDepthbuffer[Me]=i.createRenderbuffer(),Zn(A.__webglDepthbuffer[Me],U,!1);else{let pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=A.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ae)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Zn(A.__webglDepthbuffer,U,!1);else{let pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nn(U,A,ee){let Me=n.get(U);A!==void 0&&Bt(Me.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Un(U)}function gn(U){let A=U.texture,ee=n.get(U),Me=n.get(A);U.addEventListener("dispose",O),V(U);let pe=U.textures,Ae=U.isWebGLCubeRenderTarget===!0,Ie=pe.length>1;if(Ie||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=A.version,l.memory.textures++),Ae){ee.__webglFramebuffer=[];for(let le=0;le<6;le++)if(A.mipmaps.length>0){ee.__webglFramebuffer[le]=[];for(let ce=0;ce<A.mipmaps.length;ce++)ee.__webglFramebuffer[le][ce]=i.createFramebuffer()}else ee.__webglFramebuffer[le]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let le=0;le<A.mipmaps.length;le++)ee.__webglFramebuffer[le]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let le=0,ce=pe.length;le<ce;le++){let Re=n.get(pe[le]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),l.memory.textures++)}if(U.samples>0&&Se(U)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let le=0;le<pe.length;le++){let ce=pe[le];ee.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[le]);let Re=o.convert(ce.format,ce.colorSpace),G=o.convert(ce.type),de=F(ce.internalFormat,Re,G,ce.normalized,ce.colorSpace,U.isXRRenderTarget===!0),se=Ft(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,de,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ee.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Zn(ee.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,A);for(let le=0;le<6;le++)if(A.mipmaps.length>0)for(let ce=0;ce<A.mipmaps.length;ce++)Bt(ee.__webglFramebuffer[le][ce],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ce);else Bt(ee.__webglFramebuffer[le],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);N(A)?I(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let le=0,ce=pe.length;le<ce;le++){let Re=pe[le],G=n.get(Re),de=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(de=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,G.__webglTexture),Ue(de,Re),Bt(ee.__webglFramebuffer,U,Re,i.COLOR_ATTACHMENT0+le,de,0),N(Re)&&I(de)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(le=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Me.__webglTexture),Ue(le,A),A.mipmaps.length>0)for(let ce=0;ce<A.mipmaps.length;ce++)Bt(ee.__webglFramebuffer[ce],U,A,i.COLOR_ATTACHMENT0,le,ce);else Bt(ee.__webglFramebuffer,U,A,i.COLOR_ATTACHMENT0,le,0);N(A)?I(le):A.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Un(U)}function X(U){let A=U.textures;for(let ee=0,Me=A.length;ee<Me;ee++){let pe=A[ee];if(N(pe)&&pe.mipmapsAutoUpdate===!0){let Ae=k(U),Ie=n.get(pe).__webglTexture;t.bindTexture(Ae,Ie),I(Ae),t.unbindTexture()}}}let rn=[];function Ot(U){if(U.samples>0){if(Se(U)===!1){let A=U.textures,ee=U.width,Me=U.height,pe=i.COLOR_BUFFER_BIT,Ae=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(U),le=A.length>1;if(le)for(let Re=0;Re<A.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<A.length;Re++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let G=n.get(A[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,ee,Me,0,0,ee,Me,pe,i.NEAREST),d===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+Re),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&rn.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Re=0;Re<A.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let G=n.get(A[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&d){let A=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ft(U){return Math.min(r.maxSamples,U.samples)}function Se(U){let A=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Mt(U){let A=l.render.frame;m.get(U)!==A&&(m.set(U,A),U.update())}function Xe(U,A){let ee=U.colorSpace,Me=U.format,pe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ee!==mo&&ee!==Qi&&(gt.getTransfer(ee)===Dt?(Me!==vi||pe!==zn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",ee)),A}function et(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(f.width=U.naturalWidth||U.width,f.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(f.width=U.displayWidth,f.height=U.displayHeight):(f.width=U.width,f.height=U.height),f}this.allocateTextureUnit=Qe,this.resetTextureUnits=me,this.getTextureUnits=ve,this.setTextureUnits=We,this.setTexture2D=Le,this.setTexture2DArray=Oe,this.setTexture3D=ke,this.setTextureCube=Te,this.rebindTextures=nn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Un,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=Se,this.dispose=ie}function KM(i,e){function t(n,r=Qi){let o,l=gt.getTransfer(r);if(n===zn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yh)return i.BYTE;if(n===Kh)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Gl)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===eu)return i.RGB;if(n===vi)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Wl)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===yr)return i.RG;if(n===ql)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===Xo||n===jo||n===Yo||n===Ko)if(l===Dt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Xo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Xo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Yl||n===Kl||n===Zl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===jl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Ql||n===ec||n===tc||n===nc||n===Zo||n===ic)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Jl||n===Ql)return l===Dt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ec)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return o.COMPRESSED_R11_EAC;if(n===nc)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Zo)return o.COMPRESSED_RG11_EAC;if(n===ic)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rc||n===sc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===rc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return l===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===yc||n===xc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===vc)return l===Dt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Sc||n===Jo||n===Mc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===bc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ZM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Li({vertexShader:ZM,fragmentShader:JM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends ui{constructor(e,t){super();let n=this,r=null,o=1,l=null,h="local-floor",d=1,f=null,m=null,_=null,g=null,x=null,w=null,D=typeof XRWebGLBinding<"u",b=new Su,v={},C=t.getContextAttributes(),N=null,I=null,k=[],F=[],S=new qe,E=null,V=null,B=new Pn;B.viewport=new $t;let q=new Pn;q.viewport=new $t;let O=[B,q],Z=new Ol,z=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Le=k[ue];return Le===void 0&&(Le=new As,k[ue]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(ue){let Le=k[ue];return Le===void 0&&(Le=new As,k[ue]=Le),Le.getGripSpace()},this.getHand=function(ue){let Le=k[ue];return Le===void 0&&(Le=new As,k[ue]=Le),Le.getHandSpace()};function re(ue){let Le=F.indexOf(ue.inputSource);if(Le===-1)return;let Oe=k[Le];Oe!==void 0&&(Oe.update(ue.inputSource,ue.frame,f||l),Oe.dispatchEvent({type:ue.type,data:ue.inputSource}))}function te(){r.removeEventListener("select",re),r.removeEventListener("selectstart",re),r.removeEventListener("selectend",re),r.removeEventListener("squeeze",re),r.removeEventListener("squeezestart",re),r.removeEventListener("squeezeend",re),r.removeEventListener("end",te),r.removeEventListener("inputsourceschange",we);for(let ue=0;ue<k.length;ue++){let Le=F[ue];Le!==null&&(F[ue]=null,k[ue].disconnect(Le))}z=null,ie=null,b.reset();for(let ue in v)delete v[ue];if(e.setRenderTarget(N),x=null,g=null,_=null,r=null,I=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),V!==null){let ue=V.camera;ue.fov=V.fov,ue.zoom=V.zoom,ue.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){o=ue,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){h=ue,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(ue){f=ue},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return _===null&&D&&(_=new XRWebGLBinding(r,t)),_},this.getFrame=function(){return w},this.getSession=function(){return r},this.setSession=async function(ue){if(r=ue,r!==null){if(N=e.getRenderTarget(),r.addEventListener("select",re),r.addEventListener("selectstart",re),r.addEventListener("selectend",re),r.addEventListener("squeeze",re),r.addEventListener("squeezestart",re),r.addEventListener("squeezeend",re),r.addEventListener("end",te),r.addEventListener("inputsourceschange",we),C.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,ke=null,Te=null;C.depth&&(Te=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=C.stencil?Ji:Yi,ke=C.stencil?qr:gi);let Ke={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:o};_=this.getBinding(),g=_.createProjectionLayer(Ke),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),I=new qn(g.textureWidth,g.textureHeight,{format:vi,type:zn,depthTexture:new Zi(g.textureWidth,g.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Oe={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(r,t,Oe),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new qn(x.framebufferWidth,x.framebufferHeight,{format:vi,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(d),f=null,l=await r.requestReferenceSpace(h),Qe.setContext(r),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function we(ue){for(let Le=0;Le<ue.removed.length;Le++){let Oe=ue.removed[Le],ke=F.indexOf(Oe);ke>=0&&(F[ke]=null,k[ke].disconnect(Oe))}for(let Le=0;Le<ue.added.length;Le++){let Oe=ue.added[Le],ke=F.indexOf(Oe);if(ke===-1){for(let Ke=0;Ke<k.length;Ke++)if(Ke>=F.length){F.push(Oe),ke=Ke;break}else if(F[Ke]===null){F[Ke]=Oe,ke=Ke;break}if(ke===-1)break}let Te=k[ke];Te&&Te.connect(Oe)}}function ae(ue,Le){Le===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Le.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(r===null)return;let Le=ue.near,Oe=ue.far;b.texture!==null&&(b.depthNear>0&&(Le=b.depthNear),b.depthFar>0&&(Oe=b.depthFar)),Z.near=q.near=B.near=Le,Z.far=q.far=B.far=Oe,(z!==Z.near||ie!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),z=Z.near,ie=Z.far),Z.layers.mask=ue.layers.mask|6,B.layers.mask=Z.layers.mask&-5,q.layers.mask=Z.layers.mask&-3;let ke=ue.parent,Te=Z.cameras;ae(Z,ke);for(let Ke=0;Ke<Te.length;Ke++)ae(Te[Ke],ke);Z.projectionMatrix.copy(B.projectionMatrix),Z.projectionMatrixInverse.copy(B.projectionMatrixInverse),V===null&&ue.isPerspectiveCamera&&(V={camera:ue,fov:ue.fov,zoom:ue.zoom}),me(ue,Z,ke)};function me(ue,Le,Oe){Oe===null?ue.matrix.copy(Le.matrixWorld):(ue.matrix.copy(Oe.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Le.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Le.projectionMatrix),ue.projectionMatrixInverse.copy(Le.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=ws*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(g===null&&x===null))return d},this.setFoveation=function(ue){d=ue,g!==null&&(g.fixedFoveation=ue),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ue)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(Z)},this.getCameraTexture=function(ue){return v[ue]};let ve=null;function We(ue,Le){if(m=Le.getViewerPose(f||l),w=Le,m!==null){let Oe=m.views;x!==null&&(e.setRenderTargetFramebuffer(I,x.framebuffer),e.setRenderTarget(I));let ke=!1;Oe.length!==Z.cameras.length&&(Z.cameras.length=0,ke=!0);for(let ge=0;ge<Oe.length;ge++){let Ue=Oe[ge],Ct=null;if(x!==null)Ct=x.getViewport(Ue);else{let Ut=_.getViewSubImage(g,Ue);Ct=Ut.viewport,ge===0&&(e.setRenderTargetTextures(I,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(I))}let at=O[ge];at===void 0&&(at=new Pn,at.layers.enable(ge),at.viewport=new $t,O[ge]=at),at.matrix.fromArray(Ue.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Ue.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),ge===0&&(Z.matrix.copy(at.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ke===!0&&Z.cameras.push(at)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&D){_=n.getBinding();let ge=_.getDepthInformation(Oe[0]);ge&&ge.isValid&&ge.texture&&b.init(ge,r.renderState)}if(Te&&Te.includes("camera-access")&&D){e.state.unbindTexture(),_=n.getBinding();for(let ge=0;ge<Oe.length;ge++){let Ue=Oe[ge].camera;if(Ue){let Ct=v[Ue];Ct||(Ct=new Io,v[Ue]=Ct);let at=_.getCameraImage(Ue);Ct.sourceTexture=at}}}}for(let Oe=0;Oe<k.length;Oe++){let ke=F[Oe],Te=k[Oe];ke!==null&&Te!==void 0&&Te.update(ke,Le,f||l)}ve&&ve(ue,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),w=null}let Qe=new Lp;Qe.setAnimationLoop(We),this.setAnimationLoop=function(ue){ve=ue},this.dispose=function(){}}},QM=new xt,Vp=new it;Vp.set(-1,0,0,0,1,0,0,0,1);function ew(i,e){function t(b,v){b.matrixAutoUpdate===!0&&b.updateMatrix(),v.value.copy(b.matrix)}function n(b,v){v.color.getRGB(b.fogColor.value,hu(i)),v.isFog?(b.fogNear.value=v.near,b.fogFar.value=v.far):v.isFogExp2&&(b.fogDensity.value=v.density)}function r(b,v,C,N,I){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?o(b,v):v.isMeshLambertMaterial?(o(b,v),v.envMap&&(b.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(o(b,v),_(b,v)):v.isMeshPhongMaterial?(o(b,v),m(b,v),v.envMap&&(b.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(o(b,v),g(b,v),v.isMeshPhysicalMaterial&&x(b,v,I)):v.isMeshMatcapMaterial?(o(b,v),w(b,v)):v.isMeshDepthMaterial?o(b,v):v.isMeshDistanceMaterial?(o(b,v),D(b,v)):v.isMeshNormalMaterial?o(b,v):v.isLineBasicMaterial?(l(b,v),v.isLineDashedMaterial&&h(b,v)):v.isPointsMaterial?d(b,v,C,N):v.isSpriteMaterial?f(b,v):v.isShadowMaterial?(b.color.value.copy(v.color),b.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(b,v){b.opacity.value=v.opacity,v.color&&b.diffuse.value.copy(v.color),v.emissive&&b.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(b.map.value=v.map,t(v.map,b.mapTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,t(v.alphaMap,b.alphaMapTransform)),v.bumpMap&&(b.bumpMap.value=v.bumpMap,t(v.bumpMap,b.bumpMapTransform),b.bumpScale.value=v.bumpScale,v.side===Mn&&(b.bumpScale.value*=-1)),v.normalMap&&(b.normalMap.value=v.normalMap,t(v.normalMap,b.normalMapTransform),b.normalScale.value.copy(v.normalScale),v.side===Mn&&b.normalScale.value.negate()),v.displacementMap&&(b.displacementMap.value=v.displacementMap,t(v.displacementMap,b.displacementMapTransform),b.displacementScale.value=v.displacementScale,b.displacementBias.value=v.displacementBias),v.emissiveMap&&(b.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,b.emissiveMapTransform)),v.specularMap&&(b.specularMap.value=v.specularMap,t(v.specularMap,b.specularMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest);let C=e.get(v),N=C.envMap,I=C.envMapRotation;N&&(b.envMap.value=N,b.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(I)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(Vp),b.reflectivity.value=v.reflectivity,b.ior.value=v.ior,b.refractionRatio.value=v.refractionRatio),v.lightMap&&(b.lightMap.value=v.lightMap,b.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,b.lightMapTransform)),v.aoMap&&(b.aoMap.value=v.aoMap,b.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,b.aoMapTransform))}function l(b,v){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,v.map&&(b.map.value=v.map,t(v.map,b.mapTransform))}function h(b,v){b.dashSize.value=v.dashSize,b.totalSize.value=v.dashSize+v.gapSize,b.scale.value=v.scale}function d(b,v,C,N){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,b.size.value=v.size*C,b.scale.value=N*.5,v.map&&(b.map.value=v.map,t(v.map,b.uvTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,t(v.alphaMap,b.alphaMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest)}function f(b,v){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,b.rotation.value=v.rotation,v.map&&(b.map.value=v.map,t(v.map,b.mapTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,t(v.alphaMap,b.alphaMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest)}function m(b,v){b.specular.value.copy(v.specular),b.shininess.value=Math.max(v.shininess,1e-4)}function _(b,v){v.gradientMap&&(b.gradientMap.value=v.gradientMap)}function g(b,v){b.metalness.value=v.metalness,v.metalnessMap&&(b.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,b.metalnessMapTransform)),b.roughness.value=v.roughness,v.roughnessMap&&(b.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,b.roughnessMapTransform)),v.envMap&&(b.envMapIntensity.value=v.envMapIntensity)}function x(b,v,C){b.ior.value=v.ior,v.diffuseRoughness>0&&(b.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),v.sheen>0&&(b.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),b.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(b.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,b.sheenColorMapTransform)),v.sheenRoughnessMap&&(b.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,b.sheenRoughnessMapTransform))),v.clearcoat>0&&(b.clearcoat.value=v.clearcoat,b.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(b.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,b.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(b.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Mn&&b.clearcoatNormalScale.value.negate())),v.dispersion>0&&(b.dispersion.value=v.dispersion),v.retroreflectivity>0&&(b.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(b.iridescence.value=v.iridescence,b.iridescenceIOR.value=v.iridescenceIOR,b.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(b.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,b.iridescenceMapTransform)),v.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),v.transmission>0&&(b.transmission.value=v.transmission,b.transmissionSamplerMap.value=C.texture,b.transmissionSamplerSize.value.set(C.width,C.height),v.transmissionMap&&(b.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,b.transmissionMapTransform)),b.thickness.value=v.thickness,v.thicknessMap&&(b.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=v.attenuationDistance,b.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(b.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(b.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=v.specularIntensity,b.specularColor.value.copy(v.specularColor),v.specularColorMap&&(b.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,b.specularColorMapTransform)),v.specularIntensityMap&&(b.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,b.specularIntensityMapTransform))}function w(b,v){v.matcap&&(b.matcap.value=v.matcap)}function D(b,v){let C=e.get(v).light;b.referencePosition.value.setFromMatrixPosition(C.matrixWorld),b.nearDistance.value=C.shadow.camera.near,b.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function tw(i,e,t,n){let r={},o={};function l(C,N){let I=N.program;n.uniformBlockBinding(C,I,r[C.id])}function h(C,N){let I=r[C.id];I===void 0&&(w(C),I=d(C),r[C.id]=I,C.addEventListener("dispose",b));let k=N.program;n.updateUBOMapping(C,k);let F=e.render.frame;o[C.id]!==F&&(f(C),o[C.id]=F)}function d(C){let N=i.createBuffer(),I=C.__size,k=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,I,k),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function f(C){let N=r[C.id],I=C.uniforms,k=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let F=0,S=I.length;F<S;F++){let E=I[F];if(Array.isArray(E))for(let V=0,B=E.length;V<B;V++)m(E[V],F,V,k);else m(E,F,0,k)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(C,N,I,k){if(g(C,N,I,k)===!0){let F=C.__offset,S=C.value;if(Array.isArray(S)){let E=0;for(let V=0;V<S.length;V++){let B=S[V],q=D(B,!0);_(B,C.__data,E),E+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else _(S,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,F,C.__data)}}function _(C,N,I){typeof C=="number"||typeof C=="boolean"?N[I]=C:C.isMatrix3?(N[I]=C.elements[0],N[I+1]=C.elements[1],N[I+2]=C.elements[2],N[I+3]=0,N[I+4]=C.elements[3],N[I+5]=C.elements[4],N[I+6]=C.elements[5],N[I+7]=0,N[I+8]=C.elements[6],N[I+9]=C.elements[7],N[I+10]=C.elements[8],N[I+11]=0):ArrayBuffer.isView(C)?N.set(C.subarray(0,N.length-I),I):C.toArray(N,I)}function g(C,N,I,k){let F=C.value,S=N+"_"+I;if(Array.isArray(F)){k[S]===void 0&&(k[S]=[]);let E=k[S],V=!1;for(let B=0;B<F.length;B++)x(F[B],E,B)===!0&&(V=!0);return V}return x(F,k,S)}function x(C,N,I){if(N[I]===void 0)return typeof C=="number"||typeof C=="boolean"?N[I]=C:ArrayBuffer.isView(C)?N[I]=C.slice():N[I]=C.clone(),!0;{let k=N[I];if(typeof C=="number"||typeof C=="boolean"){if(k!==C)return N[I]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(k.equals(C)===!1)return k.copy(C),!0}}return!1}function w(C){let N=C.uniforms,I=0,k=16;for(let S=0,E=N.length;S<E;S++){let V=Array.isArray(N[S])?N[S]:[N[S]];for(let B=0,q=V.length;B<q;B++){let O=V[B],Z=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(N[S])||Array.isArray(O.value),ie=I;for(let te=0,we=Z.length;te<we;te++){let ae=Z[te],me=D(ae,z),ve=I%k,We=ve%me.boundary,Qe=ve+We;I+=We,Qe!==0&&k-Qe<me.storage&&(I+=k-Qe),te===0&&(ie=I),I+=me.storage}let re=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new re((I-ie)/Float32Array.BYTES_PER_ELEMENT),O.__offset=ie}}let F=I%k;return F>0&&(I+=k-F),C.__size=I,C.__cache={},this}function D(C,N){let I={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(I.boundary=4,I.storage=4):C.isVector2?(I.boundary=8,I.storage=8):C.isVector3||C.isColor?(I.boundary=16,I.storage=12):C.isVector4?(I.boundary=16,I.storage=16):C.isMatrix3?(I.boundary=16,I.storage=48):C.isMatrix4?(I.boundary=16,I.storage=64):C.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(I.boundary=16,I.storage=C.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",C),N===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function b(C){let N=C.target;N.removeEventListener("dispose",b),i.deleteBuffer(r[N.id]),delete r[N.id],delete o[N.id]}function v(){for(let C in r)i.deleteBuffer(r[C]);r={},o={}}return{bind:l,update:h,dispose:v}}var nw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function iw(){return Ui===null&&(Ui=new Eo(nw,16,16,yr,_i),Ui.name="DFG_LUT",Ui.minFilter=In,Ui.magFilter=In,Ui.wrapS=Ci,Ui.wrapT=Ci,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Cc=class{constructor(e={}){let{canvas:t=ip(),context:n=null,depth:r=!0,stencil:o=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:x=zn}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=n.getContextAttributes().alpha}else w=l;let D=x,b=new Set([Xl,ql,$l]),v=new Set([zn,gi,Us,qr,Hl,Vl]),C=new Uint32Array(4),N=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},k=null,F=null,S=[],E=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,q=!1,O=null,Z=null,z=null,ie=null;this._outputColorSpace=Jt;let re=0,te=0,we=null,ae=-1,me=null,ve=new $t,We=new $t,Qe=null,ue=new rt(0),Le=0,Oe=t.width,ke=t.height,Te=1,Ke=null,Nt=null,ge=new $t(0,0,Oe,ke),Ue=new $t(0,0,Oe,ke),Ct=!1,at=new hr,Ut=new vl,Kt=!1,en=!1,Bt=new xt,Zn=new H,tn=new $t,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nn=!1;function gn(){return we===null?Te:1}let X=n;function rn(P,W){return t.getContext(P,W)}let Ot,Ft,Se,Mt,Xe,et,U,A,ee,Me,pe,Ae,Ie,le,ce,Re,G,de,se,Ee,Y,K,He;try{let P={alpha:!0,depth:r,stencil:o,antialias:h,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),X===null){let W="webgl2";if(X=rn(W,P),X===null)throw rn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(P){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Je("WebGLRenderer: "+P.message),P}function st(){Ot=new pS(X),Ot.init(),Y=new KM(X,Ot),Ft=new iS(X,Ot,e,Y),Se=new jM(X,Ot),Ft.reversedDepthBuffer&&g&&Se.buffers.depth.setReversed(!0),Z=X.createFramebuffer(),z=X.createFramebuffer(),ie=X.createFramebuffer(),Mt=new _S(X),Xe=new FM,et=new YM(X,Ot,Se,Xe,Ft,Y,Mt),U=new fS(B),A=new yy(X),K=new tS(X,A),ee=new mS(X,A,Mt,K),Me=new yS(X,ee,A,K,Mt),de=new vS(X,Ft,et),ce=new rS(Xe),pe=new LM(B,U,Ot,Ft,K,ce),Ae=new ew(B,Xe),Ie=new UM,le=new HM(Ot),G=new eS(B,U,Se,Me,w,d),Re=new XM(B,Me,Ft),He=new tw(X,Mt,Ft,Se),se=new nS(X,Ot,Mt),Ee=new gS(X,Ot,Mt),Mt.programs=pe.programs,B.capabilities=Ft,B.extensions=Ot,B.properties=Xe,B.renderLists=Ie,B.shadowMap=Re,B.state=Se,B.info=Mt}D!==zn&&(V=new bS(D,t.width,t.height,h,r,o));let ye=new Mu(B,X);this.xr=ye,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let P=Ot.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ot.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(P){P!==void 0&&(Te=P,this.setSize(Oe,ke,!1))},this.getSize=function(P){return P.set(Oe,ke)},this.setSize=function(P,W,ne=!0){if(ye.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=P,ke=W,t.width=Math.floor(P*Te),t.height=Math.floor(W*Te),ne===!0&&(t.style.width=P+"px",t.style.height=W+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(Oe*Te,ke*Te).floor()},this.setDrawingBufferSize=function(P,W,ne){Oe=P,ke=W,Te=ne,t.width=Math.floor(P*ne),t.height=Math.floor(W*ne),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(D===zn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ve)},this.getViewport=function(P){return P.copy(ge)},this.setViewport=function(P,W,ne,J){P.isVector4?ge.set(P.x,P.y,P.z,P.w):ge.set(P,W,ne,J),Se.viewport(ve.copy(ge).multiplyScalar(gn()).round())},this.getScissor=function(P){return P.copy(Ue)},this.setScissor=function(P,W,ne,J){P.isVector4?Ue.set(P.x,P.y,P.z,P.w):Ue.set(P,W,ne,J),Se.scissor(We.copy(Ue).multiplyScalar(gn()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(P){Se.setScissorTest(Ct=P)},this.setOpaqueSort=function(P){Ke=P},this.setTransparentSort=function(P){Nt=P},this.getClearColor=function(P){return P.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,ne=!0){let J=0;if(P){let $=!1;if(we!==null){let De=we.texture.format;$=b.has(De)}if($){let De=we.texture.type,ze=v.has(De),Pe=G.getClearColor(),Fe=G.getClearAlpha(),$e=Pe.r,tt=Pe.g,ht=Pe.b;ze?(C[0]=$e,C[1]=tt,C[2]=ht,C[3]=Fe,X.clearBufferuiv(X.COLOR,0,C)):(N[0]=$e,N[1]=tt,N[2]=ht,N[3]=Fe,X.clearBufferiv(X.COLOR,0,N))}else J|=X.COLOR_BUFFER_BIT}W&&(J|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&X.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),O=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),G.dispose(),Ie.dispose(),le.dispose(),et.dispose(),Xe.dispose(),U.dispose(),Me.dispose(),ee.dispose(),K.dispose(),He.dispose(),pe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Cr),ye.removeEventListener("sessionend",Jr),Bi.stop()};function Ve(P){P.preventDefault(),vo("WebGLRenderer: Context Lost."),q=!0}function ot(){vo("WebGLRenderer: Context Restored."),q=!1;let P=Mt.autoReset,W=Re.enabled,ne=Re.autoUpdate,J=Re.needsUpdate,$=Re.type;st(),Mt.autoReset=P,Re.enabled=W,Re.autoUpdate=ne,Re.needsUpdate=J,Re.type=$}function Ce(P){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function St(P){let W=P.target;W.removeEventListener("dispose",St),sn(W)}function sn(P){Mi(P),Xe.remove(P)}function Mi(P){let W=Xe.get(P).programs;W!==void 0&&(W.forEach(function(ne){pe.releaseProgram(ne)}),P.isShaderMaterial&&pe.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,ne,J,$,De){W===null&&(W=Un);let ze=$.isMesh&&$.matrixWorld.determinantAffine()<0,Pe=nr(P,W,ne,J,$);Se.setMaterial(J,ze);let Fe=ne.index,$e=1;if(J.wireframe===!0){if(Fe=ee.getWireframeAttribute(ne),Fe===void 0)return;$e=2}let tt=ne.drawRange,ht=ne.attributes.position,Ge=tt.start*$e,ut=(tt.start+tt.count)*$e;De!==null&&(Ge=Math.max(Ge,De.start*$e),ut=Math.min(ut,(De.start+De.count)*$e)),Fe!==null?(Ge=Math.max(Ge,0),ut=Math.min(ut,Fe.count)):ht!=null&&(Ge=Math.max(Ge,0),ut=Math.min(ut,ht.count));let qt=ut-Ge;if(qt<0||qt===1/0)return;K.setup($,J,Pe,ne,Fe);let M,Ze=se;if(Fe!==null&&(M=A.get(Fe),Ze=Ee,Ze.setIndex(M)),$.isMesh)J.wireframe===!0?(Se.setLineWidth(J.wireframeLinewidth*gn()),Ze.setMode(X.LINES)):Ze.setMode(X.TRIANGLES);else if($.isLine){let _n=J.linewidth;_n===void 0&&(_n=1),Se.setLineWidth(_n*gn()),$.isLineSegments?Ze.setMode(X.LINES):$.isLineLoop?Ze.setMode(X.LINE_LOOP):Ze.setMode(X.LINE_STRIP)}else $.isPoints?Ze.setMode(X.POINTS):$.isSprite&&Ze.setMode(X.TRIANGLES);if($.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Ze.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let _n=$._multiDrawStarts,Be=$._multiDrawCounts,Zt=$._multiDrawCount,wt=Fe?A.get(Fe).bytesPerElement:1,zi=Xe.get(J).currentProgram.getUniforms();for(let vn=0;vn<Zt;vn++)zi.setValue(X,"_gl_DrawID",vn),Ze.render(_n[vn]/wt,Be[vn])}else if($.isInstancedMesh)Ze.renderInstances(Ge,qt,$.count);else if(ne.isInstancedBufferGeometry){let _n=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Be=Math.min(ne.instanceCount,_n);Ze.renderInstances(Ge,qt,Be)}else Ze.render(Ge,qt)};function Jn(P,W,ne,J){O!==null&&P.isNodeMaterial&&O.setObject(J,P),Kt===!0&&ce.setState(P,ne,!1),P.transparent===!0&&P.side===Fi&&P.forceSinglePass===!1?(P.side=Mn,P.needsUpdate=!0,Pr(P,W,J),P.side=vr,P.needsUpdate=!0,Pr(P,W,J),P.side=Fi):Pr(P,W,J)}this.compile=function(P,W,ne=null){ne===null&&(ne=P),O!==null&&O.renderStart(P,W,ne),F=le.get(ne),F.init(W),E.push(F),ne.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(F.pushLight($),$.castShadow&&F.pushShadow($))}),P!==ne&&P.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(F.pushLight($),$.castShadow&&F.pushShadow($))}),F.setupLights(),O!==null&&O.updateLights(F.state.lightsArray),en=this.localClippingEnabled,Kt=ce.init(this.clippingPlanes,en),Kt===!0&&ce.setGlobalState(this.clippingPlanes,W),O!==null&&Re.render(F.state.shadowsArray,ne,W);let J=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let De=$.material;if(De)if(Array.isArray(De))for(let ze=0;ze<De.length;ze++){let Pe=De[ze];Jn(Pe,ne,W,$),J.add(Pe)}else Jn(De,ne,W,$),J.add(De)}),F=E.pop(),O!==null&&O.renderEnd(),J},this.compileAsync=function(P,W,ne=null){let J=this.compile(P,W,ne);return new Promise($=>{function De(){if(J.forEach(function(ze){let Fe=Xe.get(ze).currentProgram;(Fe===void 0||Fe.isReady())&&J.delete(ze)}),J.size===0){$(P);return}setTimeout(De,10)}Ot.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Ws=null;function Zr(P){Ws&&Ws(P)}function Cr(){Bi.stop()}function Jr(){Bi.start()}let Bi=new Lp;Bi.setAnimationLoop(Zr),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(P){Ws=P,ye.setAnimationLoop(P),P===null?Bi.stop():Bi.start()},ye.addEventListener("sessionstart",Cr),ye.addEventListener("sessionend",Jr),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;O!==null&&O.renderStart(P,W);let ne=ye.enabled===!0&&ye.isPresenting===!0,J=V!==null&&(we===null||ne)&&V.begin(B,we);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(W),W=ye.getCamera()),P.isScene===!0&&P.onBeforeRender(B,P,W,we),F=le.get(P,E.length),F.init(W),F.state.textureUnits=et.getTextureUnits(),E.push(F),Bt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ut.setFromArrayCamera(W):at.setFromProjectionMatrix(Bt,ti,W.reversedDepth),en=this.localClippingEnabled,Kt=ce.init(this.clippingPlanes,en),k=Ie.get(P,S.length),k.init(),S.push(k),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let ze=B.xr.getDepthSensingMesh();ze!==null&&$s(ze,W,-1/0,B.sortObjects)}$s(P,W,0,B.sortObjects),k.finish(),O!==null&&O.updateLights(F.state.lightsArray),B.sortObjects===!0&&k.sort(Ke,Nt),nn=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,nn&&G.addToRenderList(k,P),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&ce.beginShadows();let $=F.state.shadowsArray;if(Re.render($,P,W),Kt===!0&&ce.endShadows(),(J&&V.hasRenderPass())===!1){let ze=k.opaque,Pe=k.transmissive;if(F.setupLights(),W.isArrayCamera){let Fe=W.cameras;if(Pe.length>0)for(let $e=0,tt=Fe.length;$e<tt;$e++){let ht=Fe[$e];qs(ze,Pe,P,ht)}nn&&G.render(P);for(let $e=0,tt=Fe.length;$e<tt;$e++){let ht=Fe[$e];ha(k,P,ht,ht.viewport)}}else Pe.length>0&&qs(ze,Pe,P,W),nn&&G.render(P),ha(k,P,W)}we!==null&&te===0&&(et.updateMultisampleRenderTarget(we),et.updateRenderTargetMipmap(we)),J&&V.end(B),P.isScene===!0&&P.onAfterRender(B,P,W),K.resetDefaultState(),ae=-1,me=null,E.pop(),E.length>0?(F=E[E.length-1],et.setTextureUnits(F.state.textureUnits),Kt===!0&&ce.setGlobalState(B.clippingPlanes,F.state.camera)):F=null,S.pop(),S.length>0?k=S[S.length-1]:k=null,O!==null&&O.renderEnd()};function $s(P,W,ne,J){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)F.pushLight(P),P.castShadow&&F.pushShadow(P);else if(P.isSprite){let ze=W.isArrayCamera?Ut:at;if(!P.frustumCulled||P.intersectsFrustum(ze)){J&&tn.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Bt);let Pe=Me.update(P),Fe=P.material;Fe.visible&&k.push(P,Pe,Fe,ne,tn.z,null,W)}}else if(P.isMesh||P.isLine||P.isPoints){let ze=W.isArrayCamera?Ut:at;if(!P.frustumCulled||P.intersectsFrustum(ze)){let Pe=Me.update(P),Fe=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),tn.copy(P.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),tn.copy(Pe.boundingSphere.center)),tn.applyMatrix4(P.matrixWorld).applyMatrix4(Bt)),Array.isArray(Fe)){let $e=Pe.groups;for(let tt=0,ht=$e.length;tt<ht;tt++){let Ge=$e[tt],ut=Fe[Ge.materialIndex];ut&&ut.visible&&k.push(P,Pe,ut,ne,tn.z,Ge,W)}}else Fe.visible&&k.push(P,Pe,Fe,ne,tn.z,null,W)}}}let De=P.children;for(let ze=0,Pe=De.length;ze<Pe;ze++)$s(De[ze],W,ne,J)}function ha(P,W,ne,J){let{opaque:$,transmissive:De,transparent:ze}=P;F.setupLightsView(ne),Kt===!0&&ce.setGlobalState(B.clippingPlanes,ne),J&&Se.viewport(ve.copy(J)),$.length>0&&Qr($,W,ne),De.length>0&&Qr(De,W,ne),ze.length>0&&Qr(ze,W,ne),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function qs(P,W,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[J.id]===void 0){let Ge=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[J.id]=new qn(1,1,{generateMipmaps:!0,type:Ge?_i:zn,minFilter:mi,samples:Math.max(4,Ft.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let De=F.state.transmissionRenderTarget[J.id],ze=J.viewport||ve;De.setSize(ze.z*B.transmissionResolutionScale,ze.w*B.transmissionResolutionScale);let Pe=B.getRenderTarget(),Fe=B.getActiveCubeFace(),$e=B.getActiveMipmapLevel();B.setRenderTarget(De),B.getClearColor(ue),Le=B.getClearAlpha(),Le<1&&B.setClearColor(16777215,.5),B.clear(),nn&&G.render(ne);let tt=B.toneMapping;B.toneMapping=Ni;let ht=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),F.setupLightsView(J),Kt===!0&&ce.setGlobalState(B.clippingPlanes,J),Qr(P,ne,J),et.updateMultisampleRenderTarget(De),et.updateRenderTargetMipmap(De),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ut=0,qt=W.length;ut<qt;ut++){let M=W[ut],{object:Ze,geometry:_n,material:Be,group:Zt}=M;if(Be.side===Fi&&Ze.layers.test(J.layers)){let wt=Be.side;Be.side=Mn,Be.needsUpdate=!0,ua(Ze,ne,J,_n,Be,Zt),Be.side=wt,Be.needsUpdate=!0,Ge=!0}}Ge===!0&&(et.updateMultisampleRenderTarget(De),et.updateRenderTargetMipmap(De))}B.setRenderTarget(Pe,Fe,$e),B.setClearColor(ue,Le),ht!==void 0&&(J.viewport=ht),B.toneMapping=tt}function Qr(P,W,ne){let J=W.isScene===!0?W.overrideMaterial:null;for(let $=0,De=P.length;$<De;$++){let ze=P[$],{object:Pe,geometry:Fe,group:$e}=ze,tt=ze.material;tt.allowOverride===!0&&J!==null&&(tt=J),Pe.layers.test(ne.layers)&&ua(Pe,W,ne,Fe,tt,$e)}}function ua(P,W,ne,J,$,De){O!==null&&$.isNodeMaterial&&O.setObject(P,$),P.onBeforeRender(B,W,ne,J,$,De),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(B,W,ne,J,P,De),$.transparent===!0&&$.side===Fi&&$.forceSinglePass===!1?($.side=Mn,$.needsUpdate=!0,B.renderBufferDirect(ne,W,J,$,P,De),$.side=vr,$.needsUpdate=!0,B.renderBufferDirect(ne,W,J,$,P,De),$.side=Fi):B.renderBufferDirect(ne,W,J,$,P,De),P.onAfterRender(B,W,ne,J,$,De)}function da(P){let W=0;for(let ne of P)ne.texture!==null&&W++;return W}function Pr(P,W,ne){W.isScene!==!0&&(W=Un);let J=Xe.get(P),$=F.state.lights,De=F.state.shadowsArray,ze=$.state.version,Pe=pe.getParameters(P,$.state,De,W,ne,F.state.lightProbeGridArray),Fe=pe.getProgramCacheKey(Pe),$e=J.programs;J.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let tt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;J.envMap=U.get(P.envMap||J.environment,tt),J.envMapRotation=J.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,$e===void 0&&(P.addEventListener("dispose",St),$e=new Map,J.programs=$e,J.programVariants=new Map);let ht=$e.get(Fe);if(ht!==void 0){if(J.currentProgram===ht&&J.lightsStateVersion===ze)return Xs(P,Pe),ht}else Pe.uniforms=pe.getUniforms(P),O!==null&&P.isNodeMaterial&&O.build(P,ne,Pe),P.onBeforeCompile(Pe,B),ht=pe.acquireProgram(Pe,Fe),$e.set(Fe,ht),J.uniforms=Pe.uniforms;let Ge=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ge.clippingPlanes=ce.uniform),Xs(P,Pe),J.needsLights=ir(P),J.lightsStateVersion=ze,J.needsLights&&(Ge.ambientLightColor.value=$.state.ambient,Ge.lightProbe.value=$.state.probe,Ge.sunLights.value=$.state.sun,Ge.sunLightShadows.value=$.state.sunShadow,Ge.directionalLights.value=$.state.directional,Ge.directionalLightShadows.value=$.state.directionalShadow,Ge.spotLights.value=$.state.spot,Ge.spotLightShadows.value=$.state.spotShadow,Ge.rectAreaLights.value=$.state.rectArea,Ge.ltc_1.value=$.state.rectAreaLTC1,Ge.ltc_2.value=$.state.rectAreaLTC2,Ge.pointLights.value=$.state.point,Ge.pointLightShadows.value=$.state.pointShadow,Ge.hemisphereLights.value=$.state.hemi,Ge.sunShadowMatrix.value=$.state.sunShadowMatrix,Ge.sunShadowCascade.value=$.state.sunShadowCascade,Ge.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ge.spotLightMatrix.value=$.state.spotLightMatrix,Ge.spotLightMap.value=$.state.spotLightMap,Ge.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=da(F.state.lightProbeGridArray),J.currentProgram=ht,J.uniformsList=null,ht}function Pt(P,W,ne,J,$){let De=Xe.get(P),ze=De.currentProgram.id+","+J+","+$,Pe=De.programVariants.get(ze);return Pe===void 0?(Pe=Pr(P,W,ne),De.programVariants.set(ze,Pe)):(De.currentProgram=Pe,De.uniformsList=null,De.outputColorSpace=J,De.toneMapping=$),Pe}function fa(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Os.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Xs(P,W){let ne=Xe.get(P);ne.outputColorSpace=W.outputColorSpace,ne.batching=W.batching,ne.batchingColor=W.batchingColor,ne.instancing=W.instancing,ne.instancingColor=W.instancingColor,ne.instancingMorph=W.instancingMorph,ne.skinning=W.skinning,ne.morphTargets=W.morphTargets,ne.morphNormals=W.morphNormals,ne.morphColors=W.morphColors,ne.morphTargetsCount=W.morphTargetsCount,ne.numClippingPlanes=W.numClippingPlanes,ne.numIntersection=W.numClipIntersection,ne.vertexAlphas=W.vertexAlphas,ne.vertexTangents=W.vertexTangents,ne.toneMapping=W.toneMapping}function nr(P,W,ne,J,$){W.isScene!==!0&&(W=Un),et.resetTextureUnits();let De=W.fog,ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Pe=we===null?B.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:gt.workingColorSpace,Fe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,$e=U.get(J.envMap||ze,Fe),tt=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ht=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ge=!!ne.morphAttributes.position,ut=!!ne.morphAttributes.normal,qt=!!ne.morphAttributes.color,M=Ni;J.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(M=B.toneMapping);let Ze=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,_n=Ze!==void 0?Ze.length:0,Be=Xe.get(J),Zt=F.state.lights;if(Kt===!0&&(en===!0||P!==me)){let It=P===me&&J.id===ae;ce.setState(J,P,It)}let wt=!1,zi=!1;J.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Zt.state.version||$.isBatchedMesh&&Be.batching===!1||!$.isBatchedMesh&&Be.batching===!0||$.isBatchedMesh&&Be.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Be.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Be.instancing===!1||!$.isInstancedMesh&&Be.instancing===!0||$.isSkinnedMesh&&Be.skinning===!1||!$.isSkinnedMesh&&Be.skinning===!0||$.isInstancedMesh&&Be.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Be.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Be.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Be.instancingMorph===!1&&$.morphTexture!==null||Be.envMap!==$e||J.fog===!0&&Be.fog!==De||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ce.numPlanes||Be.numIntersection!==ce.numIntersection)||Be.vertexAlphas!==tt||Be.vertexTangents!==ht||Be.morphTargets!==Ge||Be.morphNormals!==ut||Be.morphColors!==qt||Be.morphTargetsCount!==_n||Be.numLightProbeGrids!==da(F.state.lightProbeGridArray)?wt=!0:(Be.outputColorSpace!==Pe||Be.toneMapping!==M)&&(zi=!0):(wt=!0,Be.__version=J.version);let vn=Be.currentProgram;(wt===!0||zi===!0)&&(vn=zi===!0?Pt(J,W,$,Pe,M):Pr(J,W,$),O&&J.isNodeMaterial&&O.onUpdateProgram(J,vn,Be));let es=!1,wi=!1,Gi=!1,yt=vn.getUniforms(),cn=Be.uniforms;if(Se.useProgram(vn.program)&&(es=!0,wi=!0,Gi=!0),J.id!==ae&&(ae=J.id,wi=!0),es||me!==P){Se.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),yt.setValue(X,"projectionMatrix",P.projectionMatrix),yt.setValue(X,"viewMatrix",P.matrixWorldInverse);let zt=yt.map.cameraPosition;zt!==void 0&&zt.setValue(X,Zn.setFromMatrixPosition(P.matrixWorld)),Ft.logarithmicDepthBuffer&&yt.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&yt.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),me!==P&&(me=P,wi=!0,Gi=!0)}if(Be.needsLights&&(Zt.state.sunShadowMap.length>0&&yt.setValue(X,"sunShadowMap",Zt.state.sunShadowMap,et),Zt.state.directionalShadowMap.length>0&&yt.setValue(X,"directionalShadowMap",Zt.state.directionalShadowMap,et),Zt.state.spotShadowMap.length>0&&yt.setValue(X,"spotShadowMap",Zt.state.spotShadowMap,et),Zt.state.pointShadowMap.length>0&&yt.setValue(X,"pointShadowMap",Zt.state.pointShadowMap,et)),$.isSkinnedMesh){yt.setOptional(X,$,"bindMatrix"),yt.setOptional(X,$,"bindMatrixInverse");let It=$.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),yt.setValue(X,"boneTexture",It.boneTexture,et))}$.isBatchedMesh&&(yt.setOptional(X,$,"batchingTexture"),yt.setValue(X,"batchingTexture",$._matricesTexture,et),yt.setOptional(X,$,"batchingIdTexture"),yt.setValue(X,"batchingIdTexture",$._indirectTexture,et),yt.setOptional(X,$,"batchingColorTexture"),$._colorsTexture!==null&&yt.setValue(X,"batchingColorTexture",$._colorsTexture,et));let Tt=ne.morphAttributes;if((Tt.position!==void 0||Tt.normal!==void 0||Tt.color!==void 0)&&de.update($,ne,vn),(wi||Be.receiveShadow!==$.receiveShadow)&&(Be.receiveShadow=$.receiveShadow,yt.setValue(X,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(cn.envMapIntensity.value=W.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=iw()),wi){if(yt.setValue(X,"toneMappingExposure",B.toneMappingExposure),Be.needsLights&&js(cn,Gi),De&&J.fog===!0&&Ae.refreshFogUniforms(cn,De),Ae.refreshMaterialUniforms(cn,J,Te,ke,F.state.transmissionRenderTarget[P.id]),Be.needsLights&&Be.numLightProbeGrids>0){let It=I,zt=0;for(let On of F.state.lightProbeGridArray)On.texture!==null&&(It.textures[zt]=On.texture,It.min[zt]=On.boundingBox.min,It.max[zt]=On.boundingBox.max,It.resolution[zt]=On.resolution,zt++);for(let On in It)It[On].length=zt;cn.probesSH.value=It.textures,cn.probesMin.value=It.min,cn.probesMax.value=It.max,cn.probesResolution.value=It.resolution}Os.upload(X,fa(Be),cn,et)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Os.upload(X,fa(Be),cn,et),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&yt.setValue(X,"center",$.center),yt.setValue(X,"modelViewMatrix",$.modelViewMatrix),yt.setValue(X,"normalMatrix",$.normalMatrix),yt.setValue(X,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let It=J.uniformsGroups;for(let zt=0,On=It.length;zt<On;zt++){let rr=It[zt];He.update(rr,vn),He.bind(rr,vn)}}return vn}function js(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.sunLights.needsUpdate=W,P.sunLightShadows.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function ir(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return we},this.setRenderTargetTextures=function(P,W,ne){let J=Xe.get(P);J.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Xe.get(P.texture).__webglTexture=W,Xe.get(P.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let ne=Xe.get(P);ne.__webglFramebuffer=W,ne.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,ne=0){we=P,re=W,te=ne;let J=null,$=!1,De=!1;if(P){let Pe=Xe.get(P);if(Pe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(X.FRAMEBUFFER,Pe.__webglFramebuffer),ve.copy(P.viewport),We.copy(P.scissor),Qe=P.scissorTest,Se.viewport(ve),Se.scissor(We),Se.setScissorTest(Qe),ae=-1;return}else if(Pe.__webglFramebuffer===void 0)et.setupRenderTarget(P);else if(Pe.__hasExternalTextures)et.rebindTextures(P,Xe.get(P.texture).__webglTexture,Xe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let tt=P.depthTexture;if(Pe.__boundDepthTexture!==tt){if(tt!==null&&Xe.has(tt)&&(P.width!==tt.image.width||P.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(P)}}let Fe=P.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(De=!0);let $e=Xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($e[W])?J=$e[W][ne]:J=$e[W],$=!0):P.samples>0&&et.useMultisampledRTT(P)===!1?J=Xe.get(P).__webglMultisampledFramebuffer:Array.isArray($e)?J=$e[ne]:J=$e,ve.copy(P.viewport),We.copy(P.scissor),Qe=P.scissorTest}else ve.copy(ge).multiplyScalar(Te).floor(),We.copy(Ue).multiplyScalar(Te).floor(),Qe=Ct;if(ne!==0&&(J=Z),Se.bindFramebuffer(X.FRAMEBUFFER,J)&&Se.drawBuffers(P,J),Se.viewport(ve),Se.scissor(We),Se.setScissorTest(Qe),$){let Pe=Xe.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pe.__webglTexture,ne)}else if(De){let Pe=W;for(let Fe=0;Fe<P.textures.length;Fe++){let $e=Xe.get(P.textures[Fe]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Fe,$e.__webglTexture,ne,Pe)}}else if(P!==null&&ne!==0){let Pe=Xe.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pe.__webglTexture,ne)}ae=-1};function Ys(P){let W=Xe.get(P);return(W.__readFormat!==P.format||W.__readType!==P.type)&&(W.__readFormat=P.format,W.__readType=P.type,W.__formatReadable=Ft.textureFormatReadable(P.format),W.__typeReadable=Ft.textureTypeReadable(P.type)),W}this.readRenderTargetPixels=function(P,W,ne,J,$,De,ze,Pe=0){if(!(P&&P.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ze!==void 0&&(Fe=Fe[ze],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Se.bindFramebuffer(X.FRAMEBUFFER,Fe);try{let $e=P.textures[Pe],tt=$e.format,ht=$e.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pe);let Ge=Ys($e);if(Ge.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-J&&ne>=0&&ne<=P.height-$&&X.readPixels(W,ne,J,$,Y.convert(tt),Y.convert(ht),De)}finally{let $e=we!==null?Xe.get(we).__webglFramebuffer:null;Se.bindFramebuffer(X.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(P,W,ne,J,$,De,ze,Pe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ze!==void 0&&(Fe=Fe[ze],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(W>=0&&W<=P.width-J&&ne>=0&&ne<=P.height-$){Se.bindFramebuffer(X.FRAMEBUFFER,Fe);let $e=P.textures[Pe],tt=$e.format,ht=$e.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pe);let Ge=Ys($e);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ut),X.bufferData(X.PIXEL_PACK_BUFFER,De.byteLength,X.STREAM_READ),X.readPixels(W,ne,J,$,Y.convert(tt),Y.convert(ht),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let qt=we!==null?Xe.get(we).__webglFramebuffer:null;Se.bindFramebuffer(X.FRAMEBUFFER,qt);let M=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await sp(X,M,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ut),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,De),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ut),X.deleteSync(M),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,ne=0){let J=Math.pow(2,-ne),$=Math.floor(P.image.width*J),De=Math.floor(P.image.height*J),ze=W!==null?W.x:0,Pe=W!==null?W.y:0;et.setTexture2D(P,0),X.copyTexSubImage2D(X.TEXTURE_2D,ne,0,0,ze,Pe,$,De),Se.unbindTexture()},this.copyTextureToTexture=function(P,W,ne=null,J=null,$=0,De=0){let ze,Pe,Fe,$e,tt,ht,Ge,ut,qt,M=P.isCompressedTexture?P.mipmaps[De]:P.image;if(ne!==null)ze=ne.max.x-ne.min.x,Pe=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,$e=ne.min.x,tt=ne.min.y,ht=ne.isBox3?ne.min.z:0;else{let yt=Math.pow(2,-$);ze=Math.floor(M.width*yt),Pe=Math.floor(M.height*yt),P.isDataArrayTexture?Fe=M.depth:P.isData3DTexture?Fe=Math.floor(M.depth*yt):Fe=1,$e=0,tt=0,ht=0}J!==null?(Ge=J.x,ut=J.y,qt=J.z):(Ge=0,ut=0,qt=0);let Ze=Y.convert(W.format),_n=Y.convert(W.type),Be;W.isData3DTexture?(et.setTexture3D(W,0),Be=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(et.setTexture2DArray(W,0),Be=X.TEXTURE_2D_ARRAY):(et.setTexture2D(W,0),Be=X.TEXTURE_2D),Se.activeTexture(X.TEXTURE0),Se.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Se.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Se.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Zt=Se.getParameter(X.UNPACK_ROW_LENGTH),wt=Se.getParameter(X.UNPACK_IMAGE_HEIGHT),zi=Se.getParameter(X.UNPACK_SKIP_PIXELS),vn=Se.getParameter(X.UNPACK_SKIP_ROWS),es=Se.getParameter(X.UNPACK_SKIP_IMAGES);Se.pixelStorei(X.UNPACK_ROW_LENGTH,M.width),Se.pixelStorei(X.UNPACK_IMAGE_HEIGHT,M.height),Se.pixelStorei(X.UNPACK_SKIP_PIXELS,$e),Se.pixelStorei(X.UNPACK_SKIP_ROWS,tt),Se.pixelStorei(X.UNPACK_SKIP_IMAGES,ht);let wi=P.isDataArrayTexture||P.isData3DTexture,Gi=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let yt=Xe.get(P),cn=Xe.get(W),Tt=Xe.get(yt.__renderTarget),It=Xe.get(cn.__renderTarget);Se.bindFramebuffer(X.READ_FRAMEBUFFER,Tt.__webglFramebuffer),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let zt=0;zt<Fe;zt++)wi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xe.get(P).__webglTexture,$,ht+zt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xe.get(W).__webglTexture,De,qt+zt)),X.blitFramebuffer($e,tt,$e+ze,tt+Pe,Ge,ut,Ge+ze,ut+Pe,X.DEPTH_BUFFER_BIT,X.NEAREST);Se.bindFramebuffer(X.READ_FRAMEBUFFER,null),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||Xe.has(P)){let yt=Xe.get(P),cn=Xe.get(W);Se.bindFramebuffer(X.READ_FRAMEBUFFER,z),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,ie);for(let Tt=0;Tt<Fe;Tt++)wi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,yt.__webglTexture,$,ht+Tt):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,yt.__webglTexture,$),Gi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,cn.__webglTexture,De,qt+Tt):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,cn.__webglTexture,De),$!==0?X.blitFramebuffer($e,tt,$e+ze,tt+Pe,Ge,ut,Ge+ze,ut+Pe,X.COLOR_BUFFER_BIT,X.NEAREST):Gi?X.copyTexSubImage3D(Be,De,Ge,ut,qt+Tt,$e,tt,ze,Pe):X.copyTexSubImage2D(Be,De,Ge,ut,$e,tt,ze,Pe);Se.bindFramebuffer(X.READ_FRAMEBUFFER,null),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Gi?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(Be,De,Ge,ut,qt,ze,Pe,Fe,Ze,_n,M.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Be,De,Ge,ut,qt,ze,Pe,Fe,Ze,M.data):X.texSubImage3D(Be,De,Ge,ut,qt,ze,Pe,Fe,Ze,_n,M):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,De,Ge,ut,ze,Pe,Ze,_n,M.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,De,Ge,ut,M.width,M.height,Ze,M.data):X.texSubImage2D(X.TEXTURE_2D,De,Ge,ut,ze,Pe,Ze,_n,M);Se.pixelStorei(X.UNPACK_ROW_LENGTH,Zt),Se.pixelStorei(X.UNPACK_IMAGE_HEIGHT,wt),Se.pixelStorei(X.UNPACK_SKIP_PIXELS,zi),Se.pixelStorei(X.UNPACK_SKIP_ROWS,vn),Se.pixelStorei(X.UNPACK_SKIP_IMAGES,es),De===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Be),Se.unbindTexture()},this.initRenderTarget=function(P){Xe.get(P).__webglFramebuffer===void 0&&et.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?et.setTextureCube(P,0):P.isData3DTexture?et.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?et.setTexture2DArray(P,0):et.setTexture2D(P,0),Se.unbindTexture()},this.resetState=function(){re=0,te=0,we=null,Se.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Wp={type:"change"},Eu={type:"start"},qp={type:"end"},Dc=new Ki,$p=new $n,rw=Math.cos(70*Qo.DEG2RAD),pn=new H,Gn=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wu=1e-6,Lc=class extends Wo{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gr.ROTATE,MIDDLE:gr.DOLLY,RIGHT:gr.PAN},this.touches={ONE:_r.ROTATE,TWO:_r.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new hn,this._lastTargetPosition=new H,this._quat=new hn().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new H,this._rotateStart=new qe,this._rotateEnd=new qe,this._rotateDelta=new qe,this._panStart=new qe,this._panEnd=new qe,this._panDelta=new qe,this._dollyStart=new qe,this._dollyEnd=new qe,this._dollyDelta=new qe,this._dollyDirection=new H,this._mouse=new qe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ow.bind(this),this._onPointerDown=sw.bind(this),this._onPointerUp=aw.bind(this),this._onContextMenu=pw.bind(this),this._onMouseWheel=hw.bind(this),this._onKeyDown=uw.bind(this),this._onTouchStart=dw.bind(this),this._onTouchMove=fw.bind(this),this._onMouseDown=lw.bind(this),this._onMouseMove=cw.bind(this),this._interceptControlDown=mw.bind(this),this._interceptControlUp=gw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wp),this.update(),this.state=Rt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;pn.copy(t).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),r<-Math.PI?r+=Gn:r>Math.PI&&(r-=Gn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=l!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),t.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let h=pn.length();l=this._clampDistance(h*this._scale);let d=h-l;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),o=!!d}else if(this.object.isOrthographicCamera){let h=new H(this._mouse.x,this._mouse.y,0);h.unproject(this.object);let d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=d!==this.object.zoom;let f=new H(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(h),this.object.updateMatrixWorld(),l=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(Dc.origin.copy(this.object.position),Dc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Dc.direction))<rw?this.object.lookAt(this.target):($p.setFromNormalAndCoplanarPoint(this.object.up,this.target),Dc.intersectPlane($p,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>wu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wu||this._lastTargetPosition.distanceToSquared(this.target)>wu?(this.dispatchEvent(Wp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){pn.setFromMatrixColumn(t,0),pn.multiplyScalar(-e),this._panOffset.add(pn)}_panUp(e,t){this.screenSpacePanning===!0?pn.setFromMatrixColumn(t,1):(pn.setFromMatrixColumn(t,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(e),this._panOffset.add(pn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;pn.copy(r).sub(this.target);let o=pn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,o=t-n.top,l=n.width,h=n.height;this._mouse.x=r/l*2-1,this._mouse.y=-(o/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,o=Math.sqrt(n*n+r*r);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(r,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,o=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(e.pageX+t.x)*.5,h=(e.pageY+t.y)*.5;this._updateZoomParameters(l,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new qe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function sw(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ow(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function aw(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qp),this.state=Rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function lw(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case gr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Rt.DOLLY;break;case gr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}break;case gr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Eu)}function cw(i){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function hw(i){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(i.preventDefault(),this.dispatchEvent(Eu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qp))}function uw(i){this.enabled!==!1&&this._handleKeyDown(i)}function dw(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _r.ROTATE:if(this.enableRotate===!1){this.state=Rt.NONE;break}this._handleTouchStartRotate(i),this.state=Rt.TOUCH_ROTATE;break;case _r.PAN:if(this.enablePan===!1){this.state=Rt.NONE;break}this._handleTouchStartPan(i),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case _r.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Rt.TOUCH_DOLLY_PAN;break;case _r.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Eu)}function fw(i){switch(this._trackPointer(i),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Rt.NONE}}function pw(i){this.enabled!==!1&&i.preventDefault()}function mw(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gw(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _w=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer",l=!n&&!o&&!r;if(o){let{createRequire:s}=await import("module");var h=s(import.meta.url)}var d=[],f="./this.program",m=(s,a)=>{throw a},_=import.meta.url,g="";function x(s){return t.locateFile?t.locateFile(s,g):g+s}var w,D;if(o){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var b=process.versions.node,v=b.split(".").slice(0,3);if(v=v[0]*1e4+v[1]*100+v[2].split("-")[0]*1,v<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+b+")");var C=h("fs");_.startsWith("file:")&&(g=h("path").dirname(h("url").fileURLToPath(_))+"/"),D=a=>{a=V(a)?new URL(a):a;var c=C.readFileSync(a);return E(Buffer.isBuffer(c)),c},w=async(a,c=!0)=>{a=V(a)?new URL(a):a;var u=C.readFileSync(a,c?void 0:"utf8");return E(c?Buffer.isBuffer(u):typeof u=="string"),u},process.argv.length>1&&(f=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),m=(a,c)=>{throw process.exitCode=a,c}}else if(l){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{g=new URL(".",_).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(D=s=>{var a=new XMLHttpRequest;return a.open("GET",s,!1),a.responseType="arraybuffer",a.send(null),new Uint8Array(a.response)}),w=async s=>{if(V(s))return new Promise((c,u)=>{var p=new XMLHttpRequest;p.open("GET",s,!0),p.responseType="arraybuffer",p.onload=()=>{if(p.status==200||p.status==0&&p.response){c(p.response);return}u(p.status)},p.onerror=u,p.send(null)});var a=await fetch(s,{credentials:"same-origin"});if(a.ok)return a.arrayBuffer();throw new Error(a.status+" : "+a.url)}}else throw new Error("environment detection error");var N=console.log.bind(console),I=console.error.bind(console);E(!l,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var k;typeof WebAssembly!="object"&&I("no native wasm support detected");var F=!1,S;function E(s,a){s||Se("Assertion failed"+(a?": "+a:""))}var V=s=>s.startsWith("file://");function B(){var s=th();E((s&3)==0),s==0&&(s+=4),Ue[s>>2]=34821223,Ue[s+4>>2]=2310721022,Ue[0]=1668509029}function q(){if(!F){var s=th();s==0&&(s+=4);var a=Ue[s>>2],c=Ue[s+4>>2];(a!=34821223||c!=2310721022)&&Se(`Stack overflow! Stack cookie has been overwritten at ${Ee(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Ee(c)} ${Ee(a)}`),Ue[0]!=1668509029&&Se("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class O extends Error{}class Z extends O{}class z extends O{constructor(a){super(a),this.excPtr=a;let c=Ad(a);this.name=c[0],this.message=c[1]}}var ie=!0;(()=>{var s=new Int16Array(1),a=new Int8Array(s.buffer);if(s[0]=25459,a[0]!==115||a[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function re(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,set(){Se(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function te(s){return()=>E(!1,`call to '${s}' via reference taken before Wasm module initialization`)}function we(s){Object.getOwnPropertyDescriptor(t,s)&&Se(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`)}function ae(s){return s==="FS_createPath"||s==="FS_createDataFile"||s==="FS_createPreloadedFile"||s==="FS_unlink"||s==="addRunDependency"||s==="FS_createLazyFile"||s==="FS_createDevice"||s==="removeRunDependency"}function me(s,a){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,s)&&Object.defineProperty(globalThis,s,{configurable:!0,get(){a()}})}function ve(s,a){me(s,()=>{He(`\`${s}\` is not longer defined by emscripten. ${a}`)})}ve("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),ve("asm","Please use wasmExports instead");function We(s){me(s,()=>{var a=`\`${s}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,c=s;c.startsWith("_")||(c="$"+s),a+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${c}')`,ae(s)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),He(a)}),Qe(s)}function Qe(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,get(){var a=`'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;ae(s)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Se(a)}})}var ue,Le,Oe,ke,Te,Ke,Nt,ge,Ue,Ct,at,Ut,Kt,en=!1;function Bt(){var s=Oe.buffer;ke=new Int8Array(s),Ke=new Int16Array(s),Te=new Uint8Array(s),Nt=new Uint16Array(s),ge=new Int32Array(s),Ue=new Uint32Array(s),Ct=new Float32Array(s),at=new Float64Array(s),Ut=new BigInt64Array(s),Kt=new BigUint64Array(s)}E(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function Zn(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)de(t.preRun.shift());re("preRun"),le(G)}function tn(){E(!en),en=!0,q(),!t.noFSInit&&!M.initialized&&M.init(),ne.init(),Fr.__wasm_call_ctors(),M.ignorePermissions=!1}function Un(){if(q(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Re(t.postRun.shift());re("postRun"),le(ce)}var nn=0,gn=null,X={},rn=null;function Ot(s){nn++,t.monitorRunDependencies?.(nn),s?(E(!X[s]),X[s]=1,rn===null&&typeof setInterval<"u"&&(rn=setInterval(()=>{if(F){clearInterval(rn),rn=null;return}var a=!1;for(var c in X)a||(a=!0,I("still waiting on run dependencies:")),I(`dependency: ${c}`);a&&I("(end of list)")},1e4))):I("warning: run dependency added without ID")}function Ft(s){if(nn--,t.monitorRunDependencies?.(nn),s?(E(X[s]),delete X[s]):I("warning: run dependency removed without ID"),nn==0&&(rn!==null&&(clearInterval(rn),rn=null),gn)){var a=gn;gn=null,a()}}function Se(s){t.onAbort?.(s),s="Aborted("+s+")",I(s),F=!0;var a=new WebAssembly.RuntimeError(s);throw Le?.(a),a}function Mt(s,a){return(...c)=>{E(en,`native function \`${s}\` called before runtime initialization`);var u=Fr[s];return E(u,`exported native function \`${s}\` not found`),E(c.length<=a,`native function \`${s}\` called with ${c.length} args but expects ${a}`),u(...c)}}var Xe;function et(){return t.locateFile?x("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function U(s){if(s==Xe&&k)return new Uint8Array(k);if(D)return D(s);throw"both async and sync fetching of the wasm failed"}async function A(s){if(!k)try{var a=await w(s);return new Uint8Array(a)}catch{}return U(s)}async function ee(s,a){try{var c=await A(s),u=await WebAssembly.instantiate(c,a);return u}catch(p){I(`failed to asynchronously prepare wasm: ${p}`),V(Xe)&&I(`warning: Loading from a file URI (${Xe}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),Se(p)}}async function Me(s,a,c){if(!s&&typeof WebAssembly.instantiateStreaming=="function"&&!V(a)&&!o)try{var u=fetch(a,{credentials:"same-origin"}),p=await WebAssembly.instantiateStreaming(u,c);return p}catch(y){I(`wasm streaming compile failed: ${y}`),I("falling back to ArrayBuffer instantiation")}return ee(a,c)}function pe(){return{env:Bd,wasi_snapshot_preview1:Bd}}async function Ae(){function s(T,R){return Fr=T.exports,Oe=Fr.memory,E(Oe,"memory not found in wasm exports"),Bt(),Sa=Fr.__indirect_function_table,E(Sa,"table not found in wasm exports"),C0(Fr),Ft("wasm-instantiate"),Fr}Ot("wasm-instantiate");var a=t;function c(T){return E(t===a,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),a=null,s(T.instance)}var u=pe();if(t.instantiateWasm)return new Promise((T,R)=>{try{t.instantiateWasm(u,(L,j)=>{T(s(L,j))})}catch(L){I(`Module.instantiateWasm callback failed with error: ${L}`),R(L)}});Xe??=et();var p=await Me(k,Xe,u),y=c(p);return y}class Ie{name="ExitStatus";constructor(a){this.message=`Program terminated with exit(${a})`,this.status=a}}var le=s=>{for(;s.length>0;)s.shift()(t)},ce=[],Re=s=>ce.push(s),G=[],de=s=>G.push(s),se=!0,Ee=s=>(E(typeof s=="number"),s>>>=0,"0x"+s.toString(16).padStart(8,"0")),Y=s=>Ld(s),K=()=>Nd(),He=s=>{He.shown||={},He.shown[s]||(He.shown[s]=1,o&&(s="warning: "+s),I(s))},st=typeof TextDecoder<"u"?new TextDecoder:void 0,ye=(s,a=0,c=NaN)=>{for(var u=a+c,p=a;s[p]&&!(p>=u);)++p;if(p-a>16&&s.buffer&&st)return st.decode(s.subarray(a,p));for(var y="";a<p;){var T=s[a++];if(!(T&128)){y+=String.fromCharCode(T);continue}var R=s[a++]&63;if((T&224)==192){y+=String.fromCharCode((T&31)<<6|R);continue}var L=s[a++]&63;if((T&240)==224?T=(T&15)<<12|R<<6|L:((T&248)!=240&&He("Invalid UTF-8 leading byte "+Ee(T)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),T=(T&7)<<18|R<<12|L<<6|s[a++]&63),T<65536)y+=String.fromCharCode(T);else{var j=T-65536;y+=String.fromCharCode(55296|j>>10,56320|j&1023)}}return y},Ve=(s,a)=>(E(typeof s=="number",`UTF8ToString expects a number (got ${typeof s})`),s?ye(Te,s,a):""),ot=(s,a,c,u)=>Se(`Assertion failed: ${Ve(s)}, at: `+[a?Ve(a):"unknown filename",c,u?Ve(u):"unknown function"]),Ce=[],St=0,sn=s=>{var a=new Zr(s);return a.get_caught()||(a.set_caught(!0),St--),a.set_rethrown(!1),Ce.push(a),Ra(s),kd(s)},Mi=()=>{if(!Ce.length)return 0;var s=Ce[Ce.length-1];return Ra(s.excPtr),s.excPtr},Jn=0,Ws=()=>{xe(0,0),E(Ce.length>0);var s=Ce.pop();nh(s.excPtr),Jn=0};class Zr{constructor(a){this.excPtr=a,this.ptr=a-24}set_type(a){Ue[this.ptr+4>>2]=a}get_type(){return Ue[this.ptr+4>>2]}set_destructor(a){Ue[this.ptr+8>>2]=a}get_destructor(){return Ue[this.ptr+8>>2]}set_caught(a){a=a?1:0,ke[this.ptr+12]=a}get_caught(){return ke[this.ptr+12]!=0}set_rethrown(a){a=a?1:0,ke[this.ptr+13]=a}get_rethrown(){return ke[this.ptr+13]!=0}init(a,c){this.set_adjusted_ptr(0),this.set_type(a),this.set_destructor(c)}set_adjusted_ptr(a){Ue[this.ptr+16>>2]=a}get_adjusted_ptr(){return Ue[this.ptr+16>>2]}}var Cr=s=>Id(s),Jr=s=>{var a=Jn?.excPtr;if(!a)return Cr(0),0;var c=new Zr(a);c.set_adjusted_ptr(a);var u=c.get_type();if(!u)return Cr(0),a;for(var p of s){if(p===0||p===u)break;var y=c.ptr+16;if(Od(p,u,y))return Cr(p),a}return Cr(u),a},Bi=()=>Jr([]),$s=s=>Jr([s]),ha=(s,a)=>Jr([s,a]),qs=()=>{var s=Ce.pop();s||Se("no exception to throw");var a=s.excPtr;throw s.get_rethrown()||(Ce.push(s),s.set_rethrown(!0),s.set_caught(!1),St++),Jn=new z(a),Jn},Qr=s=>{if(s){var a=new Zr(s);Ce.push(a),a.set_rethrown(!0),qs()}},ua=(s,a,c)=>{var u=new Zr(s);throw u.init(a,c),Jn=new z(s),St++,Jn},da=()=>St,Pr=s=>{throw Jn||(Jn=new z(s)),Jn},Pt={isAbs:s=>s.charAt(0)==="/",splitPath:s=>{var a=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return a.exec(s).slice(1)},normalizeArray:(s,a)=>{for(var c=0,u=s.length-1;u>=0;u--){var p=s[u];p==="."?s.splice(u,1):p===".."?(s.splice(u,1),c++):c&&(s.splice(u,1),c--)}if(a)for(;c;c--)s.unshift("..");return s},normalize:s=>{var a=Pt.isAbs(s),c=s.slice(-1)==="/";return s=Pt.normalizeArray(s.split("/").filter(u=>!!u),!a).join("/"),!s&&!a&&(s="."),s&&c&&(s+="/"),(a?"/":"")+s},dirname:s=>{var a=Pt.splitPath(s),c=a[0],u=a[1];return!c&&!u?".":(u&&(u=u.slice(0,-1)),c+u)},basename:s=>s&&s.match(/([^\/]+|\/)\/*$/)[1],join:(...s)=>Pt.normalize(s.join("/")),join2:(s,a)=>Pt.normalize(s+"/"+a)},fa=()=>{if(o){var s=h("crypto");return a=>s.randomFillSync(a)}return a=>crypto.getRandomValues(a)},Xs=s=>{(Xs=fa())(s)},nr={resolve:(...s)=>{for(var a="",c=!1,u=s.length-1;u>=-1&&!c;u--){var p=u>=0?s[u]:M.cwd();if(typeof p!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!p)return"";a=p+"/"+a,c=Pt.isAbs(p)}return a=Pt.normalizeArray(a.split("/").filter(y=>!!y),!c).join("/"),(c?"/":"")+a||"."},relative:(s,a)=>{s=nr.resolve(s).slice(1),a=nr.resolve(a).slice(1);function c(j){for(var Q=0;Q<j.length&&j[Q]==="";Q++);for(var oe=j.length-1;oe>=0&&j[oe]==="";oe--);return Q>oe?[]:j.slice(Q,oe-Q+1)}for(var u=c(s.split("/")),p=c(a.split("/")),y=Math.min(u.length,p.length),T=y,R=0;R<y;R++)if(u[R]!==p[R]){T=R;break}for(var L=[],R=T;R<u.length;R++)L.push("..");return L=L.concat(p.slice(T)),L.join("/")}},js=[],ir=s=>{for(var a=0,c=0;c<s.length;++c){var u=s.charCodeAt(c);u<=127?a++:u<=2047?a+=2:u>=55296&&u<=57343?(a+=4,++c):a+=3}return a},Ys=(s,a,c,u)=>{if(E(typeof s=="string",`stringToUTF8Array expects a string (got ${typeof s})`),!(u>0))return 0;for(var p=c,y=c+u-1,T=0;T<s.length;++T){var R=s.codePointAt(T);if(R<=127){if(c>=y)break;a[c++]=R}else if(R<=2047){if(c+1>=y)break;a[c++]=192|R>>6,a[c++]=128|R&63}else if(R<=65535){if(c+2>=y)break;a[c++]=224|R>>12,a[c++]=128|R>>6&63,a[c++]=128|R&63}else{if(c+3>=y)break;R>1114111&&He("Invalid Unicode code point "+Ee(R)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),a[c++]=240|R>>18,a[c++]=128|R>>12&63,a[c++]=128|R>>6&63,a[c++]=128|R&63,T++}}return a[c]=0,c-p},P=(s,a,c)=>{var u=c>0?c:ir(s)+1,p=new Array(u),y=Ys(s,p,0,p.length);return a&&(p.length=y),p},W=()=>{if(!js.length){var s=null;if(o){var a=256,c=Buffer.alloc(a),u=0,p=process.stdin.fd;try{u=C.readSync(p,c,0,a)}catch(y){if(y.toString().includes("EOF"))u=0;else throw y}u>0&&(s=c.slice(0,u).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(s=window.prompt("Input: "),s!==null&&(s+=`
`));if(!s)return null;js=P(s,!0)}return js.shift()},ne={ttys:[],init(){},shutdown(){},register(s,a){ne.ttys[s]={input:[],output:[],ops:a},M.registerDevice(s,ne.stream_ops)},stream_ops:{open(s){var a=ne.ttys[s.node.rdev];if(!a)throw new M.ErrnoError(43);s.tty=a,s.seekable=!1},close(s){s.tty.ops.fsync(s.tty)},fsync(s){s.tty.ops.fsync(s.tty)},read(s,a,c,u,p){if(!s.tty||!s.tty.ops.get_char)throw new M.ErrnoError(60);for(var y=0,T=0;T<u;T++){var R;try{R=s.tty.ops.get_char(s.tty)}catch{throw new M.ErrnoError(29)}if(R===void 0&&y===0)throw new M.ErrnoError(6);if(R==null)break;y++,a[c+T]=R}return y&&(s.node.atime=Date.now()),y},write(s,a,c,u,p){if(!s.tty||!s.tty.ops.put_char)throw new M.ErrnoError(60);try{for(var y=0;y<u;y++)s.tty.ops.put_char(s.tty,a[c+y])}catch{throw new M.ErrnoError(29)}return u&&(s.node.mtime=s.node.ctime=Date.now()),y}},default_tty_ops:{get_char(s){return W()},put_char(s,a){a===null||a===10?(N(ye(s.output)),s.output=[]):a!=0&&s.output.push(a)},fsync(s){s.output?.length>0&&(N(ye(s.output)),s.output=[])},ioctl_tcgets(s){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(s,a,c){return 0},ioctl_tiocgwinsz(s){return[24,80]}},default_tty1_ops:{put_char(s,a){a===null||a===10?(I(ye(s.output)),s.output=[]):a!=0&&s.output.push(a)},fsync(s){s.output?.length>0&&(I(ye(s.output)),s.output=[])}}},J=s=>{Se("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},$={ops_table:null,mount(s){return $.createNode(null,"/",16895,0)},createNode(s,a,c,u){if(M.isBlkdev(c)||M.isFIFO(c))throw new M.ErrnoError(63);$.ops_table||={dir:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr,lookup:$.node_ops.lookup,mknod:$.node_ops.mknod,rename:$.node_ops.rename,unlink:$.node_ops.unlink,rmdir:$.node_ops.rmdir,readdir:$.node_ops.readdir,symlink:$.node_ops.symlink},stream:{llseek:$.stream_ops.llseek}},file:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr},stream:{llseek:$.stream_ops.llseek,read:$.stream_ops.read,write:$.stream_ops.write,mmap:$.stream_ops.mmap,msync:$.stream_ops.msync}},link:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr,readlink:$.node_ops.readlink},stream:{}},chrdev:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr},stream:M.chrdev_stream_ops}};var p=M.createNode(s,a,c,u);return M.isDir(p.mode)?(p.node_ops=$.ops_table.dir.node,p.stream_ops=$.ops_table.dir.stream,p.contents={}):M.isFile(p.mode)?(p.node_ops=$.ops_table.file.node,p.stream_ops=$.ops_table.file.stream,p.usedBytes=0,p.contents=null):M.isLink(p.mode)?(p.node_ops=$.ops_table.link.node,p.stream_ops=$.ops_table.link.stream):M.isChrdev(p.mode)&&(p.node_ops=$.ops_table.chrdev.node,p.stream_ops=$.ops_table.chrdev.stream),p.atime=p.mtime=p.ctime=Date.now(),s&&(s.contents[a]=p,s.atime=s.mtime=s.ctime=p.atime),p},getFileDataAsTypedArray(s){return s.contents?s.contents.subarray?s.contents.subarray(0,s.usedBytes):new Uint8Array(s.contents):new Uint8Array(0)},expandFileStorage(s,a){var c=s.contents?s.contents.length:0;if(!(c>=a)){var u=1024*1024;a=Math.max(a,c*(c<u?2:1.125)>>>0),c!=0&&(a=Math.max(a,256));var p=s.contents;s.contents=new Uint8Array(a),s.usedBytes>0&&s.contents.set(p.subarray(0,s.usedBytes),0)}},resizeFileStorage(s,a){if(s.usedBytes!=a)if(a==0)s.contents=null,s.usedBytes=0;else{var c=s.contents;s.contents=new Uint8Array(a),c&&s.contents.set(c.subarray(0,Math.min(a,s.usedBytes))),s.usedBytes=a}},node_ops:{getattr(s){var a={};return a.dev=M.isChrdev(s.mode)?s.id:1,a.ino=s.id,a.mode=s.mode,a.nlink=1,a.uid=0,a.gid=0,a.rdev=s.rdev,M.isDir(s.mode)?a.size=4096:M.isFile(s.mode)?a.size=s.usedBytes:M.isLink(s.mode)?a.size=s.link.length:a.size=0,a.atime=new Date(s.atime),a.mtime=new Date(s.mtime),a.ctime=new Date(s.ctime),a.blksize=4096,a.blocks=Math.ceil(a.size/a.blksize),a},setattr(s,a){for(let c of["mode","atime","mtime","ctime"])a[c]!=null&&(s[c]=a[c]);a.size!==void 0&&$.resizeFileStorage(s,a.size)},lookup(s,a){throw new M.ErrnoError(44)},mknod(s,a,c,u){return $.createNode(s,a,c,u)},rename(s,a,c){var u;try{u=M.lookupNode(a,c)}catch{}if(u){if(M.isDir(s.mode))for(var p in u.contents)throw new M.ErrnoError(55);M.hashRemoveNode(u)}delete s.parent.contents[s.name],a.contents[c]=s,s.name=c,a.ctime=a.mtime=s.parent.ctime=s.parent.mtime=Date.now()},unlink(s,a){delete s.contents[a],s.ctime=s.mtime=Date.now()},rmdir(s,a){var c=M.lookupNode(s,a);for(var u in c.contents)throw new M.ErrnoError(55);delete s.contents[a],s.ctime=s.mtime=Date.now()},readdir(s){return[".","..",...Object.keys(s.contents)]},symlink(s,a,c){var u=$.createNode(s,a,41471,0);return u.link=c,u},readlink(s){if(!M.isLink(s.mode))throw new M.ErrnoError(28);return s.link}},stream_ops:{read(s,a,c,u,p){var y=s.node.contents;if(p>=s.node.usedBytes)return 0;var T=Math.min(s.node.usedBytes-p,u);if(E(T>=0),T>8&&y.subarray)a.set(y.subarray(p,p+T),c);else for(var R=0;R<T;R++)a[c+R]=y[p+R];return T},write(s,a,c,u,p,y){if(E(!(a instanceof ArrayBuffer)),a.buffer===ke.buffer&&(y=!1),!u)return 0;var T=s.node;if(T.mtime=T.ctime=Date.now(),a.subarray&&(!T.contents||T.contents.subarray)){if(y)return E(p===0,"canOwn must imply no weird position inside the file"),T.contents=a.subarray(c,c+u),T.usedBytes=u,u;if(T.usedBytes===0&&p===0)return T.contents=a.slice(c,c+u),T.usedBytes=u,u;if(p+u<=T.usedBytes)return T.contents.set(a.subarray(c,c+u),p),u}if($.expandFileStorage(T,p+u),T.contents.subarray&&a.subarray)T.contents.set(a.subarray(c,c+u),p);else for(var R=0;R<u;R++)T.contents[p+R]=a[c+R];return T.usedBytes=Math.max(T.usedBytes,p+u),u},llseek(s,a,c){var u=a;if(c===1?u+=s.position:c===2&&M.isFile(s.node.mode)&&(u+=s.node.usedBytes),u<0)throw new M.ErrnoError(28);return u},mmap(s,a,c,u,p){if(!M.isFile(s.node.mode))throw new M.ErrnoError(43);var y,T,R=s.node.contents;if(!(p&2)&&R&&R.buffer===ke.buffer)T=!1,y=R.byteOffset;else{if(T=!0,y=J(a),!y)throw new M.ErrnoError(48);R&&((c>0||c+a<R.length)&&(R.subarray?R=R.subarray(c,c+a):R=Array.prototype.slice.call(R,c,c+a)),ke.set(R,y))}return{ptr:y,allocated:T}},msync(s,a,c,u,p){return $.stream_ops.write(s,a,0,u,c,!1),0}}},De=async s=>{var a=await w(s);return E(a,`Loading data file "${s}" failed (no arrayBuffer).`),new Uint8Array(a)},ze=(...s)=>M.createDataFile(...s),Pe=s=>{for(var a=s;;){if(!X[s])return s;s=a+Math.random()}},Fe=[],$e=(s,a,c,u)=>{typeof Browser<"u"&&Browser.init();var p=!1;return Fe.forEach(y=>{p||y.canHandle(a)&&(y.handle(s,a,c,u),p=!0)}),p},tt=(s,a,c,u,p,y,T,R,L,j)=>{var Q=a?nr.resolve(Pt.join2(s,a)):s,oe=Pe(`cp ${Q}`);function fe(he){function _e(je){j?.(),R||ze(s,a,je,u,p,L),y?.(),Ft(oe)}$e(he,Q,_e,()=>{T?.(),Ft(oe)})||_e(he)}Ot(oe),typeof c=="string"?De(c).then(fe,T):fe(c)},ht=s=>{var a={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},c=a[s];if(typeof c>"u")throw new Error(`Unknown file open mode: ${s}`);return c},Ge=(s,a)=>{var c=0;return s&&(c|=365),a&&(c|=146),c},ut=s=>Ve(Pd(s)),qt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},M={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(s){super(en?ut(s):""),this.errno=s;for(var a in qt)if(qt[a]===s){this.code=a;break}}},FSStream:class{shared={};get object(){return this.node}set object(s){this.node=s}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(s){this.shared.flags=s}get position(){return this.shared.position}set position(s){this.shared.position=s}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(s,a,c,u){s||(s=this),this.parent=s,this.mount=s.mount,this.id=M.nextInode++,this.name=a,this.mode=c,this.rdev=u,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(s){s?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(s){s?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return M.isDir(this.mode)}get isDevice(){return M.isChrdev(this.mode)}},lookupPath(s,a={}){if(!s)throw new M.ErrnoError(44);a.follow_mount??=!0,Pt.isAbs(s)||(s=M.cwd()+"/"+s);e:for(var c=0;c<40;c++){for(var u=s.split("/").filter(j=>!!j),p=M.root,y="/",T=0;T<u.length;T++){var R=T===u.length-1;if(R&&a.parent)break;if(u[T]!=="."){if(u[T]===".."){if(y=Pt.dirname(y),M.isRoot(p)){s=y+"/"+u.slice(T+1).join("/");continue e}else p=p.parent;continue}y=Pt.join2(y,u[T]);try{p=M.lookupNode(p,u[T])}catch(j){if(j?.errno===44&&R&&a.noent_okay)return{path:y};throw j}if(M.isMountpoint(p)&&(!R||a.follow_mount)&&(p=p.mounted.root),M.isLink(p.mode)&&(!R||a.follow)){if(!p.node_ops.readlink)throw new M.ErrnoError(52);var L=p.node_ops.readlink(p);Pt.isAbs(L)||(L=Pt.dirname(y)+"/"+L),s=L+"/"+u.slice(T+1).join("/");continue e}}}return{path:y,node:p}}throw new M.ErrnoError(32)},getPath(s){for(var a;;){if(M.isRoot(s)){var c=s.mount.mountpoint;return a?c[c.length-1]!=="/"?`${c}/${a}`:c+a:c}a=a?`${s.name}/${a}`:s.name,s=s.parent}},hashName(s,a){for(var c=0,u=0;u<a.length;u++)c=(c<<5)-c+a.charCodeAt(u)|0;return(s+c>>>0)%M.nameTable.length},hashAddNode(s){var a=M.hashName(s.parent.id,s.name);s.name_next=M.nameTable[a],M.nameTable[a]=s},hashRemoveNode(s){var a=M.hashName(s.parent.id,s.name);if(M.nameTable[a]===s)M.nameTable[a]=s.name_next;else for(var c=M.nameTable[a];c;){if(c.name_next===s){c.name_next=s.name_next;break}c=c.name_next}},lookupNode(s,a){var c=M.mayLookup(s);if(c)throw new M.ErrnoError(c);for(var u=M.hashName(s.id,a),p=M.nameTable[u];p;p=p.name_next){var y=p.name;if(p.parent.id===s.id&&y===a)return p}return M.lookup(s,a)},createNode(s,a,c,u){E(typeof s=="object");var p=new M.FSNode(s,a,c,u);return M.hashAddNode(p),p},destroyNode(s){M.hashRemoveNode(s)},isRoot(s){return s===s.parent},isMountpoint(s){return!!s.mounted},isFile(s){return(s&61440)===32768},isDir(s){return(s&61440)===16384},isLink(s){return(s&61440)===40960},isChrdev(s){return(s&61440)===8192},isBlkdev(s){return(s&61440)===24576},isFIFO(s){return(s&61440)===4096},isSocket(s){return(s&49152)===49152},flagsToPermissionString(s){var a=["r","w","rw"][s&3];return s&512&&(a+="w"),a},nodePermissions(s,a){return M.ignorePermissions?0:a.includes("r")&&!(s.mode&292)||a.includes("w")&&!(s.mode&146)||a.includes("x")&&!(s.mode&73)?2:0},mayLookup(s){if(!M.isDir(s.mode))return 54;var a=M.nodePermissions(s,"x");return a||(s.node_ops.lookup?0:2)},mayCreate(s,a){if(!M.isDir(s.mode))return 54;try{var c=M.lookupNode(s,a);return 20}catch{}return M.nodePermissions(s,"wx")},mayDelete(s,a,c){var u;try{u=M.lookupNode(s,a)}catch(y){return y.errno}var p=M.nodePermissions(s,"wx");if(p)return p;if(c){if(!M.isDir(u.mode))return 54;if(M.isRoot(u)||M.getPath(u)===M.cwd())return 10}else if(M.isDir(u.mode))return 31;return 0},mayOpen(s,a){return s?M.isLink(s.mode)?32:M.isDir(s.mode)&&(M.flagsToPermissionString(a)!=="r"||a&576)?31:M.nodePermissions(s,M.flagsToPermissionString(a)):44},checkOpExists(s,a){if(!s)throw new M.ErrnoError(a);return s},MAX_OPEN_FDS:4096,nextfd(){for(var s=0;s<=M.MAX_OPEN_FDS;s++)if(!M.streams[s])return s;throw new M.ErrnoError(33)},getStreamChecked(s){var a=M.getStream(s);if(!a)throw new M.ErrnoError(8);return a},getStream:s=>M.streams[s],createStream(s,a=-1){return E(a>=-1),s=Object.assign(new M.FSStream,s),a==-1&&(a=M.nextfd()),s.fd=a,M.streams[a]=s,s},closeStream(s){M.streams[s]=null},dupStream(s,a=-1){var c=M.createStream(s,a);return c.stream_ops?.dup?.(c),c},doSetAttr(s,a,c){var u=s?.stream_ops.setattr,p=u?s:a;u??=a.node_ops.setattr,M.checkOpExists(u,63),u(p,c)},chrdev_stream_ops:{open(s){var a=M.getDevice(s.node.rdev);s.stream_ops=a.stream_ops,s.stream_ops.open?.(s)},llseek(){throw new M.ErrnoError(70)}},major:s=>s>>8,minor:s=>s&255,makedev:(s,a)=>s<<8|a,registerDevice(s,a){M.devices[s]={stream_ops:a}},getDevice:s=>M.devices[s],getMounts(s){for(var a=[],c=[s];c.length;){var u=c.pop();a.push(u),c.push(...u.mounts)}return a},syncfs(s,a){typeof s=="function"&&(a=s,s=!1),M.syncFSRequests++,M.syncFSRequests>1&&I(`warning: ${M.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var c=M.getMounts(M.root.mount),u=0;function p(T){return E(M.syncFSRequests>0),M.syncFSRequests--,a(T)}function y(T){if(T)return y.errored?void 0:(y.errored=!0,p(T));++u>=c.length&&p(null)}c.forEach(T=>{if(!T.type.syncfs)return y(null);T.type.syncfs(T,s,y)})},mount(s,a,c){if(typeof s=="string")throw s;var u=c==="/",p=!c,y;if(u&&M.root)throw new M.ErrnoError(10);if(!u&&!p){var T=M.lookupPath(c,{follow_mount:!1});if(c=T.path,y=T.node,M.isMountpoint(y))throw new M.ErrnoError(10);if(!M.isDir(y.mode))throw new M.ErrnoError(54)}var R={type:s,opts:a,mountpoint:c,mounts:[]},L=s.mount(R);return L.mount=R,R.root=L,u?M.root=L:y&&(y.mounted=R,y.mount&&y.mount.mounts.push(R)),L},unmount(s){var a=M.lookupPath(s,{follow_mount:!1});if(!M.isMountpoint(a.node))throw new M.ErrnoError(28);var c=a.node,u=c.mounted,p=M.getMounts(u);Object.keys(M.nameTable).forEach(T=>{for(var R=M.nameTable[T];R;){var L=R.name_next;p.includes(R.mount)&&M.destroyNode(R),R=L}}),c.mounted=null;var y=c.mount.mounts.indexOf(u);E(y!==-1),c.mount.mounts.splice(y,1)},lookup(s,a){return s.node_ops.lookup(s,a)},mknod(s,a,c){var u=M.lookupPath(s,{parent:!0}),p=u.node,y=Pt.basename(s);if(!y)throw new M.ErrnoError(28);if(y==="."||y==="..")throw new M.ErrnoError(20);var T=M.mayCreate(p,y);if(T)throw new M.ErrnoError(T);if(!p.node_ops.mknod)throw new M.ErrnoError(63);return p.node_ops.mknod(p,y,a,c)},statfs(s){return M.statfsNode(M.lookupPath(s,{follow:!0}).node)},statfsStream(s){return M.statfsNode(s.node)},statfsNode(s){var a={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:M.nextInode,ffree:M.nextInode-1,fsid:42,flags:2,namelen:255};return s.node_ops.statfs&&Object.assign(a,s.node_ops.statfs(s.mount.opts.root)),a},create(s,a=438){return a&=4095,a|=32768,M.mknod(s,a,0)},mkdir(s,a=511){return a&=1023,a|=16384,M.mknod(s,a,0)},mkdirTree(s,a){var c=s.split("/"),u="";for(var p of c)if(p){(u||Pt.isAbs(s))&&(u+="/"),u+=p;try{M.mkdir(u,a)}catch(y){if(y.errno!=20)throw y}}},mkdev(s,a,c){return typeof c>"u"&&(c=a,a=438),a|=8192,M.mknod(s,a,c)},symlink(s,a){if(!nr.resolve(s))throw new M.ErrnoError(44);var c=M.lookupPath(a,{parent:!0}),u=c.node;if(!u)throw new M.ErrnoError(44);var p=Pt.basename(a),y=M.mayCreate(u,p);if(y)throw new M.ErrnoError(y);if(!u.node_ops.symlink)throw new M.ErrnoError(63);return u.node_ops.symlink(u,p,s)},rename(s,a){var c=Pt.dirname(s),u=Pt.dirname(a),p=Pt.basename(s),y=Pt.basename(a),T,R,L;if(T=M.lookupPath(s,{parent:!0}),R=T.node,T=M.lookupPath(a,{parent:!0}),L=T.node,!R||!L)throw new M.ErrnoError(44);if(R.mount!==L.mount)throw new M.ErrnoError(75);var j=M.lookupNode(R,p),Q=nr.relative(s,u);if(Q.charAt(0)!==".")throw new M.ErrnoError(28);if(Q=nr.relative(a,c),Q.charAt(0)!==".")throw new M.ErrnoError(55);var oe;try{oe=M.lookupNode(L,y)}catch{}if(j!==oe){var fe=M.isDir(j.mode),he=M.mayDelete(R,p,fe);if(he)throw new M.ErrnoError(he);if(he=oe?M.mayDelete(L,y,fe):M.mayCreate(L,y),he)throw new M.ErrnoError(he);if(!R.node_ops.rename)throw new M.ErrnoError(63);if(M.isMountpoint(j)||oe&&M.isMountpoint(oe))throw new M.ErrnoError(10);if(L!==R&&(he=M.nodePermissions(R,"w"),he))throw new M.ErrnoError(he);M.hashRemoveNode(j);try{R.node_ops.rename(j,L,y),j.parent=L}catch(_e){throw _e}finally{M.hashAddNode(j)}}},rmdir(s){var a=M.lookupPath(s,{parent:!0}),c=a.node,u=Pt.basename(s),p=M.lookupNode(c,u),y=M.mayDelete(c,u,!0);if(y)throw new M.ErrnoError(y);if(!c.node_ops.rmdir)throw new M.ErrnoError(63);if(M.isMountpoint(p))throw new M.ErrnoError(10);c.node_ops.rmdir(c,u),M.destroyNode(p)},readdir(s){var a=M.lookupPath(s,{follow:!0}),c=a.node,u=M.checkOpExists(c.node_ops.readdir,54);return u(c)},unlink(s){var a=M.lookupPath(s,{parent:!0}),c=a.node;if(!c)throw new M.ErrnoError(44);var u=Pt.basename(s),p=M.lookupNode(c,u),y=M.mayDelete(c,u,!1);if(y)throw new M.ErrnoError(y);if(!c.node_ops.unlink)throw new M.ErrnoError(63);if(M.isMountpoint(p))throw new M.ErrnoError(10);c.node_ops.unlink(c,u),M.destroyNode(p)},readlink(s){var a=M.lookupPath(s),c=a.node;if(!c)throw new M.ErrnoError(44);if(!c.node_ops.readlink)throw new M.ErrnoError(28);return c.node_ops.readlink(c)},stat(s,a){var c=M.lookupPath(s,{follow:!a}),u=c.node,p=M.checkOpExists(u.node_ops.getattr,63);return p(u)},fstat(s){var a=M.getStreamChecked(s),c=a.node,u=a.stream_ops.getattr,p=u?a:c;return u??=c.node_ops.getattr,M.checkOpExists(u,63),u(p)},lstat(s){return M.stat(s,!0)},doChmod(s,a,c,u){M.doSetAttr(s,a,{mode:c&4095|a.mode&-4096,ctime:Date.now(),dontFollow:u})},chmod(s,a,c){var u;if(typeof s=="string"){var p=M.lookupPath(s,{follow:!c});u=p.node}else u=s;M.doChmod(null,u,a,c)},lchmod(s,a){M.chmod(s,a,!0)},fchmod(s,a){var c=M.getStreamChecked(s);M.doChmod(c,c.node,a,!1)},doChown(s,a,c){M.doSetAttr(s,a,{timestamp:Date.now(),dontFollow:c})},chown(s,a,c,u){var p;if(typeof s=="string"){var y=M.lookupPath(s,{follow:!u});p=y.node}else p=s;M.doChown(null,p,u)},lchown(s,a,c){M.chown(s,a,c,!0)},fchown(s,a,c){var u=M.getStreamChecked(s);M.doChown(u,u.node,!1)},doTruncate(s,a,c){if(M.isDir(a.mode))throw new M.ErrnoError(31);if(!M.isFile(a.mode))throw new M.ErrnoError(28);var u=M.nodePermissions(a,"w");if(u)throw new M.ErrnoError(u);M.doSetAttr(s,a,{size:c,timestamp:Date.now()})},truncate(s,a){if(a<0)throw new M.ErrnoError(28);var c;if(typeof s=="string"){var u=M.lookupPath(s,{follow:!0});c=u.node}else c=s;M.doTruncate(null,c,a)},ftruncate(s,a){var c=M.getStreamChecked(s);if(a<0||(c.flags&2097155)===0)throw new M.ErrnoError(28);M.doTruncate(c,c.node,a)},utime(s,a,c){var u=M.lookupPath(s,{follow:!0}),p=u.node,y=M.checkOpExists(p.node_ops.setattr,63);y(p,{atime:a,mtime:c})},open(s,a,c=438){if(s==="")throw new M.ErrnoError(44);a=typeof a=="string"?ht(a):a,a&64?c=c&4095|32768:c=0;var u,p;if(typeof s=="object")u=s;else{p=s.endsWith("/");var y=M.lookupPath(s,{follow:!(a&131072),noent_okay:!0});u=y.node,s=y.path}var T=!1;if(a&64)if(u){if(a&128)throw new M.ErrnoError(20)}else{if(p)throw new M.ErrnoError(31);u=M.mknod(s,c|511,0),T=!0}if(!u)throw new M.ErrnoError(44);if(M.isChrdev(u.mode)&&(a&=-513),a&65536&&!M.isDir(u.mode))throw new M.ErrnoError(54);if(!T){var R=M.mayOpen(u,a);if(R)throw new M.ErrnoError(R)}a&512&&!T&&M.truncate(u,0),a&=-131713;var L=M.createStream({node:u,path:M.getPath(u),flags:a,seekable:!0,position:0,stream_ops:u.stream_ops,ungotten:[],error:!1});return L.stream_ops.open&&L.stream_ops.open(L),T&&M.chmod(u,c&511),t.logReadFiles&&!(a&1)&&(s in M.readFiles||(M.readFiles[s]=1)),L},close(s){if(M.isClosed(s))throw new M.ErrnoError(8);s.getdents&&(s.getdents=null);try{s.stream_ops.close&&s.stream_ops.close(s)}catch(a){throw a}finally{M.closeStream(s.fd)}s.fd=null},isClosed(s){return s.fd===null},llseek(s,a,c){if(M.isClosed(s))throw new M.ErrnoError(8);if(!s.seekable||!s.stream_ops.llseek)throw new M.ErrnoError(70);if(c!=0&&c!=1&&c!=2)throw new M.ErrnoError(28);return s.position=s.stream_ops.llseek(s,a,c),s.ungotten=[],s.position},read(s,a,c,u,p){if(E(c>=0),u<0||p<0)throw new M.ErrnoError(28);if(M.isClosed(s))throw new M.ErrnoError(8);if((s.flags&2097155)===1)throw new M.ErrnoError(8);if(M.isDir(s.node.mode))throw new M.ErrnoError(31);if(!s.stream_ops.read)throw new M.ErrnoError(28);var y=typeof p<"u";if(!y)p=s.position;else if(!s.seekable)throw new M.ErrnoError(70);var T=s.stream_ops.read(s,a,c,u,p);return y||(s.position+=T),T},write(s,a,c,u,p,y){if(E(c>=0),u<0||p<0)throw new M.ErrnoError(28);if(M.isClosed(s))throw new M.ErrnoError(8);if((s.flags&2097155)===0)throw new M.ErrnoError(8);if(M.isDir(s.node.mode))throw new M.ErrnoError(31);if(!s.stream_ops.write)throw new M.ErrnoError(28);s.seekable&&s.flags&1024&&M.llseek(s,0,2);var T=typeof p<"u";if(!T)p=s.position;else if(!s.seekable)throw new M.ErrnoError(70);var R=s.stream_ops.write(s,a,c,u,p,y);return T||(s.position+=R),R},mmap(s,a,c,u,p){if((u&2)!==0&&(p&2)===0&&(s.flags&2097155)!==2)throw new M.ErrnoError(2);if((s.flags&2097155)===1)throw new M.ErrnoError(2);if(!s.stream_ops.mmap)throw new M.ErrnoError(43);if(!a)throw new M.ErrnoError(28);return s.stream_ops.mmap(s,a,c,u,p)},msync(s,a,c,u,p){return E(c>=0),s.stream_ops.msync?s.stream_ops.msync(s,a,c,u,p):0},ioctl(s,a,c){if(!s.stream_ops.ioctl)throw new M.ErrnoError(59);return s.stream_ops.ioctl(s,a,c)},readFile(s,a={}){if(a.flags=a.flags||0,a.encoding=a.encoding||"binary",a.encoding!=="utf8"&&a.encoding!=="binary")throw new Error(`Invalid encoding type "${a.encoding}"`);var c=M.open(s,a.flags),u=M.stat(s),p=u.size,y=new Uint8Array(p);return M.read(c,y,0,p,0),a.encoding==="utf8"&&(y=ye(y)),M.close(c),y},writeFile(s,a,c={}){c.flags=c.flags||577;var u=M.open(s,c.flags,c.mode);if(typeof a=="string"&&(a=new Uint8Array(P(a,!0))),ArrayBuffer.isView(a))M.write(u,a,0,a.byteLength,void 0,c.canOwn);else throw new Error("Unsupported data type");M.close(u)},cwd:()=>M.currentPath,chdir(s){var a=M.lookupPath(s,{follow:!0});if(a.node===null)throw new M.ErrnoError(44);if(!M.isDir(a.node.mode))throw new M.ErrnoError(54);var c=M.nodePermissions(a.node,"x");if(c)throw new M.ErrnoError(c);M.currentPath=a.path},createDefaultDirectories(){M.mkdir("/tmp"),M.mkdir("/home"),M.mkdir("/home/web_user")},createDefaultDevices(){M.mkdir("/dev"),M.registerDevice(M.makedev(1,3),{read:()=>0,write:(u,p,y,T,R)=>T,llseek:()=>0}),M.mkdev("/dev/null",M.makedev(1,3)),ne.register(M.makedev(5,0),ne.default_tty_ops),ne.register(M.makedev(6,0),ne.default_tty1_ops),M.mkdev("/dev/tty",M.makedev(5,0)),M.mkdev("/dev/tty1",M.makedev(6,0));var s=new Uint8Array(1024),a=0,c=()=>(a===0&&(Xs(s),a=s.byteLength),s[--a]);M.createDevice("/dev","random",c),M.createDevice("/dev","urandom",c),M.mkdir("/dev/shm"),M.mkdir("/dev/shm/tmp")},createSpecialDirectories(){M.mkdir("/proc");var s=M.mkdir("/proc/self");M.mkdir("/proc/self/fd"),M.mount({mount(){var a=M.createNode(s,"fd",16895,73);return a.stream_ops={llseek:$.stream_ops.llseek},a.node_ops={lookup(c,u){var p=+u,y=M.getStreamChecked(p),T={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>y.path},id:p+1};return T.parent=T,T},readdir(){return Array.from(M.streams.entries()).filter(([c,u])=>u).map(([c,u])=>c.toString())}},a}},{},"/proc/self/fd")},createStandardStreams(s,a,c){s?M.createDevice("/dev","stdin",s):M.symlink("/dev/tty","/dev/stdin"),a?M.createDevice("/dev","stdout",null,a):M.symlink("/dev/tty","/dev/stdout"),c?M.createDevice("/dev","stderr",null,c):M.symlink("/dev/tty1","/dev/stderr");var u=M.open("/dev/stdin",0),p=M.open("/dev/stdout",1),y=M.open("/dev/stderr",1);E(u.fd===0,`invalid handle for stdin (${u.fd})`),E(p.fd===1,`invalid handle for stdout (${p.fd})`),E(y.fd===2,`invalid handle for stderr (${y.fd})`)},staticInit(){M.nameTable=new Array(4096),M.mount($,{},"/"),M.createDefaultDirectories(),M.createDefaultDevices(),M.createSpecialDirectories(),M.filesystems={MEMFS:$}},init(s,a,c){E(!M.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),M.initialized=!0,s??=t.stdin,a??=t.stdout,c??=t.stderr,M.createStandardStreams(s,a,c)},quit(){M.initialized=!1,eh(0);for(var s of M.streams)s&&M.close(s)},findObject(s,a){var c=M.analyzePath(s,a);return c.exists?c.object:null},analyzePath(s,a){try{var c=M.lookupPath(s,{follow:!a});s=c.path}catch{}var u={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var c=M.lookupPath(s,{parent:!0});u.parentExists=!0,u.parentPath=c.path,u.parentObject=c.node,u.name=Pt.basename(s),c=M.lookupPath(s,{follow:!a}),u.exists=!0,u.path=c.path,u.object=c.node,u.name=c.node.name,u.isRoot=c.path==="/"}catch(p){u.error=p.errno}return u},createPath(s,a,c,u){s=typeof s=="string"?s:M.getPath(s);for(var p=a.split("/").reverse();p.length;){var y=p.pop();if(y){var T=Pt.join2(s,y);try{M.mkdir(T)}catch(R){if(R.errno!=20)throw R}s=T}}return T},createFile(s,a,c,u,p){var y=Pt.join2(typeof s=="string"?s:M.getPath(s),a),T=Ge(u,p);return M.create(y,T)},createDataFile(s,a,c,u,p,y){var T=a;s&&(s=typeof s=="string"?s:M.getPath(s),T=a?Pt.join2(s,a):s);var R=Ge(u,p),L=M.create(T,R);if(c){if(typeof c=="string"){for(var j=new Array(c.length),Q=0,oe=c.length;Q<oe;++Q)j[Q]=c.charCodeAt(Q);c=j}M.chmod(L,R|146);var fe=M.open(L,577);M.write(fe,c,0,c.length,0,y),M.close(fe),M.chmod(L,R)}},createDevice(s,a,c,u){var p=Pt.join2(typeof s=="string"?s:M.getPath(s),a),y=Ge(!!c,!!u);M.createDevice.major??=64;var T=M.makedev(M.createDevice.major++,0);return M.registerDevice(T,{open(R){R.seekable=!1},close(R){u?.buffer?.length&&u(10)},read(R,L,j,Q,oe){for(var fe=0,he=0;he<Q;he++){var _e;try{_e=c()}catch{throw new M.ErrnoError(29)}if(_e===void 0&&fe===0)throw new M.ErrnoError(6);if(_e==null)break;fe++,L[j+he]=_e}return fe&&(R.node.atime=Date.now()),fe},write(R,L,j,Q,oe){for(var fe=0;fe<Q;fe++)try{u(L[j+fe])}catch{throw new M.ErrnoError(29)}return Q&&(R.node.mtime=R.node.ctime=Date.now()),fe}}),M.mkdev(p,y,T)},forceLoadFile(s){if(s.isDevice||s.isFolder||s.link||s.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{s.contents=D(s.url),s.usedBytes=s.contents.length}catch{throw new M.ErrnoError(29)}},createLazyFile(s,a,c,u,p){class y{lengthKnown=!1;chunks=[];get(he){if(!(he>this.length-1||he<0)){var _e=he%this.chunkSize,je=he/this.chunkSize|0;return this.getter(je)[_e]}}setDataGetter(he){this.getter=he}cacheLength(){var he=new XMLHttpRequest;if(he.open("HEAD",c,!1),he.send(null),!(he.status>=200&&he.status<300||he.status===304))throw new Error("Couldn't load "+c+". Status: "+he.status);var _e=Number(he.getResponseHeader("Content-length")),je,pt=(je=he.getResponseHeader("Accept-Ranges"))&&je==="bytes",dt=(je=he.getResponseHeader("Content-Encoding"))&&je==="gzip",Wt=1024*1024;pt||(Wt=_e);var At=(Sn,Hn)=>{if(Sn>Hn)throw new Error("invalid range ("+Sn+", "+Hn+") or no bytes requested!");if(Hn>_e-1)throw new Error("only "+_e+" bytes available! programmer error!");var Gt=new XMLHttpRequest;if(Gt.open("GET",c,!1),_e!==Wt&&Gt.setRequestHeader("Range","bytes="+Sn+"-"+Hn),Gt.responseType="arraybuffer",Gt.overrideMimeType&&Gt.overrideMimeType("text/plain; charset=x-user-defined"),Gt.send(null),!(Gt.status>=200&&Gt.status<300||Gt.status===304))throw new Error("Couldn't load "+c+". Status: "+Gt.status);return Gt.response!==void 0?new Uint8Array(Gt.response||[]):P(Gt.responseText||"",!0)},kn=this;kn.setDataGetter(Sn=>{var Hn=Sn*Wt,Gt=(Sn+1)*Wt-1;if(Gt=Math.min(Gt,_e-1),typeof kn.chunks[Sn]>"u"&&(kn.chunks[Sn]=At(Hn,Gt)),typeof kn.chunks[Sn]>"u")throw new Error("doXHR failed!");return kn.chunks[Sn]}),(dt||!_e)&&(Wt=_e=1,_e=this.getter(0).length,Wt=_e,N("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=_e,this._chunkSize=Wt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var T=new y,R={isDevice:!1,contents:T}}else var R={isDevice:!1,url:c};var L=M.createFile(s,a,R,u,p);R.contents?L.contents=R.contents:R.url&&(L.contents=null,L.url=R.url),Object.defineProperties(L,{usedBytes:{get:function(){return this.contents.length}}});var j={},Q=Object.keys(L.stream_ops);Q.forEach(fe=>{var he=L.stream_ops[fe];j[fe]=(..._e)=>(M.forceLoadFile(L),he(..._e))});function oe(fe,he,_e,je,pt){var dt=fe.node.contents;if(pt>=dt.length)return 0;var Wt=Math.min(dt.length-pt,je);if(E(Wt>=0),dt.slice)for(var At=0;At<Wt;At++)he[_e+At]=dt[pt+At];else for(var At=0;At<Wt;At++)he[_e+At]=dt.get(pt+At);return Wt}return j.read=(fe,he,_e,je,pt)=>(M.forceLoadFile(L),oe(fe,he,_e,je,pt)),j.mmap=(fe,he,_e,je,pt)=>{M.forceLoadFile(L);var dt=J(he);if(!dt)throw new M.ErrnoError(48);return oe(fe,ke,dt,he,_e),{ptr:dt,allocated:!0}},L.stream_ops=j,L},absolutePath(){Se("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){Se("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){Se("FS.createLink has been removed; use FS.symlink instead")},joinPath(){Se("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){Se("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){Se("FS.standardizePath has been removed; use PATH.normalize instead")}},Ze={DEFAULT_POLLMASK:5,calculateAt(s,a,c){if(Pt.isAbs(a))return a;var u;if(s===-100)u=M.cwd();else{var p=Ze.getStreamFromFD(s);u=p.path}if(a.length==0){if(!c)throw new M.ErrnoError(44);return u}return u+"/"+a},writeStat(s,a){ge[s>>2]=a.dev,ge[s+4>>2]=a.mode,Ue[s+8>>2]=a.nlink,ge[s+12>>2]=a.uid,ge[s+16>>2]=a.gid,ge[s+20>>2]=a.rdev,Ut[s+24>>3]=BigInt(a.size),ge[s+32>>2]=4096,ge[s+36>>2]=a.blocks;var c=a.atime.getTime(),u=a.mtime.getTime(),p=a.ctime.getTime();return Ut[s+40>>3]=BigInt(Math.floor(c/1e3)),Ue[s+48>>2]=c%1e3*1e3*1e3,Ut[s+56>>3]=BigInt(Math.floor(u/1e3)),Ue[s+64>>2]=u%1e3*1e3*1e3,Ut[s+72>>3]=BigInt(Math.floor(p/1e3)),Ue[s+80>>2]=p%1e3*1e3*1e3,Ut[s+88>>3]=BigInt(a.ino),0},writeStatFs(s,a){ge[s+4>>2]=a.bsize,ge[s+40>>2]=a.bsize,ge[s+8>>2]=a.blocks,ge[s+12>>2]=a.bfree,ge[s+16>>2]=a.bavail,ge[s+20>>2]=a.files,ge[s+24>>2]=a.ffree,ge[s+28>>2]=a.fsid,ge[s+44>>2]=a.flags,ge[s+36>>2]=a.namelen},doMsync(s,a,c,u,p){if(!M.isFile(a.node.mode))throw new M.ErrnoError(43);if(u&2)return 0;var y=Te.slice(s,s+c);M.msync(a,y,p,c,u)},getStreamFromFD(s){var a=M.getStreamChecked(s);return a},varargs:void 0,getStr(s){var a=Ve(s);return a}};function _n(s,a,c){try{var u=Ze.getStreamFromFD(s);if(E(!c),u.fd===a)return-28;if(a<0||a>=M.MAX_OPEN_FDS)return-8;var p=M.getStream(a);return p&&M.close(p),M.dupStream(u,a).fd}catch(y){if(typeof M>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}var Be=()=>{E(Ze.varargs!=null);var s=ge[+Ze.varargs>>2];return Ze.varargs+=4,s},Zt=Be;function wt(s,a,c){Ze.varargs=c;try{var u=Ze.getStreamFromFD(s);switch(a){case 0:{var p=Be();if(p<0)return-28;for(;M.streams[p];)p++;var y;return y=M.dupStream(u,p),y.fd}case 1:case 2:return 0;case 3:return u.flags;case 4:{var p=Be();return u.flags|=p,0}case 12:{var p=Zt(),T=0;return Ke[p+T>>1]=2,0}case 13:case 14:return 0}return-28}catch(R){if(typeof M>"u"||R.name!=="ErrnoError")throw R;return-R.errno}}function zi(s,a){try{return Ze.writeStat(a,M.fstat(s))}catch(c){if(typeof M>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function vn(s,a,c){Ze.varargs=c;try{var u=Ze.getStreamFromFD(s);switch(a){case 21509:return u.tty?0:-59;case 21505:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcgets){var p=u.tty.ops.ioctl_tcgets(u),y=Zt();ge[y>>2]=p.c_iflag||0,ge[y+4>>2]=p.c_oflag||0,ge[y+8>>2]=p.c_cflag||0,ge[y+12>>2]=p.c_lflag||0;for(var T=0;T<32;T++)ke[y+T+17]=p.c_cc[T]||0;return 0}return 0}case 21510:case 21511:case 21512:return u.tty?0:-59;case 21506:case 21507:case 21508:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcsets){for(var y=Zt(),R=ge[y>>2],L=ge[y+4>>2],j=ge[y+8>>2],Q=ge[y+12>>2],oe=[],T=0;T<32;T++)oe.push(ke[y+T+17]);return u.tty.ops.ioctl_tcsets(u.tty,a,{c_iflag:R,c_oflag:L,c_cflag:j,c_lflag:Q,c_cc:oe})}return 0}case 21519:{if(!u.tty)return-59;var y=Zt();return ge[y>>2]=0,0}case 21520:return u.tty?-28:-59;case 21531:{var y=Zt();return M.ioctl(u,a,y)}case 21523:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tiocgwinsz){var fe=u.tty.ops.ioctl_tiocgwinsz(u.tty),y=Zt();Ke[y>>1]=fe[0],Ke[y+2>>1]=fe[1]}return 0}case 21524:return u.tty?0:-59;case 21515:return u.tty?0:-59;default:return-28}}catch(he){if(typeof M>"u"||he.name!=="ErrnoError")throw he;return-he.errno}}function es(s,a){try{return s=Ze.getStr(s),Ze.writeStat(a,M.lstat(s))}catch(c){if(typeof M>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function wi(s,a,c,u){try{a=Ze.getStr(a);var p=u&256,y=u&4096;return u=u&-6401,E(!u,`unknown flags in __syscall_newfstatat: ${u}`),a=Ze.calculateAt(s,a,y),Ze.writeStat(c,p?M.lstat(a):M.stat(a))}catch(T){if(typeof M>"u"||T.name!=="ErrnoError")throw T;return-T.errno}}function Gi(s,a,c,u){Ze.varargs=u;try{a=Ze.getStr(a),a=Ze.calculateAt(s,a);var p=u?Be():0;return M.open(a,c,p).fd}catch(y){if(typeof M>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}function yt(s,a){try{return s=Ze.getStr(s),Ze.writeStat(a,M.stat(s))}catch(c){if(typeof M>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}var cn=()=>Se("native code called abort()"),Tt=s=>{for(var a="";;){var c=Te[s++];if(!c)return a;a+=String.fromCharCode(c)}},It={},zt={},On={},rr=class extends Error{constructor(a){super(a),this.name="BindingError"}},mt=s=>{throw new rr(s)};function bm(s,a,c={}){var u=a.name;if(s||mt(`type "${u}" must have a positive integer typeid pointer`),zt.hasOwnProperty(s)){if(c.ignoreDuplicateRegistrations)return;mt(`Cannot register type '${u}' twice`)}if(zt[s]=a,delete On[s],It.hasOwnProperty(s)){var p=It[s];delete It[s],p.forEach(y=>y())}}function Qn(s,a,c={}){if(a.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return bm(s,a,c)}var td=(s,a,c)=>{switch(a){case 1:return c?u=>ke[u]:u=>Te[u];case 2:return c?u=>Ke[u>>1]:u=>Nt[u>>1];case 4:return c?u=>ge[u>>2]:u=>Ue[u>>2];case 8:return c?u=>Ut[u>>3]:u=>Kt[u>>3];default:throw new TypeError(`invalid integer width (${a}): ${s}`)}},Ir=s=>{if(s===null)return"null";var a=typeof s;return a==="object"||a==="array"||a==="function"?s.toString():""+s},nd=(s,a,c,u)=>{if(a<c||a>u)throw new TypeError(`Passing a number "${Ir(a)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${c}, ${u}]!`)},Sm=(s,a,c,u,p)=>{a=Tt(a);let y=u===0n,T=R=>R;if(y){let R=c*8;T=L=>BigInt.asUintN(R,L),p=T(p)}Qn(s,{name:a,fromWireType:T,toWireType:(R,L)=>{if(typeof L=="number")L=BigInt(L);else if(typeof L!="bigint")throw new TypeError(`Cannot convert "${Ir(L)}" to ${this.name}`);return nd(a,L,u,p),L},argPackAdvance:Ei,readValueFromPointer:td(a,c,!y),destructorFunction:null})},Ei=8,Mm=(s,a,c,u)=>{a=Tt(a),Qn(s,{name:a,fromWireType:function(p){return!!p},toWireType:function(p,y){return y?c:u},argPackAdvance:Ei,readValueFromPointer:function(p){return this.fromWireType(Te[p])},destructorFunction:null})},wm=s=>({count:s.count,deleteScheduled:s.deleteScheduled,preservePointerOnDelete:s.preservePointerOnDelete,ptr:s.ptr,ptrType:s.ptrType,smartPtr:s.smartPtr,smartPtrType:s.smartPtrType}),Vc=s=>{function a(c){return c.$$.ptrType.registeredClass.name}mt(a(s)+" instance already deleted")},Wc=!1,id=s=>{},Em=s=>{s.smartPtr?s.smartPtrType.rawDestructor(s.smartPtr):s.ptrType.registeredClass.rawDestructor(s.ptr)},rd=s=>{s.count.value-=1;var a=s.count.value===0;a&&Em(s)},sd=(s,a,c)=>{if(a===c)return s;if(c.baseClass===void 0)return null;var u=sd(s,a,c.baseClass);return u===null?null:c.downcast(u)},od={},Tm={},Am=(s,a)=>{for(a===void 0&&mt("ptr should not be undefined");s.baseClass;)a=s.upcast(a),s=s.baseClass;return a},Rm=(s,a)=>(a=Am(s,a),Tm[a]),Cm=class extends Error{constructor(a){super(a),this.name="InternalError"}},pa=s=>{throw new Cm(s)},ma=(s,a)=>{(!a.ptrType||!a.ptr)&&pa("makeClassHandle requires ptr and ptrType");var c=!!a.smartPtrType,u=!!a.smartPtr;return c!==u&&pa("Both smartPtrType and smartPtr must be specified"),a.count={value:1},Ks(Object.create(s,{$$:{value:a,writable:!0}}))};function ad(s){var a=this.getPointee(s);if(!a)return this.destructor(s),null;var c=Rm(this.registeredClass,a);if(c!==void 0){if(c.$$.count.value===0)return c.$$.ptr=a,c.$$.smartPtr=s,c.clone();var u=c.clone();return this.destructor(s),u}function p(){return this.isSmartPointer?ma(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:a,smartPtrType:this,smartPtr:s}):ma(this.registeredClass.instancePrototype,{ptrType:this,ptr:s})}var y=this.registeredClass.getActualType(a),T=od[y];if(!T)return p.call(this);var R;this.isConst?R=T.constPointerType:R=T.pointerType;var L=sd(a,this.registeredClass,R.registeredClass);return L===null?p.call(this):this.isSmartPointer?ma(R.registeredClass.instancePrototype,{ptrType:R,ptr:L,smartPtrType:this,smartPtr:s}):ma(R.registeredClass.instancePrototype,{ptrType:R,ptr:L})}var Ks=s=>typeof FinalizationRegistry>"u"?(Ks=a=>a,s):(Wc=new FinalizationRegistry(a=>{console.warn(a.leakWarning),rd(a.$$)}),Ks=a=>{var c=a.$$,u=!!c.smartPtr;if(u){var p={$$:c},y=c.ptrType.registeredClass,T=new Error(`Embind found a leaked C++ instance ${y.name} <${Ee(c.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(T,ad),p.leakWarning=T.stack.replace(/^Error: /,""),Wc.register(a,p,a)}return a},id=a=>Wc.unregister(a),Ks(s)),ga=[],Pm=()=>{for(;ga.length;){var s=ga.pop();s.$$.deleteScheduled=!1,s.delete()}},ld,Im=()=>{let s=_a.prototype;Object.assign(s,{isAliasOf(c){if(!(this instanceof _a)||!(c instanceof _a))return!1;var u=this.$$.ptrType.registeredClass,p=this.$$.ptr;c.$$=c.$$;for(var y=c.$$.ptrType.registeredClass,T=c.$$.ptr;u.baseClass;)p=u.upcast(p),u=u.baseClass;for(;y.baseClass;)T=y.upcast(T),y=y.baseClass;return u===y&&p===T},clone(){if(this.$$.ptr||Vc(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var c=Ks(Object.create(Object.getPrototypeOf(this),{$$:{value:wm(this.$$)}}));return c.$$.count.value+=1,c.$$.deleteScheduled=!1,c},delete(){this.$$.ptr||Vc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&mt("Object already scheduled for deletion"),id(this),rd(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Vc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&mt("Object already scheduled for deletion"),ga.push(this),ga.length===1&&ld&&ld(Pm),this.$$.deleteScheduled=!0,this}});let a=Symbol.dispose;a&&(s[a]=s.delete)};function _a(){}var va=(s,a)=>Object.defineProperty(a,"name",{value:s}),$c=(s,a,c)=>{if(s[a].overloadTable===void 0){var u=s[a];s[a]=function(...p){return s[a].overloadTable.hasOwnProperty(p.length)||mt(`Function '${c}' called with an invalid number of arguments (${p.length}) - expects one of (${s[a].overloadTable})!`),s[a].overloadTable[p.length].apply(this,p)},s[a].overloadTable=[],s[a].overloadTable[u.argCount]=u}},qc=(s,a,c)=>{t.hasOwnProperty(s)?((c===void 0||t[s].overloadTable!==void 0&&t[s].overloadTable[c]!==void 0)&&mt(`Cannot register public name '${s}' twice`),$c(t,s,s),t[s].overloadTable.hasOwnProperty(c)&&mt(`Cannot register multiple overloads of a function with the same number of arguments (${c})!`),t[s].overloadTable[c]=a):(t[s]=a,t[s].argCount=c)},Dm=48,Lm=57,Fm=s=>{E(typeof s=="string"),s=s.replace(/[^a-zA-Z0-9_]/g,"$");var a=s.charCodeAt(0);return a>=Dm&&a<=Lm?`_${s}`:s};function Nm(s,a,c,u,p,y,T,R){this.name=s,this.constructor=a,this.instancePrototype=c,this.rawDestructor=u,this.baseClass=p,this.getActualType=y,this.upcast=T,this.downcast=R,this.pureVirtualFunctions=[]}var ya=(s,a,c)=>{for(;a!==c;)a.upcast||mt(`Expected null or instance of ${c.name}, got an instance of ${a.name}`),s=a.upcast(s),a=a.baseClass;return s};function Um(s,a){if(a===null)return this.isReference&&mt(`null is not a valid ${this.name}`),0;a.$$||mt(`Cannot pass "${Ir(a)}" as a ${this.name}`),a.$$.ptr||mt(`Cannot pass deleted object as a pointer of type ${this.name}`);var c=a.$$.ptrType.registeredClass,u=ya(a.$$.ptr,c,this.registeredClass);return u}function Om(s,a){var c;if(a===null)return this.isReference&&mt(`null is not a valid ${this.name}`),this.isSmartPointer?(c=this.rawConstructor(),s!==null&&s.push(this.rawDestructor,c),c):0;(!a||!a.$$)&&mt(`Cannot pass "${Ir(a)}" as a ${this.name}`),a.$$.ptr||mt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&a.$$.ptrType.isConst&&mt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);var u=a.$$.ptrType.registeredClass;if(c=ya(a.$$.ptr,u,this.registeredClass),this.isSmartPointer)switch(a.$$.smartPtr===void 0&&mt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:a.$$.smartPtrType===this?c=a.$$.smartPtr:mt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:c=a.$$.smartPtr;break;case 2:if(a.$$.smartPtrType===this)c=a.$$.smartPtr;else{var p=a.clone();c=this.rawShare(c,on.toHandle(()=>p.delete())),s!==null&&s.push(this.rawDestructor,c)}break;default:mt("Unsupporting sharing policy")}return c}function km(s,a){if(a===null)return this.isReference&&mt(`null is not a valid ${this.name}`),0;a.$$||mt(`Cannot pass "${Ir(a)}" as a ${this.name}`),a.$$.ptr||mt(`Cannot pass deleted object as a pointer of type ${this.name}`),a.$$.ptrType.isConst&&mt(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);var c=a.$$.ptrType.registeredClass,u=ya(a.$$.ptr,c,this.registeredClass);return u}function xa(s){return this.fromWireType(Ue[s>>2])}var Bm=()=>{Object.assign(ba.prototype,{getPointee(s){return this.rawGetPointee&&(s=this.rawGetPointee(s)),s},destructor(s){this.rawDestructor?.(s)},argPackAdvance:Ei,readValueFromPointer:xa,fromWireType:ad})};function ba(s,a,c,u,p,y,T,R,L,j,Q){this.name=s,this.registeredClass=a,this.isReference=c,this.isConst=u,this.isSmartPointer=p,this.pointeeType=y,this.sharingPolicy=T,this.rawGetPointee=R,this.rawConstructor=L,this.rawShare=j,this.rawDestructor=Q,!p&&a.baseClass===void 0?u?(this.toWireType=Um,this.destructorFunction=null):(this.toWireType=km,this.destructorFunction=null):this.toWireType=Om}var cd=(s,a,c)=>{t.hasOwnProperty(s)||pa("Replacing nonexistent public symbol"),t[s].overloadTable!==void 0&&c!==void 0?t[s].overloadTable[c]=a:(t[s]=a,t[s].argCount=c)},hd=[],Sa,be=s=>{var a=hd[s];return a||(hd[s]=a=Sa.get(s)),E(Sa.get(s)==a,"JavaScript-side Wasm function table mirror is out of date!"),a},Ti=(s,a,c=!1)=>{E(!c,"Async bindings are only supported with JSPI."),s=Tt(s);function u(){var y=be(a);return y}var p=u();return typeof p!="function"&&mt(`unknown function pointer with signature ${s}: ${a}`),p};class zm extends Error{}var ud=s=>{var a=Cd(s),c=Tt(a);return ai(a),c},Dr=(s,a)=>{var c=[],u={};function p(y){if(!u[y]&&!zt[y]){if(On[y]){On[y].forEach(p);return}c.push(y),u[y]=!0}}throw a.forEach(p),new zm(`${s}: `+c.map(ud).join([", "]))},oi=(s,a,c)=>{s.forEach(R=>On[R]=a);function u(R){var L=c(R);L.length!==s.length&&pa("Mismatched type converter count");for(var j=0;j<s.length;++j)Qn(s[j],L[j])}var p=new Array(a.length),y=[],T=0;a.forEach((R,L)=>{zt.hasOwnProperty(R)?p[L]=zt[R]:(y.push(R),It.hasOwnProperty(R)||(It[R]=[]),It[R].push(()=>{p[L]=zt[R],++T,T===y.length&&u(p)}))}),y.length===0&&u(p)},Gm=(s,a,c,u,p,y,T,R,L,j,Q,oe,fe)=>{Q=Tt(Q),y=Ti(p,y),R&&=Ti(T,R),j&&=Ti(L,j),fe=Ti(oe,fe);var he=Fm(Q);qc(he,function(){Dr(`Cannot construct ${Q} due to unbound types`,[u])}),oi([s,a,c],u?[u]:[],_e=>{_e=_e[0];var je,pt;u?(je=_e.registeredClass,pt=je.instancePrototype):pt=_a.prototype;var dt=va(Q,function(...Gt){if(Object.getPrototypeOf(this)!==Wt)throw new rr(`Use 'new' to construct ${Q}`);if(At.constructor_body===void 0)throw new rr(`${Q} has no accessible constructor`);var Qs=At.constructor_body[Gt.length];if(Qs===void 0)throw new rr(`Tried to invoke ctor of ${Q} with invalid number of parameters (${Gt.length}) - expected (${Object.keys(At.constructor_body).toString()}) parameters instead!`);return Qs.apply(this,Gt)}),Wt=Object.create(pt,{constructor:{value:dt}});dt.prototype=Wt;var At=new Nm(Q,dt,Wt,fe,je,y,R,j);At.baseClass&&(At.baseClass.__derivedClasses??=[],At.baseClass.__derivedClasses.push(At));var kn=new ba(Q,At,!0,!1,!1),Sn=new ba(Q+"*",At,!1,!1,!1),Hn=new ba(Q+" const*",At,!1,!0,!1);return od[s]={pointerType:Sn,constPointerType:Hn},cd(he,dt),[kn,Sn,Hn]})},Xc=s=>{for(;s.length;){var a=s.pop(),c=s.pop();c(a)}};function dd(s){for(var a=1;a<s.length;++a)if(s[a]!==null&&s[a].destructorFunction===void 0)return!0;return!1}function Hm(s,a,c,u,p){if(s<a||s>c){var y=a==c?a:`${a} to ${c}`;p(`function ${u} called with ${s} arguments, expected ${y}`)}}function Vm(s,a,c,u){var p=dd(s),y=s.length-2,T=[],R=["fn"];a&&R.push("thisWired");for(var L=0;L<y;++L)T.push(`arg${L}`),R.push(`arg${L}Wired`);T=T.join(","),R=R.join(",");var j=`return function (${T}) {
`;j+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,p&&(j+=`var destructors = [];
`);var Q=p?"destructors":"null",oe=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];a&&(j+=`var thisWired = classParam['toWireType'](${Q}, this);
`);for(var L=0;L<y;++L)j+=`var arg${L}Wired = argType${L}['toWireType'](${Q}, arg${L});
`,oe.push(`argType${L}`);if(j+=(c||u?"var rv = ":"")+`invoker(${R});
`,p)j+=`runDestructors(destructors);
`;else for(var L=a?1:2;L<s.length;++L){var fe=L===1?"thisWired":"arg"+(L-2)+"Wired";s[L].destructorFunction!==null&&(j+=`${fe}_dtor(${fe});
`,oe.push(`${fe}_dtor`))}return c&&(j+=`var ret = retType['fromWireType'](rv);
return ret;
`),j+=`}
`,oe.push("checkArgCount","minArgs","maxArgs"),j=`if (arguments.length !== ${oe.length}){ throw new Error(humanName + "Expected ${oe.length} closure arguments " + arguments.length + " given."); }
${j}`,[oe,j]}function Wm(s){for(var a=s.length-2,c=s.length-1;c>=2&&s[c].optional;--c)a--;return a}function Ma(s,a,c,u,p,y){var T=a.length;T<2&&mt("argTypes array size mismatch! Must at least get return value and 'this' types!"),E(!y,"Async bindings are only supported with JSPI.");for(var R=a[1]!==null&&c!==null,L=dd(a),j=a[0].name!=="void",Q=T-2,oe=Wm(a),fe=[s,mt,u,p,Xc,a[0],a[1]],he=0;he<T-2;++he)fe.push(a[he+2]);if(!L)for(var he=R?1:2;he<a.length;++he)a[he].destructorFunction!==null&&fe.push(a[he].destructorFunction);fe.push(Hm,oe,Q);let[_e,je]=Vm(a,R,j,y);var pt=new Function(..._e,je)(...fe);return va(s,pt)}var wa=(s,a)=>{for(var c=[],u=0;u<s;u++)c.push(Ue[a+u*4>>2]);return c},jc=s=>{s=s.trim();let a=s.indexOf("(");return a===-1?s:(E(s.endsWith(")"),"Parentheses for argument names should match."),s.slice(0,a))},$m=(s,a,c,u,p,y,T,R,L)=>{var j=wa(c,u);a=Tt(a),a=jc(a),y=Ti(p,y,R),oi([],[s],Q=>{Q=Q[0];var oe=`${Q.name}.${a}`;function fe(){Dr(`Cannot call ${oe} due to unbound types`,j)}a.startsWith("@@")&&(a=Symbol[a.substring(2)]);var he=Q.registeredClass.constructor;return he[a]===void 0?(fe.argCount=c-1,he[a]=fe):($c(he,a,oe),he[a].overloadTable[c-1]=fe),oi([],j,_e=>{var je=[_e[0],null].concat(_e.slice(1)),pt=Ma(oe,je,null,y,T,R);if(he[a].overloadTable===void 0?(pt.argCount=c-1,he[a]=pt):he[a].overloadTable[c-1]=pt,Q.registeredClass.__derivedClasses)for(let dt of Q.registeredClass.__derivedClasses)dt.constructor.hasOwnProperty(a)||(dt.constructor[a]=pt);return[]}),[]})},qm=(s,a,c,u,p,y)=>{E(a>0);var T=wa(a,c);p=Ti(u,p),oi([],[s],R=>{R=R[0];var L=`constructor ${R.name}`;if(R.registeredClass.constructor_body===void 0&&(R.registeredClass.constructor_body=[]),R.registeredClass.constructor_body[a-1]!==void 0)throw new rr(`Cannot register multiple constructors with identical number of parameters (${a-1}) for class '${R.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return R.registeredClass.constructor_body[a-1]=()=>{Dr(`Cannot construct ${R.name} due to unbound types`,T)},oi([],T,j=>(j.splice(1,0,null),R.registeredClass.constructor_body[a-1]=Ma(L,j,null,p,y),[])),[]})},Xm=(s,a,c,u,p,y,T,R,L,j)=>{var Q=wa(c,u);a=Tt(a),a=jc(a),y=Ti(p,y,L),oi([],[s],oe=>{oe=oe[0];var fe=`${oe.name}.${a}`;a.startsWith("@@")&&(a=Symbol[a.substring(2)]),R&&oe.registeredClass.pureVirtualFunctions.push(a);function he(){Dr(`Cannot call ${fe} due to unbound types`,Q)}var _e=oe.registeredClass.instancePrototype,je=_e[a];return je===void 0||je.overloadTable===void 0&&je.className!==oe.name&&je.argCount===c-2?(he.argCount=c-2,he.className=oe.name,_e[a]=he):($c(_e,a,fe),_e[a].overloadTable[c-2]=he),oi([],Q,pt=>{var dt=Ma(fe,pt,oe,y,T,L);return _e[a].overloadTable===void 0?(dt.argCount=c-2,_e[a]=dt):_e[a].overloadTable[c-2]=dt,[]}),[]})},fd=(s,a,c)=>(s instanceof Object||mt(`${c} with invalid "this": ${s}`),s instanceof a.registeredClass.constructor||mt(`${c} incompatible with "this" of type ${s.constructor.name}`),s.$$.ptr||mt(`cannot call emscripten binding method ${c} on deleted object`),ya(s.$$.ptr,s.$$.ptrType.registeredClass,a.registeredClass)),jm=(s,a,c,u,p,y,T,R,L,j)=>{a=Tt(a),p=Ti(u,p),oi([],[s],Q=>{Q=Q[0];var oe=`${Q.name}.${a}`,fe={get(){Dr(`Cannot access ${oe} due to unbound types`,[c,T])},enumerable:!0,configurable:!0};return L?fe.set=()=>Dr(`Cannot access ${oe} due to unbound types`,[c,T]):fe.set=he=>mt(oe+" is a read-only property"),Object.defineProperty(Q.registeredClass.instancePrototype,a,fe),oi([],L?[c,T]:[c],he=>{var _e=he[0],je={get(){var dt=fd(this,Q,oe+" getter");return _e.fromWireType(p(y,dt))},enumerable:!0};if(L){L=Ti(R,L);var pt=he[1];je.set=function(dt){var Wt=fd(this,Q,oe+" setter"),At=[];L(j,Wt,pt.toWireType(At,dt)),Xc(At)}}return Object.defineProperty(Q.registeredClass.instancePrototype,a,je),[]}),[]})},Ym=(s,a,c)=>{s=Tt(s),oi([],[a],u=>(u=u[0],t[s]=u.fromWireType(c),[]))},pd=[],Ai=[0,1,,1,null,1,!0,1,!1,1],Yc=s=>{s>9&&--Ai[s+1]===0&&(E(Ai[s]!==void 0,"Decref for unallocated handle."),Ai[s]=void 0,pd.push(s))},on={toValue:s=>(s||mt(`Cannot use deleted val. handle = ${s}`),E(s===2||Ai[s]!==void 0&&s%2===0,`invalid handle: ${s}`),Ai[s]),toHandle:s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let a=pd.pop()||Ai.length;return Ai[a]=s,Ai[a+1]=1,a}}}},md={name:"emscripten::val",fromWireType:s=>{var a=on.toValue(s);return Yc(s),a},toWireType:(s,a)=>on.toHandle(a),argPackAdvance:Ei,readValueFromPointer:xa,destructorFunction:null},gd=s=>Qn(s,md),Km=(s,a,c)=>{switch(a){case 1:return c?function(u){return this.fromWireType(ke[u])}:function(u){return this.fromWireType(Te[u])};case 2:return c?function(u){return this.fromWireType(Ke[u>>1])}:function(u){return this.fromWireType(Nt[u>>1])};case 4:return c?function(u){return this.fromWireType(ge[u>>2])}:function(u){return this.fromWireType(Ue[u>>2])};default:throw new TypeError(`invalid integer width (${a}): ${s}`)}},Zm=(s,a,c,u)=>{a=Tt(a);function p(){}p.values={},Qn(s,{name:a,constructor:p,fromWireType:function(y){return this.constructor.values[y]},toWireType:(y,T)=>T.value,argPackAdvance:Ei,readValueFromPointer:Km(a,c,u),destructorFunction:null}),qc(a,p)},Zs=(s,a)=>{var c=zt[s];return c===void 0&&mt(`${a} has unknown type ${ud(s)}`),c},Jm=(s,a,c)=>{var u=Zs(s,"enum");a=Tt(a);var p=u.constructor,y=Object.create(u.constructor.prototype,{value:{value:c},constructor:{value:va(`${u.name}_${a}`,function(){})}});p.values[c]=y,p[a]=y},Qm=(s,a)=>{switch(a){case 4:return function(c){return this.fromWireType(Ct[c>>2])};case 8:return function(c){return this.fromWireType(at[c>>3])};default:throw new TypeError(`invalid float width (${a}): ${s}`)}},eg=(s,a,c)=>{a=Tt(a),Qn(s,{name:a,fromWireType:u=>u,toWireType:(u,p)=>{if(typeof p!="number"&&typeof p!="boolean")throw new TypeError(`Cannot convert ${Ir(p)} to ${this.name}`);return p},argPackAdvance:Ei,readValueFromPointer:Qm(a,c),destructorFunction:null})},tg=(s,a,c,u,p,y,T,R)=>{var L=wa(a,c);s=Tt(s),s=jc(s),p=Ti(u,p,T),qc(s,function(){Dr(`Cannot call ${s} due to unbound types`,L)},a-1),oi([],L,j=>{var Q=[j[0],null].concat(j.slice(1));return cd(s,Ma(s,Q,null,p,y,T),a-1),[]})},ng=(s,a,c,u,p)=>{a=Tt(a);let y=u===0,T=L=>L;if(y){var R=32-8*c;T=L=>L<<R>>>R,p=T(p)}Qn(s,{name:a,fromWireType:T,toWireType:(L,j)=>{if(typeof j!="number"&&typeof j!="boolean")throw new TypeError(`Cannot convert "${Ir(j)}" to ${a}`);return nd(a,j,u,p),j},argPackAdvance:Ei,readValueFromPointer:td(a,c,u!==0),destructorFunction:null})},ig=(s,a,c)=>{var u=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],p=u[a];function y(T){var R=Ue[T>>2],L=Ue[T+4>>2];return new p(ke.buffer,L,R)}c=Tt(c),Qn(s,{name:c,fromWireType:y,argPackAdvance:Ei,readValueFromPointer:y},{ignoreDuplicateRegistrations:!0})},rg=Object.assign({optional:!0},md),sg=(s,a)=>{Qn(s,rg)},Lr=(s,a,c)=>(E(typeof c=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),Ys(s,Te,a,c)),og=(s,a)=>{a=Tt(a);var c=!0;Qn(s,{name:a,fromWireType(u){var p=Ue[u>>2],y=u+4,T;if(c)for(var R=y,L=0;L<=p;++L){var j=y+L;if(L==p||Te[j]==0){var Q=j-R,oe=Ve(R,Q);T===void 0?T=oe:(T+="\0",T+=oe),R=j+1}}else{for(var fe=new Array(p),L=0;L<p;++L)fe[L]=String.fromCharCode(Te[y+L]);T=fe.join("")}return ai(u),T},toWireType(u,p){p instanceof ArrayBuffer&&(p=new Uint8Array(p));var y,T=typeof p=="string";T||ArrayBuffer.isView(p)&&p.BYTES_PER_ELEMENT==1||mt("Cannot pass non-string to std::string"),c&&T?y=ir(p):y=p.length;var R=Qc(4+y+1),L=R+4;if(Ue[R>>2]=y,T)if(c)Lr(p,L,y+1);else for(var j=0;j<y;++j){var Q=p.charCodeAt(j);Q>255&&(ai(R),mt("String has UTF-16 code units that do not fit in 8 bits")),Te[L+j]=Q}else Te.set(p,L);return u!==null&&u.push(ai,R),R},argPackAdvance:Ei,readValueFromPointer:xa,destructorFunction(u){ai(u)}})},_d=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,ag=(s,a)=>{E(s%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var c=s>>1,u=c+a/2,p=c;!(p>=u)&&Nt[p];)++p;if(p-c>16&&_d)return _d.decode(Nt.subarray(c,p));for(var y="",T=c;!(T>=u);++T){var R=Nt[T];if(R==0)break;y+=String.fromCharCode(R)}return y},lg=(s,a,c)=>{if(E(a%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),E(typeof c=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<2)return 0;c-=2;for(var u=a,p=c<s.length*2?c/2:s.length,y=0;y<p;++y){var T=s.charCodeAt(y);Ke[a>>1]=T,a+=2}return Ke[a>>1]=0,a-u},cg=s=>s.length*2,hg=(s,a)=>{E(s%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var c="",u=0;!(u>=a/4);u++){var p=ge[s+u*4>>2];if(!p)break;c+=String.fromCodePoint(p)}return c},ug=(s,a,c)=>{if(E(a%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),E(typeof c=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<4)return 0;for(var u=a,p=u+c-4,y=0;y<s.length;++y){var T=s.codePointAt(y);if(T>65535&&y++,ge[a>>2]=T,a+=4,a+4>p)break}return ge[a>>2]=0,a-u},dg=s=>{for(var a=0,c=0;c<s.length;++c){var u=s.codePointAt(c);u>65535&&c++,a+=4}return a},fg=(s,a,c)=>{c=Tt(c);var u,p,y,T;a===2?(u=ag,p=lg,T=cg,y=R=>Nt[R>>1]):a===4&&(u=hg,p=ug,T=dg,y=R=>Ue[R>>2]),Qn(s,{name:c,fromWireType:R=>{for(var L=Ue[R>>2],j,Q=R+4,oe=0;oe<=L;++oe){var fe=R+4+oe*a;if(oe==L||y(fe)==0){var he=fe-Q,_e=u(Q,he);j===void 0?j=_e:(j+="\0",j+=_e),Q=fe+a}}return ai(R),j},toWireType:(R,L)=>{typeof L!="string"&&mt(`Cannot pass non-string to C++ string type ${c}`);var j=T(L),Q=Qc(4+j+a);return Ue[Q>>2]=j/a,p(L,Q+4,j+a),R!==null&&R.push(ai,Q),Q},argPackAdvance:Ei,readValueFromPointer:xa,destructorFunction(R){ai(R)}})},pg=(s,a)=>{gd(s)},mg=(s,a)=>{a=Tt(a),Qn(s,{isVoid:!0,name:a,argPackAdvance:0,fromWireType:()=>{},toWireType:(c,u)=>{}})},gg=()=>{throw new Z},vd=(s,a,c)=>{var u=[],p=s.toWireType(u,c);return u.length&&(Ue[a>>2]=on.toHandle(u)),p},_g=(s,a,c)=>(s=on.toValue(s),a=Zs(a,"emval::as"),vd(a,c,s)),vg=(s,a)=>(s=on.toValue(s),a=Zs(a,"emval::as"),a.toWireType(null,s)),Ea=[],yg=(s,a,c,u)=>(s=Ea[s],a=on.toValue(a),s(null,a,c,u)),xg={},Kc=s=>{var a=xg[s];return a===void 0?Tt(s):a},bg=(s,a,c,u,p)=>(s=Ea[s],a=on.toValue(a),c=Kc(c),s(a,a[c],u,p)),yd=()=>globalThis,Sg=s=>s===0?on.toHandle(yd()):(s=Kc(s),on.toHandle(yd()[s])),Mg=s=>{var a=Ea.length;return Ea.push(s),a},wg=(s,a)=>{for(var c=new Array(s),u=0;u<s;++u)c[u]=Zs(Ue[a+u*4>>2],`parameter ${u}`);return c},Eg=(s,a,c)=>{var u=wg(s,a),p=u.shift();s--;var y=`return function (obj, func, destructorsRef, args) {
`,T=0,R=[];c===0&&R.push("obj");for(var L=["retType"],j=[p],Q=0;Q<s;++Q)R.push(`arg${Q}`),L.push(`argType${Q}`),j.push(u[Q]),y+=`  var arg${Q} = argType${Q}.readValueFromPointer(args${T?"+"+T:""});
`,T+=u[Q].argPackAdvance;var oe=c===1?"new func":"func.call";y+=`  var rv = ${oe}(${R.join(", ")});
`,p.isVoid||(L.push("emval_returnValue"),j.push(vd),y+=`  return emval_returnValue(retType, destructorsRef, rv);
`),y+=`};
`;var fe=new Function(...L,y)(...j),he=`methodCaller<(${u.map(_e=>_e.name).join(", ")}) => ${p.name}>`;return Mg(va(he,fe))},Tg=(s,a)=>(s=on.toValue(s),a=on.toValue(a),on.toHandle(s[a])),Ag=s=>{s>9&&(Ai[s+1]+=1)},Rg=s=>(s=on.toValue(s),typeof s=="number"),Cg=s=>(s=on.toValue(s),typeof s=="string"),Pg=()=>on.toHandle([]),Ig=s=>on.toHandle(Kc(s)),Dg=s=>{var a=on.toValue(s);Xc(a),Yc(s)},Lg=(s,a)=>{s=Zs(s,"_emval_take_value");var c=s.readValueFromPointer(a);return on.toHandle(c)},Fg=s=>{throw s=on.toValue(s),s},Ng=s=>s%4===0&&(s%100!==0||s%400===0),Ug=[0,31,60,91,121,152,182,213,244,274,305,335],Og=[0,31,59,90,120,151,181,212,243,273,304,334],xd=s=>{var a=Ng(s.getFullYear()),c=a?Ug:Og,u=c[s.getMonth()]+s.getDate()-1;return u},kg=9007199254740992,Bg=-9007199254740992,Zc=s=>s<Bg||s>kg?NaN:Number(s);function zg(s,a){s=Zc(s);var c=new Date(s*1e3);ge[a>>2]=c.getSeconds(),ge[a+4>>2]=c.getMinutes(),ge[a+8>>2]=c.getHours(),ge[a+12>>2]=c.getDate(),ge[a+16>>2]=c.getMonth(),ge[a+20>>2]=c.getFullYear()-1900,ge[a+24>>2]=c.getDay();var u=xd(c)|0;ge[a+28>>2]=u,ge[a+36>>2]=-(c.getTimezoneOffset()*60);var p=new Date(c.getFullYear(),0,1),y=new Date(c.getFullYear(),6,1).getTimezoneOffset(),T=p.getTimezoneOffset(),R=(y!=T&&c.getTimezoneOffset()==Math.min(T,y))|0;ge[a+32>>2]=R}var Gg=function(s){var a=(()=>{var c=new Date(ge[s+20>>2]+1900,ge[s+16>>2],ge[s+12>>2],ge[s+8>>2],ge[s+4>>2],ge[s>>2],0),u=ge[s+32>>2],p=c.getTimezoneOffset(),y=new Date(c.getFullYear(),0,1),T=new Date(c.getFullYear(),6,1).getTimezoneOffset(),R=y.getTimezoneOffset(),L=Math.min(R,T);if(u<0)ge[s+32>>2]=+(T!=R&&L==p);else if(u>0!=(L==p)){var j=Math.max(R,T),Q=u>0?L:j;c.setTime(c.getTime()+(Q-p)*6e4)}ge[s+24>>2]=c.getDay();var oe=xd(c)|0;ge[s+28>>2]=oe,ge[s>>2]=c.getSeconds(),ge[s+4>>2]=c.getMinutes(),ge[s+8>>2]=c.getHours(),ge[s+12>>2]=c.getDate(),ge[s+16>>2]=c.getMonth(),ge[s+20>>2]=c.getYear();var fe=c.getTime();return isNaN(fe)?-1:fe/1e3})();return BigInt(a)},Hg=(s,a,c,u)=>{var p=new Date().getFullYear(),y=new Date(p,0,1),T=new Date(p,6,1),R=y.getTimezoneOffset(),L=T.getTimezoneOffset(),j=Math.max(R,L);Ue[s>>2]=j*60,ge[a>>2]=+(R!=L);var Q=he=>{var _e=he>=0?"-":"+",je=Math.abs(he),pt=String(Math.floor(je/60)).padStart(2,"0"),dt=String(je%60).padStart(2,"0");return`UTC${_e}${pt}${dt}`},oe=Q(R),fe=Q(L);E(oe),E(fe),E(ir(oe)<=16,`timezone name truncated to fit in TZNAME_MAX (${oe})`),E(ir(fe)<=16,`timezone name truncated to fit in TZNAME_MAX (${fe})`),L<R?(Lr(oe,c,17),Lr(fe,u,17)):(Lr(oe,u,17),Lr(fe,c,17))},bd=()=>performance.now(),Sd=()=>Date.now(),Vg=1,Wg=s=>s>=0&&s<=3;function $g(s,a,c){if(a=Zc(a),!Wg(s))return 28;var u;if(s===0)u=Sd();else if(Vg)u=bd();else return 52;var p=Math.round(u*1e3*1e3);return Ut[c>>3]=BigInt(p),0}var Ta=[],qg=(s,a)=>{E(Array.isArray(Ta)),E(a%16==0),Ta.length=0;for(var c;c=Te[s++];){var u=String.fromCharCode(c),p=["d","f","i","p"];p.push("j"),E(p.includes(u),`Invalid character ${c}("${u}") in readEmAsmArgs! Use only [${p}], and do not specify "v" for void return argument.`);var y=c!=105;y&=c!=112,a+=y&&a%8?4:0,Ta.push(c==112?Ue[a>>2]:c==106?Ut[a>>3]:c==105?ge[a>>2]:at[a>>3]),a+=y?8:4}return Ta},Xg=(s,a,c)=>{var u=qg(a,c);return E(Rd.hasOwnProperty(s),`No EM_ASM constant found at address ${s}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Rd[s](...u)},jg=(s,a,c)=>Xg(s,a,c),Md=()=>2147483648,Yg=()=>Md(),Kg=(s,a)=>(E(a,"alignment argument is required"),Math.ceil(s/a)*a),Zg=s=>{var a=Oe.buffer,c=(s-a.byteLength+65535)/65536|0;try{return Oe.grow(c),Bt(),1}catch(u){I(`growMemory: Attempted to grow heap from ${a.byteLength} bytes to ${s} bytes, but got error: ${u}`)}},Jg=s=>{var a=Te.length;s>>>=0,E(s>a);var c=Md();if(s>c)return I(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${c} bytes!`),!1;for(var u=1;u<=4;u*=2){var p=a*(1+.2/u);p=Math.min(p,s+100663296);var y=Math.min(c,Kg(Math.max(s,p),65536)),T=Zg(y);if(T)return!0}return I(`Failed to grow the heap from ${a} bytes to ${y} bytes, not enough memory!`),!1},Jc={},Qg=()=>f||"./this.program",Js=()=>{if(!Js.strings){var s=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:s,_:Qg()};for(var c in Jc)Jc[c]===void 0?delete a[c]:a[c]=Jc[c];var u=[];for(var c in a)u.push(`${c}=${a[c]}`);Js.strings=u}return Js.strings},e0=(s,a)=>{var c=0,u=0;for(var p of Js()){var y=a+c;Ue[s+u>>2]=y,c+=Lr(p,y,1/0)+1,u+=4}return 0},t0=(s,a)=>{var c=Js();Ue[s>>2]=c.length;var u=0;for(var p of c)u+=ir(p)+1;return Ue[a>>2]=u,0},wd=0,Ed=()=>se||wd>0,n0=s=>{S=s,Ed()||(t.onExit?.(s),F=!0),m(s,new Ie(s))},i0=(s,a)=>{if(S=s,xv(),Ed()&&!a){var c=`program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${wd}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Le?.(c),I(c)}n0(s)},r0=i0;function s0(s){try{var a=Ze.getStreamFromFD(s);return M.close(a),0}catch(c){if(typeof M>"u"||c.name!=="ErrnoError")throw c;return c.errno}}var o0=(s,a,c,u)=>{for(var p=0,y=0;y<c;y++){var T=Ue[a>>2],R=Ue[a+4>>2];a+=8;var L=M.read(s,ke,T,R,u);if(L<0)return-1;if(p+=L,L<R)break;typeof u<"u"&&(u+=L)}return p};function a0(s,a,c,u){try{var p=Ze.getStreamFromFD(s),y=o0(p,a,c);return Ue[u>>2]=y,0}catch(T){if(typeof M>"u"||T.name!=="ErrnoError")throw T;return T.errno}}function l0(s,a,c,u){a=Zc(a);try{if(isNaN(a))return 61;var p=Ze.getStreamFromFD(s);return M.llseek(p,a,c),Ut[u>>3]=BigInt(p.position),p.getdents&&a===0&&c===0&&(p.getdents=null),0}catch(y){if(typeof M>"u"||y.name!=="ErrnoError")throw y;return y.errno}}var c0=(s,a,c,u)=>{for(var p=0,y=0;y<c;y++){var T=Ue[a>>2],R=Ue[a+4>>2];a+=8;var L=M.write(s,ke,T,R,u);if(L<0)return-1;if(p+=L,L<R)break;typeof u<"u"&&(u+=L)}return p};function h0(s,a,c,u){try{var p=Ze.getStreamFromFD(s),y=c0(p,a,c);return Ue[u>>2]=y,0}catch(T){if(typeof M>"u"||T.name!=="ErrnoError")throw T;return T.errno}}var u0=s=>s,d0=s=>{var a=t["_"+s];return E(a,"Cannot call unknown function "+s+", make sure it is exported"),a},f0=(s,a)=>{E(s.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),ke.set(s,a)},Aa=s=>Fd(s),p0=s=>{var a=ir(s)+1,c=Aa(a);return Lr(s,c,a),c},Td=(s,a,c,u,p)=>{var y={string:_e=>{var je=0;return _e!=null&&_e!==0&&(je=p0(_e)),je},array:_e=>{var je=Aa(_e.length);return f0(_e,je),je}};function T(_e){return a==="string"?Ve(_e):a==="boolean"?!!_e:_e}var R=d0(s),L=[],j=0;if(E(a!=="array",'Return type should not be "array".'),u)for(var Q=0;Q<u.length;Q++){var oe=y[c[Q]];oe?(j===0&&(j=K()),L[Q]=oe(u[Q])):L[Q]=u[Q]}var fe=R(...L);function he(_e){return j!==0&&Y(j),T(_e)}return fe=he(fe),fe},m0=(s,a,c,u)=>(...p)=>Td(s,a,c,p,u),g0=(...s)=>M.createPath(...s),_0=(...s)=>M.unlink(...s),v0=(...s)=>M.createLazyFile(...s),y0=(...s)=>M.createDevice(...s),x0=s=>Ra(s),b0=s=>nh(s),S0=s=>{var a=K(),c=Aa(4),u=Aa(4);Ud(s,c,u);var p=Ue[c>>2],y=Ue[u>>2],T=Ve(p);ai(p);var R;return y&&(R=Ve(y),ai(y)),Y(a),[T,R]},Ad=s=>S0(s);M.createPreloadedFile=tt,M.staticInit(),Im(),Bm(),E(Ai.length===10),t.noExitRuntime&&(se=t.noExitRuntime),t.preloadPlugins&&(Fe=t.preloadPlugins),t.print&&(N=t.print),t.printErr&&(I=t.printErr),t.wasmBinary&&(k=t.wasmBinary),E0(),t.arguments&&(d=t.arguments),t.thisProgram&&(f=t.thisProgram),E(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),E(typeof t.read>"u","Module.read option was removed"),E(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),E(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),E(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),E(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),E(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),E(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),E(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),E(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=Ot,t.removeRunDependency=Ft,t.ccall=Td,t.cwrap=m0,t.FS_createPreloadedFile=tt,t.FS_unlink=_0,t.FS_createPath=g0,t.FS_createDevice=y0,t.FS=M,t.FS_createDataFile=ze,t.FS_createLazyFile=v0,t.MEMFS=$;var M0=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];M0.forEach(We);var w0=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];w0.forEach(Qe),t.incrementExceptionRefcount=x0,t.decrementExceptionRefcount=b0,t.getExceptionMessage=Ad;function E0(){we("fetchSettings")}var Rd={707192:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(s){Object.defineProperty(t,s,{get:function(){return t["get_"+s]()},set:function(a){},enumerable:!0,configurable:!0})})}},Cd=te("___getTypeName"),Qc=te("_malloc"),T0=te("___cxa_free_exception"),eh=te("_fflush"),ai=te("_free"),th=te("_emscripten_stack_get_end"),A0=te("_emscripten_stack_get_base"),Pd=te("_strerror"),xe=te("_setThrew"),Id=te("__emscripten_tempret_set"),Dd=te("_emscripten_stack_init"),R0=te("_emscripten_stack_get_free"),Ld=te("__emscripten_stack_restore"),Fd=te("__emscripten_stack_alloc"),Nd=te("_emscripten_stack_get_current"),nh=te("___cxa_decrement_exception_refcount"),Ra=te("___cxa_increment_exception_refcount"),Ud=te("___get_exception_message"),Od=te("___cxa_can_catch"),kd=te("___cxa_get_exception_ptr");function C0(s){Cd=Mt("__getTypeName",1),Qc=Mt("malloc",1),T0=Mt("__cxa_free_exception",1),eh=Mt("fflush",1),ai=Mt("free",1),th=s.emscripten_stack_get_end,A0=s.emscripten_stack_get_base,Pd=Mt("strerror",1),xe=Mt("setThrew",2),Id=Mt("_emscripten_tempret_set",1),Dd=s.emscripten_stack_init,R0=s.emscripten_stack_get_free,Ld=s._emscripten_stack_restore,Fd=s._emscripten_stack_alloc,Nd=s.emscripten_stack_get_current,nh=Mt("__cxa_decrement_exception_refcount",1),Ra=Mt("__cxa_increment_exception_refcount",1),Ud=Mt("__get_exception_message",3),Od=Mt("__cxa_can_catch",3),kd=Mt("__cxa_get_exception_ptr",1)}var Bd={__assert_fail:ot,__cxa_begin_catch:sn,__cxa_current_primary_exception:Mi,__cxa_end_catch:Ws,__cxa_find_matching_catch_2:Bi,__cxa_find_matching_catch_3:$s,__cxa_find_matching_catch_4:ha,__cxa_rethrow:qs,__cxa_rethrow_primary_exception:Qr,__cxa_throw:ua,__cxa_uncaught_exceptions:da,__resumeException:Pr,__syscall_dup3:_n,__syscall_fcntl64:wt,__syscall_fstat64:zi,__syscall_ioctl:vn,__syscall_lstat64:es,__syscall_newfstatat:wi,__syscall_openat:Gi,__syscall_stat64:yt,_abort_js:cn,_embind_register_bigint:Sm,_embind_register_bool:Mm,_embind_register_class:Gm,_embind_register_class_class_function:$m,_embind_register_class_constructor:qm,_embind_register_class_function:Xm,_embind_register_class_property:jm,_embind_register_constant:Ym,_embind_register_emval:gd,_embind_register_enum:Zm,_embind_register_enum_value:Jm,_embind_register_float:eg,_embind_register_function:tg,_embind_register_integer:ng,_embind_register_memory_view:ig,_embind_register_optional:sg,_embind_register_std_string:og,_embind_register_std_wstring:fg,_embind_register_user_type:pg,_embind_register_void:mg,_emscripten_throw_longjmp:gg,_emval_as:_g,_emval_as_int64:vg,_emval_call:yg,_emval_call_method:bg,_emval_decref:Yc,_emval_get_global:Sg,_emval_get_method_caller:Eg,_emval_get_property:Tg,_emval_incref:Ag,_emval_is_number:Rg,_emval_is_string:Cg,_emval_new_array:Pg,_emval_new_cstring:Ig,_emval_run_destructors:Dg,_emval_take_value:Lg,_emval_throw:Fg,_localtime_js:zg,_mktime_js:Gg,_tzset_js:Hg,clock_time_get:$g,emscripten_asm_const_int:jg,emscripten_date_now:Sd,emscripten_get_heap_max:Yg,emscripten_get_now:bd,emscripten_resize_heap:Jg,environ_get:e0,environ_sizes_get:t0,exit:r0,fd_close:s0,fd_read:a0,fd_seek:l0,fd_write:h0,invoke_ddd:lv,invoke_dddi:x_,invoke_dddidi:b_,invoke_ddidi:y_,invoke_di:S_,invoke_didd:Z_,invoke_dii:h_,invoke_diii:W0,invoke_diiii:v_,invoke_diiiidd:g_,invoke_diiiidi:X0,invoke_diiiii:k0,invoke_diiiiii:Q0,invoke_diiiiiii:M_,invoke_diiiiiiiii:Z0,invoke_diiiiiiiiiiii:J0,invoke_fiii:gv,invoke_i:B0,invoke_id:U_,invoke_ii:D0,invoke_iid:L_,invoke_iidiii:a_,invoke_iidiiid:s_,invoke_iidiiiiidi:l_,invoke_iii:P0,invoke_iiid:c_,invoke_iiididdddddd:o_,invoke_iiidiiiiiiii:r_,invoke_iiii:N0,invoke_iiiidddiiiii:E_,invoke_iiiii:V0,invoke_iiiiid:j_,invoke_iiiiii:G_,invoke_iiiiiii:N_,invoke_iiiiiiii:D_,invoke_iiiiiiiidd:Y_,invoke_iiiiiiiii:m_,invoke_iiiiiiiiid:av,invoke_iiiiiiiiii:B_,invoke_iiiiiiiiiidddiiiiiiiii:i_,invoke_iiiiiiiiiii:O_,invoke_iiiiiiiiiiii:_v,invoke_iiiiiiiiiiiii:mv,invoke_iiiiiiiiiiiiii:ev,invoke_iiij:z_,invoke_iiji:k_,invoke_j:fv,invoke_ji:sv,invoke_jiiii:H_,invoke_jij:tv,invoke_v:F0,invoke_vi:L0,invoke_vid:F_,invoke_viddd:V_,invoke_vidddd:W_,invoke_vidi:__,invoke_vidiii:t_,invoke_vif:uv,invoke_vii:O0,invoke_viid:f_,invoke_viiddidi:X_,invoke_viiddii:w_,invoke_viidi:d_,invoke_viidii:q0,invoke_viidiii:P_,invoke_viidiiid:R_,invoke_viidiiiii:n_,invoke_viidiiiiidi:I_,invoke_viidiiiiiiii:e_,invoke_viii:I0,invoke_viiid:Y0,invoke_viiidd:$_,invoke_viiidi:u_,invoke_viiididdddddd:C_,invoke_viiidiiiiiiii:A_,invoke_viiii:G0,invoke_viiiiddd:q_,invoke_viiiidi:cv,invoke_viiiifi:hv,invoke_viiiii:U0,invoke_viiiiid:j0,invoke_viiiiii:z0,invoke_viiiiiii:$0,invoke_viiiiiiii:p_,invoke_viiiiiiiii:K_,invoke_viiiiiiiiii:J_,invoke_viiiiiiiiiidddiiiiiiiii:T_,invoke_viiiiiiiiiiid:K0,invoke_viiiiiiiiiiii:ov,invoke_viiiiiiiiiiiii:nv,invoke_viiiiiiiiiiiiii:iv,invoke_viiiiiiiiiiiiiii:vv,invoke_viiiiiiiiiiiiiiiiii:rv,invoke_viiij:H0,invoke_viij:dv,invoke_viijii:pv,invoke_vij:Q_,llvm_eh_typeid_for:u0},Fr=await Ae();function P0(s,a,c){var u=K();try{return be(s)(a,c)}catch(p){if(Y(u),!(p instanceof O))throw p;xe(1,0)}}function I0(s,a,c,u){var p=K();try{be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function D0(s,a){var c=K();try{return be(s)(a)}catch(u){if(Y(c),!(u instanceof O))throw u;xe(1,0)}}function L0(s,a){var c=K();try{be(s)(a)}catch(u){if(Y(c),!(u instanceof O))throw u;xe(1,0)}}function F0(s){var a=K();try{be(s)()}catch(c){if(Y(a),!(c instanceof O))throw c;xe(1,0)}}function N0(s,a,c,u){var p=K();try{return be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function U0(s,a,c,u,p,y){var T=K();try{be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function O0(s,a,c){var u=K();try{be(s)(a,c)}catch(p){if(Y(u),!(p instanceof O))throw p;xe(1,0)}}function k0(s,a,c,u,p,y){var T=K();try{return be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function B0(s){var a=K();try{return be(s)()}catch(c){if(Y(a),!(c instanceof O))throw c;xe(1,0)}}function z0(s,a,c,u,p,y,T){var R=K();try{be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function G0(s,a,c,u,p){var y=K();try{be(s)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof O))throw T;xe(1,0)}}function H0(s,a,c,u,p){var y=K();try{be(s)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof O))throw T;xe(1,0)}}function V0(s,a,c,u,p){var y=K();try{return be(s)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof O))throw T;xe(1,0)}}function W0(s,a,c,u){var p=K();try{return be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function $0(s,a,c,u,p,y,T,R){var L=K();try{be(s)(a,c,u,p,y,T,R)}catch(j){if(Y(L),!(j instanceof O))throw j;xe(1,0)}}function q0(s,a,c,u,p,y){var T=K();try{be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function X0(s,a,c,u,p,y,T){var R=K();try{return be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function j0(s,a,c,u,p,y,T){var R=K();try{be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function Y0(s,a,c,u,p){var y=K();try{be(s)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof O))throw T;xe(1,0)}}function K0(s,a,c,u,p,y,T,R,L,j,Q,oe,fe){var he=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe)}catch(_e){if(Y(he),!(_e instanceof O))throw _e;xe(1,0)}}function Z0(s,a,c,u,p,y,T,R,L,j){var Q=K();try{return be(s)(a,c,u,p,y,T,R,L,j)}catch(oe){if(Y(Q),!(oe instanceof O))throw oe;xe(1,0)}}function J0(s,a,c,u,p,y,T,R,L,j,Q,oe,fe){var he=K();try{return be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe)}catch(_e){if(Y(he),!(_e instanceof O))throw _e;xe(1,0)}}function Q0(s,a,c,u,p,y,T){var R=K();try{return be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function e_(s,a,c,u,p,y,T,R,L,j,Q,oe){var fe=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q,oe)}catch(he){if(Y(fe),!(he instanceof O))throw he;xe(1,0)}}function t_(s,a,c,u,p,y){var T=K();try{be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function n_(s,a,c,u,p,y,T,R,L){var j=K();try{be(s)(a,c,u,p,y,T,R,L)}catch(Q){if(Y(j),!(Q instanceof O))throw Q;xe(1,0)}}function i_(s,a,c,u,p,y,T,R,L,j,Q,oe,fe,he,_e,je,pt,dt,Wt,At,kn,Sn){var Hn=K();try{return be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe,he,_e,je,pt,dt,Wt,At,kn,Sn)}catch(Gt){if(Y(Hn),!(Gt instanceof O))throw Gt;xe(1,0)}}function r_(s,a,c,u,p,y,T,R,L,j,Q,oe){var fe=K();try{return be(s)(a,c,u,p,y,T,R,L,j,Q,oe)}catch(he){if(Y(fe),!(he instanceof O))throw he;xe(1,0)}}function s_(s,a,c,u,p,y,T){var R=K();try{return be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function o_(s,a,c,u,p,y,T,R,L,j,Q,oe){var fe=K();try{return be(s)(a,c,u,p,y,T,R,L,j,Q,oe)}catch(he){if(Y(fe),!(he instanceof O))throw he;xe(1,0)}}function a_(s,a,c,u,p,y){var T=K();try{return be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function l_(s,a,c,u,p,y,T,R,L,j){var Q=K();try{return be(s)(a,c,u,p,y,T,R,L,j)}catch(oe){if(Y(Q),!(oe instanceof O))throw oe;xe(1,0)}}function c_(s,a,c,u){var p=K();try{return be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function h_(s,a,c){var u=K();try{return be(s)(a,c)}catch(p){if(Y(u),!(p instanceof O))throw p;xe(1,0)}}function u_(s,a,c,u,p,y){var T=K();try{be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function d_(s,a,c,u,p){var y=K();try{be(s)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof O))throw T;xe(1,0)}}function f_(s,a,c,u){var p=K();try{be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function p_(s,a,c,u,p,y,T,R,L){var j=K();try{be(s)(a,c,u,p,y,T,R,L)}catch(Q){if(Y(j),!(Q instanceof O))throw Q;xe(1,0)}}function m_(s,a,c,u,p,y,T,R,L){var j=K();try{return be(s)(a,c,u,p,y,T,R,L)}catch(Q){if(Y(j),!(Q instanceof O))throw Q;xe(1,0)}}function g_(s,a,c,u,p,y,T){var R=K();try{return be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function __(s,a,c,u){var p=K();try{be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function v_(s,a,c,u,p){var y=K();try{return be(s)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof O))throw T;xe(1,0)}}function y_(s,a,c,u,p){var y=K();try{return be(s)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof O))throw T;xe(1,0)}}function x_(s,a,c,u){var p=K();try{return be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function b_(s,a,c,u,p,y){var T=K();try{return be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function S_(s,a){var c=K();try{return be(s)(a)}catch(u){if(Y(c),!(u instanceof O))throw u;xe(1,0)}}function M_(s,a,c,u,p,y,T,R){var L=K();try{return be(s)(a,c,u,p,y,T,R)}catch(j){if(Y(L),!(j instanceof O))throw j;xe(1,0)}}function w_(s,a,c,u,p,y,T){var R=K();try{be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function E_(s,a,c,u,p,y,T,R,L,j,Q,oe){var fe=K();try{return be(s)(a,c,u,p,y,T,R,L,j,Q,oe)}catch(he){if(Y(fe),!(he instanceof O))throw he;xe(1,0)}}function T_(s,a,c,u,p,y,T,R,L,j,Q,oe,fe,he,_e,je,pt,dt,Wt,At,kn,Sn,Hn){var Gt=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe,he,_e,je,pt,dt,Wt,At,kn,Sn,Hn)}catch(Qs){if(Y(Gt),!(Qs instanceof O))throw Qs;xe(1,0)}}function A_(s,a,c,u,p,y,T,R,L,j,Q,oe,fe){var he=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe)}catch(_e){if(Y(he),!(_e instanceof O))throw _e;xe(1,0)}}function R_(s,a,c,u,p,y,T,R){var L=K();try{be(s)(a,c,u,p,y,T,R)}catch(j){if(Y(L),!(j instanceof O))throw j;xe(1,0)}}function C_(s,a,c,u,p,y,T,R,L,j,Q,oe,fe){var he=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe)}catch(_e){if(Y(he),!(_e instanceof O))throw _e;xe(1,0)}}function P_(s,a,c,u,p,y,T){var R=K();try{be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function I_(s,a,c,u,p,y,T,R,L,j,Q){var oe=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q)}catch(fe){if(Y(oe),!(fe instanceof O))throw fe;xe(1,0)}}function D_(s,a,c,u,p,y,T,R){var L=K();try{return be(s)(a,c,u,p,y,T,R)}catch(j){if(Y(L),!(j instanceof O))throw j;xe(1,0)}}function L_(s,a,c){var u=K();try{return be(s)(a,c)}catch(p){if(Y(u),!(p instanceof O))throw p;xe(1,0)}}function F_(s,a,c){var u=K();try{be(s)(a,c)}catch(p){if(Y(u),!(p instanceof O))throw p;xe(1,0)}}function N_(s,a,c,u,p,y,T){var R=K();try{return be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function U_(s,a){var c=K();try{return be(s)(a)}catch(u){if(Y(c),!(u instanceof O))throw u;xe(1,0)}}function O_(s,a,c,u,p,y,T,R,L,j,Q){var oe=K();try{return be(s)(a,c,u,p,y,T,R,L,j,Q)}catch(fe){if(Y(oe),!(fe instanceof O))throw fe;xe(1,0)}}function k_(s,a,c,u){var p=K();try{return be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function B_(s,a,c,u,p,y,T,R,L,j){var Q=K();try{return be(s)(a,c,u,p,y,T,R,L,j)}catch(oe){if(Y(Q),!(oe instanceof O))throw oe;xe(1,0)}}function z_(s,a,c,u){var p=K();try{return be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function G_(s,a,c,u,p,y){var T=K();try{return be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function H_(s,a,c,u,p){var y=K();try{return be(s)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof O))throw T;return xe(1,0),0n}}function V_(s,a,c,u,p){var y=K();try{be(s)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof O))throw T;xe(1,0)}}function W_(s,a,c,u,p,y){var T=K();try{be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function $_(s,a,c,u,p,y){var T=K();try{be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function q_(s,a,c,u,p,y,T,R){var L=K();try{be(s)(a,c,u,p,y,T,R)}catch(j){if(Y(L),!(j instanceof O))throw j;xe(1,0)}}function X_(s,a,c,u,p,y,T,R){var L=K();try{be(s)(a,c,u,p,y,T,R)}catch(j){if(Y(L),!(j instanceof O))throw j;xe(1,0)}}function j_(s,a,c,u,p,y){var T=K();try{return be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function Y_(s,a,c,u,p,y,T,R,L,j){var Q=K();try{return be(s)(a,c,u,p,y,T,R,L,j)}catch(oe){if(Y(Q),!(oe instanceof O))throw oe;xe(1,0)}}function K_(s,a,c,u,p,y,T,R,L,j){var Q=K();try{be(s)(a,c,u,p,y,T,R,L,j)}catch(oe){if(Y(Q),!(oe instanceof O))throw oe;xe(1,0)}}function Z_(s,a,c,u){var p=K();try{return be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function J_(s,a,c,u,p,y,T,R,L,j,Q){var oe=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q)}catch(fe){if(Y(oe),!(fe instanceof O))throw fe;xe(1,0)}}function Q_(s,a,c){var u=K();try{be(s)(a,c)}catch(p){if(Y(u),!(p instanceof O))throw p;xe(1,0)}}function ev(s,a,c,u,p,y,T,R,L,j,Q,oe,fe,he){var _e=K();try{return be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe,he)}catch(je){if(Y(_e),!(je instanceof O))throw je;xe(1,0)}}function tv(s,a,c){var u=K();try{return be(s)(a,c)}catch(p){if(Y(u),!(p instanceof O))throw p;return xe(1,0),0n}}function nv(s,a,c,u,p,y,T,R,L,j,Q,oe,fe,he){var _e=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe,he)}catch(je){if(Y(_e),!(je instanceof O))throw je;xe(1,0)}}function iv(s,a,c,u,p,y,T,R,L,j,Q,oe,fe,he,_e){var je=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe,he,_e)}catch(pt){if(Y(je),!(pt instanceof O))throw pt;xe(1,0)}}function rv(s,a,c,u,p,y,T,R,L,j,Q,oe,fe,he,_e,je,pt,dt,Wt){var At=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe,he,_e,je,pt,dt,Wt)}catch(kn){if(Y(At),!(kn instanceof O))throw kn;xe(1,0)}}function sv(s,a){var c=K();try{return be(s)(a)}catch(u){if(Y(c),!(u instanceof O))throw u;return xe(1,0),0n}}function ov(s,a,c,u,p,y,T,R,L,j,Q,oe,fe){var he=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe)}catch(_e){if(Y(he),!(_e instanceof O))throw _e;xe(1,0)}}function av(s,a,c,u,p,y,T,R,L,j){var Q=K();try{return be(s)(a,c,u,p,y,T,R,L,j)}catch(oe){if(Y(Q),!(oe instanceof O))throw oe;xe(1,0)}}function lv(s,a,c){var u=K();try{return be(s)(a,c)}catch(p){if(Y(u),!(p instanceof O))throw p;xe(1,0)}}function cv(s,a,c,u,p,y,T){var R=K();try{be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function hv(s,a,c,u,p,y,T){var R=K();try{be(s)(a,c,u,p,y,T)}catch(L){if(Y(R),!(L instanceof O))throw L;xe(1,0)}}function uv(s,a,c){var u=K();try{be(s)(a,c)}catch(p){if(Y(u),!(p instanceof O))throw p;xe(1,0)}}function dv(s,a,c,u){var p=K();try{be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function fv(s){var a=K();try{return be(s)()}catch(c){if(Y(a),!(c instanceof O))throw c;return xe(1,0),0n}}function pv(s,a,c,u,p,y){var T=K();try{be(s)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof O))throw R;xe(1,0)}}function mv(s,a,c,u,p,y,T,R,L,j,Q,oe,fe){var he=K();try{return be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe)}catch(_e){if(Y(he),!(_e instanceof O))throw _e;xe(1,0)}}function gv(s,a,c,u){var p=K();try{return be(s)(a,c,u)}catch(y){if(Y(p),!(y instanceof O))throw y;xe(1,0)}}function _v(s,a,c,u,p,y,T,R,L,j,Q,oe){var fe=K();try{return be(s)(a,c,u,p,y,T,R,L,j,Q,oe)}catch(he){if(Y(fe),!(he instanceof O))throw he;xe(1,0)}}function vv(s,a,c,u,p,y,T,R,L,j,Q,oe,fe,he,_e,je){var pt=K();try{be(s)(a,c,u,p,y,T,R,L,j,Q,oe,fe,he,_e,je)}catch(dt){if(Y(pt),!(dt instanceof O))throw dt;xe(1,0)}}var zd;function yv(){Dd(),B()}function ih(){if(nn>0){gn=ih;return}if(yv(),Zn(),nn>0){gn=ih;return}function s(){E(!zd),zd=!0,t.calledRun=!0,!F&&(tn(),ue?.(t),t.onRuntimeInitialized?.(),re("onRuntimeInitialized"),E(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),Un())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),s()},1)):s(),q()}function xv(){var s=N,a=I,c=!1;N=I=u=>{c=!0};try{eh(0),["stdout","stderr"].forEach(u=>{var p=M.analyzePath("/dev/"+u);if(p){var y=p.object,T=y.rdev,R=ne.ttys[T];R?.output?.length&&(c=!0)}})}catch{}N=s,I=a,c&&He("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function bv(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();re("preInit")}bv(),ih(),en?e=t:e=new Promise((s,a)=>{ue=s,Le=a});for(let s of Object.keys(t))s in i||Object.defineProperty(i,s,{configurable:!0,get(){Se(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),Xp=_w;var Yn=[{id:"start",title:"Willkommen in MuJoCo",sub:"Kapitel 1 \xB7 Steuerung & \xDCberblick",body:["Vor dir l\xE4uft echte MuJoCo-Physik: die offizielle WebAssembly-Version 4.1, live hier auf der Brille.","\u2022 Zeigen + Trigger: Buttons dr\xFCcken, Objekte greifen","\u2022 Stick links/rechts: Kapitel zur\xFCck/weiter","\u2022 A: Erkl\xE4rung abspielen/pausieren  \xB7 B: Kapitelmen\xFC","\u2022 Grip-Taste: Objekte in der Sandbox greifen","\u2022 \u201EZentrieren\u201C setzt alles vor dich, sitzend oder stehend","Die Tour hat 18 Kapitel, ungef\xE4hr 45 Minuten. Rechts siehst du immer den Code bzw. das XML zur Szene, darunter Live-Werte aus der Simulation."],code:{title:"Was hier l\xE4uft",text:`// im Browser der Quest:
import loadMujoco from '@mujoco/mujoco';
const mj = await loadMujoco();      // WASM
const m  = mj.MjModel.from_xml_string(xml);
const d  = new mj.MjData(m);
// pro Frame:
mj.mj_step(m, d);                   // Physik
// d.geom_xpos / d.geom_xmat -> Three.js`},scene:"falling",say:"Hallo Lenny, willkommen zu deinem Mujoko Onboarding. Alles, was du vor dir siehst, ist keine Animation, sondern echte Mujoko Physik. Die offizielle Web Assembly Version der Engine l\xE4uft gerade direkt im Browser deiner Quest. Kurz zur Bedienung: Du zeigst mit dem Controller auf eine Tafel und dr\xFCckst den Trigger, um Buttons zu bet\xE4tigen. Mit dem Stick nach links oder rechts springst du ein Kapitel zur\xFCck oder weiter. Die Taste A startet oder pausiert die Erkl\xE4rung, die Taste B \xF6ffnet das Kapitelmen\xFC. Falls die Tafeln zu hoch oder zu weit weg sind, dr\xFCck auf Zentrieren, dann wird alles vor dir neu ausgerichtet, egal ob du sitzt oder stehst. Die Tour hat achtzehn Kapitel. Wir starten bei der Frage, was Mujoko \xFCberhaupt ist, gehen dann durch Modelle, Gelenke, Kontakte, Aktuatoren und Sensoren, schauen uns an, was in einem einzigen Simulationsschritt passiert, und landen am Ende bei deinem eigenen Roboterarm, dem S O hunderteins, den du hier in V R per Hand steuern kannst. Auf der rechten Tafel steht immer der Code oder das X M L zur Szene, darunter siehst du Live Werte direkt aus der Simulation. Los geht's."},{id:"what",title:"Was ist MuJoCo?",sub:"Kapitel 2 \xB7 Multi-Joint dynamics with Contact",body:["MuJoCo ist eine Physik-Engine f\xFCr Robotik, Biomechanik und Machine Learning. Sie ist auf genaue, schnelle Simulation von Gelenkketten mit Kontakten ausgelegt.","\u2022 2012 von Emo Todorov, Tom Erez und Yuval Tassa vorgestellt","\u2022 2021 von DeepMind \xFCbernommen, seit 2022 Open Source (Apache 2.0)","\u2022 Kern in C, Python-Bindings, JS/WASM, C#/Unity","\u2022 Aktuell: Version 4.1.0 (1. Dezember 2026)","Was MuJoCo besonders macht: Es rechnet in generalisierten Koordinaten (Gelenkwinkel statt freier K\xF6rper) und l\xF6st Kontakte als konvexes Optimierungsproblem. Dadurch ist es stabil, schnell und f\xFCr Regelung und RL berechenbar."],code:{title:"Wo es eingesetzt wird",text:`Robotik-Regelung     MPC, Trajektorienoptimierung
Reinforcement Learn. Gymnasium, Playground, mjlab
Biomechanik          MyoSuite, Muskelmodelle
Sim-to-Real          Policies f\xFCrs echte Ger\xE4t
Systemidentifikation Parameter aus Messdaten

Leitidee: "model-based control"
-> Physik so formulieren, dass Regler
   und Optimierer gut damit arbeiten.`},scene:"chain",say:"Mujoko steht f\xFCr Multi Joint Dynamics with Contact, also Dynamik von Mehrk\xF6rpersystemen mit Gelenken und Kontakten. Genau das siehst du vor dir: eine Kette aus Gliedern, verbunden durch Kugelgelenke, die schwingt und gegen Objekte st\xF6\xDFt. Entwickelt wurde Mujoko von Emo Todorov und seinem Team, der Paper Titel aus dem Jahr zweitausendzw\xF6lf lautet: A physics engine for model based control. Das ist wichtig, denn Mujoko war von Anfang an nicht f\xFCr Spiele gedacht, sondern f\xFCr Regelung und Optimierung. Zweitausendeinundzwanzig hat Deep Mind die Engine \xFCbernommen und ein Jahr sp\xE4ter komplett als Open Source unter Apache Lizenz ver\xF6ffentlicht. Seitdem kommt etwa jeden Monat ein neues Release. Seit gestern ist Version vier Punkt eins drau\xDFen. Zwei Dinge unterscheiden Mujoko von typischen Game Engines. Erstens rechnet es in generalisierten Koordinaten. Ein Roboterarm wird also durch seine Gelenkwinkel beschrieben und nicht durch sechs Freiheitsgrade pro Glied, die man mit Zwangsbedingungen zusammenkleben muss. Dadurch driften Gelenke nicht auseinander. Zweitens werden Kontakte als konvexes Optimierungsproblem gel\xF6st, mit weichen Kontakten. Das macht die Simulation stabil, glatt und differenzierbar genug, damit Regler und Reinforcement Learning gut damit arbeiten k\xF6nnen."},{id:"mjcf",title:"MJCF: Das Modell als XML",sub:"Kapitel 3 \xB7 Alles beginnt mit einer Datei",body:["Ein MuJoCo-Modell beschreibst du in MJCF, einem XML-Format. Die Szene vor dir ist genau das XML rechts, Zeile f\xFCr Zeile.","\u2022 <worldbody>: die Wurzel, der feste Weltk\xF6rper","\u2022 <body>: ein starrer K\xF6rper, verschachtelbar","\u2022 <joint>: gibt einem Body Freiheitsgrade gegen\xFCber seinem Eltern-Body","\u2022 <geom>: Form f\xFCr Kollision und Masse (und Optik)","\u2022 <option>: Zeitschritt, Schwerkraft, Integrator, Solver","Masse und Tr\xE4gheit rechnet der Compiler automatisch aus den Geoms (Dichte 1000 kg/m\xB3), wenn du kein <inertial> angibst. URDF kann MuJoCo ebenfalls laden und intern nach MJCF \xFCbersetzen."],code:{title:"hallo.xml",text:`<mujoco model="hallo">
  <option timestep="0.002" gravity="0 0 -9.81"/>
  <worldbody>
    <geom name="boden" type="plane" size=".5 .5 .01"/>
    <body name="pendel" pos="0 0 .45">
      <joint name="scharnier" type="hinge"
             axis="0 1 0" damping=".005"/>
      <geom type="capsule" fromto="0 0 0 .35 0 0"
            size=".015"/>
      <geom type="sphere" pos=".35 0 0" size=".05"/>
    </body>
    <body name="wuerfel" pos="-.12 0 .05">
      <freejoint/>
      <geom type="box" size=".05 .05 .05"/>
    </body>
  </worldbody>
</mujoco>`},scene:"hallo",say:"Jedes Mujoko Modell beginnt als Datei im Format M J C F, das ist X M L. Die Szene vor dir ist exakt das X M L auf der rechten Tafel. Oben siehst du das Element option. Dort stehen globale Dinge wie der Zeitschritt, hier zwei Millisekunden, und die Schwerkraft. Darunter kommt der worldbody, die Wurzel jedes Modells. Er ist der feste Weltk\xF6rper und kann sich nicht bewegen. Darin liegt ein Geom vom Typ plane, das ist der Boden. Dann kommt ein body namens Pendel. Ein Body ist ein starrer K\xF6rper. Damit er sich bewegen kann, braucht er ein Gelenk, hier ein Scharnier, auf Englisch hinge, mit der Drehachse Y. Am Pendel h\xE4ngen zwei Geoms, eine Kapsel als Stange und eine Kugel als Gewicht. Wichtig: Geoms haben bei Mujoko zwei Aufgaben. Sie definieren die Kollisionsform, und aus ihnen berechnet der Compiler automatisch Masse und Tr\xE4gheitstensor, mit einer Standarddichte wie Wasser, also tausend Kilogramm pro Kubikmeter. Der zweite Body ist ein W\xFCrfel mit einem freejoint, er kann sich also frei im Raum bewegen und f\xE4llt einfach. Das Pendel startet waagerecht, schwingt nach unten und schl\xE4gt den W\xFCrfel weg. Mehr braucht ein vollst\xE4ndiges Modell nicht. \xDCbrigens: U R D F Dateien aus R O S kann Mujoko ebenfalls laden."},{id:"modeldata",title:"mjModel & mjData",sub:"Kapitel 4 \xB7 Konstantes Modell, ver\xE4nderlicher Zustand",body:["Beim Laden kompiliert MuJoCo das XML in zwei C-Strukturen. Diese Trennung ist der wichtigste Architektur-Gedanke der Engine.","\u2022 mjModel: alles Konstante. Geometrie, Massen, Gelenkachsen, Parameter. \xC4ndert sich w\xE4hrend der Simulation nicht.","\u2022 mjData: der komplette Zustand und alle Zwischenergebnisse. time, qpos, qvel, act, ctrl \u2026 plus Kontakte, Kr\xE4fte, Jacobis.","Folge: Ein Modell, beliebig viele Datens\xE4tze. Parallel simulieren, Zust\xE4nde kopieren, zur\xFCckspulen: alles nur mjData.","Der eigentliche Zustand ist klein: (time, qpos, qvel, act) plus Warmstart. Der Rest von mjData wird aus ihm neu berechnet."],code:{title:"Python",text:`import mujoco
m = mujoco.MjModel.from_xml_path("hallo.xml")
d = mujoco.MjData(m)

m.nq, m.nv, m.nbody    # Dimensionen
m.opt.timestep         # 0.002

while d.time < 2.0:
    mujoco.mj_step(m, d)

d.qpos   # Positionen   (nq)
d.qvel   # Geschwindigk. (nv)
d.body("wuerfel").xpos # benannter Zugriff`},scene:"hallo",live:"state",say:"Wenn Mujoko das X M L l\xE4dt, kompiliert es daraus zwei Datenstrukturen, und diese Trennung ist der wichtigste Gedanke der ganzen Architektur. M J Model enth\xE4lt alles, was konstant ist: die Geometrie, Massen und Tr\xE4gheiten, Gelenkachsen, Gelenkgrenzen, Reibungswerte und alle Optionen. W\xE4hrend der Simulation \xE4ndert sich daran nichts. M J Data enth\xE4lt den Zustand und alle Zwischenergebnisse eines Schritts. Schau auf die Live Werte unten rechts. Dort l\xE4uft die Simulationszeit, und du siehst Q Pos und Q Vel, also Positionen und Geschwindigkeiten aller Freiheitsgrade. Das Pendel hat einen Winkel, der W\xFCrfel hat sieben Positionswerte, n\xE4mlich drei f\xFCr den Ort und vier f\xFCr ein Quaternion. Der eigentliche physikalische Zustand ist erstaunlich klein: Zeit, Q Pos, Q Vel und gegebenenfalls Aktuatorzust\xE4nde. Alles andere in M J Data, etwa Kontakte, Kr\xE4fte und Jacobi Matrizen, wird daraus bei jedem Schritt neu berechnet. Das hat eine praktische Folge: Ein Modell kann beliebig viele Datens\xE4tze haben. Du kannst also tausend Simulationen parallel laufen lassen, einen Zustand speichern und sp\xE4ter zur\xFCckspringen, oder in einer Kopie ausprobieren, was passiert, ohne die Hauptsimulation anzufassen. Genau darauf bauen Reinforcement Learning und modellpr\xE4diktive Regelung auf."},{id:"tree",title:"Der kinematische Baum",sub:"Kapitel 5 \xB7 Bodies, Joints, Geoms, Sites",body:["Bodies sind ineinander verschachtelt und bilden einen Baum mit der Welt als Wurzel. Jedes Gelenk beschreibt, wie sich ein Body relativ zu seinem Eltern-Body bewegen darf.","\u2022 Body ohne Joint: fest mit dem Eltern-Body verschwei\xDFt","\u2022 Mehrere Joints in einem Body: werden hintereinander ausgef\xFChrt","\u2022 Geom: Form und Masse, geh\xF6rt zu genau einem Body","\u2022 Site: masseloser Markierungspunkt f\xFCr Sensoren, Ziele, Tendons, IK","Geschlossene Ketten (Parallelkinematik) baust du nicht \xFCber den Baum, sondern mit <equality>-Constraints (connect/weld).","Die Achsenkreuze zeigen die Body-Frames, die Kugel ist die Site \u201Ehand\u201C."],code:{title:"arm.xml (gek\xFCrzt)",text:`<body name="basis" pos="0 0 .05">
  <body name="schulter" pos="0 0 .05">
    <joint name="j1" axis="0 0 1"/>
    <body name="oberarm" pos="0 0 .25">
      <joint name="j2" axis="0 1 0"/>
      <body name="unterarm" pos=".22 0 0">
        <joint name="j3" axis="0 1 0"/>
        <site name="hand" pos=".18 0 0"/>
      </body>
    </body>
  </body>
</body>

world > basis > schulter > oberarm > unterarm`},scene:"arm",live:"arm",say:"Bodies in Mujoko sind ineinander verschachtelt, und daraus entsteht ein Baum mit der Welt als Wurzel. Vor dir steht ein kleiner Arm mit vier Bodies: Basis, Schulter, Oberarm und Unterarm. Die Achsenkreuze zeigen dir die Koordinatensysteme der Bodies. Rot ist X, gr\xFCn ist Y und blau ist Z, in Mujoko zeigt Z nach oben. Ein Gelenk geh\xF6rt immer zu einem Body und beschreibt, wie sich dieser Body relativ zu seinem Eltern Body bewegen darf. Die Schulter dreht sich um die Hochachse, Oberarm und Unterarm um die Y Achse. Hat ein Body kein Gelenk, ist er einfach fest mit seinem Eltern Body verschwei\xDFt, so wie die Basis mit der Welt. Neben Bodies, Joints und Geoms gibt es noch Sites. Eine Site ist ein masseloser Punkt mit Orientierung, ein Marker. Die kleine Kugel am Ende des Arms ist die Site Hand. Sites brauchst du st\xE4ndig: als Montagepunkt f\xFCr Sensoren, als Ziel f\xFCr inverse Kinematik, als Befestigungspunkt f\xFCr Seile, die bei Mujoko Tendons hei\xDFen. Was mit einem Baum nicht direkt geht, sind geschlossene Ketten, also zum Beispiel eine Parallelkinematik. Die baust du, indem du zuerst einen Baum modellierst und die Kette dann mit einer Equality Bedingung schlie\xDFt, connect oder weld."},{id:"joints",title:"Die vier Gelenktypen",sub:"Kapitel 6 \xB7 hinge, slide, ball, free",body:["Jeder Gelenktyp bringt eine bestimmte Zahl an Positions- (nq) und Geschwindigkeitskoordinaten (nv) mit.","\u2022 hinge: Drehung um eine Achse \xB7 nq = 1, nv = 1","\u2022 slide: Verschiebung entlang einer Achse \xB7 nq = 1, nv = 1","\u2022 ball: Kugelgelenk, Orientierung als Quaternion \xB7 nq = 4, nv = 3","\u2022 free: frei im Raum, Position + Quaternion \xB7 nq = 7, nv = 6","Deshalb ist nq \u2260 nv, sobald Ball- oder Free-Joints im Modell sind. Quaternionen d\xFCrfen nicht einfach addiert werden: nutze mj_integratePos bzw. mj_differentiatePos.","Joint-Attribute, die du oft brauchst: range, damping, stiffness, armature, frictionloss."],code:{title:"joints.xml (Auszug)",text:`<joint type="hinge" axis="0 0 1"/>
<joint type="slide" axis="0 0 1"
       range="0 .2"/>
<joint type="ball" damping=".001"/>
<freejoint/>

<!-- typische Parameter -->
<joint damping="0.6" armature="0.028"
       frictionloss="0.05"
       range="-1.9 1.9"/>`},scene:"joints",live:"joints",say:"Vor dir stehen die vier Gelenktypen von Mujoko nebeneinander. Hinten links das Scharnier, englisch hinge, eine Drehung um eine Achse, wie eine T\xFCr. Es hat einen Positionswert und einen Geschwindigkeitswert, N Q gleich eins, N V gleich eins. Hinten rechts das Schubgelenk, slide, eine Verschiebung entlang einer Achse, wie ein Kolben, ebenfalls eins und eins. Vorne links das Kugelgelenk, ball. Es kann sich in alle Richtungen drehen. Seine Orientierung wird als Quaternion gespeichert, also mit vier Zahlen, hat aber nur drei Freiheitsgrade, deshalb ist N Q gleich vier und N V gleich drei. Vorne rechts das freie Gelenk, free. Dieser K\xF6rper fliegt frei im Raum, drei Werte f\xFCr die Position plus vier f\xFCr das Quaternion, also sieben Positionswerte und sechs Geschwindigkeiten. Das ist ein Klassiker, \xFCber den jeder einmal stolpert: Sobald ein Modell Kugel oder freie Gelenke hat, sind Q Pos und Q Vel unterschiedlich lang. Du kannst deshalb nicht einfach Q Pos plus Q Vel mal d t rechnen. Daf\xFCr gibt es die Funktionen integrate Pos und differentiate Pos. Bei echten Robotern brauchst du au\xDFerdem st\xE4ndig ein paar Gelenkparameter: range f\xFCr Gelenkgrenzen, damping f\xFCr D\xE4mpfung, armature f\xFCr die reflektierte Tr\xE4gheit des Motors hinter dem Getriebe und frictionloss f\xFCr trockene Reibung. Genau diese Werte stehen \xFCbrigens auch im Modell deines S O hunderteins."},{id:"eom",title:"Generalisierte Koordinaten",sub:"Kapitel 7 \xB7 Die Bewegungsgleichung",body:["MuJoCo l\xF6st in jedem Schritt die Bewegungsgleichung in Gelenkkoordinaten:","      M(q) \xB7 qacc + c(q, qvel) = \u03C4 + J\u1D40 \xB7 f","\u2022 M(q): Massenmatrix (nv \xD7 nv), h\xE4ngt von der Stellung ab","\u2022 c: Coriolis-, Zentrifugal- und Gravitationsterme (qfrc_bias)","\u2022 \u03C4: Antriebs-, passive und \xE4u\xDFere Kr\xE4fte","\u2022 J\u1D40 f: Constraint-Kr\xE4fte: Kontakte, Gelenkgrenzen, Equalities","Vor dir: ein Doppelpendel, chaotisch, ohne D\xE4mpfung. Mit dem RK4-Integrator bleibt die Gesamtenergie (unten rechts) fast exakt konstant. Ein Test, ob deine Simulation numerisch sauber ist."],code:{title:"In Python nachsehen",text:`mujoco.mj_forward(m, d)
M = np.zeros((m.nv, m.nv))
mujoco.mj_fullM(m, M, d.qM)  # Massenmatrix
d.qfrc_bias       # c(q, qvel)
d.qfrc_actuator   # Aktuatorkr\xE4fte
d.qfrc_constraint # J^T f
d.qacc            # Ergebnis

# Energie mitrechnen:
# <option><flag energy="enable"/></option>
d.energy          # [potentiell, kinetisch]`},scene:"double",live:"energy",say:"Jetzt ein bisschen Mechanik, die du aus deinem Studium kennst. Mujoko l\xF6st in jedem Schritt die Bewegungsgleichung in Gelenkkoordinaten. Sie lautet: M von q mal Q Acc plus c gleich tau plus J transponiert mal f. M ist die Massenmatrix. Sie ist quadratisch, so gro\xDF wie die Anzahl der Freiheitsgrade, und h\xE4ngt von der aktuellen Stellung ab. Der Term c fasst Coriolis, Zentrifugal und Gravitationskr\xE4fte zusammen, in Mujoko hei\xDFt er Q Frc Bias. Tau sind alle angewandten Kr\xE4fte, also von Aktuatoren, Federn, D\xE4mpfern und von au\xDFen. Und J transponiert mal f sind die Zwangskr\xE4fte: Kontakte, Gelenkgrenzen und Equality Bedingungen. Diese Kr\xE4fte f kennt man vorher nicht, sie werden vom Constraint Solver bestimmt. Dazu gleich mehr. Vor dir schwingt ein Doppelpendel, das klassische Beispiel f\xFCr Chaos. Die Spur der Spitze wiederholt sich nie. Ich habe hier die Energieberechnung eingeschaltet und den Integrator R K vier gew\xE4hlt. Schau auf die Live Werte: Potentielle und kinetische Energie tauschen sich st\xE4ndig aus, aber die Summe bleibt fast konstant. Das ist ein guter Plausibilit\xE4tstest f\xFCr jede Simulation. Wenn die Energie in einem unged\xE4mpften System wegl\xE4uft, ist dein Zeitschritt zu gro\xDF oder dein Modell steif."},{id:"geoms",title:"Geoms & Kollisionserkennung",sub:"Kapitel 8 \xB7 Formen, Filter, Kontaktpunkte",body:["Geom-Typen: plane, sphere, capsule, ellipsoid, cylinder, box, mesh, hfield, sdf. Primitive sind schnell und exakt. Meshes werden f\xFCr Kollisionen als konvexe H\xFClle behandelt!","\u2022 Konkave Teile (z. B. eine Schale) \u2192 in mehrere konvexe Geoms zerlegen","\u2022 Broadphase (Bounding Boxes) \u2192 Narrowphase (exakte Paare)","\u2022 Filter: zwei Geoms kollidieren, wenn (contype\u2081 & conaffinity\u2082) oder (contype\u2082 & conaffinity\u2081) \u2260 0","\u2022 Eltern- und Kind-Body kollidieren standardm\xE4\xDFig nicht","Rote Punkte = aktuelle Kontakte aus d.contact. Die durchsichtige Kugel hat contype = conaffinity = 0 und f\xE4llt deshalb durch alles hindurch."],code:{title:"Kollisionen steuern",text:`<geom type="mesh" mesh="schale"/>  <!-- H\xFClle! -->
<geom type="capsule" size=".02"
      fromto="0 0 0 0 0 .2"/>

<!-- nur Optik, keine Kollision -->
<geom contype="0" conaffinity="0" group="2"/>

<!-- gezielt Paare an/aus -->
<contact>
  <exclude body1="a" body2="b"/>
  <pair geom1="finger" geom2="ball"
        condim="6"/>
</contact>`},scene:"bin",live:"contacts",say:"Kollisionen passieren zwischen Geoms. Mujoko kennt Ebenen, Kugeln, Kapseln, Ellipsoide, Zylinder, Quader, Meshes, H\xF6henfelder und signierte Distanzfelder. Vor dir fallen die Primitive in eine Kiste, und die roten Punkte sind die aktuellen Kontaktpunkte, die die Engine gerade findet. Primitive sind schnell und exakt, deshalb modellieren gute Robotermodelle die Kollisionsgeometrie oft mit Kapseln und Quadern und nehmen die sch\xF6nen Meshes nur f\xFCr die Optik. Ganz wichtig: Ein Mesh wird f\xFCr Kollisionen als konvexe H\xFClle behandelt. Eine Sch\xFCssel ist f\xFCr Mujoko also ein voller Klumpen. Konkave Teile musst du in mehrere konvexe St\xFCcke zerlegen. Die Kollisionserkennung l\xE4uft in zwei Phasen. Die Broadphase sortiert mit H\xFCllquadern schnell aus, welche Paare \xFCberhaupt nah beieinander sind, die Narrowphase berechnet f\xFCr diese Paare den exakten Kontakt. Welche Geoms miteinander kollidieren, steuerst du mit den Bitmasken contype und conaffinity. Die durchsichtige Kugel hat beide auf null gesetzt, sie f\xE4llt deshalb durch alles hindurch, auch durch den Boden. So baust du reine Optik Geoms. Au\xDFerdem kollidieren Eltern und Kind Body standardm\xE4\xDFig nicht, sonst w\xFCrden sich die Glieder eines Roboters st\xE4ndig selbst blockieren."},{id:"contact",title:"Das weiche Kontaktmodell",sub:"Kapitel 9 \xB7 solref, solimp, Reibung",body:["MuJoCo-Kontakte sind bewusst \u201Eweich\u201C: eine kleine Durchdringung ist erlaubt, Kontaktkr\xE4fte verhalten sich wie ein ged\xE4mpftes Feder-System. Das macht die Optimierung glatt und stabil.",'\u2022 solref = "Zeitkonstante D\xE4mpfungsverh\xE4ltnis" (Standard 0.02 1)',"   links 0.01 0.2 (hart, federnd) \xB7 Mitte 0.02 1 \xB7 rechts 0.05 1 mit solimp 0.5 0.95 0.05 (weich)","\u2022 solimp: wie stark die Steifigkeit mit der Eindringtiefe zunimmt",'\u2022 friction = "gleiten rollen bohren", condim 1/3/4/6',"\u2022 Hinten: Reibung 0.1 / 0.4 / 1.0 auf der Rampe","Faustregel: Zeitkonstante \u2265 2 \xD7 timestep, sonst wird es instabil."],code:{title:"Kontaktparameter",text:`<geom solref="0.02 1"
      solimp="0.9 0.95 0.001"
      friction="1 0.005 0.0001"
      condim="3"/>

<option cone="elliptic" impratio="10"
        noslip_iterations="0"/>

condim 1: nur Normalkraft
condim 3: + Gleitreibung (Standard)
condim 4: + Bohrreibung
condim 6: + Rollreibung`},scene:"contact",say:"Jetzt zum Herzst\xFCck. Mujoko verwendet ein weiches Kontaktmodell. Das hei\xDFt, K\xF6rper d\xFCrfen sich minimal durchdringen, und die Kontaktkraft verh\xE4lt sich wie ein ged\xE4mpftes Feder Masse System. Das klingt nach einer Schw\xE4che, ist aber Absicht, denn dadurch wird das Optimierungsproblem glatt und eindeutig l\xF6sbar, und die Simulation bleibt stabil. Eingestellt wird das mit Sol Ref, das steht f\xFCr Solver Reference. Der erste Wert ist eine Zeitkonstante, der zweite ein D\xE4mpfungsverh\xE4ltnis. Vor dir fallen drei Kugeln. Die linke hat eine sehr kleine Zeitkonstante und wenig D\xE4mpfung, sie ist hart und springt. Die mittlere hat den Standardwert null Komma null zwei und eins, also kritisch ged\xE4mpft. Die rechte hat eine gro\xDFe Zeitkonstante, sie ist weich und sinkt sichtbar ein. Sol Imp legt fest, wie sich die Steifigkeit mit der Eindringtiefe \xE4ndert. Dahinter siehst du die Reibung. Drei Kl\xF6tze liegen auf einer Rampe mit Reibwerten von null Komma eins, null Komma vier und eins. Der erste rutscht sofort, der letzte bleibt stehen. Mit condim legst du fest, welche Reibungsarten aktiv sind: eins hei\xDFt reibungsfrei, drei ist Gleitreibung, vier und sechs nehmen Bohr und Rollreibung dazu. Eine Faustregel noch: Die Zeitkonstante in Sol Ref sollte mindestens doppelt so gro\xDF sein wie der Zeitschritt, sonst wird es instabil."},{id:"actuators",title:"Aktuatoren",sub:"Kapitel 10 \xB7 Transmission, Gain, Bias",body:["Ein Aktuator verbindet ein Steuersignal ctrl mit einer Kraft. Alle Typen folgen einem Schema:","      Kraft = gain \xB7 ctrl + bias(l\xE4nge, geschw.)","\u2022 motor: Kraft = gear \xB7 ctrl (direktes Moment), links","\u2022 position: Kraft = kp \xB7 (ctrl \u2212 q) \u2212 kv \xB7 qvel (Servo), Mitte","\u2022 velocity: Kraft = kv \xB7 (ctrl \u2212 qvel), rechts","\u2022 dazu: intvelocity, damper, cylinder, muscle, adhesion, dcmotor (neu seit 3.7)","Transmission: joint, tendon, site oder body. ctrlrange und forcerange begrenzen Eingang und Kraft. Der gr\xFCne Geisterarm zeigt das Positionsziel."],code:{title:"actuators.xml",text:`<actuator>
  <motor    joint="a" gear="1"
            ctrlrange="-1 1"/>
  <position joint="b" kp="8" kv="0.4"
            forcerange="-3 3"/>
  <velocity joint="c" kv="0.6"/>
</actuator>

# Python
d.ctrl[:] = [0.25, ziel, 3.0]
d.actuator_force  # tats\xE4chliche Kraft`},scene:"actuators",live:"actuators",say:"Damit sich ein Roboter bewegt, braucht er Aktuatoren. Ein Aktuator nimmt ein Steuersignal, in Mujoko hei\xDFt es Control, und erzeugt daraus eine Kraft. Intern folgt jeder Aktuator demselben Schema: Kraft gleich Gain mal Control plus ein Bias Term, der von Position und Geschwindigkeit abh\xE4ngen kann. Die verschiedenen Aktuatortypen sind nur Abk\xFCrzungen f\xFCr bestimmte Gain und Bias Kombinationen. Links siehst du einen Motor. Er gibt direkt ein Moment vor, der Arm beschleunigt, bis die Gelenkd\xE4mpfung dagegen h\xE4lt, und dreht sich dann gleichm\xE4\xDFig. In der Mitte ein Positionsaktuator, im Prinzip ein P D Regler. Der gr\xFCne Geisterarm zeigt das Ziel, und der echte Arm folgt mit etwas Verz\xF6gerung, weil er Masse hat und die Kraft begrenzt ist. Genau so sind die Servos deines S O hunderteins modelliert. Rechts ein Geschwindigkeitsaktuator, der eine Drehzahl vorgibt. Welche Gr\xF6\xDFe der Aktuator antreibt, legt die Transmission fest. Das kann ein Gelenk sein, ein Tendon, eine Site oder ein Body. Mit ctrlrange begrenzt du das Eingangssignal, mit forcerange die Kraft. Neu seit Version drei Punkt sieben gibt es \xFCbrigens einen eigenen D C Motor Aktuator mit elektrischen Parametern."},{id:"sensors",title:"Sensoren",sub:"Kapitel 11 \xB7 Was der Roboter misst",body:["Sensoren lesen Werte aus mjData und schreiben sie nach d.sensordata. Sie sitzen meist an Sites.","\u2022 jointpos, jointvel, actuatorfrc: Gelenk & Motor","\u2022 accelerometer, gyro, magnetometer: IMU an einer Site","\u2022 force, torque: Kraft/Moment zwischen Body und Eltern","\u2022 touch: Kontaktkraft in einer Site-Zone","\u2022 rangefinder: Abstandsstrahl, framepos/framequat: Posen","\u2022 camera: Bilder kommen \xFCber den Renderer, nicht \xFCber sensordata","Rechts unten live: Beschleunigung und Drehrate der IMU auf dem Pendel. Mit noise=\u2026 kannst du Rauschen simulieren."],code:{title:"sensors.xml",text:`<site name="imu" pos=".3 0 0"/>
...
<sensor>
  <jointpos name="winkel" joint="pendel"/>
  <accelerometer name="acc" site="imu"/>
  <gyro name="gyro" site="imu"/>
</sensor>

# Python
d.sensor("acc").data   # 3 Werte
d.sensordata           # alles am St\xFCck`},scene:"sensors",live:"imu",say:"Ein Roboter kennt seinen Zustand nicht direkt, er misst ihn. Sensoren in Mujoko bilden genau das nach. Sie lesen Werte aus M J Data und schreiben sie in ein einziges Array namens Sensor Data. Die meisten Sensoren h\xE4ngen an einer Site. Am Pendel vor dir sitzt eine kleine Box, die eine I M U darstellt, mit einem Beschleunigungssensor und einem Gyroskop. Unten rechts siehst du beide Signale live als Kurven. Achte auf etwas Interessantes: Der Beschleunigungssensor misst im Stillstand nicht null, sondern die Erdbeschleunigung, genau wie eine echte I M U. Neben der I M U gibt es Gelenksensoren f\xFCr Position und Geschwindigkeit, Kraft und Momentsensoren zwischen zwei Bodies, Touch Sensoren f\xFCr Kontaktkr\xE4fte, Rangefinder, die einen Abstandsstrahl aussenden, und Frame Sensoren f\xFCr Positionen und Orientierungen. Kamerabilder sind \xFCbrigens kein Sensor im Sensor Data Array, die erzeugst du mit dem Renderer. F\xFCr Sim zu Real ist das Attribut noise praktisch, damit simulierst du Messrauschen, und deine Policy lernt nicht, sich auf perfekte Werte zu verlassen."},{id:"step",title:"Was in mj_step passiert",sub:"Kapitel 12 \xB7 Die Simulationspipeline",body:["mj_step = mj_forward (alles berechnen) + Integration. Die Stufen leuchten vor dir der Reihe nach auf:","1  Kinematik: Posen aller Bodies und Geoms","2  Massenmatrix M (Composite Rigid Body)","3  Kollision: Broadphase \u2192 Narrowphase \u2192 Kontakte","4  Kr\xE4fte: passiv, Aktuatoren, Bias c","5  Constraint-Solver (Newton, CG oder PGS) \u2192 f","6  Beschleunigung qacc","7  Integration: Euler \xB7 implicitfast \xB7 implicit \xB7 RK4","Standard-Zeitschritt 2 ms. F\xFCr Regler: mj_step1 (bis vor die Aktuatoren) \u2192 ctrl setzen \u2192 mj_step2."],code:{title:"Optionen",text:`<option timestep="0.002"
        integrator="implicitfast"
        solver="Newton"
        iterations="100"
        tolerance="1e-8"/>

# Regelung im Takt:
mujoco.mj_step1(m, d)
d.ctrl[:] = regler(d)
mujoco.mj_step2(m, d)

# Nur Zustand -> Beschleunigung:
mujoco.mj_forward(m, d)
# Kr\xE4fte aus Bewegung:
mujoco.mj_inverse(m, d)`},scene:"pipeline",say:"Was passiert eigentlich bei einem einzigen Aufruf von M J Step? Die Stufen leuchten vor dir der Reihe nach auf. Zuerst die Kinematik: Aus den Gelenkwinkeln werden die Positionen und Orientierungen aller Bodies und Geoms berechnet. Dann die Massenmatrix mit dem Composite Rigid Body Algorithmus. Dann die Kollisionserkennung mit Broadphase und Narrowphase, daraus entsteht die Liste der Kontakte. Danach die Kr\xE4fte: Federn und D\xE4mpfer, die Aktuatoren und der Bias Term mit Gravitation und Coriolis. Dann kommt der aufwendigste Teil, der Constraint Solver. Er bestimmt alle Kontakt und Zwangskr\xE4fte gleichzeitig, standardm\xE4\xDFig mit einem Newton Verfahren, alternativ mit konjugierten Gradienten oder projected Gauss Seidel. Daraus folgt die Beschleunigung Q Acc, und im letzten Schritt wird integriert, also Q Vel und Q Pos um einen Zeitschritt weitergerechnet. Als Integratoren gibt es Euler, implicit fast, implicit und Runge Kutta vier. F\xFCr Roboter mit D\xE4mpfung und Positionsservos ist implicit fast meist die beste Wahl, so ist auch dein S O hunderteins eingestellt. Ein praktischer Trick f\xFCr Regler: Du kannst den Schritt teilen. M J Step eins rechnet alles bis kurz vor die Aktuatoren, dann setzt du dein Control Signal, und M J Step zwei rechnet den Rest. Und M J Inverse rechnet umgekehrt: aus einer gew\xFCnschten Bewegung die n\xF6tigen Kr\xE4fte, das ist inverse Dynamik."},{id:"python",title:"Python in der Praxis",sub:"Kapitel 13 \xB7 Dein erstes Skript",body:["Installation: pip install mujoco (seit 4.0 aufgeteilt in mujoco-core, mujoco-studio und mujoco).","\u2022 mujoco.viewer.launch_passive: eigene Schleife + interaktives Fenster","\u2022 python -m mujoco.viewer: Modelle per Drag & Drop testen","\u2022 mujoco.Renderer: Offscreen-Bilder, z. B. f\xFCr Kamera-Policies",'\u2022 Benannter Zugriff: d.joint("j1").qpos, m.geom("boden").friction',"\u2022 MjSpec: Modelle per Code bauen und \xE4ndern statt XML zu editieren","Vor dir: 24 Dominosteine, nur Boxen mit freejoint. Der erste bekommt in jeder Runde einen Sto\xDF \xFCber d.qvel."],code:{title:"erstes_skript.py",text:`import time, mujoco, mujoco.viewer
m = mujoco.MjModel.from_xml_path("domino.xml")
d = mujoco.MjData(m)
d.qvel[0] = 1.5            # Ansto\xDF

with mujoco.viewer.launch_passive(m, d) as v:
    while v.is_running():
        t0 = time.time()
        mujoco.mj_step(m, d)
        v.sync()
        rest = m.opt.timestep - (time.time() - t0)
        if rest > 0: time.sleep(rest)

r = mujoco.Renderer(m, 240, 320)
r.update_scene(d); bild = r.render()`},scene:"domino",say:"Zeit f\xFCr Praxis. In Python installierst du Mujoko einfach mit pip install mujoco. Seit Version vier ist das Paket aufgeteilt, in einen Kern, ein Studio und das Hauptpaket, f\xFCr dich \xE4ndert sich am Befehl aber nichts. Auf der rechten Tafel steht ein komplettes erstes Skript. Modell laden, Daten anlegen, dann in einer Schleife M J Step aufrufen und den Viewer synchronisieren. Der passive Viewer ist daf\xFCr ideal: Deine Schleife hat die Kontrolle, und du siehst trotzdem ein interaktives Fenster, in dem du K\xF6rper mit der Maus ansto\xDFen kannst. Wenn du nur schnell ein Modell anschauen willst, startest du python minus m mujoco Punkt viewer und ziehst die Datei hinein. F\xFCr Bilder, etwa f\xFCr eine Kamera Policy, gibt es den Renderer, der offscreen rendert und dir ein Num Py Array liefert. Sehr angenehm ist der benannte Zugriff: Statt mit Indizes zu rechnen, schreibst du d Punkt joint, in Klammern der Name, Punkt Q Pos. Und mit M J Spec kannst du Modelle im Code zusammenbauen und ver\xE4ndern, statt X M L Strings zu basteln. Vor dir fallen gerade vierundzwanzig Dominosteine. Jeder ist nur eine Box mit freejoint. In jeder Runde bekommt der erste \xFCber Q Vel einen kleinen Sto\xDF, den Rest macht die Kontaktphysik."},{id:"eco",title:"Das \xD6kosystem",sub:"Kapitel 14 \xB7 Von der CPU bis zu tausenden GPU-Welten",body:["\u2022 MJX: MuJoCo in JAX. L\xE4uft auf GPU/TPU, differenzierbar, f\xFCr massiv paralleles RL","\u2022 MuJoCo Warp (MJWarp): GPU-Version mit NVIDIA, offiziell seit 3.5 (Feb 2026). Basis von Playground, mjlab und Isaac Lab via Newton","\u2022 MuJoCo Playground: RL-Umgebungen inkl. Sim-to-Real, auch f\xFCr den SO-101","\u2022 mjlab: Isaac-Lab-artiges Framework auf MuJoCo Warp","\u2022 Menagerie: kuratierte Robotermodelle, darunter robotstudio_so101","\u2022 dm_control, Gymnasium (Ant, Humanoid \u2026), LeRobot gym_hil","\u2022 WASM/JS: genau das, was hier auf deiner Brille l\xE4uft","Seit 3.17 gibt es au\xDFerdem mujoco.batch: viele CPU-Simulationen parallel auf einem Thread-Pool."],code:{title:"pip-Pakete",text:`pip install mujoco          # Kern + Python
pip install mujoco-mjx      # JAX
pip install mujoco-warp     # NVIDIA GPU
pip install playground      # RL-Umgebungen
pip install robot_descriptions

from robot_descriptions.loaders.mujoco \\
    import load_robot_description
m = load_robot_description(
        "so_arm101_mj_description")`},scene:"eco",say:"Rund um Mujoko ist ein gro\xDFes \xD6kosystem entstanden. Die wichtigsten Bausteine schweben gerade um den Kern herum. M J X ist Mujoko neu geschrieben in Jacks. Das l\xE4uft auf Grafikkarten und T P Us, ist differenzierbar und kann tausende Simulationen gleichzeitig rechnen. Mujoko Warp ist die zweite G P U Variante, gemeinsam von Deep Mind und Nvidia entwickelt und seit Februar offiziell ver\xF6ffentlicht. Sie umgeht viele Einschr\xE4nkungen von M J X und steckt inzwischen unter Playground, unter M J Lab und, \xFCber das Newton Projekt, sogar unter Isaac Lab. Das ist f\xFCr dich interessant, weil ihr im Georg Projekt mit Isaac Sim arbeitet. Mujoko Playground ist eine Sammlung fertiger Reinforcement Learning Umgebungen mit Sim zu Real Transfer, inklusive einer Aufgabe f\xFCr den S O hunderteins. Die Menagerie ist die kuratierte Modellsammlung von Deep Mind. Dort liegt das Modell deines Arms, das du gleich siehst. Au\xDFerdem gibt es die D M Control Suite, die bekannten Gymnasium Umgebungen wie Ant und Humanoid, und Le Robot nutzt Mujoko f\xFCr seine Simulationsumgebung gym hil. Und nat\xFCrlich die Web Assembly Version, mit der diese ganze Tour l\xE4uft."},{id:"so101",title:"Dein SO-101 in MuJoCo",sub:"Kapitel 15 \xB7 Menagerie-Modell, live & steuerbar",body:["Das ist das Menagerie-Modell robotstudio_so101 in Originalgr\xF6\xDFe, mit STS3215-Servos als Positionsaktuatoren (kp \u2248 998, forcerange \xB12.94 Nm, implicitfast, 5 ms).","\u2022 \u201EDemo\u201C: Pick & Place, gesteuert \xFCber inverse Kinematik (Jacobian mj_jacSite, ged\xE4mpfte kleinste Quadrate)","\u2022 \u201ESelbst steuern\u201C: Grip-Taste halten \u2192 der Greifer folgt deiner Hand. Trigger schlie\xDFt den Greifer.","\u2022 Schaff es, den roten W\xFCrfel auf die blaue Ablage zu stellen!","Die Joint-Namen sind dieselben wie bei LeRobot: shoulder_pan, shoulder_lift, elbow_flex, wrist_flex, wrist_roll, gripper. Ein Datensatz deines echten Arms passt also direkt aufs Modell."],code:{title:"IK in 10 Zeilen (Python)",text:`sid = m.site("gripperframe").id
jacp = np.zeros((3, m.nv))
for _ in range(20):
    mujoco.mj_kinematics(m, d)
    e = ziel - d.site_xpos[sid]
    mujoco.mj_jacSite(m, d, jacp, None, sid)
    J = jacp[:, :5]
    dq = J.T @ np.linalg.solve(
        J @ J.T + 0.05**2 * np.eye(3), e)
    d.qpos[:5] += dq
d.ctrl[:5] = d.qpos[:5]`},scene:"so101",live:"so101",say:"Und hier ist er: dein S O hunderteins, als Mujoko Modell aus der Menagerie, in Originalgr\xF6\xDFe. Die Servos sind als Positionsaktuatoren mit den Daten der S T S dreitausendzweihundertf\xFCnfzehn modelliert, also mit Verst\xE4rkung, D\xE4mpfung, Armature und einem Kraftlimit von knapp drei Newtonmetern. Integrator ist implicit fast mit f\xFCnf Millisekunden Zeitschritt. Im Demo Modus siehst du einen kompletten Pick and Place Ablauf. Dahinter steckt keine Animation, sondern inverse Kinematik in Echtzeit: Ich hole mir mit M J Jac Site die Jacobi Matrix des Greiferpunkts, rechne mit ged\xE4mpften kleinsten Quadraten die Gelenk\xE4nderung aus und gebe das Ergebnis als Sollwert an die Positionsservos. Den Rest erledigt die Physik, inklusive Reibung zwischen Greiferbacken und W\xFCrfel. Dr\xFCck jetzt auf Selbst steuern. Dann h\xE4ltst du die Grip Taste, und der Greifer folgt deiner Hand. Mit dem Trigger schlie\xDFt du den Greifer. Versuch, den roten W\xFCrfel auf die blaue Ablage zu stellen. Du wirst merken, dass das Kraftlimit und die Reibung echt sind: Packst du zu locker, rutscht der W\xFCrfel raus. Die Gelenknamen sind \xFCbrigens identisch mit denen in Le Robot, von shoulder pan bis gripper. Aufgenommene Daten deines echten Arms passen also direkt auf dieses Modell."},{id:"sandbox",title:"Sandbox: Greif die Physik",sub:"Kapitel 16 \xB7 Spielen erlaubt",body:["Greif alles an: Grip in der N\xE4he eines Objekts oder mit dem Strahl zielen und Trigger halten. Werfen funktioniert auch!","Gegriffen wird wie im MuJoCo-Viewer: Eine Feder-D\xE4mpfer-Kraft zieht das Objekt \xFCber d.xfrc_applied zu deiner Hand. Die Physik bleibt dabei echt.","Probier die Schalter rechts: Schwerkraft wechseln (Erde / Mond / Schwerelos), Zeitlupe, Kontakte anzeigen, Reset.","Tipp: Rei\xDF den Turm um, stapel Kl\xF6tze, oder lass im Schwerelos-Modus alles schweben."],code:{title:"So funktioniert das Greifen",text:`# pro Schritt, K\xF6rper b gegriffen:
F = k*m*(ziel - d.xipos[b]) - c*m*v
F[2] += m * 9.81          # Gewicht tragen
d.xfrc_applied[b, :3] = F
d.xfrc_applied[b, 3:] = -c_rot * omega

# Schwerkraft live \xE4ndern:
m.opt.gravity[:] = [0, 0, -1.62]  # Mond

# Zeitlupe = weniger Schritte pro Frame`},scene:"sandbox",live:"sandbox",say:"Jetzt darfst du spielen. Vor dir steht ein Tisch mit Kl\xF6tzen, Kugeln, Kapseln und einem Turm. Du kannst alles greifen: Halte den Controller nah an ein Objekt und dr\xFCck die Grip Taste, oder ziel mit dem Strahl darauf und halte den Trigger. Du kannst Dinge auch werfen. Technisch funktioniert das genau wie im Mujoko Viewer, wenn du dort mit der Maus an einem K\xF6rper ziehst. Ich teleportiere den K\xF6rper nicht einfach, sondern eine virtuelle Feder mit D\xE4mpfer zieht ihn \xFCber X Frc Applied, also eine von au\xDFen angelegte Kraft, zu deiner Hand. Die Physik bleibt dabei echt: Ein Klotz, den du in den Turm schl\xE4gst, \xFCbertr\xE4gt Impuls ganz normal. Auf der rechten Tafel findest du Schalter. Du kannst die Schwerkraft live umstellen, auf Mond oder komplett schwerelos, das ist nur ein Vektor im Modell. Du kannst Zeitlupe einschalten, die Kontaktpunkte anzeigen lassen oder alles zur\xFCcksetzen. Viel Spa\xDF."},{id:"quiz",title:"Quiz: Sitzt es?",sub:"Kapitel 17 \xB7 Sechs Fragen",body:[],code:null,scene:"falling",quiz:!0,say:"Kurzer Check, ob das Wichtigste h\xE4ngen geblieben ist. Sechs Fragen, jeweils drei Antworten. W\xE4hl einfach mit dem Strahl aus. Nach jeder Antwort siehst du, ob sie stimmt, und eine kurze Erkl\xE4rung."},{id:"next",title:"Deine n\xE4chsten Schritte",sub:"Kapitel 18 \xB7 Vom Onboarding zum eigenen Projekt",body:["1  pip install mujoco \u2192 python -m mujoco.viewer, das SO-101-Modell aus der Menagerie hineinziehen","2  Eigene Szene: W\xFCrfel/Papierkn\xE4uel + Tisch als MJCF, Arm per <include>","3  Teleop in Sim: deinen Leader-Arm (COM3) auf d.ctrl mappen, \xE4hnlich wie dein ZMQ-Setup","4  Systemidentifikation: Playground hat sysid f\xFCr den SO-101 (Reibung, Armature, kp)","5  RL: SO101PickCube in MuJoCo Playground mit RSL-RL trainieren, dann deploy --mode=real","6  F\xFCr ORKA: Kamera am Handgelenk simulieren, Domain Randomization","Hinweis zu deiner GTX 1080 Ti: CUDA 13 unterst\xFCtzt Pascal nicht mehr. Nimm die CUDA-12-Varianten (JAX/Warp) oder trainiere klein auf der CPU."],code:{title:"Playground \xB7 SO-101",text:`# State-basierte Policy trainieren (CPU, klein)
uvx --from "playground[rl]>=1.0" \\
  python -m mujoco_playground.rl.rsl_rl.train \\
  --env=SO101PickCube \\
  --logdir=/tmp/rslrl_logs/so101_pick_cube \\
  --overrides='{"nworld": 64}'

# Vision-Policy (Handgelenkkamera)
  --env=SO101PickCubeVision

# auf den echten Arm
uvx --from "playground[so101,rl]>=1.0" \\
  python -m mujoco_playground.tasks.\\
  manipulation.pick_cube.so101.deploy.run \\
  --mode=real --checkpoint=...`},scene:"so101idle",say:"Zum Schluss dein Weg vom Onboarding zum eigenen Projekt. Schritt eins: pip install mujoco, dann den Viewer starten und das S O hunderteins Modell aus der Menagerie hineinziehen. Spiel mit den Aktuator Schiebereglern, bis du ein Gef\xFChl daf\xFCr hast. Schritt zwei: Bau dir eine eigene Szene mit Tisch und einem Papierkn\xE4uel, ganz im Sinne von ORKA, und binde den Arm mit include ein. Schritt drei: Teleoperation in der Simulation. Du hast f\xFCr den echten Arm schon einen Leader Follower Aufbau \xFCber Z M Q gebaut. Statt an den Pi kannst du die Gelenkwinkel des Leaders genauso an die Simulation schicken und in Control schreiben. Schritt vier: Systemidentifikation. Mujoko Playground hat daf\xFCr fertige Werkzeuge f\xFCr den S O hunderteins, damit Reibung, Armature und Verst\xE4rkung zu deinem echten Arm passen. Schritt f\xFCnf: Reinforcement Learning. Die Aufgabe S O hunderteins Pick Cube kannst du mit R S L R L trainieren und mit dem Deploy Skript auf den echten Arm bringen. Es gibt sogar eine Variante mit Handgelenkkamera, also genau das, was du f\xFCr ORKA geplant hast. Ein wichtiger Hinweis zu deiner Grafikkarte: C U D A dreizehn unterst\xFCtzt die Pascal Generation nicht mehr, also auch deine G T X zehnachtzig T I nicht. Nimm deshalb die C U D A zw\xF6lf Varianten, oder trainiere kleine Versuche auf der C P U. Das war's. Viel Spa\xDF beim Bauen, Lenny."}],jr=[{q:"Wo stehen Massen, Gelenkachsen und der Zeitschritt?",a:["mjData","mjModel","sensordata"],ok:1,why:"mjModel enth\xE4lt alles Konstante. mjData enth\xE4lt Zustand und Zwischenergebnisse."},{q:"Ein Modell hat einen freejoint und ein hinge-Gelenk. Wie gro\xDF sind nq und nv?",a:["nq = 8, nv = 7","nq = 7, nv = 7","nq = 2, nv = 2"],ok:0,why:"free: 7 Positionen (Ort + Quaternion), 6 Geschwindigkeiten. Dazu hinge 1/1."},{q:"Wie behandelt MuJoCo ein Mesh-Geom bei Kollisionen?",a:["Exakt, auch konkav","Als konvexe H\xFClle","Gar nicht, nur Optik"],ok:1,why:"Konkave Formen musst du in mehrere konvexe Geoms zerlegen."},{q:"Was bewirkt eine gr\xF6\xDFere Zeitkonstante in solref?",a:["H\xE4rtere Kontakte","Weichere Kontakte, mehr Einsinken","Mehr Reibung"],ok:1,why:"solref = (Zeitkonstante, D\xE4mpfungsverh\xE4ltnis). Gr\xF6\xDFer = langsamer, weicher."},{q:"Dein Regler soll ctrl genau vor der Aktuatorberechnung setzen. Was nutzt du?",a:["mj_forward","mj_inverse","mj_step1 \u2192 ctrl \u2192 mj_step2"],ok:2,why:"mj_step1 rechnet bis vor die Aktuatoren, mj_step2 den Rest inkl. Integration."},{q:"Zwei Geoms: A contype=1 conaffinity=0, B contype=0 conaffinity=1. Kollidieren sie?",a:["Ja","Nein","Nur mit condim=6"],ok:0,why:"(contype_A & conaffinity_B) = 1 & 1 \u2260 0 \u2192 Kollision. Eine der beiden Richtungen reicht."}];var Xt='"Inter", "Roboto", "Segoe UI", system-ui, sans-serif',Fc='"JetBrains Mono", "Roboto Mono", "Consolas", monospace',ct={bg:"rgba(246,243,236,0.97)",edge:"rgba(20,20,20,0.85)",ink:"#141414",mute:"#5f5b55",accent:"#D7262E",accent2:"#1F4FA3",yellow:"#F2B705",good:"#1F4FA3",bad:"#D7262E",btn:"rgba(20,20,20,0.07)",btnHi:"#1F4FA3",red:"#D7262E",blue:"#1F4FA3",black:"#141414",paper:"#F6F3EC",line:"rgba(20,20,20,0.14)"},yi=class{constructor(e,t,n,r="panel"){this.w=e,this.h=t,this.canvas=document.createElement("canvas"),this.canvas.width=e,this.canvas.height=t,this.ctx=this.canvas.getContext("2d"),this.tex=new pi(this.canvas),this.tex.colorSpace=Jt,this.tex.anisotropy=8,this.tex.generateMipmaps=!0,this.tex.minFilter=mi;let o=n*t/e;this.mesh=new Lt(new Gr(n,o),new Ln({map:this.tex,transparent:!0,toneMapped:!1})),this.mesh.name=r,this.mesh.userData.panel=this,this.hot=[],this.hover=null,this.drawFn=null,this.dirty=!0}setDraw(e){this.drawFn=e,this.dirty=!0}redraw(){this.dirty=!0}update(){if(!this.dirty||!this.drawFn)return;this.dirty=!1;let e=this.ctx;this.hot=[],e.clearRect(0,0,this.w,this.h),this.drawFn(e,this),this.tex.needsUpdate=!0}hit(e){let t=e.x*this.w,n=(1-e.y)*this.h;for(let r=this.hot.length-1;r>=0;r--){let o=this.hot[r];if(t>=o.x&&t<=o.x+o.w&&n>=o.y&&n<=o.y+o.h)return o}return null}setHover(e){e!==this.hover&&(this.hover=e,this.dirty=!0)}card(e,t=22){e.fillStyle=ct.bg,xi(e,4,4,this.w-8,this.h-8,t),e.fill(),e.strokeStyle=ct.edge,e.lineWidth=4,e.stroke(),this.h>300&&yw(e,this.w-150,34,30)}button(e,t,n,r,o,l,h,d={}){let f=this.hover===t;e.fillStyle=d.active?ct.yellow:f?ct.btnHi:d.fill||ct.btn,xi(e,r,o,l,h,Math.min(14,h/2)),e.fill(),e.strokeStyle=d.active||f?ct.black:"rgba(20,20,20,0.35)",e.lineWidth=d.active||f?3:2,e.stroke();let m=d.active?ct.black:f?"#ffffff":d.color||ct.ink;e.fillStyle=m,e.font=`${d.bold===!1?500:650} ${d.size||30}px ${Xt}`,e.textAlign="center",e.textBaseline="middle";let _=r+l/2;d.icon&&(vw(e,d.icon,r+(n?34:l/2),o+h/2,m),n&&(e.textAlign="left",_=r+62)),n&&e.fillText(n,_,o+h/2+1),e.textAlign="left",e.textBaseline="alphabetic",this.hot.push({id:t,x:r,y:o,w:l,h,...d.data&&{data:d.data}})}};function xi(i,e,t,n,r,o){i.beginPath(),i.moveTo(e+o,t),i.arcTo(e+n,t,e+n,t+r,o),i.arcTo(e+n,t+r,e,t+r,o),i.arcTo(e,t+r,e,t,o),i.arcTo(e,t,e+n,t,o),i.closePath()}function Yr(i,e,t,n,r,o){let l=0,h=e;if(/^(•|\d+ )/.test(e)){let _=e.match(/^(•|\d+)\s+/);l=i.measureText(_[0]).width}let d=h.split(" "),f="",m=t;for(let _=0;_<d.length;_++){let g=f?f+" "+d[_]:d[_];i.measureText(g).width>r-(m-t)&&f?(i.fillText(f,m,n),n+=o,f=d[_],m=t+l):f=g}return f&&(i.fillText(f,m,n),n+=o),n}function vw(i,e,t,n,r){i.save(),i.fillStyle=r,i.strokeStyle=r,i.lineWidth=5,i.lineCap="round",i.lineJoin="round";let o=11;if(i.beginPath(),e==="play")i.moveTo(t-o*.8,n-o),i.lineTo(t+o,n),i.lineTo(t-o*.8,n+o),i.closePath(),i.fill();else if(e==="pause")i.fillRect(t-o*.9,n-o,o*.6,o*2),i.fillRect(t+o*.3,n-o,o*.6,o*2);else if(e==="prev")i.moveTo(t+o*.5,n-o),i.lineTo(t-o*.5,n),i.lineTo(t+o*.5,n+o),i.stroke();else if(e==="next")i.moveTo(t-o*.5,n-o),i.lineTo(t+o*.5,n),i.lineTo(t-o*.5,n+o),i.stroke();else if(e==="menu"){for(let l of[-8,0,8])i.moveTo(t-o,n+l),i.lineTo(t+o,n+l);i.stroke()}else e==="center"?(i.arc(t,n,o*.8,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(t-o*1.4,n),i.lineTo(t-o*.4,n),i.moveTo(t+o*.4,n),i.lineTo(t+o*1.4,n),i.moveTo(t,n-o*1.4),i.lineTo(t,n-o*.4),i.moveTo(t,n+o*.4),i.lineTo(t,n+o*1.4),i.stroke()):e==="replay"&&(i.arc(t,n,o*.9,-2.2,2.6),i.stroke(),i.beginPath(),i.moveTo(t-o*1.2,n-o*1.2),i.lineTo(t-o*.5,n-o*.7),i.lineTo(t-o*1.3,n-o*.2),i.stroke());i.restore()}function yw(i,e,t,n){i.save(),i.fillStyle=ct.red,i.beginPath(),i.arc(e+n/2,t+n/2,n/2,0,Math.PI*2),i.fill(),i.fillStyle=ct.yellow,i.fillRect(e+n*1.35,t,n,n),i.fillStyle=ct.blue,i.beginPath(),i.moveTo(e+n*2.7,t+n),i.lineTo(e+n*3.2,t),i.lineTo(e+n*3.7,t+n),i.closePath(),i.fill(),i.restore()}function jp(i,e={}){let t=e.size||44,n=18,r=document.createElement("canvas"),o=r.getContext("2d");o.font=`650 ${t}px ${Xt}`;let l=String(i).split(`
`),h=Math.ceil(Math.max(...l.map(x=>o.measureText(x).width))+n*2),d=Math.ceil(l.length*t*1.25+n*1.4);r.width=h,r.height=d,o.font=`650 ${t}px ${Xt}`,o.fillStyle=e.bg||"rgba(246,243,236,0.96)",xi(o,0,0,h,d,10),o.fill(),o.strokeStyle=e.edge||ct.black,o.lineWidth=5,o.stroke(),o.fillStyle=e.color||ct.ink,o.textBaseline="top",l.forEach((x,w)=>o.fillText(x,n,n*.7+w*t*1.25));let f=new pi(r);f.colorSpace=Jt;let m=new Cs({map:f,depthTest:e.depthTest??!0,toneMapped:!1,transparent:!0}),_=new wo(m),g=e.height||.045*l.length;return _.scale.set(g*h/d,g,1),_.renderOrder=5,_}var br={PLANE:0,HFIELD:1,SPHERE:2,CAPSULE:3,ELLIPSOID:4,CYLINDER:5,BOX:6,MESH:7},Sr=null;function xw(){if(Sr)return Sr;let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");e.fillStyle="#efebe2",e.fillRect(0,0,512,512),e.strokeStyle="rgba(20,20,20,0.13)",e.lineWidth=2;for(let t=0;t<=8;t++)e.beginPath(),e.moveTo(t*64,0),e.lineTo(t*64,512),e.moveTo(0,t*64),e.lineTo(512,t*64),e.stroke();return Sr=new pi(i),Sr.colorSpace=Jt,Sr.wrapS=Sr.wrapT=bs,Sr.anisotropy=8,Sr}var Nc=class{constructor(e,t,n={}){this.mj=e,this.m=t,this.d=new e.MjData(t),this.opt=n,this.root=new Qt,this.root.rotation.x=-Math.PI/2,this.root.scale.setScalar(n.scale||1),this.meshes=[],this.speed=1,this.acc=0,this.paused=!1,this.preStep=null,this.grabs=new Map,this.build(),e.mj_forward(this.m,this.d),this.sync()}build(){let{m:e}=this,t=this.opt.maxGroup??2,n=e.geom_size,r=e.geom_rgba,o=e.geom_type,l=new Map;for(let h=0;h<e.ngeom;h++){if(e.geom_group[h]>t)continue;let d=o[h],f=[n[3*h],n[3*h+1],n[3*h+2]],m=[r[4*h],r[4*h+1],r[4*h+2],r[4*h+3]],_=e.geom_matid[h];if(_>=0&&(m=Array.from(e.mat_rgba.subarray(4*_,4*_+4))),m[3]===0)continue;let g;if(d===br.PLANE){g=new zr(.6,72);let v=g.attributes.uv;for(let I=0;I<v.count;I++)v.setXY(I,v.getX(I)*1.2/.25,v.getY(I)*1.2/.25);let C=xw(),N=new Lt(g,new ni({map:C,roughness:.9}));N.receiveShadow=!0,this.addMesh(N,h);continue}if(d===br.SPHERE)g=new Bn(f[0],28,18);else if(d===br.CAPSULE)g=new Br(f[0],2*f[1],8,20),g.rotateX(Math.PI/2);else if(d===br.CYLINDER)g=new dr(f[0],f[0],2*f[1],28),g.rotateX(Math.PI/2);else if(d===br.ELLIPSOID)g=new Bn(1,28,18),g.scale(f[0],f[1],f[2]);else if(d===br.BOX)g=new ur(2*f[0],2*f[1],2*f[2]);else if(d===br.MESH){let D=e.geom_dataid[h];l.has(D)||l.set(D,this.meshGeometry(D)),g=l.get(D)}else continue;let x=new ni({color:new rt(m[0],m[1],m[2]).convertSRGBToLinear(),roughness:d===br.MESH?.55:.45,metalness:.05,transparent:m[3]<1,opacity:m[3],depthWrite:m[3]>=1}),w=new Lt(g,x);w.castShadow=m[3]>=1,w.receiveShadow=!0,this.addMesh(w,h)}}meshGeometry(e){let{m:t}=this,n=t.mesh_vertadr[e],r=t.mesh_vertnum[e],o=t.mesh_faceadr[e],l=t.mesh_facenum[e],h=t.mesh_vert,d=t.mesh_face,f=new Float32Array(l*9);for(let _=0;_<l;_++)for(let g=0;g<3;g++){let x=d[3*(o+_)+g]+n;f[9*_+3*g]=h[3*x],f[9*_+3*g+1]=h[3*x+1],f[9*_+3*g+2]=h[3*x+2]}let m=new kt;return m.setAttribute("position",new An(f,3)),m.computeVertexNormals(),m}addMesh(e,t){e.matrixAutoUpdate=!1,e.userData.geom=t,e.userData.body=this.m.geom_bodyid[t],this.root.add(e),this.meshes.push(e)}sync(){let e=this.d.geom_xpos,t=this.d.geom_xmat;for(let n of this.meshes){let r=n.userData.geom,o=3*r,l=9*r;n.matrix.set(t[l],t[l+1],t[l+2],e[o],t[l+3],t[l+4],t[l+5],e[o+1],t[l+6],t[l+7],t[l+8],e[o+2],0,0,0,1),n.matrixWorldNeedsUpdate=!0}}step(e){if(this.paused)return;let t=this.m.opt.timestep;this.acc+=Math.min(e,.05)*this.speed;let n=0;for(;this.acc>=t&&n<60;)this.preStep&&this.preStep(this),this.applyGrabs(),this.mj.mj_step(this.m,this.d),this.acc-=t,n++;n>=60&&(this.acc=0),this.sync()}reset(e=-1){e>=0?this.mj.mj_resetDataKeyframe(this.m,this.d,e):this.mj.mj_resetData(this.m,this.d),this.mj.mj_forward(this.m,this.d),this.sync()}grab(e,t,n,r){this.grabs.set(e,{body:t,target:n.clone(),offset:r.clone()})}moveGrab(e,t){let n=this.grabs.get(e);n&&n.target.copy(t)}release(e){let t=this.grabs.get(e);t&&(this.d.xfrc_applied.fill(0,6*t.body,6*t.body+6),this.grabs.delete(e))}applyGrabs(){if(!this.grabs.size)return;let{m:e,d:t}=this,n=e.opt.gravity;for(let r of this.grabs.values()){let o=r.body,l=e.body_subtreemass?e.body_subtreemass[o]:e.body_mass[o],h=e.body_jntadr[o];if(h<0)continue;let d=e.jnt_dofadr[h],f=350,m=2*Math.sqrt(f)*.9,_=6*o,g=3*o;for(let v=0;v<3;v++){let C=r.target.getComponent(v)-r.offset.getComponent(v)-t.xipos[g+v];t.xfrc_applied[_+v]=l*(f*C-m*t.qvel[d+v]-n[v])}let x=t.xmat,w=9*o,D=[t.qvel[d+3],t.qvel[d+4],t.qvel[d+5]],b=.02*l;for(let v=0;v<3;v++)t.xfrc_applied[_+3+v]=-b*(x[w+3*v]*D[0]+x[w+3*v+1]*D[1]+x[w+3*v+2]*D[2])}}bodyIsFree(e){let t=this.m.body_jntadr[e];return t>=0&&this.m.jnt_type[t]===0}id(e,t){return this.mj.mj_name2id(this.m,this.mj.mjtObj["mjOBJ_"+e].value,t)}dispose(){for(let t of this.meshes)t.material.map?.dispose?.(),t.material.dispose();new Set(this.meshes.map(t=>t.geometry)).forEach(t=>t.dispose()),this.root.removeFromParent();try{this.d.delete()}catch{}if(!this.opt.keepModel)try{this.m.delete()}catch{}}};function Tu(i,e,t){if(typeof e=="string")return i.MjModel.from_xml_string(e);let n=new i.MjVFS;for(let[o,l]of Object.entries(e))n.addBuffer(o,l);let r=i.MjModel.from_xml_path(t,n);return n.delete?.(),r}var Uc=class{constructor(e,t,n,r,o,l){this.mj=e,this.m=t,this.d=n,this.sid=e.mj_name2id(t,e.mjtObj.mjOBJ_SITE.value,r),this.jq=o.map(h=>t.jnt_qposadr[e.mj_name2id(t,e.mjtObj.mjOBJ_JOINT.value,h)]),this.jv=o.map(h=>t.jnt_dofadr[e.mj_name2id(t,e.mjtObj.mjOBJ_JOINT.value,h)]),this.act=l.map(h=>e.mj_name2id(t,e.mjtObj.mjOBJ_ACTUATOR.value,h)),this.jp=new e.DoubleBuffer(3*t.nv),this.jr=new e.DoubleBuffer(3*t.nv),this.q=o.map((h,d)=>0)}solve(e,t,n,r,o,l=.3,h=30,d=.05){let{mj:f,m,d:_}=this,g=this.jq.length,x=e.slice(),w=Float64Array.from(_.qpos);for(let D=0;D<h;D++){for(let Z=0;Z<g;Z++)_.qpos[this.jq[Z]]=x[Z];f.mj_kinematics(m,_),f.mj_comPos(m,_);let b=_.site_xpos.subarray(this.sid*3,this.sid*3+3),v=_.site_xmat.subarray(this.sid*9,this.sid*9+9),C=[v[n]*r,v[3+n]*r,v[6+n]*r],N=[t[0]-b[0],t[1]-b[1],t[2]-b[2]],I=o?[C[1]*o[2]-C[2]*o[1],C[2]*o[0]-C[0]*o[2],C[0]*o[1]-C[1]*o[0]]:[0,0,0];f.mj_jacSite(m,_,this.jp,this.jr,this.sid);let k=this.jp.GetView(),F=this.jr.GetView(),S=o?6:3,E=[],V=[];for(let Z=0;Z<3;Z++)E.push(this.jv.map(z=>k[Z*m.nv+z])),V.push(N[Z]);if(o)for(let Z=0;Z<3;Z++)E.push(this.jv.map(z=>F[Z*m.nv+z]*l)),V.push(I[Z]*l);let B=[];for(let Z=0;Z<S;Z++){B.push([]);for(let z=0;z<S;z++){let ie=0;for(let re=0;re<g;re++)ie+=E[Z][re]*E[z][re];B[Z].push(ie+(Z===z?d*d:0))}}let q=bw(B,V),O=0;for(let Z=0;Z<g;Z++){let z=0;for(let ie=0;ie<S;ie++)z+=E[ie][Z]*q[ie];x[Z]+=z,O=Math.max(O,Math.abs(z))}for(let Z=0;Z<g;Z++){let z=m.jnt_qposadr.indexOf(this.jq[Z]),ie=m.jnt_range[2*z],re=m.jnt_range[2*z+1];(!m.jnt_limited||m.jnt_limited[z])&&(x[Z]=Math.min(re,Math.max(ie,x[Z])))}if(O<1e-5)break}return _.qpos.set(w),f.mj_kinematics(m,_),x}};function bw(i,e){let t=e.length,n=i.map((r,o)=>[...r,e[o]]);for(let r=0;r<t;r++){let o=r;for(let h=r+1;h<t;h++)Math.abs(n[h][r])>Math.abs(n[o][r])&&(o=h);[n[r],n[o]]=[n[o],n[r]];let l=n[r][r]||1e-12;for(let h=0;h<t;h++)if(h!==r){let d=n[h][r]/l;for(let f=r;f<=t;f++)n[h][f]-=d*n[r][f]}}return n.map((r,o)=>r[t]/(r[o]||1e-12))}var nt={o:".84 .15 .18 1",b:".12 .31 .64 1",g:".08 .08 .08 1",p:".84 .15 .18 1",y:".95 .72 .02 1",v:".12 .31 .64 1",w:".93 .92 .89 1",d:".12 .12 .12 1"},Mr=[nt.o,nt.b,nt.y,nt.g,".93 .92 .89 1",nt.b],ki='<geom name="boden" type="plane" size=".5 .5 .01" rgba="1 1 1 1"/>',Si=(i,e)=>i+Math.random()*(e-i),vt=(i,e=3)=>(i>=0?" ":"")+i.toFixed(e);function Zp(i,e,t){let{m:n,d:r}=i;for(let o of e){let l=n.body_jntadr[o],h=n.jnt_qposadr[l],d=n.jnt_dofadr[l];r.qpos[h]=Si(t[0],t[1]),r.qpos[h+1]=Si(t[2],t[3]),r.qpos[h+2]=Si(t[4],t[5]);let f=new hn().setFromEuler(new Xn(Si(0,6),Si(0,6),Si(0,6)));r.qpos[h+3]=f.w,r.qpos[h+4]=f.x,r.qpos[h+5]=f.y,r.qpos[h+6]=f.z;for(let m=0;m<6;m++)r.qvel[d+m]=0}i.mj.mj_forward(n,r)}function Jp(i){let e=[];for(let t=1;t<i.m.nbody;t++)i.bodyIsFree(t)&&e.push(t);return e}function Qp(i=.014,e=15906565){return new Lt(new Bn(i,16,12),new Ln({color:e}))}function em(i=96){let e=new Ao(new Bn(.008,10,8),new Ln({color:16726843,depthTest:!1}),i);return e.renderOrder=10,e.count=0,e.frustumCulled=!1,e}var Yp=new xt;function tm(i,e){let t=i.d,n=Math.min(t.ncon,e.instanceMatrix.count);if(n>0){let r=t.contact;for(let o=0;o<n;o++){let l=r.get(o),h=l.pos;Yp.makeTranslation(h[0],h[1],h[2]),e.setMatrixAt(o,Yp),l.delete?.()}r.delete()}e.count=n,e.instanceMatrix.needsUpdate=!0}var wn=class{constructor(e){this.ctx=e,this.t=0,this.extras=[]}async load(e,t,n={}){let r=n.cacheKey?await this.ctx.cachedModel(n.cacheKey,()=>Tu(this.ctx.mj,e,t)):Tu(this.ctx.mj,e,t);return this.sim=new Nc(this.ctx.mj,r,{keepModel:!!n.cacheKey,maxGroup:n.maxGroup}),(n.parent||this.ctx.dio).add(this.sim.root),this.sim}add(e,t){return(t||this.sim?.root||this.ctx.dio).add(e),this.extras.push(e),e}label(e,t,n){let r=this.ctx.label(e,n);return r.position.copy(t),this.add(r,n?.parent)}frame(e){this.t+=e,this.sim?.step(e)}live(){return null}dispose(){for(let e of this.extras)e.removeFromParent(),e.traverse?.(t=>{t.geometry?.dispose?.(),t.material?.map?.dispose?.(),t.material?.dispose?.()});this.sim?.dispose()}},ln=(i,e,t)=>new H(i,e,t),Au=class extends wn{async setup(){let e="",t=['sphere" size=".04','box" size=".035 .035 .035','capsule" size=".025 .04','cylinder" size=".035 .03','ellipsoid" size=".05 .03 .025'];for(let n=0;n<14;n++)e+=`<body pos="0 0 ${.3+n*.1}"><freejoint/><geom type="${t[n%5]}" rgba="${Mr[n%6]}"/></body>`;await this.load(`<mujoco><option timestep="0.002"/><worldbody>${ki}${e}</worldbody></mujoco>`),this.bodies=Jp(this.sim),this.spawn(),this.next=7}spawn(){Zp(this.sim,this.bodies,[-.28,.28,-.28,.28,.25,1.1])}frame(e){super.frame(e),this.t>this.next&&(this.next=this.t+7,this.spawn())}},Ru=class extends wn{async setup(){let e="",t="";for(let h=0;h<8;h++)e+=`<body pos="${h?.065:0} 0 0"${h?"":' name="k0"'}><joint type="ball" damping=".0004"/><geom type="capsule" fromto="0 0 0 ${.065} 0 0" size=".011" rgba="${h%2?nt.o:nt.y}"/>`,h===7&&(e+=`<geom type="sphere" pos="${.065} 0 0" size=".035" rgba="${nt.p}"/>`),t+="</body>";let o="";for(let h=0;h<4;h++)o+=`<body pos="-.17 ${-.03+h%2*.06} ${.035+Math.floor(h/2)*.07}"><freejoint/><geom type="box" size=".03 .03 .035" rgba="${Mr[(h+1)%6]}"/></body>`;o+=`<body pos="-.3 .05 .04"><freejoint/><geom type="sphere" size=".04" rgba="${nt.b}"/></body>`;let l=`<mujoco><option timestep="0.002"/><worldbody>${ki}
      <geom type="cylinder" fromto="0 .2 0 0 .2 .64" size=".015" rgba="${nt.d}" contype="0" conaffinity="0"/>
      <geom type="cylinder" fromto="0 .2 .62 0 0 .62" size=".012" rgba="${nt.d}" contype="0" conaffinity="0"/>
      <body pos="0 0 .62">${e}${t}</body>${o}</worldbody></mujoco>`;await this.load(l),this.next=9,this.label("8 Glieder \xB7 ball joints",ln(.15,0,.72),{height:.04})}frame(e){super.frame(e),this.t>this.next&&(this.next=this.t+9,this.sim.reset())}},Sw=`<mujoco model="hallo">
  <option timestep="0.002" gravity="0 0 -9.81"/>
  <worldbody>
    <geom name="boden" type="plane" size=".5 .5 .01" rgba="1 1 1 1"/>
    <body name="pendel" pos="0 0 .45">
      <joint name="scharnier" type="hinge" axis="0 1 0" damping=".005"/>
      <geom type="capsule" fromto="0 0 0 .35 0 0" size=".015" rgba="${nt.w}"/>
      <geom type="sphere" pos=".35 0 0" size=".05" rgba="${nt.o}"/>
    </body>
    <body name="wuerfel" pos="-.12 0 .05">
      <freejoint/>
      <geom type="box" size=".05 .05 .05" rgba="${nt.b}"/>
    </body>
    <geom type="cylinder" fromto="0 .05 0 0 .05 .46" size=".012" rgba="${nt.d}" contype="0" conaffinity="0"/>
  </worldbody>
</mujoco>`,Cu=class extends wn{async setup(){await this.load(Sw),this.next=6,this.label(`body "pendel"
joint: hinge`,ln(.2,0,.6),{height:.07}),this.label(`body "wuerfel"
freejoint`,ln(-.25,0,.22),{height:.07})}frame(e){super.frame(e),this.t>this.next&&(this.next=this.t+6,this.sim.reset())}live(){if(this.ctx.chapter.live!=="state")return null;let e=this.sim.d,t=this.sim.m;return{lines:[`d.time = ${e.time.toFixed(3)} s     nq = ${t.nq}   nv = ${t.nv}`,`qpos[0]   pendel  = ${vt(e.qpos[0])} rad`,`qpos[1:4] w\xFCrfel  = (${vt(e.qpos[1],2)}, ${vt(e.qpos[2],2)}, ${vt(e.qpos[3],2)})`,`qpos[4:8] quat    = (${[4,5,6,7].map(n=>vt(e.qpos[n],2)).join(",")})`,`qvel[0]   = ${vt(e.qvel[0],2)}   qvel[1:4] = (${[1,2,3].map(n=>vt(e.qvel[n],2)).join(",")})`,`d.ncon = ${e.ncon} Kontakte`]}}},Pu=class extends wn{async setup(){let e=`<mujoco model="arm"><option timestep="0.002"/>
    <default><joint damping=".3"/><position kp="40" kv="3"/></default>
    <worldbody>${ki}
      <body name="basis" pos="0 0 .05"><geom type="cylinder" size=".08 .05" rgba="${nt.d}"/>
        <body name="schulter" pos="0 0 .05"><joint name="j1" type="hinge" axis="0 0 1"/>
          <geom type="capsule" fromto="0 0 0 0 0 .25" size=".03" rgba="${nt.o}"/>
          <body name="oberarm" pos="0 0 .25"><joint name="j2" type="hinge" axis="0 1 0"/>
            <geom type="capsule" fromto="0 0 0 .22 0 0" size=".025" rgba="${nt.b}"/>
            <body name="unterarm" pos=".22 0 0"><joint name="j3" type="hinge" axis="0 1 0"/>
              <geom type="capsule" fromto="0 0 0 .18 0 0" size=".02" rgba="${nt.g}"/>
              <site name="hand" pos=".18 0 0" size=".02"/>
            </body></body></body></body>
    </worldbody>
    <actuator><position joint="j1"/><position joint="j2"/><position joint="j3"/></actuator></mujoco>`;await this.load(e),this.names=["basis","schulter","oberarm","unterarm"],this.axes=this.names.map(()=>{let t=new Vo(.09);return t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.renderOrder=8,this.add(t)}),this.labels=this.names.map(t=>this.label(t,ln(0,0,0),{height:.035})),this.site=this.add(Qp(.018)),this.siteLabel=this.label('site "hand"',ln(0,0,0),{height:.032,edge:"#F2B705"}),this.sim.preStep=t=>{let n=t.d.time;t.d.ctrl[0]=.9*Math.sin(.5*n),t.d.ctrl[1]=-.6+.45*Math.sin(.7*n),t.d.ctrl[2]=1+.6*Math.sin(.9*n)}}frame(e){super.frame(e);let t=this.sim.d;this.names.forEach((r,o)=>{let l=o+1,h=3*l,d=9*l,f=t.xpos,m=t.xmat;this.axes[o].matrix.set(m[d],m[d+1],m[d+2],f[h],m[d+3],m[d+4],m[d+5],f[h+1],m[d+6],m[d+7],m[d+8],f[h+2],0,0,0,1),this.labels[o].position.set(f[h]-.09,f[h+1]-.04,f[h+2]+.03)});let n=t.site_xpos;this.site.position.set(n[0],n[1],n[2]),this.siteLabel.position.set(n[0],n[1],n[2]+.06)}live(){let e=this.sim.d;return{lines:[`qpos  j1 = ${vt(e.qpos[0],2)}  j2 = ${vt(e.qpos[1],2)}  j3 = ${vt(e.qpos[2],2)} rad`,`ctrl  j1 = ${vt(e.ctrl[0],2)}  j2 = ${vt(e.ctrl[1],2)}  j3 = ${vt(e.ctrl[2],2)}`,`site_xpos("hand") = (${[0,1,2].map(t=>vt(e.site_xpos[t],3)).join(", ")}) m`,`nbody = ${this.sim.m.nbody} (inkl. world)   njnt = ${this.sim.m.njnt}`]}}},Iu=class extends wn{async setup(){let e=`<mujoco><option timestep="0.002"/><worldbody>${ki}
      <geom type="cylinder" fromto="-.22 .18 0 -.22 .18 .27" size=".012" rgba="${nt.d}" contype="0" conaffinity="0"/>
      <body name="tuer" pos="-.22 .18 .02"><joint name="hinge" type="hinge" axis="0 0 1" damping=".05"/>
        <geom type="box" pos=".1 0 .12" size=".1 .01 .12" rgba="${nt.o}"/></body>
      <geom type="cylinder" pos=".22 .18 .1" size=".05 .1" rgba=".5 .6 .75 .35" contype="0" conaffinity="0"/>
      <body name="kolben" pos=".22 .18 .12"><joint name="slide" type="slide" axis="0 0 1" range="-.05 .2" damping="1"/>
        <geom type="cylinder" size=".035 .1" rgba="${nt.b}" contype="0" conaffinity="0"/>
        <geom type="box" pos="0 0 .12" size=".06 .06 .015" rgba="${nt.b}" contype="0" conaffinity="0"/></body>
      <geom type="cylinder" fromto="-.22 -.05 0 -.22 -.05 .52" size=".012" rgba="${nt.d}" contype="0" conaffinity="0"/>
      <geom type="cylinder" fromto="-.22 -.05 .5 -.22 -.18 .5" size=".01" rgba="${nt.d}" contype="0" conaffinity="0"/>
      <body name="kugel" pos="-.22 -.18 .5"><joint name="ball" type="ball" damping=".0008"/>
        <geom type="capsule" fromto="0 0 0 0 0 -.3" size=".009" rgba="${nt.w}" contype="0" conaffinity="0"/>
        <geom type="sphere" pos="0 0 -.3" size=".04" rgba="${nt.g}" contype="0" conaffinity="0"/></body>
      <body name="frei" pos=".22 -.18 .1"><freejoint/><geom type="box" size=".045 .03 .02" rgba="${nt.p}"/></body>
    </worldbody>
    <actuator><position joint="hinge" kp="2" kv=".3"/><position joint="slide" kp="800" kv="60"/></actuator></mujoco>`;await this.load(e),this.qa=["hinge","slide","ball","frei"].map((t,n)=>n<3?this.sim.m.jnt_qposadr[this.sim.id("JOINT",t)]:this.sim.m.jnt_qposadr[this.sim.m.body_jntadr[this.sim.id("BODY","frei")]]),this.va=["hinge","slide","ball"].map(t=>this.sim.m.jnt_dofadr[this.sim.id("JOINT",t)]),this.fv=this.sim.m.jnt_dofadr[this.sim.m.body_jntadr[this.sim.id("BODY","frei")]],this.label("hinge \xB7 nq 1 \xB7 nv 1",ln(-.22,.18,.36),{height:.04}),this.label("slide \xB7 nq 1 \xB7 nv 1",ln(.22,.18,.42),{height:.04}),this.label("ball \xB7 nq 4 \xB7 nv 3",ln(-.22,-.18,.6),{height:.04}),this.label("free \xB7 nq 7 \xB7 nv 6",ln(.22,-.18,.5),{height:.04}),this.kickBall(),this.nextBall=10,this.nextToss=1.5,this.sim.preStep=t=>{let n=t.d.time;t.d.ctrl[0]=1.2*Math.sin(.8*n),t.d.ctrl[1]=.08+.08*Math.sin(1.3*n)}}kickBall(){let e=this.sim.d,t=this.qa[2],n=this.va[2];e.qpos[t]=Math.cos(.35),e.qpos[t+1]=Math.sin(.35),e.qpos[t+2]=0,e.qpos[t+3]=0,e.qvel[n]=0,e.qvel[n+1]=2.2,e.qvel[n+2]=0}frame(e){if(super.frame(e),this.t>this.nextBall&&(this.nextBall=this.t+10,this.kickBall()),this.t>this.nextToss){this.nextToss=this.t+2.6;let t=this.sim.d,n=this.fv,r=this.qa[3];t.qpos[r]=.22,t.qpos[r+1]=-.18,t.qvel[n]=Si(-.1,.1),t.qvel[n+1]=Si(-.1,.1),t.qvel[n+2]=2.3,t.qvel[n+3]=Si(-9,9),t.qvel[n+4]=Si(-9,9),t.qvel[n+5]=Si(-4,4)}}live(){let e=this.sim.d,t=this.qa;return{lines:[`nq = ${this.sim.m.nq}    nv = ${this.sim.m.nv}    (1+1+4+7 / 1+1+3+6)`,`hinge  qpos[${t[0]}]      = ${vt(e.qpos[t[0]],2)} rad`,`slide  qpos[${t[1]}]      = ${vt(e.qpos[t[1]],3)} m`,`ball   qpos[${t[2]}:${t[2]+4}]   = (${[0,1,2,3].map(n=>vt(e.qpos[t[2]+n],2)).join(",")})`,`free   qpos[${t[3]}:${t[3]+3}]  = (${[0,1,2].map(n=>vt(e.qpos[t[3]+n],2)).join(",")}) + quat`]}}},Du=class extends wn{async setup(){let e=`<mujoco><option timestep="0.002" integrator="RK4"><flag contact="disable" energy="enable"/></option>
    <worldbody>${ki}
      <geom type="cylinder" fromto="0 .08 0 0 .08 .64" size=".014" rgba="${nt.d}"/>
      <geom type="cylinder" fromto="0 .08 .62 0 0 .62" size=".01" rgba="${nt.d}"/>
      <body pos="0 0 .62"><joint type="hinge" axis="0 1 0"/>
        <geom type="capsule" fromto="0 0 0 0 0 -.2" size=".012" rgba="${nt.b}"/>
        <geom type="sphere" pos="0 0 -.2" size=".028" rgba="${nt.b}"/>
        <body pos="0 0 -.2"><joint type="hinge" axis="0 1 0"/>
          <geom type="capsule" fromto="0 0 0 0 0 -.2" size=".012" rgba="${nt.o}"/>
          <geom type="sphere" pos="0 0 -.2" size=".028" rgba="${nt.o}"/>
          <site name="spitze" pos="0 0 -.2"/>
        </body></body></worldbody></mujoco>`;await this.load(e),this.sim.d.qpos[0]=2.1,this.sim.d.qpos[1]=.6,this.sim.mj.mj_forward(this.sim.m,this.sim.d),this.E0=null,this.N=700,this.trail=new Float32Array(this.N*3),this.ti=0,this.tn=0;let t=new kt;t.setAttribute("position",new An(new Float32Array(this.N*3),3)),this.line=this.add(new Di(t,new fi({color:14100014,transparent:!0,opacity:.85}))),this.line.frustumCulled=!1}frame(e){super.frame(e);let t=this.sim.d.site_xpos;this.trail.set([t[0],t[1],t[2]],this.ti*3),this.ti=(this.ti+1)%this.N,this.tn=Math.min(this.tn+1,this.N);let n=this.line.geometry.attributes.position.array;for(let r=0;r<this.tn;r++){let o=(this.ti-this.tn+r+this.N)%this.N*3;n[3*r]=this.trail[o],n[3*r+1]=this.trail[o+1],n[3*r+2]=this.trail[o+2]}this.line.geometry.setDrawRange(0,this.tn),this.line.geometry.attributes.position.needsUpdate=!0}live(){let e=this.sim.d.energy,t=e[0]+e[1];this.E0===null&&this.sim.d.time>.01&&(this.E0=t);let n=this.E0?(t-this.E0)/Math.abs(this.E0)*100:0;return{lines:[`E_pot = ${vt(e[0],4)} J     E_kin = ${vt(e[1],4)} J`,`E_ges = ${vt(t,5)} J     Drift = ${n.toFixed(4)} %`,`qpos = (${vt(this.sim.d.qpos[0],2)}, ${vt(this.sim.d.qpos[1],2)})   qvel = (${vt(this.sim.d.qvel[0],2)}, ${vt(this.sim.d.qvel[1],2)})`,`integrator = RK4    timestep = 2 ms    t = ${this.sim.d.time.toFixed(1)} s`],bars:[{label:"E_pot",v:e[0],col:"#1F4FA3"},{label:"E_kin",v:e[1],col:"#D7262E"}],barMax:Math.abs(t)+.2}}},Lu=class extends wn{async setup(){let e=(r,o,l,h)=>`<geom type="box" pos="${r} ${o} .06" size="${l} ${h} .06" rgba=".55 .65 .8 .45"/>`,t=['sphere" size=".03','capsule" size=".018 .03','ellipsoid" size=".04 .025 .02','cylinder" size=".028 .022','box" size=".028 .022 .018'],n="";for(let r=0;r<20;r++)n+=`<body pos="0 0 ${.4+r*.07}"><freejoint/><geom type="${t[r%5]}" rgba="${Mr[r%6]}"/></body>`;n+='<body name="geist" pos="0 0 1"><freejoint/><geom type="sphere" size=".045" rgba=".8 .9 1 .35" contype="0" conaffinity="0"/></body>',await this.load(`<mujoco><option timestep="0.002"/><worldbody>${ki}${e(0,.2,.2,.01)}${e(0,-.2,.2,.01)}${e(.2,0,.01,.19)}${e(-.2,0,.01,.19)}${n}</worldbody></mujoco>`),this.bodies=Jp(this.sim),this.ghost=this.sim.id("BODY","geist"),this.bodies=this.bodies.filter(r=>r!==this.ghost),this.dots=this.add(em(128)),this.spawn(),this.next=12,this.label(`contype=0
conaffinity=0`,ln(.3,-.25,.5),{height:.07}),this.label("W\xE4nde: box-Geoms",ln(-.05,.22,.2),{height:.035})}spawn(){let{m:e,d:t}=this.sim;this.bodies.forEach((n,r)=>{Zp(this.sim,[n],[-.12,.12,-.12,.12,.35+r*.06,.36+r*.06])}),this.resetGhost()}resetGhost(){let{m:e,d:t}=this.sim,n=e.body_jntadr[this.ghost],r=e.jnt_qposadr[n],o=e.jnt_dofadr[n];t.qpos.set([.3,-.25,.9,1,0,0,0],r);for(let l=0;l<6;l++)t.qvel[o+l]=0}frame(e){super.frame(e),this.t>this.next&&(this.next=this.t+12,this.spawn());let{m:t,d:n}=this.sim;n.xpos[3*this.ghost+2]<-.75&&this.resetGhost(),tm(this.sim,this.dots)}live(){let e=this.sim.d;return{lines:[`d.ncon = ${e.ncon} aktive Kontakte (rote Punkte)`,`ngeom = ${this.sim.m.ngeom}    nbody = ${this.sim.m.nbody}`,"Typen: sphere \xB7 capsule \xB7 ellipsoid \xB7 cylinder \xB7 box",`Geist-Kugel z = ${vt(e.xpos[3*this.ghost+2],2)} m (f\xE4llt durch)`]}}},Fu=class extends wn{async setup(){let e=[["0.01 0.2","",nt.o],["0.02 1","",nt.y],["0.05 1",'solimp="0.5 0.95 0.05"',nt.b]],t="",n="";e.forEach(([l,h,d],f)=>{let m=-.22+f*.22;t+=`<geom type="box" pos="${m} -.15 -.0" size=".08 .08 .05" rgba=".4 .5 .65 .6" solref="${l}" ${h} contype="1" conaffinity="1"/>`,n+=`<body pos="${m} -.15 .5"><freejoint/><geom type="sphere" size=".04" rgba="${d}" solref="${l}" ${h} contype="2" conaffinity="1"/></body>`});let r="",o="";[.1,.4,1].forEach((l,h)=>{let d=-.22+h*.22,f=.44;r+=`<geom type="box" pos="${d} .16 .1" euler="${-f} 0 0" size=".06 .14 .006" rgba="${nt.d}" friction=".05 .005 .0001" contype="1" conaffinity="1"/>`,o+=`<body pos="${d} ${(.16-.09*Math.cos(f)+.027*Math.sin(f)).toFixed(4)} ${(.1+.09*Math.sin(f)+.027*Math.cos(f)).toFixed(4)}" euler="${-f} 0 0"><freejoint/><geom type="box" size=".025 .025 .02" rgba="${Mr[h+2]}" friction="${l} .005 .0001" contype="2" conaffinity="1"/></body>`}),await this.load(`<mujoco><compiler angle="radian"/><option timestep="0.002"/><worldbody><geom type="plane" size=".5 .5 .01" rgba="1 1 1 1" contype="1" conaffinity="1" pos="0 0 -.05"/>${t}${r}${n}${o}</worldbody></mujoco>`),[`hart
0.01 0.2`,`Standard
0.02 1`,`weich
0.05 1`].forEach((l,h)=>this.label(l,ln(-.22+h*.22,-.3,.16),{height:.06})),["\u03BC = 0.1","\u03BC = 0.4","\u03BC = 1.0"].forEach((l,h)=>this.label(l,ln(-.22+h*.22,.32,.3),{height:.035})),this.next=6}frame(e){super.frame(e),this.t>this.next&&(this.next=this.t+6,this.sim.reset())}},Nu=class extends wn{async setup(){let e="",t="";["motor","position","velocity"].forEach((l,h)=>{let d=-.25+h*.25;e+=`<geom type="cylinder" fromto="${d} .07 0 ${d} .07 .37" size=".013" rgba="${nt.d}" contype="0" conaffinity="0"/><geom type="cylinder" fromto="${d} .07 .35 ${d} 0 .35" size=".01" rgba="${nt.d}" contype="0" conaffinity="0"/>`,t+=`<body name="${l}" pos="${d} 0 .35"><joint name="${l}" type="hinge" axis="0 1 0" damping="${h===0?.08:.01}"/>
        <geom type="capsule" fromto="0 0 0 0 0 -.18" size=".012" rgba="${nt.w}" contype="0" conaffinity="0"/>
        <geom type="sphere" pos="0 0 -.18" size=".03" rgba="${Mr[h]}" contype="0" conaffinity="0"/></body>`}),await this.load(`<mujoco><option timestep="0.002"/><worldbody>${ki}${e}${t}</worldbody>
      <actuator><motor joint="motor" gear="1" ctrlrange="-1 1"/><position joint="position" kp="8" kv="0.4" forcerange="-3 3"/><velocity joint="velocity" kv="0.6"/></actuator></mujoco>`);let n=new Ln({color:2052003,transparent:!0,opacity:.3,depthWrite:!1});this.ghost=new Qt,this.ghost.position.set(0,0,.35);let r=new Lt(new Br(.014,.18,6,12),n);r.position.z=-.09,r.rotation.x=Math.PI/2;let o=new Lt(new Bn(.033,16,12),n);o.position.z=-.18,this.ghost.add(r,o),this.add(this.ghost),[`motor
\u03C4 = gear\xB7ctrl`,`position
\u03C4 = kp\xB7(ctrl \u2212 q) \u2212 kv\xB7qvel`,`velocity
\u03C4 = kv\xB7(ctrl \u2212 qvel)`].forEach((l,h)=>this.label(l,ln(-.25+h*.25,.02,.62),{height:.06})),this.sim.preStep=l=>{let h=l.d.time;l.d.ctrl[0]=.25,l.d.ctrl[1]=1.2*Math.sin(.9*h),l.d.ctrl[2]=3}}frame(e){super.frame(e),this.ghost.rotation.y=this.sim.d.ctrl[1]}live(){let e=this.sim.d;return{lines:["           ctrl      Kraft      qvel",...["motor   ","position","velocity"].map((t,n)=>`${t}  ${vt(e.ctrl[n],2)}    ${vt(e.actuator_force[n],3)}    ${vt(e.qvel[n],2)}`),"Kraft in Nm (d.actuator_force)"]}}},Uu=class extends wn{async setup(){await this.load(`<mujoco><option timestep="0.002"/><worldbody>${ki}
      <geom type="cylinder" fromto="0 .1 0 0 .1 .5" size=".014" rgba="${nt.d}" contype="0" conaffinity="0"/>
      <geom type="cylinder" fromto="0 .1 .48 0 0 .48" size=".01" rgba="${nt.d}" contype="0" conaffinity="0"/>
      <body pos="0 0 .48"><joint name="pendel" type="hinge" axis="0 1 0" damping=".002"/>
        <geom type="capsule" fromto="0 0 0 0 0 -.3" size=".01" rgba="${nt.w}"/>
        <body pos="0 0 -.3"><geom type="box" size=".03 .03 .02" rgba="${nt.b}"/><site name="imu" pos="0 0 0"/></body>
      </body></worldbody>
      <sensor><jointpos name="winkel" joint="pendel"/><accelerometer name="acc" site="imu"/><gyro name="gyro" site="imu"/></sensor></mujoco>`),this.kick(),this.next=16,this.hist=[],this.label(`site "imu"
accelerometer + gyro`,ln(.18,0,.3),{height:.06})}kick(){this.sim.reset(),this.sim.d.qpos[0]=1.1,this.sim.mj.mj_forward(this.sim.m,this.sim.d)}frame(e){super.frame(e),this.t>this.next&&(this.next=this.t+16,this.kick());let t=this.sim.d.sensordata;this.hist.push([t[1],t[2],t[3],t[5]]),this.hist.length>360&&this.hist.shift()}live(){let e=this.sim.d.sensordata;return{lines:[`winkel = ${vt(e[0],2)} rad   acc = (${vt(e[1],1)}, ${vt(e[2],1)}, ${vt(e[3],1)}) m/s\xB2   gyro_y = ${vt(e[5],2)} rad/s`],chart:{series:[{name:"acc x",col:"#D7262E",i:0},{name:"acc z",col:"#1F4FA3",i:2},{name:"gyro y",col:"#E0A800",i:3}],data:this.hist,range:[-20,30]}}}},Ou=class extends wn{async setup(){await this.load(`<mujoco><option timestep="0.002"/><worldbody>${ki}
      <body pos="0 -.05 .5"><freejoint/><geom type="sphere" size=".045" rgba="${nt.o}" solref="0.01 0.2"/></body>
      <body pos=".12 -.1 .7"><freejoint/><geom type="box" size=".035 .035 .035" rgba="${nt.b}"/></body></worldbody></mujoco>`);let e=["1 Kinematik","2 Massenmatrix M","3 Kollision","4 Kr\xE4fte & Bias","5 Constraint-Solver","6 qacc","7 Integration"];this.tiles=e.map((n,r)=>{let o=-.95+r*.31666666666666665,l=new Qt;l.position.set(Math.sin(o)*.48,.38+.02*Math.cos(r),.05+(1-Math.cos(o))*.2);let h=this.ctx.label(n,{height:.05,edge:"#141414"});l.add(h);let d=new Lt(new Bn(.018,16,12),new Ln({color:1315860}));d.position.y=-.06,l.add(d);let f=-1.15+r*(2.3/6);return l.position.set(Math.sin(f)*.62,.42+.13*(r%2),-Math.cos(f)*.42+.02),this.add(l,this.ctx.dio),{grp:l,sp:h,glow:d}});let t=this.tiles.map(n=>n.grp.position.clone().add(ln(0,-.06,0)));this.add(new Di(new kt().setFromPoints(t),new fi({color:1315860})),this.ctx.dio),this.cur=-1,this.next=7}frame(e){super.frame(e);let t=Math.floor(this.t/.8)%8;t!==this.cur&&(this.cur=t,this.tiles.forEach((n,r)=>{let o=r===t;n.glow.material.color.set(o?14100014:1315860),n.grp.scale.setScalar(o?1.25:1)})),this.t>this.next&&(this.next=this.t+7,this.sim.reset())}},ku=class extends wn{async setup(){let t=[];for(let r=0;r<24;r++){let o=r/23;t.push([-.32+.64*o,.12*Math.sin(o*Math.PI*1.6)])}let n="";this.yaw0=0;for(let r=0;r<24;r++){let o=t[Math.min(r+1,23)],l=t[Math.max(r-1,0)],h=Math.atan2(o[1]-l[1],o[0]-l[0]);r||(this.yaw0=h),n+=`<body pos="${t[r][0].toFixed(4)} ${t[r][1].toFixed(4)} .055" euler="0 0 ${h.toFixed(4)}"><freejoint/><geom type="box" size=".007 .028 .055" rgba="${Mr[Math.floor(r/4)%6]}" friction=".5"/></body>`}await this.load(`<mujoco><compiler angle="radian"/><option timestep="0.002"/><worldbody>${ki}${n}</worldbody></mujoco>`),this.next=1,this.pushed=!1}frame(e){super.frame(e),this.t>this.next&&(this.pushed?(this.sim.reset(),this.pushed=!1,this.next=this.t+1.2):(this.sim.d.qvel[0]=.6*Math.cos(this.yaw0),this.sim.d.qvel[1]=.6*Math.sin(this.yaw0),this.pushed=!0,this.next=this.t+8))}},Bu=class extends wn{async setup(){let e=new Lt(new Lo(.09,2),new ni({color:14100014,emissive:6949390,emissiveIntensity:.4,roughness:.35,flatShading:!0}));e.position.y=.4,this.core=this.add(e,this.ctx.dio),this.add(this.ctx.label("MuJoCo (C)",{height:.07}),this.ctx.dio).position.set(0,.56,0);let t=["Python-Bindings","MJX \xB7 JAX","MuJoCo Warp \xB7 GPU","Playground \xB7 RL","Menagerie \xB7 Modelle","mjlab","dm_control","Gymnasium","WASM / JS","LeRobot gym_hil","Isaac Lab (Newton)","Unity \xB7 C#"];this.orbit=new Qt,this.orbit.position.y=.4,this.add(this.orbit,this.ctx.dio),t.forEach((n,r)=>{let o=r/t.length*Math.PI*2,l=.5+.07*(r%2),h=.16*Math.sin(r*1.7),d=this.ctx.label(n,{height:.06,edge:["#D7262E","#1F4FA3","#F2B705"][r%3]});d.position.set(Math.cos(o)*l,h,Math.sin(o)*l),this.orbit.add(d);let f=new Di(new kt().setFromPoints([ln(0,0,0),d.position.clone().multiplyScalar(.9)]),new fi({color:1315860,transparent:!0,opacity:.35}));this.orbit.add(f)})}frame(e){this.t+=e,this.orbit.rotation.y+=e*.12,this.core.rotation.y-=e*.4,this.core.rotation.x+=e*.2}},Oc=["shoulder_pan","shoulder_lift","elbow_flex","wrist_flex"],Kp=["shoulder_pan","shoulder_lift","elbow_flex","wrist_flex","wrist_roll","gripper"],bi=1,sa=-.12,kc=class extends wn{constructor(e,t){super(e),this.idle=t}async setup(){let e=await this.ctx.so101Files();this.yaw=new Qt,this.yaw.rotation.y=Math.PI/2,this.yaw.position.set(0,0,.33),this.ctx.dio.add(this.yaw),this.extras.push(this.yaw),await this.load(e,"scene_vr.xml",{cacheKey:"so101",parent:this.yaw});let{mj:t,m:n,d:r}=this.sim;this.act=Kp.map(o=>this.sim.id("ACTUATOR",o)),this.jq=Kp.map(o=>n.jnt_qposadr[this.sim.id("JOINT",o)]),this.ik=new Uc(t,n,r,"gripperframe",Oc,Oc),this.box=this.sim.id("BODY","box"),this.tray=[.2,-.14],this.q=Oc.map(()=>0),this.roll=0,this.grip=bi,this.target=new H(.2,0,.2),this.mode=this.idle?"idle":"demo",this.seqT=0,this.success=0,this.marker=this.add(Qp(.012,2052003)),this.marker.visible=!1,this.idle||(this.label("SO-101 \xB7 Menagerie",ln(-.05,.12,.42),{height:.04}),this.label("Ablage",ln(.2,-.14,.07),{height:.03,edge:"#1F4FA3"}),this.label("W\xFCrfel",ln(.22,.1,.1),{height:.03})),this.sim.preStep=o=>{for(let l=0;l<4;l++)o.d.ctrl[this.act[l]]=this.q[l];o.d.ctrl[this.act[4]]=this.roll,o.d.ctrl[this.act[5]]=this.grip},this.buildDemo()}buildDemo(){let[n,r]=this.tray,o=.02;this.way=[{p:[.2,0,.2],g:bi,t:1.2},{p:[.22,.1,.12],g:bi,t:1.4},{p:[.22,.1,o],g:bi,t:1.1},{p:[.22,.1,o],g:sa,t:.9},{p:[.22,.1,.15],g:sa,t:1.1},{p:[n,r,.15],g:sa,t:1.4},{p:[n,r,o+.012],g:sa,t:1.1},{p:[n,r,o+.012],g:bi,t:.7},{p:[n,r,.15],g:bi,t:.9},{p:[.2,0,.2],g:bi,t:1.2},{p:[.2,0,.2],g:bi,t:1}],this.wayT=this.way.reduce((l,h)=>l+h.t,0)}get controls(){return this.idle?[]:[{id:"demo",label:"Demo",active:this.mode==="demo"},{id:"teleop",label:"Selbst steuern",active:this.mode==="teleop"},{id:"reset",label:"W\xFCrfel zur\xFCck"}]}onControl(e){e==="demo"&&(this.resetBox(),this.mode="demo",this.seqT=0),e==="teleop"&&(this.mode="teleop",this.grip=bi,this.target.set(.2,0,.18)),e==="reset"&&this.resetBox()}resetBox(){let{m:e,d:t,mj:n}=this.sim,r=e.body_jntadr[this.box],o=e.jnt_qposadr[r],l=e.jnt_dofadr[r];t.qpos.set(e.qpos0.subarray(o,o+7),o);for(let h=0;h<6;h++)t.qvel[l+h]=0;n.mj_forward(e,t)}boxPos(){let e=this.sim.d,t=3*this.box;return[e.xpos[t],e.xpos[t+1],e.xpos[t+2]]}frame(e){if(this.t+=e,this.mode==="demo"){this.seqT+=e,this.seqT>this.wayT&&(this.seqT=0,this.resetBox());let t=0,n=this.way[this.way.length-1];for(let r of this.way){if(this.seqT<=t+r.t){let o=Math.min(1,(this.seqT-t)/(r.t*.75)),l=o*o*(3-2*o);this.target.set(...n.p.map((h,d)=>h+(r.p[d]-h)*l)),this.grip=n.g+(r.g-n.g)*l;break}t+=r.t,n=r}this.solve(),this.roll=0}else if(this.mode==="teleop"){let t=this.ctx.teleopTarget?.(this);if(t){let n=this.sim.root.worldToLocal(t.pos.clone());n.z=Math.max(.012,n.z),this.target.copy(n),this.grip=bi+(sa-bi)*t.trigger,this.roll=t.roll}this.solve(),this.marker.visible=!!t,this.marker.position.copy(this.target)}else if(this.mode==="idle"){let t=this.t;this.q=[.6*Math.sin(.3*t),-.4+.3*Math.sin(.4*t),.6+.4*Math.sin(.5*t),.7+.3*Math.sin(.6*t)],this.roll=.8*Math.sin(.25*t),this.grip=.5+.5*Math.sin(.8*t)}if(this.sim.step(e),this.mode!=="idle"){let t=this.boxPos(),n=Math.hypot(t[0]-this.tray[0],t[1]-this.tray[1])<.045&&t[2]<.06;n&&!this.wasOk&&this.success++,this.wasOk=n}}solve(){let e=this.sim.d,t=Oc.map((n,r)=>e.qpos[this.jq[r]]);this.q=this.ik.solve(this.q.some(n=>n)?this.q:t,[this.target.x,this.target.y,this.target.z],0,1,[0,0,-1],.35,4)}live(){let e=this.sim.d,t=o=>(o*180/Math.PI).toFixed(0).padStart(5),n=this.boxPos(),r=e.site_xpos.subarray(3*this.ik.sid,3*this.ik.sid+3);return{lines:[`pan ${t(e.qpos[this.jq[0]])}\xB0  lift ${t(e.qpos[this.jq[1]])}\xB0  elbow ${t(e.qpos[this.jq[2]])}\xB0`,`wrist ${t(e.qpos[this.jq[3]])}\xB0  roll ${t(e.qpos[this.jq[4]])}\xB0  gripper ${t(e.qpos[this.jq[5]])}\xB0`,`Greifer (${[0,1,2].map(o=>vt(r[o],2)).join(",")})  W\xFCrfel (${n.map(o=>vt(o,2)).join(",")})`,this.idle?"Modus: Leerlauf":this.mode==="teleop"?`Selbst steuern \xB7 Grip + Trigger \xB7 Treffer: ${this.success}`:`Demo (IK) \xB7 abgelegt: ${this.success}\xD7`]}}},zu=class extends wn{async setup(){let e="",t=0,n=.028;for(let o=0;o<4;o++)for(let l=0;l<4-o;l++)e+=`<body name="p${t++}" pos="${.12+(l-(3-o)/2)*2.05*n} .12 ${n+o*2*n+.001}"><freejoint/><geom type="box" size="${n} ${n} ${n}" rgba="${Mr[o]}"/></body>`;[['sphere" size=".04',-.2,-.1],['sphere" size=".03',-.1,-.18],['capsule" size=".02 .05',-.25,.12],['cylinder" size=".04 .03',0,-.05],['ellipsoid" size=".06 .035 .03',.2,-.18],['box" size=".08 .02 .02',-.05,.22],['sphere" size=".05',.28,.05]].forEach(([o,l,h],d)=>{e+=`<body name="m${d}" pos="${l} ${h} .08"><freejoint/><geom type="${o}" rgba="${Mr[(d+2)%6]}"/></body>`}),await this.load(`<mujoco><option timestep="0.002"/><worldbody>
      <geom name="tisch" type="cylinder" pos="0 0 -.02" size=".62 .02" rgba="1 1 1 0"/>
      <geom type="plane" pos="0 0 -.72" size="5 5 .1" rgba="0 0 0 0"/>${e}</worldbody></mujoco>`),this.dots=this.add(em(160)),this.showContacts=!1,this.grav=0,this.sim.grabbable=!0}get controls(){return[{id:"g0",label:"Erde",active:this.grav===0},{id:"g1",label:"Mond",active:this.grav===1},{id:"g2",label:"Schwerelos",active:this.grav===2},{id:"slow",label:"Zeitlupe",active:this.sim.speed<1},{id:"con",label:"Kontakte",active:this.showContacts},{id:"reset",label:"Reset"}]}onControl(e){let t=this.sim.m.opt.gravity;if(e[0]==="g"&&(this.grav=+e[1],t[2]=[-9.81,-1.62,0][this.grav],this.grav===2)){let n=this.sim.d;for(let r=0;r<this.sim.m.nv;r++)n.qvel[r]+=(Math.random()-.5)*.05}e==="slow"&&(this.sim.speed=this.sim.speed<1?1:.25),e==="con"&&(this.showContacts=!this.showContacts),e==="reset"&&this.sim.reset()}frame(e){super.frame(e),this.showContacts?tm(this.sim,this.dots):this.dots.count=0}live(){let e=this.sim.d;return{lines:[`gravity = (0, 0, ${this.sim.m.opt.gravity[2].toFixed(2)}) m/s\xB2`,`Zeitfaktor ${this.sim.speed}\xD7    d.ncon = ${e.ncon}`,`gegriffen: ${this.sim.grabs.size?[...this.sim.grabs.values()].map(t=>this.ctx.mj.mj_id2name(this.sim.m,this.ctx.mj.mjtObj.mjOBJ_BODY.value,t.body)).join(", "):"\u2013"}`,"Grip in der N\xE4he oder Strahl + Trigger"]}}dispose(){this.sim.m.opt.gravity[2]=-9.81,super.dispose()}},nm={falling:i=>new Au(i),chain:i=>new Ru(i),hallo:i=>new Cu(i),arm:i=>new Pu(i),joints:i=>new Iu(i),double:i=>new Du(i),bin:i=>new Lu(i),contact:i=>new Fu(i),actuators:i=>new Nu(i),sensors:i=>new Uu(i),pipeline:i=>new Ou(i),domino:i=>new ku(i),eco:i=>new Bu(i),so101:i=>new kc(i,!1),so101idle:i=>new kc(i,!0),sandbox:i=>new zu(i)};var Gu=["world","follow","body"],Mw={world:"Raum",follow:"Mitlaufen",body:"K\xF6rper"},im=1.5,rm={get(){try{return JSON.parse(localStorage.getItem("mjxr.layout")||"{}")}catch{return{}}},set(i){try{localStorage.setItem("mjxr.layout",JSON.stringify(i))}catch{}}},_A=new H,sm=new hn,oa=new Xn(0,0,0,"YXZ"),wr=class{constructor(e,t,n){this.id=e,this.opt=n,this.root=new Qt,this.root.name="win:"+e,this.root.add(t),this.content=t,this.mode=n.mode||"world",this.rel=null,this.anchor=null,this.anchorUuid=null,this.following=!1,this.bar=new yi(640,96,n.barWidth||.32,"bar:"+e),this.bar.mesh.userData.win=this,this.bar.mesh.renderOrder=3,this.bar.mesh.position.copy(n.barPos||new H(0,-(n.height||1)/2-.05,.005)),this.root.add(this.bar.mesh),this.bar.setDraw((r,o)=>this.drawBar(r,o)),this.active=!1}drawBar(e,t){let n=t.hover==="grab"||this.active,r=t.hover==="mode";e.clearRect(0,0,t.w,t.h),e.fillStyle=n?"#1F4FA3":"rgba(20,20,20,0.55)",xi(e,150,30,300,36,18),e.fill(),t.hot.push({id:"grab",x:120,y:0,w:360,h:96}),e.fillStyle=r?"#1F4FA3":{world:"#F6F3EC",follow:"#F2B705",body:"#D7262E"}[this.mode],xi(e,490,20,140,56,28),e.fill(),e.strokeStyle="#141414",e.lineWidth=3,e.stroke(),e.fillStyle=r||this.mode==="body"?"#ffffff":"#141414",e.font=`650 26px ${Xt}`,e.textAlign="center",e.textBaseline="middle",e.fillText(Mw[this.mode],560,49),e.textAlign="left",e.textBaseline="alphabetic",t.hot.push({id:"mode",x:490,y:10,w:150,h:76})}barWorld(e){return this.bar.mesh.getWorldPosition(e)}},Bc=class{constructor(e){this.scene=e,this.wins=[],this.head={pos:new H(0,im,0),yaw:0},this.saved=rm.get(),this.session=null,this.refSpace=null,this.pendingAnchors=[],this.laidOut=!1}add(e){return this.wins.push(e),this.scene.add(e.root),e}get bars(){return this.wins.filter(e=>e.root.visible).map(e=>e.bar.mesh)}updateHead(e){e.getWorldPosition(this.head.pos),e.getWorldQuaternion(sm),oa.setFromQuaternion(sm),this.head.yaw=oa.y,this.head.pitch=oa.x}yawQuat(e){return new hn().setFromAxisAngle(new H(0,1,0),e)}fromRel(e,t={}){let n=this.yawQuat(this.head.yaw);return t.pos=new H(e.pos[0],e.pos[1],e.pos[2]).applyQuaternion(n).add(this.head.pos),t.quat=n.clone().multiply(new hn().setFromAxisAngle(new H(0,1,0),e.yaw||0)),t}toRel(e){let t=this.yawQuat(-this.head.yaw),n=e.root.position.clone().sub(this.head.pos).applyQuaternion(t);oa.setFromQuaternion(e.root.quaternion);let r=oa.y-this.head.yaw;return{pos:[n.x,n.y,n.z],yaw:r}}faceHead(e){let t=this.head.pos.clone().sub(e.root.position);t.y=0,!(t.lengthSq()<1e-6)&&e.root.quaternion.copy(this.yawQuat(Math.atan2(t.x,t.z)))}defaultLayout(e){for(let t of this.wins){if(e&&!e.includes(t.id))continue;this.clearAnchor(t);let n=t.opt.def,r={pos:[n[0],n[1]-im,n[2]],yaw:0},o=this.fromRel(r);t.opt.floor&&(o.pos.y=n[1]),t.root.position.copy(o.pos),t.root.scale.setScalar(1),t.mode=t.opt.mode||"world",t.opt.floor?t.root.quaternion.copy(this.yawQuat(this.head.yaw)):this.faceHead(t),t.rel=this.toRel(t),this.dropAnchor(t),t.bar.redraw()}this.laidOut=!0,this.save()}restore(){let e=!1;for(let t of this.wins){let n=this.saved[t.id];if(n){if(e=!0,t.mode=n.mode||t.mode,t.root.scale.setScalar(n.scale||1),n.rel){let r=this.fromRel(n.rel);t.root.position.copy(r.pos),t.root.quaternion.copy(r.quat),t.rel=n.rel}t.opt.floor&&n.rel&&(t.root.position.y=n.absY??t.root.position.y),t.anchorUuid=n.anchor||null,t.bar.redraw()}}if(!e)this.defaultLayout();else{this.laidOut=!0;let t=this.wins.filter(n=>!this.saved[n.id]).map(n=>n.id);t.length&&this.defaultLayout(t)}}bringHere(){for(let e of this.wins){let t=e.rel||this.saved[e.id]?.rel;if(!t)continue;this.clearAnchor(e);let n=this.fromRel(t),r=e.root.position.y;e.root.position.copy(n.pos),e.root.quaternion.copy(n.quat),e.opt.floor&&(e.root.position.y=r),this.dropAnchor(e)}this.save()}save(){let e={};for(let t of this.wins)e[t.id]={mode:t.mode,rel:t.rel||this.toRel(t),scale:t.root.scale.x,anchor:t.anchorUuid,absY:t.root.position.y};this.saved=e,rm.set(e)}cycleMode(e){e.mode=Gu[(Gu.indexOf(e.mode)+1)%Gu.length],e.rel=this.toRel(e),e.following=!1,e.mode==="world"?this.dropAnchor(e):this.clearAnchor(e),e.bar.redraw(),this.save()}beginDrag(e){e.active=!0,e.bar.redraw(),this.clearAnchor(e)}dragTo(e,t){e.root.position.copy(t),this.faceHead(e);let n=e.bar.mesh.position.clone().multiplyScalar(e.root.scale.x).applyQuaternion(e.root.quaternion);e.root.position.sub(n),e.opt.floor&&(e.root.position.y=Math.max(0,e.root.position.y))}endDrag(e){e.active=!1,e.rel=this.toRel(e),e.bar.redraw(),e.mode==="world"&&this.dropAnchor(e),this.save()}scaleBy(e,t){let n=Qo.clamp(e.root.scale.x*t,.3,3);e.root.scale.setScalar(n)}update(e,t){if(this.laidOut)for(let n of this.wins){if(n.active)continue;if(n.mode==="world"){this.applyAnchor(n,t);continue}if(!n.rel)continue;let r=this.fromRel(n.rel);if(n.opt.floor&&(r.pos.y=n.root.position.y),n.mode==="body"){let o=1-Math.exp(-14*e);n.root.position.lerp(r.pos,o),n.root.quaternion.slerp(r.quat,o)}else{let o=n.root.position.clone().sub(this.head.pos),l=r.pos.clone().sub(this.head.pos);o.y=0,l.y=0;let h=o.lengthSq()>1e-6&&l.lengthSq()>1e-6?o.angleTo(l):0,d=n.root.position.distanceTo(r.pos);if(!n.following&&(h>.6||d>.45)&&(n.following=!0),n.following){let f=1-Math.exp(-3.5*e);n.root.position.lerp(r.pos,f),n.root.quaternion.slerp(r.quat,f),d<.03&&(n.following=!1)}}}}setSession(e,t){this.session=e,this.refSpace=t,this.anchorsOk=!!(e&&typeof e.restorePersistentAnchor=="function")}async restoreAnchors(){if(this.anchorsOk){for(let e of this.wins)if(!(e.mode!=="world"||!e.anchorUuid))try{e.anchor=await this.session.restorePersistentAnchor(e.anchorUuid)}catch{e.anchorUuid=null}}}dropAnchor(e){e.mode==="world"&&this.pendingAnchors.push(e)}clearAnchor(e){let t=e.anchorUuid;e.anchor?.delete?.(),e.anchor=null,e.anchorUuid=null,t&&this.anchorsOk&&this.session.deletePersistentAnchor?.(t).catch(()=>{})}async createPending(e){if(!e||!this.pendingAnchors.length||typeof e.createAnchor!="function"){this.pendingAnchors.length=0;return}let t=this.pendingAnchors.splice(0);for(let n of t)try{let r=n.root.position,o=n.root.quaternion,l=await e.createAnchor(new XRRigidTransform({x:r.x,y:r.y,z:r.z},{x:o.x,y:o.y,z:o.z,w:o.w}),this.refSpace);n.anchor=l,this.anchorsOk&&l.requestPersistentHandle&&(n.anchorUuid=await l.requestPersistentHandle(),this.save())}catch{}}applyAnchor(e,t){if(!e.anchor||!t)return;let n=t.getPose(e.anchor.anchorSpace,this.refSpace);if(!n)return;let r=n.transform;e.root.position.set(r.position.x,r.position.y,r.position.z),e.root.quaternion.set(r.orientation.x,r.orientation.y,r.orientation.z,r.orientation.w)}};var ri=i=>document.getElementById(i),aa={get(i,e){try{let t=localStorage.getItem("mjxr."+i);return t===null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("mjxr."+i,JSON.stringify(e))}catch{}}},zc=i=>{let e=ri("status");e&&(e.textContent=i)},Et=new Cc({antialias:!0,alpha:!0});Et.setPixelRatio(Math.min(devicePixelRatio,2));Et.setSize(innerWidth,innerHeight);Et.outputColorSpace=Jt;Et.toneMapping=$o;Et.toneMappingExposure=1.05;Et.shadowMap.enabled=!0;Et.shadowMap.type=Hr;Et.xr.enabled=!0;Et.xr.setReferenceSpaceType("local-floor");document.body.appendChild(Et.domElement);var Kn=new xo,fm=new rt(15328732);Kn.background=fm;Kn.fog=new Rs(15328732,10,32);var si=new Pn(70,innerWidth/innerHeight,.02,80);si.position.set(0,1.6,.9);var tr=new Lc(si,Et.domElement);tr.target.set(0,1.15,-1);tr.enableDamping=!0;tr.update();Kn.add(new Oo(16777215,12169894,1.35));var Rr=new zo(16774376,2);Rr.castShadow=!0;Rr.shadow.mapSize.set(1024,1024);Object.assign(Rr.shadow.camera,{left:-.9,right:.9,top:.9,bottom:-.9,near:.5,far:6});Rr.shadow.bias=-4e-4;Rr.shadow.normalBias=.01;var er=new Qt;Kn.add(er);{let i=document.createElement("canvas");i.width=8,i.height=512;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#d7dbe2"),t.addColorStop(.42,"#eceae4"),t.addColorStop(.5,"#f4f1ea"),t.addColorStop(.52,"#e3ded4"),t.addColorStop(1,"#cfc9be"),e.fillStyle=t,e.fillRect(0,0,8,512);let n=new pi(i);n.colorSpace=Jt,er.add(new Lt(new Bn(40,48,24),new Ln({map:n,side:Mn,fog:!1,depthWrite:!1})));let r=document.createElement("canvas");r.width=r.height=1024;let o=r.getContext("2d"),l=o.createRadialGradient(512,512,20,512,512,512);l.addColorStop(0,"#f3f0e8"),l.addColorStop(.55,"#e6e1d7"),l.addColorStop(1,"rgba(226,221,211,0)"),o.fillStyle=l,o.fillRect(0,0,1024,1024),o.strokeStyle="rgba(20,20,20,0.08)",o.lineWidth=2;for(let _=64;_<512;_+=64)o.beginPath(),o.arc(512,512,_,0,Math.PI*2),o.stroke();let h=new pi(r);h.colorSpace=Jt;let d=new Lt(new zr(12,96),new ni({map:h,roughness:1,transparent:!0}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,er.add(d);let f=[];for(let _=0;_<260;_++){let g=Math.random()*Math.PI*2,x=18+Math.random()*14,w=6+Math.random()*14;f.push(Math.cos(g)*x,w,Math.sin(g)*x)}let m=new kt;m.setAttribute("position",new _t(f,3)),er.add(new Ro(m,new Ps({color:10130570,size:.05,transparent:!0,opacity:0,fog:!1})))}var bt=new Bc(Kn),Hs=.72,ca=new Qt,la=new Lt(new dr(.62,.68,Hs,72),new ni({color:16052714,roughness:.7,metalness:0,transparent:!0,opacity:1}));la.position.set(0,Hs/2-.002,0);la.receiveShadow=!0;ca.add(la);var Ju=new Lt(new Fo(.62,.007,8,96),new Ln({color:1315860}));Ju.rotation.x=Math.PI/2;Ju.position.set(0,Hs,0);ca.add(Ju);var Hc=new Qt;Hc.position.set(0,Hs,0);ca.add(Hc);Rr.position.set(.9,Hs+2.2,1);Rr.target=Hc;ca.add(Rr);var Ht={text:new yi(1024,1320,1,"text"),code:new yi(1024,900,.9,"code"),live:new yi(1024,400,.9,"live"),dock:new yi(1100,170,.66,"dock")},Hu=i=>i.mesh.geometry.parameters.height,pm=new Qt;pm.add(Ht.dock.mesh);Ht.dock.mesh.rotation.x=-.55;var mm={dio:bt.add(new wr("dio",ca,{def:[0,0,-.95],floor:!0,barPos:new H(0,Hs+.05,.69),barWidth:.34})),text:bt.add(new wr("text",Ht.text.mesh,{def:[-1.04,1.4,-1],height:Hu(Ht.text)})),code:bt.add(new wr("code",Ht.code.mesh,{def:[1.04,1.55,-1],height:Hu(Ht.code)})),live:bt.add(new wr("live",Ht.live.mesh,{def:[1.04,.86,-1],height:Hu(Ht.live),barWidth:.26})),dock:bt.add(new wr("dock",pm,{def:[0,.93,-.5],mode:"body",height:.2,barWidth:.22,barPos:new H(0,-.11,.06)}))},ww=Object.values(Ht).map(i=>i.mesh),om=()=>[...Object.values(Ht),...bt.wins.map(i=>i.bar)],gm=null,bn=-1,jt=null,am=0,Ar=!1,Bs=!1,mn={i:0,pick:-1,score:0},Vu=new Map,Wu=null,Yt=new Audio;Yt.preload="auto";var Kr=aa.get("autoplay",!0);Yt.addEventListener("ended",()=>{Ht.text.redraw(),Ht.dock.redraw()});Yt.addEventListener("play",()=>{Ht.text.redraw(),Ht.dock.redraw()});Yt.addEventListener("pause",()=>{Ht.text.redraw(),Ht.dock.redraw()});var Ew={get mj(){return gm},dio:Hc,scene:Kn,get chapter(){return Yn[bn]},label:(i,e)=>jp(i,e),async cachedModel(i,e){return Vu.has(i)||Vu.set(i,e()),Vu.get(i)},so101Files(){return Wu||(Wu=(async()=>{let i=await(await fetch("models/so101/manifest.json")).json(),e={},t=0;return await Promise.all(i.files.map(async n=>{e[n]=new Uint8Array(await(await fetch("models/so101/"+n)).arrayBuffer()),t++,Zu(["SO-101 wird geladen \u2026 "+t+"/"+i.files.length])})),e})()),Wu},teleopTarget:()=>Uw()};async function Tr(i,e={}){i=(i+Yn.length)%Yn.length;let t=++am;Ar=!1,bn=i,aa.set("chapter",i);let n=Yn[i];n.quiz&&(mn={i:0,pick:-1,score:0}),Yt.pause(),Yt.src=`audio/k${String(i+1).padStart(2,"0")}.mp3`,Yt.currentTime=0,Kr&&!e.silent&&Yt.play().catch(()=>{}),xm(),jt&&(jt.dispose(),jt=null),Yu(),Bs=!0,Zu(["Szene wird geladen \u2026"]);let r=nm[n.scene](Ew);try{await r.setup()}catch(o){console.error(o),Zu(["Fehler beim Laden:",String(o.message||o)]),Bs=!1;return}if(t!==am){r.dispose();return}jt=r,Bs=!1,Yu()}function Yu(){Er(),_m(),Tw(),Ht.live.redraw()}function Tw(){Ht.dock.setDraw((i,e)=>{e.card(i,60);let t=!Yt.paused&&!Yt.ended,n=Yn[bn];i.fillStyle=ct.mute,i.font=`600 22px ${Xt}`,i.fillText(n?`${bn+1}/${Yn.length} \xB7 ${n.title}`:"",40,44);let r=66,o=78;e.button(i,"prev","",36,r,90,o,{icon:"prev"}),e.button(i,"play",t?"Pause":"Erkl\xE4rung",136,r,230,o,{icon:t?"pause":"play",active:t,size:26}),e.button(i,"next","",376,r,90,o,{icon:"next"}),e.button(i,"menu","Kapitel",486,r,190,o,{icon:"menu",size:26}),e.button(i,"here","Hierher",686,r,190,o,{icon:"center",size:26}),e.button(i,"layout","Standard",886,r,180,o,{icon:"replay",size:26})})}function lm(i,e,t){let n=!Yt.paused&&!Yt.ended,r=Yt.duration||0,o=Yt.currentTime||0;i.fillStyle="rgba(20,20,20,0.12)",xi(i,48,t,928,10,5),i.fill(),r&&(i.fillStyle=ct.accent,xi(i,48,t,Math.max(10,928*o/r),10,5),i.fill()),i.fillStyle=ct.mute,i.font=`500 24px ${Xt}`;let l=d=>`${Math.floor(d/60)}:${String(Math.floor(d%60)).padStart(2,"0")}`;i.fillText(r?`${l(o)} / ${l(r)}`:"Erkl\xE4rung",48,t+44),i.textAlign="right",i.fillText(Kr?"Auto-Erkl\xE4rung an":"Auto-Erkl\xE4rung aus",976,t+44),i.textAlign="left",e.hot.push({id:"autoplay",x:700,y:t+20,w:280,h:36});let h=t+70;e.button(i,"prev","Zur\xFCck",48,h,220,84,{icon:"prev"}),e.button(i,"play",n?"Pause":"Erkl\xE4rung",284,h,456,84,{icon:n?"pause":"play",active:n}),e.button(i,"next","Weiter",756,h,220,84,{icon:"next"}),e.button(i,"menu","Kapitel",48,h+100,300,72,{icon:"menu",size:28}),e.button(i,"replay","Neu starten",364,h+100,300,72,{icon:"replay",size:28}),e.button(i,"center","Hierher holen",680,h+100,296,72,{icon:"center",size:28})}function Er(){let i=Yn[bn];i&&Ht.text.setDraw((e,t)=>{if(t.card(e),Ar){e.fillStyle=ct.ink,e.font=`750 52px ${Xt}`,e.fillText("Kapitel",48,92),Yn.forEach((r,o)=>{let l=o%2,h=Math.floor(o/2);t.button(e,"go",`${o+1}. ${r.title}`,40+l*476,130+h*104,464,90,{size:25,bold:!1,active:o===bn,data:o})}),t.button(e,"menu","Schlie\xDFen",40,1210,944,80,{size:30});return}e.fillStyle=ct.accent,e.font=`650 28px ${Xt}`,e.fillText(i.sub,48,78);for(let r=0;r<Yn.length;r++){let o=[ct.red,ct.yellow,ct.blue][r%3];e.fillStyle=r===bn?o:r<bn?"rgba(20,20,20,0.55)":"rgba(20,20,20,0.14)",e.beginPath(),r%3===0?e.arc(48+r*28+6,106,r===bn?9:7,0,Math.PI*2):r%3===1?e.rect(48+r*28-1,99,14,14):(e.moveTo(48+r*28-1,113),e.lineTo(48+r*28+6,99),e.lineTo(48+r*28+13,113)),e.fill()}e.fillStyle=ct.ink,e.font=`760 56px ${Xt}`;let n=Yr(e,i.title,48,184,928,62)+10;if(i.quiz){Aw(e,t,n),lm(e,t,1080);return}for(let r of i.body){let o=/^(•|\d+ |\s)/.test(r);if(/^\s{3,}/.test(r)){e.fillStyle=ct.blue,e.font=`600 34px ${Fc}`,n=Yr(e,r.trim(),80,n+8,900,44)+10;continue}e.fillStyle=o?ct.ink:"#3d3a35",e.font=`${o?520:450} ${o?31:32}px ${Xt}`,n=Yr(e,r,48,n+(o?0:14),928,o?41:43)+(o?4:10)}lm(e,t,1080)})}function Aw(i,e,t){if(mn.i>=jr.length){i.fillStyle=ct.ink,i.font=`700 46px ${Xt}`,i.fillText(`${mn.score} von ${jr.length} richtig`,48,t+70),i.font=`450 32px ${Xt}`,i.fillStyle="#3d3a35",Yr(i,mn.score>=5?"Stark! Die Grundlagen sitzen. Weiter zu den n\xE4chsten Schritten.":"Gute Basis. Spring \xFCber \u201EKapitel\u201C zur\xFCck zu den Themen, die noch wackeln.",48,t+130,928,42),e.button(i,"qrestart","Quiz wiederholen",48,t+260,420,80,{});return}let n=jr[mn.i];if(i.fillStyle=ct.mute,i.font=`600 28px ${Xt}`,i.fillText(`Frage ${mn.i+1} / ${jr.length}   \xB7   Punkte: ${mn.score}`,48,t+20),i.fillStyle=ct.ink,i.font=`600 36px ${Xt}`,t=Yr(i,n.q,48,t+80,928,46)+20,n.a.forEach((r,o)=>{let l;mn.pick>=0&&(l=o===n.ok?"rgba(31,79,163,0.25)":o===mn.pick?"rgba(215,38,46,0.25)":ct.btn),e.button(i,"qa",r,48,t+o*104,928,88,{size:30,bold:!1,fill:l,data:o})}),t+=332,mn.pick>=0){let r=mn.pick===n.ok;i.fillStyle=r?ct.good:ct.bad,i.font=`700 34px ${Xt}`,i.fillText(r?"Richtig.":"Nicht ganz.",48,t+30),i.fillStyle="#3d3a35",i.font=`450 30px ${Xt}`;let o=Yr(i,n.why,48,t+76,928,40);e.button(i,"qnext",mn.i<jr.length-1?"N\xE4chste Frage":"Auswertung",576,Math.min(o+10,960),400,80,{})}}function _m(){let i=Yn[bn];i&&Ht.code.setDraw((e,t)=>{t.card(e);let n=jt?.controls||[];if(i.code){e.fillStyle=ct.accent2,e.font=`650 30px ${Xt}`,e.fillText(i.code.title,44,66),e.font=`500 24px ${Fc}`;let r=i.code.text.split(`
`),o=n.length?700:830,l=Math.min(33,(o-100)/r.length);r.forEach((h,d)=>{let f=/^\s*(#|\/\/|<!--)/.test(h);e.fillStyle=f?"#8a857c":/^\s*</.test(h)?ct.blue:ct.ink,e.fillText(h,44,120+d*l)})}else e.fillStyle=ct.mute,e.font=`500 30px ${Xt}`,e.fillText("W\xE4hle eine Antwort auf der linken Tafel.",44,80);if(n.length){let r=n.length>3?3:n.length,o=(936-(r-1)*14)/r;n.forEach((l,h)=>t.button(e,"ctl",l.label,44+h%r*(o+14),(n.length>3?700:780)+Math.floor(h/r)*92,o,78,{size:27,active:l.active,data:l.id}))}})}var Ku=null;function Zu(i){Ku=i,Ht.live.redraw()}function Rw(){Ht.live.setDraw((i,e)=>{e.card(i,22),i.fillStyle=ct.red,i.beginPath(),i.arc(46,42,9,0,Math.PI*2),i.fill(),i.fillStyle=ct.ink,i.font=`700 24px ${Xt}`,i.fillText(Bs?"L\xC4DT":"LIVE aus mjData",64,50);let t=null;if(!Bs&&jt){try{t=jt.live()}catch{t={lines:["\u2013"]}}Ku=null}let n=Ku||t?.lines||(jt?[Yn[bn].title,"Diese Szene hat keine Live-Werte."]:["\u2026"]);i.font=`500 25px ${Fc}`,i.fillStyle=ct.ink,n.forEach((r,o)=>i.fillText(r,36,96+o*36)),t?.chart&&Cw(i,t.chart,36,150,952,220),t?.bars&&t.bars.forEach((r,o)=>{let l=260+o*48;i.fillStyle=ct.mute,i.font=`500 24px ${Xt}`,i.fillText(r.label,36,l+24),i.fillStyle="rgba(20,20,20,0.1)",xi(i,150,l,820,30,8),i.fill(),i.fillStyle=r.col,xi(i,150,l,Math.max(4,820*Math.max(0,r.v)/t.barMax),30,8),i.fill()})})}function Cw(i,e,t,n,r,o){i.strokeStyle="rgba(20,20,20,0.35)",i.lineWidth=2,i.strokeRect(t,n,r,o);let[l,h]=e.range,d=f=>n+o-(Math.min(h,Math.max(l,f))-l)/(h-l)*o;i.strokeStyle="rgba(20,20,20,0.2)",i.beginPath(),i.moveTo(t,d(0)),i.lineTo(t+r,d(0)),i.stroke();for(let f of e.series)i.strokeStyle=f.col,i.lineWidth=3,i.beginPath(),e.data.forEach((m,_)=>{let g=t+_/359*r,x=d(m[f.i]);_?i.lineTo(g,x):i.moveTo(g,x)}),i.stroke();i.font=`600 22px ${Xt}`,e.series.forEach((f,m)=>{i.fillStyle=f.col,i.fillText(f.name,t+14+m*130,n+28)})}function Pw(i){let e=i.id;e==="prev"?Tr(bn-1):e==="next"?Tr(bn+1):e==="play"?Qu():e==="replay"?(Yt.currentTime=0,Yt.play().catch(()=>{})):e==="menu"?(Ar=!Ar,Er()):e==="go"?Tr(i.data):e==="center"||e==="here"?(bt.updateHead(Et.xr.isPresenting?Et.xr.getCamera():si),bt.bringHere()):e==="layout"?Iw():e==="autoplay"?(Kr=!Kr,aa.set("autoplay",Kr),Er()):e==="ctl"?(jt?.onControl?.(i.data),_m()):e==="qa"&&mn.pick<0?(mn.pick=i.data,i.data===jr[mn.i].ok&&mn.score++,Er()):e==="qnext"?(mn.i++,mn.pick=-1,Er()):e==="qrestart"&&(mn={i:0,pick:-1,score:0},Er())}function Qu(){Yt.paused||Yt.ended?Yt.play().catch(()=>{}):Yt.pause()}function Iw(){if(bt.updateHead(Et.xr.isPresenting?Et.xr.getCamera():si),bt.defaultLayout(),Et.xr.isPresenting){let i=bt.head.pos;er.position.set(i.x,0,i.z)}}var zs=new Go,Vs=[],cm=new xt;function Dw(){let i=new kt().setFromPoints([new H(0,0,0),new H(0,0,-1)]),e=new Di(i,new fi({color:2052003,transparent:!0,opacity:.9}));return e.scale.z=3,e}var vm=()=>{let i=new Lt(new Bn(.008,12,8),new Ln({color:14100014,depthTest:!1}));return i.renderOrder=20,i.visible=!1,Kn.add(i),i};for(let i=0;i<2;i++){let e=Et.xr.getController(i),t=Et.xr.getControllerGrip(i);Kn.add(e,t);let n={kind:"xr",ctrl:e,grip:t,ray:Dw(),dot:vm(),source:null,hover:null,grab:null,squeeze:!1,select:!1,axes:[0,0],btn:[]};e.add(n.ray);let r=new Lt(new Do(.018,.08,16),new ni({color:1315860,roughness:.4}));r.rotation.x=-Math.PI/2,r.position.z=.02,t.add(r),n.model=r,e.addEventListener("connected",o=>{n.source=o.data,n.model.visible=!o.data.hand}),e.addEventListener("disconnected",()=>{n.source=null,ed(n)}),e.addEventListener("selectstart",()=>{n.select=!0,Gc(n,!0)}),e.addEventListener("selectend",()=>{n.select=!1,Gc(n,!1)}),e.addEventListener("squeezestart",()=>{n.squeeze=!0,hm(n,!0)}),e.addEventListener("squeezeend",()=>{n.squeeze=!1,hm(n,!1)}),Vs.push(n)}var Nn={kind:"mouse",ndc:new qe,hover:null,grab:null,select:!1,dot:vm()};Vs.push(Nn);Et.domElement.addEventListener("pointermove",i=>{Nn.ndc.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1)});Et.domElement.addEventListener("pointerdown",i=>{i.button!==0||Et.xr.isPresenting||(Nn.ndc.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),ym(Nn),Nn.select=!0,Gc(Nn,!0),(Nn.hover||Nn.grab||Nn.drag)&&(tr.enabled=!1))});Et.domElement.addEventListener("wheel",i=>{Nn.drag&&(Nn.drag.dist=Math.max(.25,Math.min(6,Nn.drag.dist+i.deltaY*.002)),i.preventDefault())},{passive:!1});addEventListener("pointerup",()=>{Nn.select&&(Nn.select=!1,Gc(Nn,!1),tr.enabled=!0)});function Lw(i,e,t){return i.kind==="mouse"?(zs.setFromCamera(i.ndc,si),e.copy(zs.ray.origin),t.copy(zs.ray.direction),!0):i.source?(cm.identity().extractRotation(i.ctrl.matrixWorld),e.setFromMatrixPosition(i.ctrl.matrixWorld),t.set(0,0,-1).applyMatrix4(cm),!0):!1}var $u=new H,qu=new H;function ym(i){if(i.hover=null,i.hit=null,!Lw(i,$u,qu)){i.dot&&(i.dot.visible=!1);return}i.origin=$u.clone(),i.dir=qu.clone(),zs.set($u,qu),zs.far=8;let e=[...ww,...bt.bars],t=jt?.sim;t?.grabbable&&e.push(...t.meshes);let n=zs.intersectObjects(e,!1),r=3;if(n.length){let o=n[0];r=o.distance,i.hit=o;let l=o.object.userData.panel;if(l){let h=l.hit(o.uv);i.hover=h?{panel:l,hot:h}:{panel:l,hot:null}}}i.grab?.ray&&(r=i.grab.dist),i.drag&&!i.drag.direct&&(r=i.drag.dist),i.ray&&(i.ray.scale.z=r),i.dot&&(i.dot.visible=!!n.length&&!i.grab&&!i.drag,n.length&&i.dot.position.copy(n[0].point))}function Gc(i,e){if(e){if(i.hover?.hot){let r=i.hover.panel.mesh.userData.win;if(r&&i.hover.hot.id==="grab"){i.drag={win:r,dist:i.hit.distance},bt.beginDrag(r);return}if(r&&i.hover.hot.id==="mode"){bt.cycleMode(r);return}Pw(i.hover.hot);return}let t=jt?.sim,n=i.hit;if(t?.grabbable&&n&&n.object.userData.body!==void 0){let r=n.object.userData.body;if(!t.bodyIsFree(r))return;let o=t.root.worldToLocal(n.point.clone()),l=new H(t.d.xipos[3*r],t.d.xipos[3*r+1],t.d.xipos[3*r+2]);i.grab={ray:!0,body:r,dist:n.distance,offset:o.sub(l)},t.grab(i,r,t.root.worldToLocal(n.point.clone()),i.grab.offset)}}else i.drag&&!i.drag.direct&&(bt.endDrag(i.drag.win),i.drag=null),i.grab?.ray&&ed(i)}function hm(i,e){let t=jt?.sim;if(jt?.mode==="teleop"&&t){if(e){let n=new H().setFromMatrixPosition(i.grip.matrixWorld),r=t.root.localToWorld(jt.target.clone());i.teleop={start:n,site:r,roll:jt.roll||0},Gs=i}else Gs===i&&(Gs=null,i.teleop=null);return}if(e&&i.grip){let n=new H().setFromMatrixPosition(i.grip.matrixWorld),r=null,o=.16;for(let l of bt.wins){if(!l.root.visible)continue;let h=l.barWorld(new H).distanceTo(n);h<o&&(o=h,r=l)}if(r){i.drag={win:r,direct:!0,offset:r.barWorld(new H).sub(n)},bt.beginDrag(r);return}}if(!e&&i.drag?.direct){bt.endDrag(i.drag.win),i.drag=null;return}if(t?.grabbable)if(e){let n=new H().setFromMatrixPosition(i.grip.matrixWorld),r=t.root.worldToLocal(n.clone()),o=-1,l=.14/(t.root.scale.x||1);for(let h=1;h<t.m.nbody;h++){if(!t.bodyIsFree(h))continue;let d=t.d.xipos[3*h]-r.x,f=t.d.xipos[3*h+1]-r.y,m=t.d.xipos[3*h+2]-r.z,_=Math.hypot(d,f,m);_<l&&(l=_,o=h)}if(o>0){let h=new H(t.d.xipos[3*o],t.d.xipos[3*o+1],t.d.xipos[3*o+2]);i.grab={ray:!1,body:o,offset:r.clone().sub(h)},t.grab(i,o,r,i.grab.offset)}}else i.grab&&!i.grab.ray&&ed(i)}function ed(i){i.grab&&(jt?.sim?.release(i),i.grab=null)}function xm(){Vs.forEach(i=>{i.grab=null,i.teleop=null,i.drag&&(bt.endDrag(i.drag.win),i.drag=null)}),Gs=null}function Fw(i){let e=i.drag;if(!e)return;let t;if(e.direct)t=new H().setFromMatrixPosition(i.grip.matrixWorld).add(e.offset);else{if(!i.origin)return;t=i.origin.clone().addScaledVector(i.dir,e.dist)}bt.dragTo(e.win,t)}function Nw(i){let e=jt?.sim;if(!i.grab||!e)return;let t;if(i.grab.ray){if(!i.origin)return;t=i.origin.clone().addScaledVector(i.dir,i.grab.dist)}else t=new H().setFromMatrixPosition(i.grip.matrixWorld);e.moveGrab(i,e.root.worldToLocal(t))}var Gs=null,Fn={on:!1,pos:new H,trigger:0,roll:0};function Uw(){let i=Gs;if(i?.teleop){let e=new H().setFromMatrixPosition(i.grip.matrixWorld),n=i.source?.gamepad?.buttons?.[0]?.value??(i.select?1:0);return{pos:i.teleop.site.clone().add(e.sub(i.teleop.start)),trigger:n,roll:i.teleop.roll}}return Fn.on?{pos:Fn.pos.clone(),trigger:Fn.trigger,roll:Fn.roll}:null}var um=new Map;function Ow(i){for(let e of Vs){let t=e.source?.gamepad;if(!t)continue;let n=t.axes.length>=4?[t.axes[2],t.axes[3]]:[t.axes[0]||0,t.axes[1]||0],r=um.get(e)||{x:0,b4:!1,b5:!1},o=!!t.buttons[4]?.pressed,l=!!t.buttons[5]?.pressed;e.drag?(!e.drag.direct&&Math.abs(n[1])>.15&&(e.drag.dist=Math.max(.25,Math.min(5,e.drag.dist-n[1]*i*1.6))),Math.abs(n[0])>.15&&bt.scaleBy(e.drag.win,1+n[0]*i*.9)):Gs===e?e.teleop.roll=Math.max(-2.7,Math.min(2.8,e.teleop.roll+n[0]*i*2)):Math.abs(n[0])>.75&&Math.abs(r.x)<.3&&Tr(bn+(n[0]>0?1:-1)),o&&!r.b4&&Qu(),l&&!r.b5&&(Ar=!Ar,Er()),um.set(e,{x:n[0],b4:o,b5:l})}}addEventListener("keydown",i=>{if(i.key==="ArrowRight"?Tr(bn+1):i.key==="ArrowLeft"?Tr(bn-1):i.key===" "?(i.preventDefault(),Qu()):i.key==="m"&&(Ar=!Ar,Er()),jt?.mode==="teleop"){Fn.on||(Fn.on=!0,Fn.pos.copy(jt.sim.root.localToWorld(jt.target.clone())));let e=.01,t=i.key.toLowerCase();t==="w"&&(Fn.pos.z-=e),t==="s"&&(Fn.pos.z+=e),t==="a"&&(Fn.pos.x-=e),t==="d"&&(Fn.pos.x+=e),t==="q"&&(Fn.pos.y+=e),t==="e"&&(Fn.pos.y-=e),t==="f"&&(Fn.trigger=Fn.trigger?0:1)}});var kw=new Ho,Xu=0,ju=0;function Bw(i,e){let t=Math.min(kw.getDelta(),.05);Et.xr.isPresenting||tr.update(),bt.updateHead(Et.xr.isPresenting?Et.xr.getCamera():si),e&&bt.pendingAnchors.length&&bt.createPending(e),bt.update(t,e),Ow(t);let n=new Map;for(let r of Vs){if(r.kind==="mouse"&&Et.xr.isPresenting){r.dot.visible=!1;continue}r.kind==="xr"&&(r.ray.visible=!!r.source),ym(r),Nw(r),Fw(r);let o=r.hover;o?.hot&&!n.has(o.panel)&&n.set(o.panel,o.hot.id+(o.hot.data??""))}for(let r of om())zw(r,n.get(r)??null);if(jt&&!Bs)try{jt.frame(t)}catch(r){console.error(r)}Xu+=t,Xu>.12&&(Xu=0,Ht.live.redraw()),ju+=t,ju>.5&&(ju=0,Yt.paused||(Ht.text.redraw(),Ht.dock.redraw()));for(let r of om())r.update();Et.render(Kn,si)}function zw(i,e){if(e===null)return i.setHover(null);let t=i.hot.find(n=>n.id+(n.data??"")===e);i.setHover(t?t.id+(t.data??""):null)}var Gw=yi.prototype.button;yi.prototype.button=function(i,e,t,n,r,o,l,h={}){let d=e+(h.data??""),f=this.hover;this.hover=f===d?e:null,Gw.call(this,i,e,t,n,r,o,l,h),this.hover=f};addEventListener("resize",()=>{si.aspect=innerWidth/innerHeight,si.updateProjectionMatrix(),Et.setSize(innerWidth,innerHeight)});var dm=null;async function Hw(i){let e=await navigator.xr.requestSession(i,{optionalFeatures:["local-floor","bounded-floor","hand-tracking","anchors"]});dm=i,i==="immersive-ar"&&(Kn.background=null,Kn.fog=null,er.visible=!1,la.material.opacity=.75,Et.setClearAlpha(0)),Et.xr.setSession(e),ri("overlay").style.display="none",e.addEventListener("end",()=>{dm=null,Kn.background=fm,Kn.fog=new Rs(15328732,10,32),er.visible=!0,la.material.opacity=1,er.position.set(0,0,0),bt.setSession(null,null),bt.save(),ri("overlay").style.display="",xm()}),bt.setSession(e,Et.xr.getReferenceSpace()),setTimeout(async()=>{bt.updateHead(Et.xr.getCamera()),bt.restore(),await bt.restoreAnchors();let t=bt.head.pos;er.position.set(t.x,0,t.z)},700)}async function Vw(){zc("MuJoCo (WebAssembly) wird geladen \u2026");try{gm=await Xp({locateFile:r=>r.endsWith(".wasm")?"mujoco.wasm":r})}catch(r){zc("Fehler: MuJoCo konnte nicht geladen werden. "+r),console.error(r);return}Rw();let i=aa.get("chapter",0),e=navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1),t=navigator.xr&&await navigator.xr.isSessionSupported("immersive-ar").catch(()=>!1);zc(e||t?"Bereit. W\xE4hle einen Modus.":"Kein WebXR gefunden: Browser-Ansicht verf\xFCgbar (Maus + Pfeiltasten)."),ri("btnVR").disabled=!e,ri("btnAR").disabled=!t,ri("btnFlat").disabled=!1,ri("resume").textContent=i?`Weiter bei Kapitel ${i+1}: ${Yn[i].title}`:"";let n=async r=>{if(Yt.src=`audio/k${String(i+1).padStart(2,"0")}.mp3`,Kr&&Yt.play().catch(()=>{}),r)try{await Hw(r)}catch(o){zc("XR-Start fehlgeschlagen: "+o.message);return}else ri("overlay").style.display="none";bn<0?Tr(i,{silent:!Kr}):Yu()};ri("btnVR").onclick=()=>n("immersive-vr"),ri("btnAR").onclick=()=>n("immersive-ar"),ri("btnFlat").onclick=()=>n(null),ri("btnRestart").onclick=()=>{aa.set("chapter",0),location.reload()},bt.updateHead(si),bt.restore();{let r=mm.dio.root.position;si.position.set(0,1.95,2.2),tr.target.set(r.x,1.05,r.z),tr.update()}Et.setAnimationLoop(Bw)}window.__dbg={camera:si,orbit:tr,P:Ht,ws:bt,WIN:mm,pointers:Vs,get cur(){return bn},goTo:i=>Tr(i),get active(){return jt}};Vw();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
