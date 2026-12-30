(()=>{var Ud=0,wh=1,Fd=2;var Ts=1,Od=2,_r=3,ns=0,mn=1,un=2,Ni=0,vr=1,Ui=2,Th=3,Ah=4,Bd=5;var As=100,kd=101,zd=102,Gd=103,Vd=104,Hd=200,Wd=201,Xd=202,qd=203,Eh=204,Rh=205,Yd=206,$d=207,Zd=208,Jd=209,Kd=210,jd=211,Qd=212,ef=213,tf=214,Vo=0,Js=1,Ho=2,Ks=3,Wo=4,Xo=5,qo=6,Yo=7,wl=0,nf=1,sf=2,vi=0,Ch=1,Ih=2,Ph=3,Lh=4,Dh=5,Nh=6,Ma=7,dh="attached",rf="detached",Uh=300,Fi=301,is=302,Sa=303,ba=304,Di=1e3,pi=1001,$o=1002,kt=1003,Tl=1004;var Fh=1005;var $t=1006,af=1007;var yi=1008;var Ln=1009,Oh=1010,Bh=1011,yr=1012,Al=1013,Vn=1014,yn=1015,ii=1016,El=1017,Rl=1018,Es=1020,kh=35902,zh=35899,Gh=1021,Vh=1022,En=1023,gi=1026,Mi=1027,Cl=1028,Il=1029,ss=1030,Pl=1031;var Ll=1033,wa=33776,Ta=33777,Aa=33778,Ea=33779,Dl=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,Bl=37492,kl=37496,zl=37488,Gl=37489,Ra=37490,Vl=37491,Hl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,$l=37813,Zl=37814,Jl=37815,Kl=37816,jl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,ac=36283,oc=36284,Ca=36285,lc=36286;var Jr=2300,Zo=2301,ko=2302,fh=2303,ph=2400,mh=2401,gh=2402;var of=3200;var Ia=0,lf=1,si="",Xt="srgb",Kr="srgb-linear",jr="linear",It="srgb";var zo=7680;var cf=519,hf=512,uf=513,df=514,Hh=515,ff=516,pf=517,Wh=518,Xh=519,mf=35044,qh=35048;var Yh="300 es",qn=2e3,js=2001;function dm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var fm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fm.Float16Array=Float16Array);function pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){let i=Qr("canvas");return i.style.display="block",i}var Wu={},Qs=null;function $h(...i){let e="THREE."+i.shift();Qs?Qs("log",e,...i):console.log(e,...i)}function xf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=xf(i);let e="THREE."+i.shift();if(Qs)Qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=xf(i);let e="THREE."+i.shift();if(Qs)Qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mi(...i){let e=i.join(" ");e in Wu||(Wu[e]=!0,tt(...i))}function _f(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vf={[Vo]:Vo,[Ho]:qo,[Wo]:Wo,[Ks]:Xo,[Js]:Js,[qo]:Ho,[Yo]:Yo,[Xo]:Ks},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Go=Math.PI/180,Jo=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function mm(i,e){return(i%e+e)%e}function Fc(i,e,t){return(1-t)*i+t*e}function cc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var tu=class tu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tu.prototype.isVector2=!0;var Ee=tu,Yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);m=Math.sin(m*v)/w,o=Math.sin(o*v)/w,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nu=class nu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nu.prototype.isVector3=!0;var k=nu,Oc=new k,Xu=new Yn,iu=class iu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],w=s[4],S=s[7],R=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*g+o*w+l*T,r[6]=a*m+o*S+l*x,r[1]=c*_+h*v+u*R,r[4]=c*g+h*w+u*T,r[7]=c*m+h*S+u*x,r[2]=d*_+f*v+p*R,r[5]=d*g+f*w+p*T,r[8]=d*m+f*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};iu.prototype.isMatrix3=!0;var ut=iu,Bc=new ut,qu=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:It,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var St=_m();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Us===void 0&&(Us=Qr("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vm=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kc(s[a].image)):r.push(kc(s[a]))}else r=kc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var ym=0,zc=new k,fn=class i extends xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pi,s=pi,r=$t,a=yi,o=En,l=Ln,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Rs(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Uh;fn.DEFAULT_ANISOTROPY=1;var su=class su{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=vt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(f+1)/2,R=(m+1)/2,T=(h+d)/4,x=(u+_)/4,M=(p+g)/4;return w>S&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=x/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=M/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};su.prototype.isVector4=!0;var Ct=su,jo=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new er(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fs=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bl=class bl{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mm,e,Sm)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Xi.crossVectors(n,Fn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Xi.crossVectors(n,Fn)),Xi.normalize(),so.crossVectors(Fn,Xi),s[0]=Xi.x,s[4]=so.x,s[8]=Fn.x,s[1]=Xi.y,s[5]=so.y,s[9]=Fn.y,s[2]=Xi.z,s[6]=so.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],w=n[7],S=n[11],R=n[15],T=s[0],x=s[4],M=s[8],E=s[12],A=s[1],L=s[5],z=s[9],P=s[13],F=s[2],U=s[6],N=s[10],I=s[14],H=s[3],V=s[7],Z=s[11],re=s[15];return r[0]=a*T+o*A+l*F+c*H,r[4]=a*x+o*L+l*U+c*V,r[8]=a*M+o*z+l*N+c*Z,r[12]=a*E+o*P+l*I+c*re,r[1]=h*T+u*A+d*F+f*H,r[5]=h*x+u*L+d*U+f*V,r[9]=h*M+u*z+d*N+f*Z,r[13]=h*E+u*P+d*I+f*re,r[2]=p*T+_*A+g*F+m*H,r[6]=p*x+_*L+g*U+m*V,r[10]=p*M+_*z+g*N+m*Z,r[14]=p*E+_*P+g*I+m*re,r[3]=v*T+w*A+S*F+R*H,r[7]=v*x+w*L+S*U+R*V,r[11]=v*M+w*z+S*N+R*Z,r[15]=v*E+w*P+S*I+R*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],v=l*f-c*d,w=o*f-c*u,S=o*d-l*u,R=a*f-c*h,T=a*d-l*h,x=a*u-o*h;return t*(_*v-g*w+m*S)-n*(p*v-g*R+m*T)+s*(p*w-_*R+m*x)-r*(p*S-_*T+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=t*o-n*a,w=t*l-s*a,S=t*c-r*a,R=n*l-s*o,T=n*c-r*o,x=s*c-r*l,M=h*_-u*p,E=h*g-d*p,A=h*m-f*p,L=u*g-d*_,z=u*m-f*_,P=d*m-f*g,F=v*P-w*z+S*L+R*A-T*E+x*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/F;return e[0]=(o*P-l*z+c*L)*U,e[1]=(s*z-n*P-r*L)*U,e[2]=(_*x-g*T+m*R)*U,e[3]=(d*T-u*x-f*R)*U,e[4]=(l*A-a*P-c*E)*U,e[5]=(t*P-s*A+r*E)*U,e[6]=(g*S-p*x-m*w)*U,e[7]=(h*x-d*S+f*w)*U,e[8]=(a*z-o*A+c*M)*U,e[9]=(n*A-t*z-r*M)*U,e[10]=(p*T-_*S+m*v)*U,e[11]=(u*S-h*T-f*v)*U,e[12]=(o*E-a*L-l*M)*U,e[13]=(t*L-n*E+s*M)*U,e[14]=(_*w-p*R-g*v)*U,e[15]=(h*R-u*w+d*v)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,v=l*c,w=l*h,S=l*u,R=n.x,T=n.y,x=n.z;return s[0]=(1-(_+m))*R,s[1]=(f+S)*R,s[2]=(p-w)*R,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(d+m))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(p+w)*x,s[9]=(g-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,h=1/o,u=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===js)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===qn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===js)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};bl.prototype.isMatrix4=!0;var ht=bl,Fs=new k,Kn=new ht,Mm=new k(0,0,0),Sm=new k(1,1,1),Xi=new k,so=new k,Fn=new k,$u=new ht,Zu=new Yn,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bm=0,Ju=new k,Os=new Yn,Ei=new ht,ro=new k,Br=new k,wm=new k,Tm=new Yn,Ku=new k(1,0,0),ju=new k(0,1,0),Qu=new k(0,0,1),ed={type:"added"},Am={type:"removed"},Bs={type:"childadded",child:null},Gc={type:"childremoved",child:null},Vc=!0,Hc=!0,Yt=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new $n,n=new Yn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new ut}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Vc,this.matrixWorldAutoUpdate=Hc,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Br,ro,this.up):Ei.lookAt(ro,Br,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Ei),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc=e}};Yt.DEFAULT_UP=new k(0,1,0);var wn=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},os={h:0,s:0,l:0};function Wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=mm(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wc(a,r,e+1/3),this.g=Wc(a,r,e),this.b=Wc(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return St.workingToColorSpace(_n.copy(this),e),Math.round(vt(_n.r*255,0,255))*65536+Math.round(vt(_n.g*255,0,255))*256+Math.round(vt(_n.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Xt){St.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(os),jn.s===0&&(jn.h=os.h),os.s===0&&(os.h=jn.h);let n=Fc(jn.h,os.h,t),s=Fc(jn.s,os.s,t),r=Fc(jn.l,os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new $e;$e.NAMES=yf;var ea=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zi=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new k,Ri=new k,Xc=new k,Ci=new k,ks=new k,zs=new k,td=new k,qc=new k,Yc=new k,$c=new k,Zc=new Ct,Jc=new Ct,Kc=new Ct,ir=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Ri.subVectors(n,t),Xc.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(Ri),l=Qn.dot(Xc),c=Ri.dot(Ri),h=Ri.dot(Xc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Zc.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),Zc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zc,r.x),a.addScaledVector(Jc,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Ri.subVectors(e,t),Qn.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Qn.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,n),zs.subVectors(r,n),qc.subVectors(e,n);let l=ks.dot(qc),c=zs.dot(qc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);let h=ks.dot(Yc),u=zs.dot(Yc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ks,a);$c.subVectors(e,r);let f=ks.dot($c),p=zs.dot($c);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(zs,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return td.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(td,o);let m=1/(g+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(ks,a).addScaledVector(zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(kr),oo.subVectors(this.max,kr),Gs.subVectors(e.a,kr),Vs.subVectors(e.b,kr),Hs.subVectors(e.c,kr),!jc(Rm,Gs,Vs,Hs,oo)))return!1;qi.subVectors(Vs,Gs),Yi.subVectors(Hs,Vs),ls.subVectors(Gs,Hs);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ls.z,ls.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ls.z,0,-ls.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ls.y,ls.x,0];return jc(t,Gs,Vs,Hs,oo)?(lo.crossVectors(qi,Yi),t=[lo.x,lo.y,lo.z],jc(t,Gs,Vs,Hs,oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new k,new k,new k,new k,new k,new k,new k,new k],ei=new k,ao=new Bn,Gs=new k,Vs=new k,Hs=new k,qi=new k,Yi=new k,ls=new k,kr=new k,oo=new k,lo=new k,cs=new k,Rm=[1,0,0,0,1,0,0,0,1];function jc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cs.fromArray(i,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Jt=new k,co=new Ee,Cm=0,Rt=class extends xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mf,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?Zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xm(e,this.array)}};var sr=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Im=new Bn,zr=new k,Qc=new k,kn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Im.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Qc)),this.expandByPoint(zr.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pm=0,Xn=new ht,eh=new Yt,Ws=new k,On=new Bn,Gr=new Bn,di=new k,ho=new k,uo=new k,Dt=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dm(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,On.min),uo.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(ho.addVectors(On.min,Gr.min),uo.addVectors(On.max,Gr.max),On.expandByPoint(ho),On.expandByPoint(uo)):(On.expandByPoint(Gr.min),On.expandByPoint(Gr.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)di.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(di));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)di.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),di.add(Ws)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new k,l[E]=new k;let h=new k,u=new k,d=new k,f=new Ee,p=new Ee,_=new Ee,g=new k,m=new k;function v(E,A,L){c[E]=c[A]=c[L]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let z=1/(p.x*_.y-_.x*p.y);isFinite(z)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(z),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(z),o[E].add(g),o[A].add(g),o[L].add(g),l[E].add(m),l[A].add(m),l[L].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,A=w.length;E<A;++E){let L=w[E],z=L.start,P=L.count;for(let F=z,U=Math.min(e.count,z+P);F<U;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new k,R=new k,T=new k,x=new k;function M(E){T.fromBufferAttribute(s,E),x.copy(T);let A=o[E];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),R.crossVectors(x,A);let z=R.dot(l[E])<0?-1:1;a.setXYZW(E,S.x,S.y,S.z,z)}for(let E=0,A=n.count;E<A;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Rt(d,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var th=new k,Lm=new k,Dm=new ut,ti=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=th.subVectors(n,t).cross(Lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dm.getNormalMatrix(e),s=this.coplanarPoint(th).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nm=0,_i=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=vr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Rh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pi=new k,nh=new k,fo=new k,po=new k,ps=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nh.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(nh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nh).addScaledVector(fo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,w=n.z-a.z,S=Math.abs(l),R=Math.abs(c),T=Math.abs(h),x,M,E,A,L,z,P,F,U,N,I,H;if(S>=R&&S>=T?(E=l,z=u,U=p,H=m,l>=0?(x=c,M=h,A=d,L=f,P=_,F=g,N=v,I=w):(x=h,M=c,A=f,L=d,P=g,F=_,N=w,I=v)):R>=T?(E=c,z=d,U=_,H=v,c>=0?(x=h,M=l,A=f,L=u,P=g,F=p,N=w,I=m):(x=l,M=h,A=u,L=f,P=p,F=g,N=m,I=w)):(E=h,z=f,U=g,H=w,h>=0?(x=l,M=c,A=u,L=d,P=p,F=_,N=m,I=v):(x=c,M=l,A=d,L=u,P=_,F=p,N=v,I=m)),E===0)return null;let V=x/E,Z=M/E,re=1/E,ge=A-V*z,Q=L-Z*z,J=P-V*U,ae=F-Z*U,Se=N-V*H,We=I-Z*H,we=Se*ae-We*J,Ze=ge*We-Q*Se,_t=J*Q-ae*ge;if(s){if(we<0||Ze<0||_t<0)return null}else if((we<0||Ze<0||_t<0)&&(we>0||Ze>0||_t>0))return null;let Qe=we+Ze+_t;if(Qe===0)return null;let ot=re*(we*z+Ze*U+_t*H);return(Qe>0?ot<0:ot>0)?null:this.at(ot/Qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nd=new ht,hs=new ps,mo=new kn,id=new k,go=new k,xo=new k,_o=new k,sd=new k,rd=new k,ad=new k,vo=new Ee,yo=new Ee,Mo=new Ee,ih=new Ct,So=new Ct,od=new k,bo=new k,st=class extends Yt{constructor(e=new Dt,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){So.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(ih.fromBufferAttribute(a[c],t),o?So.addScaledVector(ih,u):So.addScaledVector(ih.sub(n),u))}n.add(So)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(mo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(mo,id)===null||hs.origin.distanceToSquared(id)>(e.far-e.near)**2))&&(nd.copy(r).invert(),hs.copy(e.ray).applyMatrix4(nd),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,R=w;S<R;S+=3){let T=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);s=wo(this,m,e,n,c,h,u,T,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=o.getX(g),w=o.getX(g+1),S=o.getX(g+2);s=wo(this,a,e,n,c,h,u,v,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,R=w;S<R;S+=3){let T=S,x=S+1,M=S+2;s=wo(this,m,e,n,c,h,u,T,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=g,w=g+1,S=g+2;s=wo(this,a,e,n,c,h,u,v,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Um(i,e,t,n,s,r,a,o){let l;if(e.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ns,o),l===null)return null;bo.copy(o),bo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(bo);return c<t.near||c>t.far?null:{distance:c,point:bo.clone(),object:i}}function wo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,go),i.getVertexAttribute("position",l,xo),i.getVertexAttribute("position",c,_o);let h=Um(i,e,t,n,go,xo,_o,od);if(h){let u=new k;ir.getBarycoord(od,go,xo,_o,u),s&&(i.getVertexAttribute("uv",o,vo),i.getVertexAttribute("uv",l,yo),i.getVertexAttribute("uv",c,Mo),h.uv=new Ee().addScaledVector(vo,u.x).addScaledVector(yo,u.y).addScaledVector(Mo,u.z)),r&&(i.getVertexAttribute("uv1",o,vo),i.getVertexAttribute("uv1",l,yo),i.getVertexAttribute("uv1",c,Mo),h.uv1=new Ee().addScaledVector(vo,u.x).addScaledVector(yo,u.y).addScaledVector(Mo,u.z)),a&&(i.getVertexAttribute("normal",o,sd),i.getVertexAttribute("normal",l,rd),i.getVertexAttribute("normal",c,ad),h.normal=new k().addScaledVector(sd,u.x).addScaledVector(rd,u.y).addScaledVector(ad,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};ir.getNormal(go,xo,_o,d.normal),h.face=d,h.barycoord=u}return h}var Vr=new Ct,ld=new Ct,cd=new Ct,hd=new Ct,Hr=new Ct,To=new k,sh=new kn,ud=new ht,rh=new ps,ta=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sh.copy(this.boundingSphere),sh.applyMatrix4(s),e.ray.intersectsSphere(sh)!==!1&&(ud.copy(s).invert(),rh.copy(e.ray).applyMatrix4(ud),!(this.boundingBox!==null&&rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Hr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Hr),n.x=Hr.x,n.y=Hr.y,n.z=Hr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ld.fromBufferAttribute(s.attributes.skinIndex,e),cd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Vr.copy(t),t.set(0,0,0,0)):(Vr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Vr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=cd.getComponent(r);if(a!==0){let o=ld.getComponent(r);hd.copy(Vr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(hd,a)}}return t.isVector4&&(t.w=Vr.w),t.applyMatrix4(this.bindMatrixInverse)}},ar=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ji=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,h=kt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dd=new ht,Fm=new ht,na=class i{constructor(e=[],t=[]){this.uuid=Rs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Fm;dd.multiplyMatrices(o,t[r]),dd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ji(t,e,e,En,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(tt("Skeleton: No bone found with UUID:",r),a=new ar),this.bones.push(a),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},or=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new ht,fd=new ht,Ao=[],pd=new Bn,Om=new ht,Wr=new st,Xr=new kn,vn=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),pd.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Xr.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),e.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),fd.multiplyMatrices(n,Xs),Wr.matrixWorld=fd,Wr.raycast(e,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=r,l.object=this,t.push(l)}Ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(s*this.count),s,this.count,Cl,yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new kn,Bm=new Ee(.5,.5),Eo=new k,Ki=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],w=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-p,R-v).normalize(),s[1].setComponents(c+a,f+h,m+p,R+v).normalize(),s[2].setComponents(c+o,f+u,m+_,R+w).normalize(),s[3].setComponents(c-o,f-u,m-_,R-w).normalize(),n)s[4].setComponents(l,d,g,S).normalize(),s[5].setComponents(c-l,f-d,m-g,R-S).normalize();else if(s[4].setComponents(c-l,f-d,m-g,R-S).normalize(),t===qn)s[5].setComponents(c+l,f+d,m+g,R+S).normalize();else if(t===js)s[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=Bm.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new ht,el=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ki),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ms=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new k,nl=new k,gd=new ht,qr=new ps,Ro=new kn,ah=new k,xd=new k,il=class extends Yt{constructor(e=new Dt,t=new ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)tl.fromBufferAttribute(t,s-1),nl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=tl.distanceTo(nl);e.setAttribute("lineDistance",new bt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;gd.copy(s).invert(),qr.copy(e.ray).applyMatrix4(gd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=h.getX(_),v=h.getX(_+1),w=Co(this,e,qr,l,m,v,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Co(this,e,qr,l,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=Co(this,e,qr,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Co(this,e,qr,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Co(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(tl.fromBufferAttribute(o,s),nl.fromBufferAttribute(o,r),t.distanceSqToSegment(tl,nl,ah,xd)>n)return;ah.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ah);if(!(c<e.near||c>e.far))return{distance:c,point:xd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var _d=new k,vd=new k,lr=class extends il{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)_d.fromBufferAttribute(t,s),vd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_d.distanceTo(vd);e.setAttribute("lineDistance",new bt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ia=class extends fn{constructor(e=[],t=Fi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ji=class extends fn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ni=class extends fn{constructor(e,t,n=Vn,s,r,a,o=kt,l=kt,c,h=gi,u=1){if(h!==gi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends ni{constructor(e,t=Vn,n=Fi,s,r,a=kt,o=kt,l,c=gi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wt=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function p(_,g,m,v,w,S,R,T,x,M,E){let A=S/x,L=R/M,z=S/2,P=R/2,F=T/2,U=x+1,N=M+1,I=0,H=0,V=new k;for(let Z=0;Z<N;Z++){let re=Z*L-P;for(let ge=0;ge<U;ge++){let Q=ge*A-z;V[_]=Q*v,V[g]=re*w,V[m]=F,c.push(V.x,V.y,V.z),V[_]=0,V[g]=0,V[m]=T>0?1:-1,h.push(V.x,V.y,V.z),u.push(ge/x),u.push(1-Z/M),I+=1}}for(let Z=0;Z<M;Z++)for(let re=0;re<x;re++){let ge=d+re+U*Z,Q=d+re+U*(Z+1),J=d+(re+1)+U*(Z+1),ae=d+(re+1)+U*Z;l.push(ge,Q,ae),l.push(Q,J,ae),H+=6}o.addGroup(f,H,E),f+=H,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},gs=class i extends Dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,_=s+1,g=new k,m=new k;for(let v=0;v<=p;v++){let w=0,S=0,R=0,T=0;if(v<=n){let E=v/n,A=E*Math.PI/2;S=-h-e*Math.cos(A),R=e*Math.sin(A),T=-e*Math.cos(A),w=E*u}else if(v<=n+r){let E=(v-n)/r;S=-h+E*t,R=e,T=0,w=u+E*d}else{let E=(v-n-r)/n,A=E*Math.PI/2;S=h+e*Math.sin(A),R=e*Math.cos(A),T=e*Math.sin(A),w=u+d+E*u}let x=Math.max(0,Math.min(1,w/f)),M=0;v===0?M=-.5/s:v===p&&(M=.5/s);for(let E=0;E<=s;E++){let A=E/s,L=A*Math.PI*2,z=Math.sin(L),P=Math.cos(L);m.x=-R*P,m.y=S,m.z=R*z,o.push(m.x,m.y,m.z),g.set(-R*P,T,R*z),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+M,x)}if(v>0){let E=(v-1)*_;for(let A=0;A<s;A++){let L=E+A,z=E+A+1,P=v*_+A,F=v*_+A+1;a.push(L,z,P),a.push(z,F,P)}}}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var sn=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function v(){let S=new k,R=new k,T=0,x=(t-e)/n;for(let M=0;M<=r;M++){let E=[],A=M/r,L=A*(t-e)+e;for(let z=0;z<=s;z++){let P=z/s,F=P*l+o,U=Math.sin(F),N=Math.cos(F);R.x=L*U,R.y=-A*n+g,R.z=L*N,u.push(R.x,R.y,R.z),S.set(U,x,N).normalize(),d.push(S.x,S.y,S.z),f.push(P,1-A),E.push(p++)}_.push(E)}for(let M=0;M<s;M++)for(let E=0;E<r;E++){let A=_[E][M],L=_[E+1][M],z=_[E+1][M+1],P=_[E][M+1];(e>0||E!==0)&&(h.push(A,L,P),T+=3),(t>0||E!==r-1)&&(h.push(L,z,P),T+=3)}c.addGroup(m,T,0),m+=T}function w(S){let R=p,T=new Ee,x=new k,M=0,E=S===!0?e:t,A=S===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let z=0;z<=s;z++){let F=z/s*l+o,U=Math.cos(F),N=Math.sin(F);x.x=E*N,x.y=g*A,x.z=E*U,u.push(x.x,x.y,x.z),d.push(0,A,0),T.x=U*.5+.5,T.y=N*.5*A+.5,f.push(T.x,T.y),p++}for(let z=0;z<s;z++){let P=R+z,F=L+z;S===!0?h.push(F,F+1,P):h.push(F+1,F,P),M+=3}c.addGroup(m,M,S===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cr=class i extends sn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},aa=class i extends Dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new k,S=new k,R=new k;for(let T=0;T<t.length;T+=3)f(t[T+0],w),f(t[T+1],S),f(t[T+2],R),l(w,S,R,v)}function l(v,w,S,R){let T=R+1,x=[];for(let M=0;M<=T;M++){x[M]=[];let E=v.clone().lerp(S,M/T),A=w.clone().lerp(S,M/T),L=T-M;for(let z=0;z<=L;z++)z===0&&M===T?x[M][z]=E:x[M][z]=E.clone().lerp(A,z/L)}for(let M=0;M<T;M++)for(let E=0;E<2*(T-M)-1;E++){let A=Math.floor(E/2);E%2===0?(d(x[M][A+1]),d(x[M+1][A]),d(x[M][A])):(d(x[M][A+1]),d(x[M+1][A+1]),d(x[M+1][A]))}}function c(v){let w=new k;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(v),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let v=new k;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let S=g(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;a.push(S,1-R)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let w=a[v+0],S=a[v+2],R=a[v+4],T=Math.max(w,S,R),x=Math.min(w,S,R);T>.9&&x<.1&&(w<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,w){let S=v*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function p(){let v=new k,w=new k,S=new k,R=new k,T=new Ee,x=new Ee,M=new Ee;for(let E=0,A=0;E<r.length;E+=9,A+=6){v.set(r[E+0],r[E+1],r[E+2]),w.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),T.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),R.copy(v).add(w).add(S).divideScalar(3);let L=g(R);_(T,A+0,v,L),_(x,A+2,w,L),_(M,A+4,S,L)}}function _(v,w,S,R){R<0&&v.x===1&&(a[w]=v.x-1),S.x===0&&S.z===0&&(a[w]=R/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Io=new k,Po=new k,oh=new k,Lo=new ir,hr=class extends Dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Go*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:g,c:m}=Lo;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Lo.getNormal(oh),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let w=(v+1)%3,S=u[v],R=u[w],T=Lo[h[v]],x=Lo[h[w]],M=`${S}_${R}`,E=`${R}_${S}`,A=d.get(E);A?(oh.dot(A.normal)<=r&&(f.push(T.x,T.y,T.z),f.push(x.x,x.y,x.z)),d.set(E,null)):d.has(M)||d.set(M,{index0:c[v],index1:c[w],normal:oh.clone()})}}for(let p of d.values())if(p){let{index0:_,index1:g}=p;Io.fromBufferAttribute(o,_),Po.fromBufferAttribute(o,g),f.push(Io.x,Io.y,Io.z),f.push(Po.x,Po.y,Po.z)}this.setAttribute("position",new bt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new ht;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(vt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(vt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sl=class extends ur{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var yd=new k,Md=new k,lh=new Jh,ch=new Jh,hh=new Jh,xs=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Md.subVectors(s[0],s[1]).add(s[0]),c=Md);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(yd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),lh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),ch.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),hh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ch.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),hh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(lh.calc(l),ch.calc(l),hh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function km(i,e){let t=1-i;return t*t*e}function zm(i,e){return 2*(1-i)*i*e}function Gm(i,e){return i*i*e}function $r(i,e,t,n){return km(i,e)+zm(i,t)+Gm(i,n)}function Vm(i,e){let t=1-i;return t*t*t*e}function Hm(i,e){let t=1-i;return 3*t*t*i*e}function Wm(i,e){return 3*(1-i)*i*i*e}function Xm(i,e){return i*i*i*e}function Zr(i,e,t,n,s){return Vm(i,e)+Hm(i,t)+Wm(i,n)+Xm(i,s)}var oa=class extends zn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends zn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y),Zr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends zn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends zn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends zn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends zn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y),$r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Sd(o,l.x,c.x,h.x,u.x),Sd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},al=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:xs,CubicBezierCurve:oa,CubicBezierCurve3:rl,EllipseCurve:ur,LineCurve:la,LineCurve3:dr,QuadraticBezierCurve:ca,QuadraticBezierCurve3:_s,SplineCurve:ha}),ol=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ua=class extends ol{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new la(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ca(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new oa(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ur(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vs=class extends ua{constructor(e){super(e),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ua().fromJSON(s))}return this}};function qm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Mf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Km(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return da(r,a,t,o,l,c,0),a}function Mf(i,e,t,n,s){let r;if(s===l0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=bd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=bd(a/n|0,i[a],i[a+1],r);return r&&fr(r,r.next)&&(pa(r),r=r.next),r}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fr(t,t.next)||qt(t.prev,t,t.next)===0)){if(pa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function da(i,e,t,n,s,r,a){if(!i)return;!a&&r&&n0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$m(i,n,s,r):Ym(i)){e.push(l.i,i.i,c.i),pa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Zm(ys(i),e),da(i,e,t,n,s,r,2)):a===2&&Jm(i,e,t,n,s,r):da(ys(i),e,t,n,s,r,1);break}}}function Ym(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Yr(s,o,r,l,a,c,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $m(i,e,t,n){let s=i.prev,r=i,a=i.next;if(qt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=xh(f,p,e,t,n),v=xh(_,g,e,t,n),w=i.prevZ,S=i.nextZ;for(;w&&w.z>=m&&S&&S.z<=v;){if(w.x>=f&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Yr(o,h,l,u,c,d,w.x,w.y)&&qt(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Yr(o,h,l,u,c,d,S.x,S.y)&&qt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Yr(o,h,l,u,c,d,w.x,w.y)&&qt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Yr(o,h,l,u,c,d,S.x,S.y)&&qt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Zm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fr(n,s)&&bf(n,t,t.next,s)&&fa(n,s)&&fa(s,n)&&(e.push(n.i,t.i,s.i),pa(t),pa(t.next),t=i=s),t=t.next}while(t!==i);return ys(t)}function Jm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&r0(a,o)){let l=wf(a,o);a=ys(a,a.next),l=ys(l,l.next),da(a,e,t,n,s,r,0),da(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Km(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Mf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(s0(c))}s.sort(jm);for(let r=0;r<s.length;r++)t=Qm(s[r],t);return t}function jm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qm(i,e){let t=e0(i,e);if(!t)return e;let n=wf(t,i);return ys(n,n.next),ys(t,t.next)}function e0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(fr(i,t))return t;do{if(fr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);fa(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&t0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function t0(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function n0(i,e,t,n){let s=i;do s.z===0&&(s.z=xh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,i0(s)}function i0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function xh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function s0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Yr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Sf(i,e,t,n,s,r,a,o)}function r0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!a0(i,e)&&(fa(i,e)&&fa(e,i)&&o0(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||fr(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fr(i,e){return i.x===e.x&&i.y===e.y}function bf(i,e,t,n){let s=No(qt(i,e,t)),r=No(qt(i,e,n)),a=No(qt(t,n,i)),o=No(qt(t,n,e));return!!(s!==r&&a!==o||s===0&&Do(i,t,e)||r===0&&Do(i,n,e)||a===0&&Do(t,i,n)||o===0&&Do(t,e,n))}function Do(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function No(i){return i>0?1:i<0?-1:0}function a0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fa(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function o0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wf(i,e){let t=_h(i.i,i.x,i.y),n=_h(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bd(i,e,t,n){let s=_h(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _h(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var vh=class{static triangulate(e,t,n=2){return qm(e,t,n)}},ds=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];wd(e),Td(n,e);let a=e.length;t.forEach(wd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Td(n,t[l]);let o=vh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Td(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pr=class i extends Dt{constructor(e=new vs([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:c0,w,S=!1,R,T,x,M;if(m){w=m.getSpacedPoints(h),S=!0,d=!1;let oe=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,oe),T=new k,x=new k,M=new k}d||(g=0,f=0,p=0,_=0);let E=o.extractPoints(c),A=E.shape,L=E.holes;!ds.isClockWise(A)&&(A=A.reverse());for(let oe=0,ye=L.length;oe<ye;oe++){let fe=L[oe];ds.isClockWise(fe)&&(L[oe]=fe.reverse())}function P(oe){let fe=10000000000000001e-36,Ne=oe[0];for(let Ce=1;Ce<=oe.length;Ce++){let it=Ce%oe.length,qe=oe[it],ne=qe.x-Ne.x,$=qe.y-Ne.y,xe=ne*ne+$*$,B=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(Ne.x),Math.abs(Ne.y)),Ye=fe*B*B;if(xe<=Ye){oe.splice(it,1),Ce--;continue}Ne=qe}}P(A),L.forEach(P);let F=L.length,U=A;for(let oe=0;oe<F;oe++){let ye=L[oe];A=A.concat(ye)}function N(oe,ye,fe){return ye||rt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ye,fe)}let I=A.length;function H(oe,ye,fe){let Ne,Ce,it,qe=oe.x-ye.x,ne=oe.y-ye.y,$=fe.x-oe.x,xe=fe.y-oe.y,B=qe*qe+ne*ne,Ye=qe*xe-ne*$;if(Math.abs(Ye)>Number.EPSILON){let Xe=Math.sqrt(B),dt=Math.sqrt($*$+xe*xe),ue=ye.x-ne/Xe,ze=ye.y+qe/Xe,Pe=fe.x-xe/dt,nt=fe.y+$/dt,C=((Pe-ue)*xe-(nt-ze)*$)/(qe*xe-ne*$);Ne=ue+qe*C-oe.x,Ce=ze+ne*C-oe.y;let b=Ne*Ne+Ce*Ce;if(b<=2)return new Ee(Ne,Ce);it=Math.sqrt(b/2)}else{let Xe=!1;qe>Number.EPSILON?$>Number.EPSILON&&(Xe=!0):qe<-Number.EPSILON?$<-Number.EPSILON&&(Xe=!0):Math.sign(ne)===Math.sign(xe)&&(Xe=!0),Xe?(Ne=-ne,Ce=qe,it=Math.sqrt(B)):(Ne=qe,Ce=ne,it=Math.sqrt(B/2))}return new Ee(Ne/it,Ce/it)}let V=[];for(let oe=0,ye=U.length,fe=ye-1,Ne=oe+1;oe<ye;oe++,fe++,Ne++)fe===ye&&(fe=0),Ne===ye&&(Ne=0),V[oe]=H(U[oe],U[fe],U[Ne]);let Z=[],re,ge=V.concat();for(let oe=0,ye=F;oe<ye;oe++){let fe=L[oe];re=[];for(let Ne=0,Ce=fe.length,it=Ce-1,qe=Ne+1;Ne<Ce;Ne++,it++,qe++)it===Ce&&(it=0),qe===Ce&&(qe=0),re[Ne]=H(fe[Ne],fe[it],fe[qe]);Z.push(re),ge=ge.concat(re)}let Q;if(g===0)Q=ds.triangulateShape(U,L);else{let oe=[],ye=[];for(let fe=0;fe<g;fe++){let Ne=fe/g,Ce=f*Math.cos(Ne*Math.PI/2),it=p*Math.sin(Ne*Math.PI/2)+_;for(let qe=0,ne=U.length;qe<ne;qe++){let $=N(U[qe],V[qe],it);Ze($.x,$.y,-Ce),Ne===0&&oe.push($)}for(let qe=0,ne=F;qe<ne;qe++){let $=L[qe];re=Z[qe];let xe=[];for(let B=0,Ye=$.length;B<Ye;B++){let Xe=N($[B],re[B],it);Ze(Xe.x,Xe.y,-Ce),Ne===0&&xe.push(Xe)}Ne===0&&ye.push(xe)}}Q=ds.triangulateShape(oe,ye)}let J=Q.length,ae=p+_;for(let oe=0;oe<I;oe++){let ye=d?N(A[oe],ge[oe],ae):A[oe];S?(x.copy(R.normals[0]).multiplyScalar(ye.x),T.copy(R.binormals[0]).multiplyScalar(ye.y),M.copy(w[0]).add(x).add(T),Ze(M.x,M.y,M.z)):Ze(ye.x,ye.y,0)}for(let oe=1;oe<=h;oe++)for(let ye=0;ye<I;ye++){let fe=d?N(A[ye],ge[ye],ae):A[ye];S?(x.copy(R.normals[oe]).multiplyScalar(fe.x),T.copy(R.binormals[oe]).multiplyScalar(fe.y),M.copy(w[oe]).add(x).add(T),Ze(M.x,M.y,M.z)):Ze(fe.x,fe.y,u/h*oe)}for(let oe=g-1;oe>=0;oe--){let ye=oe/g,fe=f*Math.cos(ye*Math.PI/2),Ne=p*Math.sin(ye*Math.PI/2)+_;for(let Ce=0,it=U.length;Ce<it;Ce++){let qe=N(U[Ce],V[Ce],Ne);Ze(qe.x,qe.y,u+fe)}for(let Ce=0,it=L.length;Ce<it;Ce++){let qe=L[Ce];re=Z[Ce];for(let ne=0,$=qe.length;ne<$;ne++){let xe=N(qe[ne],re[ne],Ne);S?Ze(xe.x,xe.y+w[h-1].y,w[h-1].x+fe):Ze(xe.x,xe.y,u+fe)}}}Se(),We();function Se(){let oe=s.length/3;if(d){let ye=0,fe=I*ye;for(let Ne=0;Ne<J;Ne++){let Ce=Q[Ne];_t(Ce[2]+fe,Ce[1]+fe,Ce[0]+fe)}ye=h+g*2,fe=I*ye;for(let Ne=0;Ne<J;Ne++){let Ce=Q[Ne];_t(Ce[0]+fe,Ce[1]+fe,Ce[2]+fe)}}else{for(let ye=0;ye<J;ye++){let fe=Q[ye];_t(fe[2],fe[1],fe[0])}for(let ye=0;ye<J;ye++){let fe=Q[ye];_t(fe[0]+I*h,fe[1]+I*h,fe[2]+I*h)}}n.addGroup(oe,s.length/3-oe,0)}function We(){let oe=s.length/3,ye=0;we(U,ye),ye+=U.length;for(let fe=0,Ne=L.length;fe<Ne;fe++){let Ce=L[fe];we(Ce,ye),ye+=Ce.length}n.addGroup(oe,s.length/3-oe,1)}function we(oe,ye){let fe=oe.length;for(;--fe>=0;){let Ne=fe,Ce=fe-1;Ce<0&&(Ce=oe.length-1);for(let it=0,qe=h+g*2;it<qe;it++){let ne=I*it,$=I*(it+1),xe=ye+Ne+ne,B=ye+Ce+ne,Ye=ye+Ce+$,Xe=ye+Ne+$;Qe(xe,B,Ye,Xe)}}}function Ze(oe,ye,fe){l.push(oe),l.push(ye),l.push(fe)}function _t(oe,ye,fe){ot(oe),ot(ye),ot(fe);let Ne=s.length/3,Ce=v.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);at(Ce[0]),at(Ce[1]),at(Ce[2])}function Qe(oe,ye,fe,Ne){ot(oe),ot(ye),ot(Ne),ot(ye),ot(fe),ot(Ne);let Ce=s.length/3,it=v.generateSideWallUV(n,s,Ce-6,Ce-3,Ce-2,Ce-1);at(it[0]),at(it[1]),at(it[3]),at(it[1]),at(it[2]),at(it[3])}function ot(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function at(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return h0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new al[s.type]().fromJSON(s)),new i(n,e.options)}},c0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-u),new Ee(d,1-p),new Ee(_,1-m)]:[new Ee(o,1-l),new Ee(h,1-u),new Ee(f,1-p),new Ee(g,1-m)]}};function h0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ms=class i extends aa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var mr=class i extends aa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hn=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let w=0;w<c;w++){let S=w*u-r;p.push(S,-v,0),_.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let w=v+c*m,S=v+c*(m+1),R=v+1+c*(m+1),T=v+1+c*m;f.push(w,S,T),f.push(S,R,T)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var An=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],w=m/n,S=a+w*o,R=e*Math.cos(S),T=Math.sqrt(e*e-R*R),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let E=M/t,A=s+E*r;u.x=-T*Math.cos(A),u.y=R,u.z=T*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(E+x,1-w),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let w=h[m][v+1],S=h[m][v],R=h[m+1][v],T=h[m+1][v+1];(m!==0||a>0)&&f.push(w,S,T),(m!==n-1||l<Math.PI)&&f.push(S,R,T)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ss=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new k,f=new k,p=new k;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,w=(s+1)*(_-1)+g,S=(s+1)*_+g;l.push(m,v,S),l.push(v,w,S)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var gr=class i extends Dt{constructor(e=new _s(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new Ee,h=new k,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function _(){for(let w=0;w<t;w++)g(w);g(r===!1?t:0),v(),m()}function g(w){h=e.getPointAt(w/t,h);let S=a.normals[w],R=a.binormals[w];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,M=Math.sin(x),E=-Math.cos(x);l.x=E*S.x+M*R.x,l.y=E*S.y+M*R.y,l.z=E*S.z+M*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=t;w++)for(let S=1;S<=s;S++){let R=(s+1)*(w-1)+(S-1),T=(s+1)*w+(S-1),x=(s+1)*w+S,M=(s+1)*(w-1)+S;p.push(R,T,M),p.push(T,x,M)}}function v(){for(let w=0;w<=t;w++)for(let S=0;S<=s;S++)c.x=w/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new al[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ad(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function u0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Tf={clone:Cs,merge:Mn},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=u0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ll=class extends zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bs=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pn=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cl=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hl=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=e,o=2*t-n;break;case gh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:a=e,l=2*n-t;break;case gh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-f)*g+(1.5+f)*_+.5*p,S=f*g-f*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+v*a[c+R]+w*a[l+R]+S*a[u+R];return r}},dl=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},fl=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pl=class extends Qi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,v=u[m],w=u[m+1],S=e*d+p*2,R=h[S],T=h[S+1],x=m0(n,t,v,R,s);r[p]=Af(x,_,w,T,g)}return r}};function Af(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function p0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function m0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Af(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=p0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Uo(e.settings)&&(n.settings={inTangents:qs(e.settings.inTangents,Array),outTangents:qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jr:t=this.InterpolantFactoryMethodDiscrete;break;case Zo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Uo(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Uo(this.settings)&&(Rd(this.settings.inTangents,e),Rd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Zo;var es=class extends Gn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Jr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};ml.prototype.ValueTypeName="color";var gl=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};gl.prototype.ValueTypeName="number";var xl=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ma=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Gn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Jr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="vector";var vl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new vl,yl=class{constructor(e){this.manager=e!==void 0?e:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xa=class extends ga{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uh=new ht,Cd=new k,Id=new k,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cd),Id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Id),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===js||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new k,Oo=new Yn,fi=new k,_a=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Oo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fo,Oo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new k,Pd=new Ee,Ld=new Ee,bn=class extends _a{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Ld),t.subVectors(Ld,Pd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Go*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ws=class extends _a{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends Ml{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ys=-90,$s=1,xr=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Ys,$s,e,t);s.layers=this.layers,this.add(s);let r=new bn(Ys,$s,e,t);r.layers=this.layers,this.add(r);let a=new bn(Ys,$s,e,t);a.layers=this.layers,this.add(a);let o=new bn(Ys,$s,e,t);o.layers=this.layers,this.add(o);let l=new bn(Ys,$s,e,t);l.layers=this.layers,this.add(l);let c=new bn(Ys,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sl=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jh="\\[\\]\\.:\\/",g0=new RegExp("["+jh+"]","g"),Qh="[^"+jh+"]",x0="[^"+jh.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",Qh),v0=/(WCOD+)?/.source.replace("WCOD",x0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),S0=new RegExp("^"+_0+v0+y0+M0+"$"),b0=["material","materials","bones","map"],Bo=["__proto__","constructor","prototype"],Mh=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(e){let t=S0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);b0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bo.includes(n)||Bo.includes(t.objectIndex)||Bo.includes(s)||Bo.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Mh;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jv=new Float32Array(1);var Dd=new ht,ya=class{constructor(e,t,n=0,s=1/0){this.ray=new ps(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dd),this}intersectObject(e,t=!0,n=[]){return Sh(e,this,n,t),n.sort(Nd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Sh(e[s],this,n,t);return n.sort(Nd),n}};function Nd(i,e){return i.distance-e.distance}function Sh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Sh(r[a],e,t,!0)}}var ru=class ru{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ru.prototype.isMatrix2=!0;var bh=ru;function eu(i,e,t,n){let s=w0(n);switch(t){case Gh:return i*e;case Cl:return i*e/s.components*s.byteLength;case Il:return i*e/s.components*s.byteLength;case ss:return i*e*2/s.components*s.byteLength;case Pl:return i*e*2/s.components*s.byteLength;case Vh:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case Ll:return i*e*4/s.components*s.byteLength;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Dl:case Ul:return Math.max(i,8)*Math.max(e,8)/2;case Ol:case Bl:case zl:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kl:case Ra:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ac:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w0(i){switch(i){case Ln:case Oh:return{byteLength:1,components:1};case yr:case Bh:case ii:return{byteLength:2,components:1};case El:case Rl:return{byteLength:2,components:4};case Vn:case Al:case yn:return{byteLength:4,components:1};case kh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function L0(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Ig=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Pg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
}`,zx=`#define DISTANCE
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
}`,Gx=`#define DISTANCE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,t_=`#define PHONG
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
}`,n_=`#define STANDARD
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
}`,i_=`#define STANDARD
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
}`,s_=`#define TOON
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
}`,r_=`#define TOON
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
}`,a_=`uniform float size;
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 color;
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
}`,h_=`uniform float rotation;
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
}`,u_=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:D0,alphahash_pars_fragment:N0,alphamap_fragment:U0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:k0,aomap_pars_fragment:z0,batching_pars_vertex:G0,batching_vertex:V0,begin_vertex:H0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:K0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:eg,color_vertex:tg,common:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:ag,emissivemap_pars_fragment:og,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:dg,envmap_pars_vertex:fg,envmap_physical_pars_fragment:wg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:xg,fog_pars_fragment:_g,gradientmap_pars_fragment:vg,lightmap_pars_fragment:yg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Eg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:Dg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:kg,map_pars_fragment:zg,map_particle_fragment:Gg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:$g,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:Kg,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:ex,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ax,packing:ox,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:hx,dithering_pars_fragment:ux,roughnessmap_fragment:dx,roughnessmap_pars_fragment:fx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:_x,skinning_pars_vertex:vx,skinning_vertex:yx,skinnormal_vertex:Mx,specularmap_fragment:Sx,specularmap_pars_fragment:bx,tonemapping_fragment:wx,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Ex,uv_pars_fragment:Rx,uv_pars_vertex:Cx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Lx,background_frag:Dx,backgroundCube_vert:Nx,backgroundCube_frag:Ux,cube_vert:Fx,cube_frag:Ox,depth_vert:Bx,depth_frag:kx,distance_vert:zx,distance_frag:Gx,equirect_vert:Vx,equirect_frag:Hx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:$x,meshlambert_frag:Zx,meshmatcap_vert:Jx,meshmatcap_frag:Kx,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:e_,meshphong_frag:t_,meshphysical_vert:n_,meshphysical_frag:i_,meshtoon_vert:s_,meshtoon_frag:r_,points_vert:a_,points_frag:o_,shadow_vert:l_,shadow_frag:c_,sprite_vert:h_,sprite_frag:u_},Da=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wt(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ni});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=$t),new xr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},dc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xr(1,10,null),this._boxMesh=new st(new Wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Fi||e.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fc(i,e,t){return new Da(i,{minFilter:yi,generateMipmaps:e,type:ii,colorSpace:Kr,depthBuffer:t})}function br(i,e,t){return new zt({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:mn,blending:Ni,depthTest:!1,depthWrite:!1})}function Rf(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cf(i){return br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d_=256,If=256,f_=512,lu=class{constructor(e){this._cubeMapGenerator=new dc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(cc(6/r),16),d_),o=Math.min(2*a,If),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fc(a,!1,!1),n.texture.minFilter=$t);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=p_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Fi||e.mapping===is?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cc(s),If),f_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function p_(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Oe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},bi={basic:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Mn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Mn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Mn([Oe.points,Oe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Mn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Mn([Oe.common,Oe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Mn([Oe.sprite,Oe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Mn([Oe.common,Oe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Mn([Oe.lights,Oe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};bi.physical={uniforms:Mn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var hc={r:0,b:0,g:0},m_=new ht,Jf=new ut;Jf.set(-1,0,0,0,1,0,0,0,1);function g_(i,e,t,n,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Fi||x===is||x===Sa||x===ba)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(R):T=e.get(T)}return T}function g(R){let T=R.background,x=f.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(R,x));let M=R.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==M){let E=T.image;if(!(E&&(T.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new lu(i)),x.renderTarget=p.fromTexture(T,M,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function m(R){let T=!1,x=_(R);x===null?w(a,o):x&&x.isColor&&(w(x,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new st(new Wt(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Cs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=St.getTransfer(x.colorSpace)!==It,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new st(new hn(2,2),new zt({name:"BackgroundMaterial",uniforms:Cs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=St.getTransfer(x.colorSpace)!==It,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,T){R.getRGB(hc,Kh(i)),t.buffers.color.setClear(hc.r,hc.g,hc.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,w(a,o)},render:m,addToRenderList:v,dispose:S}}function x_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,z,P,F,U){let N=!1,I=u(L,F,P,z);r!==I&&(r=I,c(r.object)),N=f(L,F,P,U),N&&p(L,F,P,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,S(L,z,P,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,z,P,F){let U=F.wireframe===!0,N=n[z.id];N===void 0&&(N={},n[z.id]=N);let I=L.isInstancedMesh===!0?L.id:0,H=N[I];H===void 0&&(H={},N[I]=H);let V=H[P.id];V===void 0&&(V={},H[P.id]=V);let Z=V[U];return Z===void 0&&(Z=d(l()),V[U]=Z),Z}function d(L){let z=[],P=[],F=[];for(let U=0;U<t;U++)z[U]=0,P[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:P,attributeDivisors:F,object:L,attributes:{},index:null}}function f(L,z,P,F){let U=r.attributes,N=z.attributes,I=0,H=P.getAttributes();for(let V in H)if(H[V].location>=0){let re=U[V],ge=N[V];if(ge===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor)),re===void 0||re.attribute!==ge||ge&&re.data!==ge.data)return!0;I++}return r.attributesNum!==I||r.index!==F}function p(L,z,P,F){let U={},N=z.attributes,I=0,H=P.getAttributes();for(let V in H)if(H[V].location>=0){let re=N[V];re===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(re=L.instanceColor));let ge={};ge.attribute=re,re&&re.data&&(ge.data=re.data),U[V]=ge,I++}r.attributes=U,r.attributesNum=I,r.index=F}function _(){let L=r.newAttributes;for(let z=0,P=L.length;z<P;z++)L[z]=0}function g(L){m(L,0)}function m(L,z){let P=r.newAttributes,F=r.enabledAttributes,U=r.attributeDivisors;P[L]=1,F[L]===0&&(i.enableVertexAttribArray(L),F[L]=1),U[L]!==z&&(i.vertexAttribDivisor(L,z),U[L]=z)}function v(){let L=r.newAttributes,z=r.enabledAttributes;for(let P=0,F=z.length;P<F;P++)z[P]!==L[P]&&(i.disableVertexAttribArray(P),z[P]=0)}function w(L,z,P,F,U,N,I){I===!0?i.vertexAttribIPointer(L,z,P,U,N):i.vertexAttribPointer(L,z,P,F,U,N)}function S(L,z,P,F){_();let U=F.attributes,N=P.getAttributes(),I=z.defaultAttributeValues;for(let H in N){let V=N[H];if(V.location>=0){let Z=U[H];if(Z===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let re=Z.normalized,ge=Z.itemSize,Q=e.get(Z);if(Q===void 0)continue;let J=Q.buffer,ae=Q.type,Se=Q.bytesPerElement,We=ae===i.INT||ae===i.UNSIGNED_INT||Z.gpuType===Al;if(Z.isInterleavedBufferAttribute){let we=Z.data,Ze=we.isInterleavedBuffer===!0?we.stride:we.itemSize,_t=Z.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Qe=0;Qe<V.locationSize;Qe++)m(V.location+Qe,we.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Qe=0;Qe<V.locationSize;Qe++)g(V.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Qe=0;Qe<V.locationSize;Qe++)w(V.location+Qe,ge/V.locationSize,ae,re,Ze*Se,(_t+ge/V.locationSize*Qe)*Se,We)}else{if(Z.isInstancedBufferAttribute){for(let we=0;we<V.locationSize;we++)m(V.location+we,Z.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let we=0;we<V.locationSize;we++)g(V.location+we);i.bindBuffer(i.ARRAY_BUFFER,J);for(let we=0;we<V.locationSize;we++)w(V.location+we,ge/V.locationSize,ae,re,ge*Se,ge/V.locationSize*we*Se,We)}}else if(I!==void 0){let re=I[H];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(V.location,re);break;case 3:i.vertexAttrib3fv(V.location,re);break;case 4:i.vertexAttrib4fv(V.location,re);break;default:i.vertexAttrib1fv(V.location,re)}}}}v()}function R(){E();for(let L in n){let z=n[L];for(let P in z){let F=z[P];for(let U in F){let N=F[U];for(let I in N)h(N[I].object),delete N[I];delete F[U]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let z=n[L.id];for(let P in z){let F=z[P];for(let U in F){let N=F[U];for(let I in N)h(N[I].object),delete N[I];delete F[U]}}delete n[L.id]}function x(L){for(let z in n){let P=n[z];for(let F in P){let U=P[F];if(U[L.id]===void 0)continue;let N=U[L.id];for(let I in N)h(N[I].object),delete N[I];delete U[L.id]}}}function M(L){for(let z in n){let P=n[z],F=L.isInstancedMesh===!0?L.id:0,U=P[F];if(U!==void 0){for(let N in U){let I=U[N];for(let H in I)h(I[H].object),delete I[H];delete U[N]}delete P[F],Object.keys(P).length===0&&delete n[z]}}}function E(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function __(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==En&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ln&&x!==yn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:R,samples:T}}function y_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ti,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,w=v*4,S=m.clippingState||null;l.value=S,S=h(p,d,w,f);for(let R=0;R!==w;++R)S[R]=t[R];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,S=f;w!==_;++w,S+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Pf=256,M_=3,S_=20,Kf=256,jf=16,b_=3,w_=new k,T_=new $e,Sr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=w_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(T_));let g=new xr(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pf,cc(e))}_fromTexture(e,t){e.mapping===Fi||e.mapping===is?this._setSize(e.image.length===0?Pf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fc(e,!1,!1),n=Math.log2(e)-M_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=A_(),this._integrationMaterial=E_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-b_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=R_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function A_(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function E_(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function R_(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S_}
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
	`)}function C_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Sa||f===ba)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Da(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Sa||f===ba,_=f===Fi||f===is;if(p||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Sr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Sr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Sa?d.mapping=Fi:f===ba&&(d.mapping=is),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function I_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function P_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,w=g.count>=65535?rr:sr,S=new w(Math.ceil(v/3)*6,1),R=S.array;if(_!==null){let x=_.array;m=_.version;for(let M=0,E=0;M<v;M+=3){let A=x[M+0],L=x[M+1],z=x[M+2];R[E++]=A,R[E++]=L,R[E++]=L,R[E++]=z,R[E++]=z,R[E++]=A}}else{m=g.version;for(let x=0,M=0;x<v;x+=3){let E=x+0,A=x+1,L=x+2;R[M++]=E,R[M++]=A,R[M++]=A,R[M++]=L,R[M++]=L,R[M++]=E}}S.version=m;let T=r.get(p);T&&e.remove(T),r.set(p,S)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function L_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function D_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function N_(i,e,t){let n=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let S=o.attributes.position.count*w,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*R*4*u),x=new fs(T,S,R,u);x.type=yn,x.needsUpdate=!0;let M=w*4;for(let A=0;A<u;A++){let L=g[A],z=m[A],P=v[A],F=S*R*4*A;for(let U=0;U<L.count;U++){let N=U*M;f===!0&&(s.fromBufferAttribute(L,U),T[F+N+0]=s.x,T[F+N+1]=s.y,T[F+N+2]=s.z,T[F+N+3]=0),p===!0&&(s.fromBufferAttribute(z,U),T[F+N+4]=s.x,T[F+N+5]=s.y,T[F+N+6]=s.z,T[F+N+7]=0),_===!0&&(s.fromBufferAttribute(P,U),T[F+N+8]=s.x,T[F+N+9]=s.y,T[F+N+10]=s.z,T[F+N+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ee(S,R)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function U_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var F_={[Ch]:"LINEAR_TONE_MAPPING",[Ih]:"REINHARD_TONE_MAPPING",[Ph]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Ma]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function O_(i,e,t,n,s,r){let a=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Dt;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let u=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new st(h,u),f=new ws(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,w=[],S=!1,R=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let M=0;M<w.length;M++){let E=w[M];E.setSize&&E.setSize(T,x)}},this.setEffects=function(T){w=T,S=w.length>0&&w[0].isRenderPass===!0;let x=a.width,M=a.height;w.length>0&&o===null&&(o=new Tn(x,M,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(x,M,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(A=>A.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ni(x,M),r===!0&&(c.format=Mi,c.type=Es)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let A=0;A<w.length;A++){let L=w[A];L.setSize&&L.setSize(x,M),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,x){if(g||T.toneMapping===vi&&w.length===0)return!1;if(v=x,x!==null){let M=x.width,E=x.height;(a.width!==M||a.height!==E)&&this.setSize(M,E)}return S===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=m,g=!0;let x=performance.now(),M=(x-R)/1e3;R=x;let E=a,A=o;for(let L=0;L<w.length;L++){let z=w[L];z.enabled!==!1&&(z.render(T,A,E,M),z.needsSwap!==!1&&(E=A,A=A===o?l:o))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,u.defines={},St.getTransfer(p)===It&&(u.defines.SRGB_TRANSFER="");let L=F_[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,T.setRenderTarget(v),T.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Qf=new fn,ep=new ni(1,1),tp=new sa(1),np=new fs,ip=new Qo,sp=new ia,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mc(i,e){let t=Df[e];t===void 0&&(t=new Int32Array(e),Df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function B_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function V_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),an(t,n)}}function H_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),an(t,n)}}function W_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),an(t,n)}}function X_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function gc(i){return i.version===0&&(i.compareFunction=Xh,i.needsUpdate=!0),i}function Q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gc(ep):r=Qf,t.setTexture2D(e||r,s)}function e1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ip,s)}function t1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gc(tp):r=sp,t.setTextureCube(e||r,s)}function n1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||np,s)}function i1(i){switch(i){case 5126:return B_;case 35664:return k_;case 35665:return z_;case 35666:return G_;case 35674:return V_;case 35675:return H_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return $_;case 5125:return Z_;case 36294:return J_;case 36295:return K_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return n1}}function s1(i,e){i.uniform1fv(this.addr,e)}function r1(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function a1(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function o1(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function l1(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c1(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function h1(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u1(i,e){i.uniform1iv(this.addr,e)}function d1(i,e){i.uniform2iv(this.addr,e)}function f1(i,e){i.uniform3iv(this.addr,e)}function p1(i,e){i.uniform4iv(this.addr,e)}function m1(i,e){i.uniform1uiv(this.addr,e)}function g1(i,e){i.uniform2uiv(this.addr,e)}function x1(i,e){i.uniform3uiv(this.addr,e)}function _1(i,e){i.uniform4uiv(this.addr,e)}function v1(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=gc(ep):a=Qf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function y1(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ip,r[a])}function M1(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=gc(tp):a=sp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function S1(i,e,t){let n=this.cache,s=e.length,r=mc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||np,r[a])}function b1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return a1;case 35666:return o1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return x1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return S1}}var cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i1(t.type)}},hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b1(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function Of(i,e){i.seq.push(e),i.map[e.id]=e}function w1(i,e,t){let n=i.name,s=n.length;for(au.lastIndex=0;;){let r=au.exec(n),a=au.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Of(t,c===void 0?new cu(o,i,e):new hu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new uu(o),Of(t,u)),t=u}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);w1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var T1=37297,A1=0;function E1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kf=new ut;function R1(i){St._getMatrix(kf,St.workingColorSpace,i);let e=`mat3( ${kf.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+E1(i.getShaderSource(e),o)}else return r}function C1(i,e){let t=R1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I1={[Ch]:"Linear",[Ih]:"Reinhard",[Ph]:"Cineon",[Lh]:"ACESFilmic",[Nh]:"AgX",[Ma]:"Neutral",[Dh]:"Custom"};function P1(i,e){let t=I1[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new k;function L1(){St.getLuminanceCoefficients(uc);let i=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function N1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function La(i){return i!==""}function Gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(i){return i.replace(F1,O1)}function O1(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return du(t)}var B1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(B1,k1)}function k1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var z1={[Ts]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function G1(i){return z1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V1={[is]:"ENVMAP_MODE_REFRACTION"};function H1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W1={[wl]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function X1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W1[i.combine]||"ENVMAP_BLENDING_NONE"}function q1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=G1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H1(t),u=X1(t),d=D1(t),f=N1(r),p=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(La).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(La).join(`
`),g.length>0&&(g+=`
`)):(_=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),g=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?mt.tonemapping_pars_fragment:"",t.toneMapping!==vi?P1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,C1("linearToOutputTexel",t.outputColorSpace),L1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),a=du(a),a=Gf(a,t),a=Vf(a,t),o=du(o),o=Gf(o,t),o=Vf(o,t),a=Hf(a),o=Hf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+a,w=m+g+o,S=Bf(s,s.VERTEX_SHADER,v),R=Bf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(R)||"",F=L.trim(),U=z.trim(),N=P.trim(),I=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,R);else{let V=zf(s,S,"vertex"),Z=zf(s,R,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+V+`
`+Z)}else F!==""?tt("WebGLProgram: Program Info Log:",F):(U===""||N==="")&&(H=!1);H&&(A.diagnostics={runnable:I,programLog:F,vertexShader:{log:U,prefix:_},fragmentShader:{log:N,prefix:g}})}s.deleteShader(S),s.deleteShader(R),x=new Mr(s,p),M=U1(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,T1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}var Y1=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pu(e),t.set(e,n)),n}},pu=class{constructor(e){this.id=Y1++,this.code=e,this.usedTimes=0}};function $1(i){return i===ss||i===Ra||i===Ca}function Z1(i,e,t,n,s,r){let a=new tr,o=new fu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,E,A,L,z){let P=A.fog,F=L.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=e.get(x.envMap||U,N),H=d[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&tt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,re=Z!==void 0?Z.length:0,ge=0;F.morphAttributes.position!==void 0&&(ge=1),F.morphAttributes.normal!==void 0&&(ge=2),F.morphAttributes.color!==void 0&&(ge=3);let Q,J,ae,Se;if(H){let Ae=bi[H];Q=Ae.vertexShader,J=Ae.fragmentShader}else{Q=x.vertexShader,J=x.fragmentShader;let Ae=o.getVertexShaderStage(x),Ke=o.getFragmentShaderStage(x);o.update(x,Ae,Ke),ae=Ae.id,Se=Ke.id}let We=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Ze=L.isInstancedMesh===!0,_t=L.isBatchedMesh===!0,Qe=!!x.map,ot=!!x.matcap,at=!!I,oe=at&&I.isPMREMTexture===!0,ye=!!x.aoMap,fe=!!x.lightMap,Ne=!!x.bumpMap&&x.wireframe===!1,Ce=!!x.normalMap,it=!!x.displacementMap,qe=!!x.emissiveMap,ne=!!x.metalnessMap,$=!!x.roughnessMap,xe=x.anisotropy>0,B=x.clearcoat>0,Ye=x.diffuseRoughness>0,Xe=x.dispersion>0,dt=x.retroreflectivity>0,ue=x.iridescence>0,ze=x.sheen>0,Pe=x.transmission>0,nt=xe&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,b=B&&!!x.clearcoatNormalMap,G=B&&!!x.clearcoatRoughnessMap,ce=Ye&&!!x.diffuseRoughnessMap,K=ue&&!!x.iridescenceMap,pe=ue&&!!x.iridescenceThicknessMap,de=ze&&!!x.sheenColorMap,j=ze&&!!x.sheenRoughnessMap,te=!!x.specularMap,Re=!!x.specularColorMap,ke=!!x.specularIntensityMap,O=Pe&&!!x.transmissionMap,ee=Pe&&!!x.thicknessMap,se=!!x.gradientMap,be=!!x.alphaMap,Le=x.alphaTest>0,he=!!x.alphaHash,De=!!x.extensions,ie=vi;x.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Je=oe?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ue={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:Q,fragmentShader:J,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:_t,batchingColor:_t&&L._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&L.instanceColor!==null,instancingMorph:Ze&&L.morphTexture!==null,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Qe,matcap:ot,envMap:at,envMapMode:at&&I.mapping,envMapPMREM:oe,envMapMaxLod:oe?Je.length-1:null,envMapSize:oe?Je[0].width:null,aoMap:ye,lightMap:fe,bumpMap:Ne,normalMap:Ce,displacementMap:it,emissiveMap:qe,normalMapObjectSpace:Ce&&x.normalMapType===lf,normalMapTangentSpace:Ce&&x.normalMapType===Ia,packedNormalMap:Ce&&x.normalMapType===Ia&&$1(x.normalMap.format),metalnessMap:ne,roughnessMap:$,anisotropy:xe,anisotropyMap:nt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Ye,diffuseRoughnessMap:ce,dispersion:Xe,retroreflection:dt,iridescence:ue,iridescenceMap:K,iridescenceThicknessMap:pe,sheen:ze,sheenColorMap:de,sheenRoughnessMap:j,specularMap:te,specularColorMap:Re,specularIntensityMap:ke,transmission:Pe,transmissionMap:O,thicknessMap:ee,gradientMap:se,opaque:x.transparent===!1&&x.blending===vr&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:Le,alphaHash:he,combine:x.combine,mapUv:Qe&&f(x.map.channel),aoMapUv:ye&&f(x.aoMap.channel),lightMapUv:fe&&f(x.lightMap.channel),bumpMapUv:Ne&&f(x.bumpMap.channel),normalMapUv:Ce&&f(x.normalMap.channel),displacementMapUv:it&&f(x.displacementMap.channel),emissiveMapUv:qe&&f(x.emissiveMap.channel),metalnessMapUv:ne&&f(x.metalnessMap.channel),roughnessMapUv:$&&f(x.roughnessMap.channel),anisotropyMapUv:nt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:te&&f(x.specularMap.channel),specularColorMapUv:Re&&f(x.specularColorMap.channel),specularIntensityMapUv:ke&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:ee&&f(x.thicknessMap.channel),alphaMapUv:be&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ce||xe),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Qe||be),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Ce===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Qe&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:qe&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:De&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&x.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)M.push(E),M.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let M=d[x.type],E;if(M){let A=bi[M];E=Tf.clone(A.uniforms)}else E=x.uniforms;return E}function w(x,M){let E=h.get(M);return E!==void 0?++E.usedTimes:(E=new q1(i,M,x,s),c.push(E),h.set(M,E)),E}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:T}}function J1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function K1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,f,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let w=o(d,f,p,_,g,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,f,p,_,g,m){let v=o(d,f,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||K1),n.length>1&&n.sort(f||Xf),s.length>1&&s.sort(f||Xf)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function j1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new qf,i.set(n,[a])):s>=r.length?(a=new qf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new $e};break;case"SpotLight":t={position:new k,direction:new k,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tv=0;function nv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iv(i){let e=new Q1,t=ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ht,a=new ht;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,v=0,w=0,S=0,R=0,T=0,x=0,M=0,E=0;c.sort(nv);for(let L=0,z=c.length;L<z;L++){let P=c[L],F=P.color,U=P.intensity,N=P.distance,I=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ss?I=P.shadow.map.texture:I=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*U,u+=F.g*U,d+=F.b*U;else if(P.isSunLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=I;let re=V.getViewportCount();for(let ge=0;ge<re;ge++)n.sunShadowMatrix[_+ge]=V.getMatrix(ge),n.sunShadowCascade[_+ge]=V._cascadeData[ge];_+=re,p++}n.sun[f]=H,f++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=I,n.directionalShadowMatrix[g]=P.shadow.matrix,R++}n.directional[g]=H,g++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(F).multiplyScalar(U),H.distance=N,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[v]=H;let V=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,V.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[v]=V.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=I,x++}v++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(F).multiplyScalar(U),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=H,w++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let V=P.shadow,Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=H,m++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(U),H.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[S]=H,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==w||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==R||A.numPointShadows!==T||A.numSpotShadows!==x||A.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=w,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=R,A.numPointShadows=T,A.numSpotShadows=x,A.numSpotMaps=M,n.version=tv++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let S=c[v];if(S.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(S.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Yf(i){let e=new iv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yf(i),e.set(s,[o])):r>=a.length?(o=new Yf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ov=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],lv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],$f=new ht,Pa=new k,ou=new k;function cv(i,e,t){let n=new Ki,s=new Ee,r=new Ee,a=new Ct,o=new cl,l=new hl,c={},h=t.maxTextureSize,u={[ns]:mn,[mn]:ns,[un]:un},d=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:rv,fragmentShader:av}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Dt;p.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new st(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let m=this.type;this.render=function(T,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Od&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let E=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ni),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(U=>U.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,U=T.length;F<U;F++){let N=T[F],I=N.shadow;if(I===void 0){tt("WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let H=I.getFrameExtents();s.multiply(H),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,I.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=V,I.map===null||P===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===_r){if(N.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Tn(s.x,s.y,{format:ss,type:ii,minFilter:$t,magFilter:$t,generateMipmaps:!1}),I.map.texture.name=N.name+".shadowMap",I.map.depthTexture=new ni(s.x,s.y,yn),I.map.depthTexture.name=N.name+".shadowMapDepth",I.map.depthTexture.format=gi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=kt,I.map.depthTexture.magFilter=kt}else N.isPointLight?(I.map=new Da(s.x),I.map.depthTexture=new sa(s.x,Vn)):(I.map=new Tn(s.x,s.y),I.map.depthTexture=new ni(s.x,s.y,Vn)),I.map.depthTexture.name=N.name+".shadowMap",I.map.depthTexture.format=gi,this.type===Ts?(I.map.depthTexture.compareFunction=V?Wh:Hh,I.map.depthTexture.minFilter=$t,I.map.depthTexture.magFilter=$t):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=kt,I.map.depthTexture.magFilter=kt);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let Z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();N.isPointLight!==!0&&I.updateMatrices(N,M);let re=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:M.layers;for(let ge=0;ge<Z;ge++){let Q=I.getCamera(ge);if(N.isPointLight){let J=I.camera,ae=I.matrix,Se=N.distance||J.far;Se!==J.far&&(J.far=Se,J.updateProjectionMatrix()),Pa.setFromMatrixPosition(N.matrixWorld),J.position.copy(Pa),ou.copy(J.position),ou.add(ov[ge]),J.up.copy(lv[ge]),J.lookAt(ou),J.updateMatrixWorld(),ae.makeTranslation(-Pa.x,-Pa.y,-Pa.z),$f.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),I._frustum.setFromProjectionMatrix($f,J.coordinateSystem,J.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(I.map),i.clear());let J=I.getViewport(ge);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),z.viewport(a)}n=I.getFrustum(ge),S(x,M,Q,N,re,this.type)}I.isPointLightShadow!==!0&&this.type===_r&&v(I,M),I.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,A,L)};function v(T,x){let M=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Tn(s.x,s.y,{format:ss,type:ii}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,M,f,_,null)}function w(T,x,M,E){let A=null,L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=A.uuid,P=x.uuid,F=c[z];F===void 0&&(F={},c[z]=F);let U=F[P];U===void 0&&(U=A.clone(),F[P]=U,x.addEventListener("dispose",R)),A=U}if(A.visible=x.visible,A.wireframe=x.wireframe,E===_r?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=i.properties.get(A);z.light=M}return A}function S(T,x,M,E,A,L){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===_r)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let F=e.update(T),U=T.material;if(Array.isArray(U)){let N=F.groups;for(let I=0,H=N.length;I<H;I++){let V=N[I],Z=U[V.materialIndex];if(Z&&Z.visible){let re=w(T,Z,E,L);T.onBeforeShadow(i,T,x,M,F,re,V),i.renderBufferDirect(M,null,F,re,T,V),T.onAfterShadow(i,T,x,M,F,re,V)}}}else if(U.visible){let N=w(T,U,E,L);T.onBeforeShadow(i,T,x,M,F,N,null),i.renderBufferDirect(M,null,F,N,T,null),T.onAfterShadow(i,T,x,M,F,N,null)}}let P=T.children;for(let F=0,U=P.length;F<U;F++)S(P[F],x,M,E,A,L)}function R(T){T.target.removeEventListener("dispose",R);for(let M in c){let E=c[M],A=T.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function hv(i,e){function t(){let O=!1,ee=new Ct,se=null,be=new Ct(0,0,0,0);return{setMask:function(Le){se!==Le&&!O&&(i.colorMask(Le,Le,Le,Le),se=Le)},setLocked:function(Le){O=Le},setClear:function(Le,he,De,ie,Je){Je===!0&&(Le*=ie,he*=ie,De*=ie),ee.set(Le,he,De,ie),be.equals(ee)===!1&&(i.clearColor(Le,he,De,ie),be.copy(ee))},reset:function(){O=!1,se=null,be.set(-1,0,0,0)}}}function n(){let O=!1,ee=!1,se=null,be=null,Le=null;return{setReversed:function(he){if(ee!==he){let De=e.get("EXT_clip_control");he?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ee=he;let ie=Le;Le=null,this.setClear(ie)}},getReversed:function(){return ee},setTest:function(he){he?we(i.DEPTH_TEST):Ze(i.DEPTH_TEST)},setMask:function(he){se!==he&&!O&&(i.depthMask(he),se=he)},setFunc:function(he){if(ee&&(he=vf[he]),be!==he){switch(he){case Vo:i.depthFunc(i.NEVER);break;case Js:i.depthFunc(i.ALWAYS);break;case Ho:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=he}},setLocked:function(he){O=he},setClear:function(he){Le!==he&&(Le=he,ee&&(he=1-he),i.clearDepth(he))},reset:function(){O=!1,se=null,be=null,Le=null,ee=!1}}}function s(){let O=!1,ee=null,se=null,be=null,Le=null,he=null,De=null,ie=null,Je=null;return{setTest:function(Ue){O||(Ue?we(i.STENCIL_TEST):Ze(i.STENCIL_TEST))},setMask:function(Ue){ee!==Ue&&!O&&(i.stencilMask(Ue),ee=Ue)},setFunc:function(Ue,Ae,Ke){(se!==Ue||be!==Ae||Le!==Ke)&&(i.stencilFunc(Ue,Ae,Ke),se=Ue,be=Ae,Le=Ke)},setOp:function(Ue,Ae,Ke){(he!==Ue||De!==Ae||ie!==Ke)&&(i.stencilOp(Ue,Ae,Ke),he=Ue,De=Ae,ie=Ke)},setLocked:function(Ue){O=Ue},setClear:function(Ue){Je!==Ue&&(i.clearStencil(Ue),Je=Ue)},reset:function(){O=!1,ee=null,se=null,be=null,Le=null,he=null,De=null,ie=null,Je=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,w=null,S=null,R=null,T=null,x=null,M=new $e(0,0,0),E=0,A=!1,L=null,z=null,P=null,F=null,U=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,H=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),I=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),I=H>=2);let Z=null,re={},ge=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),J=new Ct().fromArray(ge),ae=new Ct().fromArray(Q);function Se(O,ee,se,be){let Le=new Uint8Array(4),he=i.createTexture();i.bindTexture(O,he),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<se;De++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(ee+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return he}let We={};We[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),We[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),We[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(Ks),Ce(!1),it(wh),we(i.CULL_FACE),fe(Ni);function we(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ze(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function _t(O,ee){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ee&&d[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),d[i.DRAW_FRAMEBUFFER]=ee,d[i.READ_FRAMEBUFFER]=ee,!0):d[O]===ee?!1:(i.bindFramebuffer(O,ee),d[O]=ee,!0)}function Qe(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function ot(O,ee){let se=p,be=!1;if(O){se=f.get(ee),se===void 0&&(se=[],f.set(ee,se));let Le=O.textures;if(se.length!==Le.length||se[0]!==i.COLOR_ATTACHMENT0){for(let he=0,De=Le.length;he<De;he++)se[he]=i.COLOR_ATTACHMENT0+he;se.length=Le.length,be=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,be=!0);be&&i.drawBuffers(se)}function at(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let oe={[As]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};oe[Gd]=i.MIN,oe[Vd]=i.MAX;let ye={[Hd]:i.ZERO,[Wd]:i.ONE,[Xd]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[Kd]:i.SRC_ALPHA_SATURATE,[Zd]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[Rh]:i.ONE_MINUS_SRC_ALPHA,[Jd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[jd]:i.CONSTANT_COLOR,[Qd]:i.ONE_MINUS_CONSTANT_COLOR,[ef]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(O,ee,se,be,Le,he,De,ie,Je,Ue){if(O===Ni){g===!0&&(Ze(i.BLEND),g=!1);return}if(g===!1&&(we(i.BLEND),g=!0),O!==Bd){if(O!==m||Ue!==A){if((v!==As||R!==As)&&(i.blendEquation(i.FUNC_ADD),v=As,R=As),Ue)switch(O){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",O);break}else switch(O){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",O);break}w=null,S=null,T=null,x=null,M.set(0,0,0),E=0,m=O,A=Ue}return}Le=Le||ee,he=he||se,De=De||be,(ee!==v||Le!==R)&&(i.blendEquationSeparate(oe[ee],oe[Le]),v=ee,R=Le),(se!==w||be!==S||he!==T||De!==x)&&(i.blendFuncSeparate(ye[se],ye[be],ye[he],ye[De]),w=se,S=be,T=he,x=De),(ie.equals(M)===!1||Je!==E)&&(i.blendColor(ie.r,ie.g,ie.b,Je),M.copy(ie),E=Je),m=O,A=!1}function Ne(O,ee){O.side===un?Ze(i.CULL_FACE):we(i.CULL_FACE);let se=O.side===mn;ee&&(se=!se),Ce(se),O.blending===vr&&O.transparent===!1?fe(Ni):fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let be=O.stencilWrite;o.setTest(be),be&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ne(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function it(O){O!==Ud?(we(i.CULL_FACE),O!==z&&(O===wh?i.cullFace(i.BACK):O===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ze(i.CULL_FACE),z=O}function qe(O){O!==P&&(I&&i.lineWidth(O),P=O)}function ne(O,ee,se){O?(we(i.POLYGON_OFFSET_FILL),(F!==ee||U!==se)&&(F=ee,U=se,a.getReversed()&&(ee=-ee,se=-se),i.polygonOffset(ee,se))):Ze(i.POLYGON_OFFSET_FILL)}function $(O){O?we(i.SCISSOR_TEST):Ze(i.SCISSOR_TEST)}function xe(O){O===void 0&&(O=i.TEXTURE0+N-1),Z!==O&&(i.activeTexture(O),Z=O)}function B(O,ee,se){se===void 0&&(Z===null?se=i.TEXTURE0+N-1:se=Z);let be=re[se];be===void 0&&(be={type:void 0,texture:void 0},re[se]=be),(be.type!==O||be.texture!==ee)&&(Z!==se&&(i.activeTexture(se),Z=se),i.bindTexture(O,ee||We[O]),be.type=O,be.texture=ee)}function Ye(){let O=re[Z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function ue(){try{i.texSubImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function ze(){try{i.texSubImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function C(){try{i.texStorage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function b(){try{i.texStorage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function G(){try{i.texImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function ce(){try{i.texImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function K(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function pe(O,ee){u[O]!==ee&&(i.pixelStorei(O,ee),u[O]=ee)}function de(O){J.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function j(O){ae.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ae.copy(O))}function te(O,ee){let se=c.get(ee);se===void 0&&(se=new WeakMap,c.set(ee,se));let be=se.get(O);be===void 0&&(be=i.getUniformBlockIndex(ee,O.name),i.uniformBlockBinding(ee,be,be),se.set(O,be))}function Re(O,ee,se){let Le=c.get(ee).get(O);l[Le]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,se),l[Le]=se)}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,re={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,w=null,S=null,R=null,T=null,x=null,M=new $e(0,0,0),E=0,A=!1,L=null,z=null,P=null,F=null,U=null,J.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:Ze,bindFramebuffer:_t,getBoundFramebuffer:Qe,drawBuffers:ot,useProgram:at,setBlending:fe,setMaterial:Ne,setFlipSided:Ce,setCullFace:it,setLineWidth:qe,setPolygonOffset:ne,setScissorTest:$,activeTexture:xe,bindTexture:B,unbindTexture:Ye,compressedTexImage2D:Xe,compressedTexImage3D:dt,texImage2D:G,texImage3D:ce,pixelStorei:pe,getParameter:K,updateUBOMapping:te,uniformBlockBinding:Re,texStorage2D:C,texStorage3D:b,texSubImage2D:ue,texSubImage3D:ze,compressedTexSubImage2D:Pe,compressedTexSubImage3D:nt,scissor:de,viewport:j,reset:ke}}function uv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return g?new OffscreenCanvas(C,b):Qr("canvas")}function v(C,b,G){let ce=1,K=nt(C);if((K.width>G||K.height>G)&&(ce=G/Math.max(K.width,K.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(ce*K.width),de=Math.floor(ce*K.height);d===void 0&&(d=m(pe,de));let j=b?m(pe,de):d;return j.width=pe,j.height=de,j.getContext("2d").drawImage(C,0,0,pe,de),tt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+pe+"x"+de+")."),j}else return"data"in C&&tt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function w(C){return C.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,b,G,ce,K,pe=!1){if(C!==null){if(i[C]!==void 0)return i[C];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;ce&&(de=e.get("EXT_texture_norm16"),de||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&de&&(j=de.R16_EXT),G===i.SHORT&&de&&(j=de.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),b===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&de&&(j=de.RG16_EXT),G===i.SHORT&&de&&(j=de.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&de&&(j=de.RGB16_EXT),G===i.SHORT&&de&&(j=de.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let te=pe?jr:St.getTransfer(K);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=te===It?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&de&&(j=de.RGBA16_EXT),G===i.SHORT&&de&&(j=de.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,b){let G;return C?b===null||b===Vn||b===Es?G=i.DEPTH24_STENCIL8:b===yn?G=i.DEPTH32F_STENCIL8:b===yr&&(G=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vn||b===Es?G=i.DEPTH_COMPONENT24:b===yn?G=i.DEPTH_COMPONENT32F:b===yr&&(G=i.DEPTH_COMPONENT16),G}function M(C,b){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==kt&&C.minFilter!==$t?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),_.register(C,b,b)}function A(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function L(C){P(C.target)}function z(C){F(C.target)}function P(C){C.removeEventListener("dispose",L),A(C),N(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",z),A(C),H(C)}function U(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):P(b))}p.clear(),u.clear()}function N(C){let b=n.get(C);if(b.__webglInit===void 0)return;let G=C.source,ce=f.get(G);if(ce){let K=ce[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&I(C),Object.keys(ce).length===0&&f.delete(G)}n.remove(C)}function I(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let G=C.source,ce=f.get(G);delete ce[b.__cacheKey],a.memory.textures--}function H(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&P(G),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let pe=0;pe<b.__webglFramebuffer[K].length;pe++)i.deleteFramebuffer(b.__webglFramebuffer[K][pe]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ce=C.textures;for(let K=0,pe=ce.length;K<pe;K++){let de=n.get(ce[K]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ce[K])}n.remove(C)}let V=0;function Z(){V=0}function re(){return V}function ge(C){V=C}function Q(){let C=V;return C>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function J(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ae(C,b){let G=n.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ce=C.image;if(ce===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function Se(C,b){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){fe(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function We(C,b){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){fe(G,C,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function we(C,b){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Ne(G,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let Ze={[Di]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[$o]:i.MIRRORED_REPEAT},_t={[kt]:i.NEAREST,[Tl]:i.NEAREST_MIPMAP_NEAREST,[Fh]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[af]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Qe={[hf]:i.NEVER,[Xh]:i.ALWAYS,[uf]:i.LESS,[Hh]:i.LEQUAL,[df]:i.EQUAL,[Wh]:i.GEQUAL,[ff]:i.GREATER,[pf]:i.NOTEQUAL};function ot(C,b){let G=b.magFilter,ce=b.minFilter;if(b.type===yn&&b.format!==gi&&b.format!==Mi&&e.has("OES_texture_float_linear")===!1&&((G!==kt||ce!==kt&&ce!==Tl)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=kt,ce=ce!==kt&&ce!==$t&&b.mipmaps.length>0?Tl:kt),i.texParameteri(C,i.TEXTURE_WRAP_S,Ze[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ze[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ze[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,_t[G]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,_t[ce]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Qe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kt||b.minFilter!==Fh&&b.minFilter!==yi||b.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function at(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",L),E(b));let ce=b.source,K=f.get(ce);K===void 0&&(K={},f.set(ce,K));let pe=J(b);if(pe!==C.__cacheKey){K[pe]===void 0&&(K[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),K[pe].usedTimes++;let de=K[C.__cacheKey];de!==void 0&&(K[C.__cacheKey].usedTimes--,de.usedTimes===0&&I(b)),C.__cacheKey=pe,C.__webglTexture=K[pe].texture}return G}function oe(C,b,G){return Math.floor(Math.floor(C/G)/b)}function ye(C,b,G,ce){let pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,ce,b.data);else{pe.sort((ke,O)=>ke.start-O.start);let de=0;for(let ke=1;ke<pe.length;ke++){let O=pe[de],ee=pe[ke],se=O.start+O.count,be=oe(ee.start,b.width,4),Le=oe(O.start,b.width,4);ee.start<=se+1&&be===Le&&oe(ee.start+ee.count-1,b.width,4)===be?O.count=Math.max(O.count,ee.start+ee.count-O.start):(++de,pe[de]=ee)}pe.length=de+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ke=0,O=pe.length;ke<O;ke++){let ee=pe[ke],se=Math.floor(ee.start/4),be=Math.ceil(ee.count/4),Le=se%b.width,he=Math.floor(se/b.width),De=be,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,Le,he,De,ie,G,ce,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function fe(C,b,G){let ce=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=i.TEXTURE_3D);let K=at(C,b),pe=b.source;t.bindTexture(ce,C.__webglTexture,i.TEXTURE0+G);let de=n.get(pe);if(pe.version!==de.__version||K===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ie=St.getPrimaries(St.workingColorSpace),Je=b.colorSpace===si?null:St.getPrimaries(b.colorSpace),Ue=b.colorSpace===si||ie===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let te=v(b.image,!1,s.maxTextureSize);te=Pe(b,te);let Re=r.convert(b.format,b.colorSpace),ke=r.convert(b.type),O=T(b.internalFormat,Re,ke,b.normalized,b.colorSpace,b.isVideoTexture);ot(ce,b);let ee,se=b.mipmaps,be=b.isVideoTexture!==!0,Le=de.__version===void 0||K===!0,he=pe.dataReady,De=M(b,te);if(b.isDepthTexture)O=x(b.format===Mi,b.type),Le&&(be?t.texStorage2D(i.TEXTURE_2D,1,O,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,O,te.width,te.height,0,Re,ke,null));else if(b.isDataTexture)if(se.length>0){be&&Le&&t.texStorage2D(i.TEXTURE_2D,De,O,se[0].width,se[0].height);for(let ie=0,Je=se.length;ie<Je;ie++)ee=se[ie],be?he&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ee.width,ee.height,Re,ke,ee.data):t.texImage2D(i.TEXTURE_2D,ie,O,ee.width,ee.height,0,Re,ke,ee.data);b.generateMipmaps=!1}else be?(Le&&t.texStorage2D(i.TEXTURE_2D,De,O,te.width,te.height),he&&ye(b,te,Re,ke)):t.texImage2D(i.TEXTURE_2D,0,O,te.width,te.height,0,Re,ke,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){be&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,O,se[0].width,se[0].height,te.depth);for(let ie=0,Je=se.length;ie<Je;ie++)if(ee=se[ie],b.format!==En)if(Re!==null)if(be){if(he)if(b.layerUpdates.size>0){let Ue=eu(ee.width,ee.height,b.format,b.type);for(let Ae of b.layerUpdates){let Ke=ee.data.subarray(Ae*Ue/ee.data.BYTES_PER_ELEMENT,(Ae+1)*Ue/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Ae,ee.width,ee.height,1,Re,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ee.width,ee.height,te.depth,Re,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,O,ee.width,ee.height,te.depth,0,ee.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ee.width,ee.height,te.depth,Re,ke,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,O,ee.width,ee.height,te.depth,0,Re,ke,ee.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{be&&Le&&t.texStorage2D(i.TEXTURE_2D,De,O,se[0].width,se[0].height);for(let ie=0,Je=se.length;ie<Je;ie++)ee=se[ie],b.format!==En?Re!==null?be?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,ee.width,ee.height,Re,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,O,ee.width,ee.height,0,ee.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?he&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ee.width,ee.height,Re,ke,ee.data):t.texImage2D(i.TEXTURE_2D,ie,O,ee.width,ee.height,0,Re,ke,ee.data)}else if(b.isDataArrayTexture)if(be){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,O,te.width,te.height,te.depth),he)if(b.layerUpdates.size>0){let ie=eu(te.width,te.height,b.format,b.type);for(let Je of b.layerUpdates){let Ue=te.data.subarray(Je*ie/te.data.BYTES_PER_ELEMENT,(Je+1)*ie/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,te.width,te.height,1,Re,ke,Ue)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Re,ke,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,te.width,te.height,te.depth,0,Re,ke,te.data);else if(b.isData3DTexture)be?(Le&&t.texStorage3D(i.TEXTURE_3D,De,O,te.width,te.height,te.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Re,ke,te.data)):t.texImage3D(i.TEXTURE_3D,0,O,te.width,te.height,te.depth,0,Re,ke,te.data);else if(b.isFramebufferTexture){if(Le)if(be)t.texStorage2D(i.TEXTURE_2D,De,O,te.width,te.height);else{let ie=te.width,Je=te.height;for(let Ue=0;Ue<De;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,O,ie,Je,0,Re,ke,null),ie>>=1,Je>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ie){ie.appendChild(te),u.add(b),ie.onpaint=Ke=>{let Ot=Ke.changedElements;for(let Nn of u)Ot.includes(Nn.image)&&(Nn.needsUpdate=!0)},ie.requestPaint();return}let Je;try{Je=ie.getElementImageDefaultSize(te)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;ie.requestPaint();return}let Ue=Math.ceil(Je.width),Ae=Math.ceil(Je.height);if(Ue===0||Ae===0)return;(Le||C.__width!==Ue||C.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ue,C.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Ue,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(be&&Le){let ie=nt(se[0]);t.texStorage2D(i.TEXTURE_2D,De,O,ie.width,ie.height)}for(let ie=0,Je=se.length;ie<Je;ie++)ee=se[ie],be?he&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Re,ke,ee):t.texImage2D(i.TEXTURE_2D,ie,O,Re,ke,ee);b.generateMipmaps=!1}else if(be){if(Le){let ie=nt(te);t.texStorage2D(i.TEXTURE_2D,De,O,ie.width,ie.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,ke,te)}else t.texImage2D(i.TEXTURE_2D,0,O,Re,ke,te);w(b)&&b.mipmapsAutoUpdate===!0&&S(ce),de.__version=pe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ne(C,b,G){if(b.image.length!==6)return;let ce=at(C,b),K=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let pe=n.get(K);if(K.version!==pe.__version||ce===!0){t.activeTexture(i.TEXTURE0+G);let de=St.getPrimaries(St.workingColorSpace),j=b.colorSpace===si?null:St.getPrimaries(b.colorSpace),te=b.colorSpace===si||de===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,ke=b.image[0]&&b.image[0].isDataTexture,O=[];for(let Ae=0;Ae<6;Ae++)!Re&&!ke?O[Ae]=v(b.image[Ae],!0,s.maxCubemapSize):O[Ae]=ke?b.image[Ae].image:b.image[Ae],O[Ae]=Pe(b,O[Ae]);let ee=O[0],se=r.convert(b.format,b.colorSpace),be=r.convert(b.type),Le=T(b.internalFormat,se,be,b.normalized,b.colorSpace),he=b.isVideoTexture!==!0,De=pe.__version===void 0||ce===!0,ie=K.dataReady,Je=M(b,ee);ot(i.TEXTURE_CUBE_MAP,b);let Ue;if(b.isDepthTexture){if(Le=x(b.format===Mi,b.type),De)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,ee.width,ee.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Le,ee.width,ee.height,0,se,be,null)}else if(Re){he&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Le,ee.width,ee.height);for(let Ae=0;Ae<6;Ae++){Ue=O[Ae].mipmaps;for(let Ke=0;Ke<Ue.length;Ke++){let Ot=Ue[Ke];b.format!==En?se!==null?he?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke,0,0,Ot.width,Ot.height,se,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke,Le,Ot.width,Ot.height,0,Ot.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke,0,0,Ot.width,Ot.height,se,be,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke,Le,Ot.width,Ot.height,0,se,be,Ot.data)}}}else{if(Ue=b.mipmaps,he&&De){Ue.length>0&&Je++;let Ae=nt(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Le,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(ke){he?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,O[Ae].width,O[Ae].height,se,be,O[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Le,O[Ae].width,O[Ae].height,0,se,be,O[Ae].data);for(let Ke=0;Ke<Ue.length;Ke++){let Nn=Ue[Ke].image[Ae].image;he?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke+1,0,0,Nn.width,Nn.height,se,be,Nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke+1,Le,Nn.width,Nn.height,0,se,be,Nn.data)}}else{he?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,se,be,O[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Le,se,be,O[Ae]);for(let Ke=0;Ke<Ue.length;Ke++){let Ot=Ue[Ke];he?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke+1,0,0,se,be,Ot.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke+1,Le,se,be,Ot.image[Ae])}}}w(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),pe.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ce(C,b,G,ce,K,pe){let de=r.convert(G.format,G.colorSpace),j=r.convert(G.type),te=T(G.internalFormat,de,j,G.normalized,G.colorSpace),Re=n.get(b),ke=n.get(G);if(ke.__renderTarget=b,!Re.__hasExternalTextures){let O=Math.max(1,b.width>>pe),ee=Math.max(1,b.height>>pe);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,pe,te,O,ee,b.depth,0,de,j,null):t.texImage2D(K,pe,te,O,ee,0,de,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ue(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,K,ke.__webglTexture,0,dt(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,K,ke.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(C,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let ce=b.depthTexture,K=ce&&ce.isDepthTexture?ce.type:null,pe=x(b.stencilBuffer,K),de=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(b),pe,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(b),pe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,C)}else{let ce=b.textures;for(let K=0;K<ce.length;K++){let pe=ce[K],de=r.convert(pe.format,pe.colorSpace),j=r.convert(pe.type),te=T(pe.internalFormat,de,j,pe.normalized,pe.colorSpace);ue(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(b),te,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(b),te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(C,b,G){let ce=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(b.depthTexture);K.__renderTarget=b;let pe=ce?b.depthTexture.image[0]:b.depthTexture.image;(!K.__webglTexture||pe.width!==b.width||pe.height!==b.height)&&(pe.width=b.width,pe.height=b.height,b.depthTexture.needsUpdate=!0),ce?we(b.depthTexture,0):ae(b.depthTexture,0);let de=K.__webglTexture,j=dt(b),te=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Re=b.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===gi)ue(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,te,de,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Re,te,de,0);else if(b.depthTexture.format===Mi)ue(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,te,de,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Re,te,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(C){let b=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ce=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ce){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ce.removeEventListener("dispose",K)};ce.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=ce}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let ce=0;ce<6;ce++)qe(b.__webglFramebuffer[ce],C,ce);else C.texture.mipmaps.length>0?qe(b.__webglFramebuffer[0],C,0):qe(b.__webglFramebuffer,C,0);else if(G){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]===void 0)b.__webglDepthbuffer[ce]=i.createRenderbuffer(),it(b.__webglDepthbuffer[ce],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),it(b.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(C,b,G){let ce=n.get(C);b!==void 0&&Ce(ce.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ne(C)}function xe(C){let b=C.texture,G=n.get(C),ce=n.get(b);C.addEventListener("dispose",z),E(C);let K=C.textures,pe=C.isWebGLCubeRenderTarget===!0,de=K.length>1;if(de||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=b.version,a.memory.textures++),pe){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let te=0;te<b.mipmaps.length;te++)G.__webglFramebuffer[j][te]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(de)for(let j=0,te=K.length;j<te;j++){let Re=n.get(K[j]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ue(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<K.length;j++){let te=K[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let Re=r.convert(te.format,te.colorSpace),ke=r.convert(te.type),O=T(te.internalFormat,Re,ke,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),ee=dt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,O,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),it(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ot(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Ce(G.__webglFramebuffer[j][te],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,te);else Ce(G.__webglFramebuffer[j],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(de){for(let j=0,te=K.length;j<te;j++){let Re=K[j],ke=n.get(Re),O=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(O=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,ke.__webglTexture),ot(O,Re),Ce(G.__webglFramebuffer,C,Re,i.COLOR_ATTACHMENT0+j,O,0),w(Re)&&S(O)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ce.__webglTexture),ot(j,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Ce(G.__webglFramebuffer[te],C,b,i.COLOR_ATTACHMENT0,j,te);else Ce(G.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,j,0);w(b)?S(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ne(C)}function B(C){let b=C.textures;for(let G=0,ce=b.length;G<ce;G++){let K=b[G];if(w(K)&&K.mipmapsAutoUpdate===!0){let pe=R(C),de=n.get(K).__webglTexture;t.bindTexture(pe,de),S(pe),t.unbindTexture()}}}let Ye=[];function Xe(C){if(C.samples>0){if(ue(C)===!1){let b=C.textures,G=C.width,ce=C.height,K=i.COLOR_BUFFER_BIT,pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(C),j=b.length>1;if(j)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[Re]);let ke=n.get(b[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,G,ce,0,0,G,ce,K,i.NEAREST),l===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ye.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,de.__webglColorRenderbuffer[Re]);let ke=n.get(b[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function dt(C){return Math.min(s.maxSamples,C.samples)}function ue(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Pe(C,b){let G=C.colorSpace,ce=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Kr&&G!==si&&(St.getTransfer(G)===It?(ce!==En||K!==Ln)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",G)),b}function nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=Z,this.getTextureUnits=re,this.setTextureUnits=ge,this.setTexture2D=ae,this.setTexture2DArray=Se,this.setTexture3D=We,this.setTextureCube=we,this.rebindTextures=$,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ue,this.dispose=U}function dv(i,e){function t(n,s=si){let r,a=St.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===Gh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===En)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===wa||n===Ta||n===Aa||n===Ea)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===kl||n===zl||n===Gl||n===Ra||n===Vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===oc||n===Ca||n===lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:fv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends xi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new mu,m={},v=t.getContextAttributes(),w=null,S=null,R=[],T=[],x=new Ee,M=null,E=null,A=new bn;A.viewport=new Ct;let L=new bn;L.viewport=new Ct;let z=[A,L],P=new Sl,F=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ae=R[J];return ae===void 0&&(ae=new nr,R[J]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(J){let ae=R[J];return ae===void 0&&(ae=new nr,R[J]=ae),ae.getGripSpace()},this.getHand=function(J){let ae=R[J];return ae===void 0&&(ae=new nr,R[J]=ae),ae.getHandSpace()};function N(J){let ae=T.indexOf(J.inputSource);if(ae===-1)return;let Se=R[ae];Se!==void 0&&(Se.update(J.inputSource,J.frame,c||a),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function I(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",H);for(let J=0;J<R.length;J++){let ae=T[J];ae!==null&&(T[J]=null,R[J].disconnect(ae))}F=null,U=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,S=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),E!==null){let J=E.camera;J.fov=E.fov,J.zoom=E.zoom,J.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",I),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,We=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Mi:gi,We=v.stencil?Es:Vn);let Ze={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Tn(d.textureWidth,d.textureHeight,{format:En,type:Ln,depthTexture:new ni(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Tn(f.framebufferWidth,f.framebufferHeight,{format:En,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(J){for(let ae=0;ae<J.removed.length;ae++){let Se=J.removed[ae],We=T.indexOf(Se);We>=0&&(T[We]=null,R[We].disconnect(Se))}for(let ae=0;ae<J.added.length;ae++){let Se=J.added[ae],We=T.indexOf(Se);if(We===-1){for(let Ze=0;Ze<R.length;Ze++)if(Ze>=T.length){T.push(Se),We=Ze;break}else if(T[Ze]===null){T[Ze]=Se,We=Ze;break}if(We===-1)break}let we=R[We];we&&we.connect(Se)}}function V(J,ae){ae===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ae.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ae=J.near,Se=J.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),P.near=L.near=A.near=ae,P.far=L.far=A.far=Se,(F!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,U=P.far),P.layers.mask=J.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let We=J.parent,we=P.cameras;V(P,We);for(let Ze=0;Ze<we.length;Ze++)V(we[Ze],We);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&J.isPerspectiveCamera&&(E={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,P,We)};function Z(J,ae,Se){Se===null?J.matrix.copy(ae.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(ae.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Jo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(J){return m[J]};let re=null;function ge(J,ae){if(h=ae.getViewerPose(c||a),p=ae,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let We=!1;Se.length!==P.cameras.length&&(P.cameras.length=0,We=!0);for(let Qe=0;Qe<Se.length;Qe++){let ot=Se[Qe],at=null;if(f!==null)at=f.getViewport(ot);else{let ye=u.getViewSubImage(d,ot);at=ye.viewport,Qe===0&&(e.setRenderTargetTextures(S,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(S))}let oe=z[Qe];oe===void 0&&(oe=new bn,oe.layers.enable(Qe),oe.viewport=new Ct,z[Qe]=oe),oe.matrix.fromArray(ot.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ot.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(at.x,at.y,at.width,at.height),Qe===0&&(P.matrix.copy(oe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),We===!0&&P.cameras.push(oe)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Qe=u.getDepthInformation(Se[0]);Qe&&Qe.isValid&&Qe.texture&&g.init(Qe,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Qe=0;Qe<Se.length;Qe++){let ot=Se[Qe].camera;if(ot){let at=m[ot];at||(at=new ra,m[ot]=at);let oe=u.getCameraImage(ot);at.sourceTexture=oe}}}}for(let Se=0;Se<R.length;Se++){let We=T[Se],we=R[Se];We!==null&&we!==void 0&&we.update(We,ae,c||a)}re&&re(J,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}let Q=new Zf;Q.setAnimationLoop(ge),this.setAnimationLoop=function(J){re=J},this.dispose=function(){}}},mv=new ht,rp=new ut;rp.set(-1,0,0,0,1,0,0,0,1);function gv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Kh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),w=v.envMap,S=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xv(i,e,t,n){let s={},r={};function a(v,w){let S=w.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,w){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));let R=w.program;n.updateUBOMapping(v,R);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let w=i.createBuffer(),S=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],S=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,x=S.length;T<x;T++){let M=S[T];if(Array.isArray(M))for(let E=0,A=M.length;E<A;E++)h(M[E],T,E,R);else h(M,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,S,R){if(d(v,w,S,R)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let E=0;E<x.length;E++){let A=x[E],L=_(A,!0);u(A,v.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function u(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function d(v,w,S,R){let T=v.value,x=w+"_"+S;if(Array.isArray(T)){R[x]===void 0&&(R[x]=[]);let M=R[x],E=!1;for(let A=0;A<T.length;A++)f(T[A],M,A)===!0&&(E=!0);return E}return f(T,R,x)}function f(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{let R=w[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let w=v.uniforms,S=0,R=16;for(let x=0,M=w.length;x<M;x++){let E=Array.isArray(w[x])?w[x]:[w[x]];for(let A=0,L=E.length;A<L;A++){let z=E[A],P=Array.isArray(z.value)?z.value:[z.value],F=Array.isArray(w[x])||Array.isArray(z.value),U=S;for(let I=0,H=P.length;I<H;I++){let V=P[I],Z=_(V,F),re=S%R,ge=re%Z.boundary,Q=re+ge;S+=ge,Q!==0&&R-Q<Z.storage&&(S+=R-Q),I===0&&(U=S),S+=Z.storage}let N=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new N((S-U)/Float32Array.BYTES_PER_ELEMENT),z.__offset=U}}let T=S%R;return T>0&&(S+=R-T),v.__size=S,v.__cache={},this}function _(v,w){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let w=v.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function vv(){return Si===null&&(Si=new Ji(_v,16,16,ss,ii),Si.name="DFG_LUT",Si.minFilter=$t,Si.magFilter=$t,Si.wrapS=pi,Si.wrapT=pi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var pc=class{constructor(e={}){let{canvas:t=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,g=new Set([Ll,Pl,Il]),m=new Set([Ln,Vn,yr,Es,El,Rl]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,x=[],M=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,z=null,P=null,F=null,U=null;this._outputColorSpace=Xt;let N=0,I=0,H=null,V=-1,Z=null,re=new Ct,ge=new Ct,Q=null,J=new $e(0),ae=0,Se=t.width,We=t.height,we=1,Ze=null,_t=null,Qe=new Ct(0,0,Se,We),ot=new Ct(0,0,Se,We),at=!1,oe=new Ki,ye=new el,fe=!1,Ne=!1,Ce=new ht,it=new k,qe=new Ct,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function xe(){return H===null?we:1}let B=n;function Ye(y,D){return t.getContext(y,D)}let Xe,dt,ue,ze,Pe,nt,C,b,G,ce,K,pe,de,j,te,Re,ke,O,ee,se,be,Le,he;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),B===null){let D="webgl2";if(B=Ye(D,y),B===null)throw Ye(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(y){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),rt("WebGLRenderer: "+y.message),y}function De(){Xe=new I_(B),Xe.init(),be=new dv(B,Xe),dt=new v_(B,Xe,e,be),ue=new hv(B,Xe),dt.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),P=B.createFramebuffer(),F=B.createFramebuffer(),U=B.createFramebuffer(),ze=new D_(B),Pe=new J1,nt=new uv(B,Xe,ue,Pe,dt,be,ze),C=new C_(A),b=new L0(B),Le=new x_(B,b),G=new P_(B,b,ze,Le),ce=new U_(B,G,b,Le,ze),O=new N_(B,dt,nt),te=new y_(Pe),K=new Z1(A,C,Xe,dt,Le,te),pe=new gv(A,Pe),de=new j1,j=new sv(Xe),ke=new g_(A,C,ue,ce,p,l),Re=new cv(A,ce,dt),he=new xv(B,ze,dt,ue),ee=new __(B,Xe,ze),se=new L_(B,Xe,ze),ze.programs=K.programs,A.capabilities=dt,A.extensions=Xe,A.properties=Pe,A.renderLists=de,A.shadowMap=Re,A.state=ue,A.info=ze}_!==Ln&&(E=new O_(_,t.width,t.height,o,s,r));let ie=new gu(A,B);this.xr=ie,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let y=Xe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Xe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(y){y===void 0||y===we||(we=y,this.setSize(Se,We,!1))},this.getSize=function(y){return y.set(Se,We)},this.setSize=function(y,D,X=!0){if(ie.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=y,We=D,t.width=Math.floor(y*we),t.height=Math.floor(D*we),X===!0&&(t.style.width=y+"px",t.style.height=D+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(Se*we,We*we).floor()},this.setDrawingBufferSize=function(y,D,X){Se=y,We=D,we=X,t.width=Math.floor(y*X),t.height=Math.floor(D*X),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(_===Ln){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(re)},this.getViewport=function(y){return y.copy(Qe)},this.setViewport=function(y,D,X,W){y.isVector4?Qe.set(y.x,y.y,y.z,y.w):Qe.set(y,D,X,W),ue.viewport(re.copy(Qe).multiplyScalar(xe()).round())},this.getScissor=function(y){return y.copy(ot)},this.setScissor=function(y,D,X,W){y.isVector4?ot.set(y.x,y.y,y.z,y.w):ot.set(y,D,X,W),ue.scissor(ge.copy(ot).multiplyScalar(xe()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(y){ue.setScissorTest(at=y)},this.setOpaqueSort=function(y){Ze=y},this.setTransparentSort=function(y){_t=y},this.getClearColor=function(y){return y.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,X=!0){let W=0;if(y){let q=!1;if(H!==null){let me=H.texture.format;q=g.has(me)}if(q){let me=H.texture.type,Fe=m.has(me),ve=ke.getClearColor(),Te=ke.getClearAlpha(),Ve=ve.r,je=ve.g,lt=ve.b;Fe?(v[0]=Ve,v[1]=je,v[2]=lt,v[3]=Te,B.clearBufferuiv(B.COLOR,0,v)):(w[0]=Ve,w[1]=je,w[2]=lt,w[3]=Te,B.clearBufferiv(B.COLOR,0,w))}else W|=B.COLOR_BUFFER_BIT}D&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),z=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),E!==null&&E.dispose(),ke.dispose(),de.dispose(),j.dispose(),nt.dispose(),Pe.dispose(),C.dispose(),ce.dispose(),G.dispose(),Le.dispose(),he.dispose(),K.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ja),ie.removeEventListener("sessionend",Ds),ci.stop()};function Je(y){y.preventDefault(),$h("WebGLRenderer: Context Lost."),L=!0}function Ue(){$h("WebGLRenderer: Context Restored."),L=!1;let y=ze.autoReset,D=Re.enabled,X=Re.autoUpdate,W=Re.needsUpdate,q=Re.type;De(),ze.autoReset=y,Re.enabled=D,Re.autoUpdate=X,Re.needsUpdate=W,Re.type=q}function Ae(y){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ke(y){let D=y.target;D.removeEventListener("dispose",Ke),Ot(D)}function Ot(y){Nn(y),Pe.remove(y)}function Nn(y){let D=Pe.get(y).programs;D!==void 0&&(D.forEach(function(X){K.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&K.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,X,W,q,me){D===null&&(D=ne);let Fe=q.isMesh&&q.matrixWorld.determinantAffine()<0,ve=Dc(y,D,X,W,q);ue.setMaterial(W,Fe);let Te=X.index,Ve=1;if(W.wireframe===!0){if(Te=G.getWireframeAttribute(X),Te===void 0)return;Ve=2}let je=X.drawRange,lt=X.attributes.position,Ge=je.start*Ve,et=(je.start+je.count)*Ve;me!==null&&(Ge=Math.max(Ge,me.start*Ve),et=Math.min(et,(me.start+me.count)*Ve)),Te!==null?(Ge=Math.max(Ge,0),et=Math.min(et,Te.count)):lt!=null&&(Ge=Math.max(Ge,0),et=Math.min(et,lt.count));let Mt=et-Ge;if(Mt<0||Mt===1/0)return;Le.setup(q,W,ve,X,Te);let Nt,Pt=ee;if(Te!==null&&(Nt=b.get(Te),Pt=se,Pt.setIndex(Nt)),q.isMesh)W.wireframe===!0?(ue.setLineWidth(W.wireframeLinewidth*xe()),Pt.setMode(B.LINES)):Pt.setMode(B.TRIANGLES);else if(q.isLine){let Et=W.linewidth;Et===void 0&&(Et=1),ue.setLineWidth(Et*xe()),q.isLineSegments?Pt.setMode(B.LINES):q.isLineLoop?Pt.setMode(B.LINE_LOOP):Pt.setMode(B.LINE_STRIP)}else q.isPoints?Pt.setMode(B.POINTS):q.isSprite&&Pt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))Pt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Et=q._multiDrawStarts,He=q._multiDrawCounts,ln=q._multiDrawCount,wt=Te?b.get(Te).bytesPerElement:1,ui=Pe.get(W).currentProgram.getUniforms();for(let nn=0;nn<ln;nn++)ui.setValue(B,"_gl_DrawID",nn),Pt.render(Et[nn]/wt,He[nn])}else if(q.isInstancedMesh)Pt.renderInstances(Ge,Mt,q.count);else if(X.isInstancedBufferGeometry){let Et=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,He=Math.min(X.instanceCount,Et);Pt.renderInstances(Ge,Mt,He)}else Pt.render(Ge,Mt)};function Ur(y,D,X,W){z!==null&&y.isNodeMaterial&&z.setObject(W,y),fe===!0&&te.setState(y,X,!1),y.transparent===!0&&y.side===un&&y.forceSinglePass===!1?(y.side=mn,y.needsUpdate=!0,Hi(y,D,W),y.side=ns,y.needsUpdate=!0,Hi(y,D,W),y.side=un):Hi(y,D,W)}this.compile=function(y,D,X=null){X===null&&(X=y),z!==null&&z.renderStart(y,D,X),T=j.get(X),T.init(D),M.push(T),X.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),y!==X&&y.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),Ne=this.localClippingEnabled,fe=te.init(this.clippingPlanes,Ne),fe===!0&&te.setGlobalState(this.clippingPlanes,D),z!==null&&Re.render(T.state.shadowsArray,X,D);let W=new Set;return y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Fe=0;Fe<me.length;Fe++){let ve=me[Fe];Ur(ve,X,D,q),W.add(ve)}else Ur(me,X,D,q),W.add(me)}),T=M.pop(),z!==null&&z.renderEnd(),W},this.compileAsync=function(y,D,X=null){let W=this.compile(y,D,X);return new Promise(q=>{function me(){if(W.forEach(function(Fe){let Te=Pe.get(Fe).currentProgram;(Te===void 0||Te.isReady())&&W.delete(Fe)}),W.size===0){q(y);return}setTimeout(me,10)}Xe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Gi=null;function Ka(y){Gi&&Gi(y)}function ja(){ci.stop()}function Ds(){ci.start()}let ci=new Zf;ci.setAnimationLoop(Ka),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(y){Gi=y,ie.setAnimationLoop(y),y===null?ci.stop():ci.start()},ie.addEventListener("sessionstart",ja),ie.addEventListener("sessionend",Ds),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(y,D);let X=ie.enabled===!0&&ie.isPresenting===!0,W=E!==null&&(H===null||X)&&E.begin(A,H);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(D),D=ie.getCamera()),y.isScene===!0&&y.onBeforeRender(A,y,D,H),T=j.get(y,M.length),T.init(D),T.state.textureUnits=nt.getTextureUnits(),M.push(T),Ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ye.setFromArrayCamera(D):oe.setFromProjectionMatrix(Ce,qn,D.reversedDepth),Ne=this.localClippingEnabled,fe=te.init(this.clippingPlanes,Ne),R=de.get(y,x.length),R.init(),x.push(R),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Fe=A.xr.getDepthSensingMesh();Fe!==null&&hi(Fe,D,-1/0,A.sortObjects)}hi(y,D,0,A.sortObjects),R.finish(),z!==null&&z.updateLights(T.state.lightsArray),A.sortObjects===!0&&R.sort(Ze,_t),$=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,$&&ke.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),fe===!0&&te.beginShadows();let q=T.state.shadowsArray;if(Re.render(q,y,D),fe===!0&&te.endShadows(),(W&&E.hasRenderPass())===!1){let Fe=R.opaque,ve=R.transmissive;if(T.setupLights(),D.isArrayCamera){let Te=D.cameras;if(ve.length>0)for(let Ve=0,je=Te.length;Ve<je;Ve++){let lt=Te[Ve];Vi(Fe,ve,y,lt)}$&&ke.render(y);for(let Ve=0,je=Te.length;Ve<je;Ve++){let lt=Te[Ve];rs(R,y,lt,lt.viewport)}}else ve.length>0&&Vi(Fe,ve,y,D),$&&ke.render(y),rs(R,y,D)}H!==null&&I===0&&(nt.updateMultisampleRenderTarget(H),nt.updateRenderTargetMipmap(H)),W&&E.end(A),y.isScene===!0&&y.onAfterRender(A,y,D),Le.resetDefaultState(),V=-1,Z=null,M.pop(),M.length>0?(T=M[M.length-1],nt.setTextureUnits(T.state.textureUnits),fe===!0&&te.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,z!==null&&z.renderEnd()};function hi(y,D,X,W){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Fe=D.isArrayCamera?ye:oe;if(!y.frustumCulled||y.intersectsFrustum(Fe)){W&&qe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ce);let ve=ce.update(y),Te=y.material;Te.visible&&R.push(y,ve,Te,X,qe.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Fe=D.isArrayCamera?ye:oe;if(!y.frustumCulled||y.intersectsFrustum(Fe)){let ve=ce.update(y),Te=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),qe.copy(y.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),qe.copy(ve.boundingSphere.center)),qe.applyMatrix4(y.matrixWorld).applyMatrix4(Ce)),Array.isArray(Te)){let Ve=ve.groups;for(let je=0,lt=Ve.length;je<lt;je++){let Ge=Ve[je],et=Te[Ge.materialIndex];et&&et.visible&&R.push(y,ve,et,X,qe.z,Ge,D)}}else Te.visible&&R.push(y,ve,Te,X,qe.z,null,D)}}}let me=y.children;for(let Fe=0,ve=me.length;Fe<ve;Fe++)hi(me[Fe],D,X,W)}function rs(y,D,X,W){let{opaque:q,transmissive:me,transparent:Fe}=y;T.setupLightsView(X),fe===!0&&te.setGlobalState(A.clippingPlanes,X),W&&ue.viewport(re.copy(W)),q.length>0&&as(q,D,X),me.length>0&&as(me,D,X),Fe.length>0&&as(Fe,D,X),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Vi(y,D,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let Ge=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new Tn(1,1,{generateMipmaps:!0,type:Ge?ii:Ln,minFilter:yi,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let me=T.state.transmissionRenderTarget[W.id],Fe=W.viewport||re;me.setSize(Fe.z*A.transmissionResolutionScale,Fe.w*A.transmissionResolutionScale);let ve=A.getRenderTarget(),Te=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(me),A.getClearColor(J),ae=A.getClearAlpha(),ae<1&&A.setClearColor(16777215,.5),A.clear(),$&&ke.render(X);let je=A.toneMapping;A.toneMapping=vi;let lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),fe===!0&&te.setGlobalState(A.clippingPlanes,W),as(y,X,W),nt.updateMultisampleRenderTarget(me),nt.updateRenderTargetMipmap(me),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let et=0,Mt=D.length;et<Mt;et++){let Nt=D[et],{object:Pt,geometry:Et,material:He,group:ln}=Nt;if(He.side===un&&Pt.layers.test(W.layers)){let wt=He.side;He.side=mn,He.needsUpdate=!0,Ns(Pt,X,W,Et,He,ln),He.side=wt,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(nt.updateMultisampleRenderTarget(me),nt.updateRenderTargetMipmap(me))}A.setRenderTarget(ve,Te,Ve),A.setClearColor(J,ae),lt!==void 0&&(W.viewport=lt),A.toneMapping=je}function as(y,D,X){let W=D.isScene===!0?D.overrideMaterial:null;for(let q=0,me=y.length;q<me;q++){let Fe=y[q],{object:ve,geometry:Te,group:Ve}=Fe,je=Fe.material;je.allowOverride===!0&&W!==null&&(je=W),ve.layers.test(X.layers)&&Ns(ve,D,X,Te,je,Ve)}}function Ns(y,D,X,W,q,me){z!==null&&q.isNodeMaterial&&z.setObject(y,q),y.onBeforeRender(A,D,X,W,q,me),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(A,D,X,W,y,me),q.transparent===!0&&q.side===un&&q.forceSinglePass===!1?(q.side=mn,q.needsUpdate=!0,A.renderBufferDirect(X,D,W,q,y,me),q.side=ns,q.needsUpdate=!0,A.renderBufferDirect(X,D,W,q,y,me),q.side=un):A.renderBufferDirect(X,D,W,q,y,me),y.onAfterRender(A,D,X,W,q,me)}function Qa(y){let D=0;for(let X of y)X.texture!==null&&D++;return D}function Hi(y,D,X){D.isScene!==!0&&(D=ne);let W=Pe.get(y),q=T.state.lights,me=T.state.shadowsArray,Fe=q.state.version,ve=K.getParameters(y,q.state,me,D,X,T.state.lightProbeGridArray),Te=K.getProgramCacheKey(ve),Ve=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,W.fog=D.fog;let je=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;W.envMap=C.get(y.envMap||W.environment,je),W.envMapRotation=W.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Ve===void 0&&(y.addEventListener("dispose",Ke),Ve=new Map,W.programs=Ve,W.programVariants=new Map);let lt=Ve.get(Te);if(lt!==void 0){if(W.currentProgram===lt&&W.lightsStateVersion===Fe)return to(y,ve),lt}else ve.uniforms=K.getUniforms(y),z!==null&&y.isNodeMaterial&&z.build(y,X,ve),y.onBeforeCompile(ve,A),lt=K.acquireProgram(ve,Te),Ve.set(Te,lt),W.uniforms=ve.uniforms;let Ge=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ge.clippingPlanes=te.uniform),to(y,ve),W.needsLights=le(y),W.lightsStateVersion=Fe,W.needsLights&&(Ge.ambientLightColor.value=q.state.ambient,Ge.sunLights.value=q.state.sun,Ge.sunLightShadows.value=q.state.sunShadow,Ge.directionalLights.value=q.state.directional,Ge.directionalLightShadows.value=q.state.directionalShadow,Ge.spotLights.value=q.state.spot,Ge.spotLightShadows.value=q.state.spotShadow,Ge.rectAreaLights.value=q.state.rectArea,Ge.ltc_1.value=q.state.rectAreaLTC1,Ge.ltc_2.value=q.state.rectAreaLTC2,Ge.pointLights.value=q.state.point,Ge.pointLightShadows.value=q.state.pointShadow,Ge.hemisphereLights.value=q.state.hemi,Ge.sunShadowMatrix.value=q.state.sunShadowMatrix,Ge.sunShadowCascade.value=q.state.sunShadowCascade,Ge.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ge.spotLightMatrix.value=q.state.spotLightMatrix,Ge.spotLightMap.value=q.state.spotLightMap,Ge.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Qa(T.state.lightProbeGridArray),W.currentProgram=lt,W.uniformsList=null,lt}function eo(y,D,X,W,q){let me=Pe.get(y),Fe=me.currentProgram.id+","+W+","+q,ve=me.programVariants.get(Fe);return ve===void 0?(ve=Hi(y,D,X),me.programVariants.set(Fe,ve)):(me.currentProgram=ve,me.uniformsList=null,me.outputColorSpace=W,me.toneMapping=q),ve}function Fr(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Mr.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function to(y,D){let X=Pe.get(y);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function Dc(y,D,X,W,q){D.isScene!==!0&&(D=ne),nt.resetTextureUnits();let me=D.fog,Fe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?D.environment:null,ve=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:St.workingColorSpace,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=C.get(W.envMap||Fe,Te),je=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,lt=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ge=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,Mt=!!X.morphAttributes.color,Nt=vi;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let Pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=Pt!==void 0?Pt.length:0,He=Pe.get(W),ln=T.state.lights;if(fe===!0&&(Ne===!0||y!==Z)){let Lt=y===Z&&W.id===V;te.setState(W,y,Lt)}let wt=!1,ui=!1;W.version===He.__version?He.needsLights&&He.lightsStateVersion!==ln.state.version||q.isBatchedMesh&&He.batching===!1||!q.isBatchedMesh&&He.batching===!0||q.isBatchedMesh&&He.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&He.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&He.instancing===!1||!q.isInstancedMesh&&He.instancing===!0||q.isSkinnedMesh&&He.skinning===!1||!q.isSkinnedMesh&&He.skinning===!0||q.isInstancedMesh&&He.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&He.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&He.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&He.instancingMorph===!1&&q.morphTexture!==null||He.envMap!==Ve||W.fog===!0&&He.fog!==me||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==te.numPlanes||He.numIntersection!==te.numIntersection)||He.vertexAlphas!==je||He.vertexTangents!==lt||He.morphTargets!==Ge||He.morphNormals!==et||He.morphColors!==Mt||He.morphTargetsCount!==Et||He.numLightProbeGrids!==Qa(T.state.lightProbeGridArray)?wt=!0:(He.outputColorSpace!==ve||He.toneMapping!==Nt)&&(ui=!0):(wt=!0,He.__version=W.version);let nn=He.currentProgram;(wt===!0||ui===!0)&&(nn=ui===!0?eo(W,D,q,ve,Nt):Hi(W,D,q),z&&W.isNodeMaterial&&z.onUpdateProgram(W,nn,He));let Wi=!1,Wn=!1,Jn=!1,Tt=nn.getUniforms(),Zt=He.uniforms;if(ue.useProgram(nn.program)&&(Wi=!0,Wn=!0,Jn=!0),W.id!==V&&(V=W.id,Wn=!0),Wi||Z!==y){ue.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Tt.setValue(B,"projectionMatrix",y.projectionMatrix),Tt.setValue(B,"viewMatrix",y.matrixWorldInverse);let Ht=Tt.map.cameraPosition;Ht!==void 0&&Ht.setValue(B,it.setFromMatrixPosition(y.matrixWorld)),dt.logarithmicDepthBuffer&&Tt.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Tt.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),Z!==y&&(Z=y,Wn=!0,Jn=!0)}if(He.needsLights&&(ln.state.sunShadowMap.length>0&&Tt.setValue(B,"sunShadowMap",ln.state.sunShadowMap,nt),ln.state.directionalShadowMap.length>0&&Tt.setValue(B,"directionalShadowMap",ln.state.directionalShadowMap,nt),ln.state.spotShadowMap.length>0&&Tt.setValue(B,"spotShadowMap",ln.state.spotShadowMap,nt),ln.state.pointShadowMap.length>0&&Tt.setValue(B,"pointShadowMap",ln.state.pointShadowMap,nt)),q.isSkinnedMesh){Tt.setOptional(B,q,"bindMatrix"),Tt.setOptional(B,q,"bindMatrixInverse");let Lt=q.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Tt.setValue(B,"boneTexture",Lt.boneTexture,nt))}q.isBatchedMesh&&(Tt.setOptional(B,q,"batchingTexture"),Tt.setValue(B,"batchingTexture",q._matricesTexture,nt),Tt.setOptional(B,q,"batchingIdTexture"),Tt.setValue(B,"batchingIdTexture",q._indirectTexture,nt),Tt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&Tt.setValue(B,"batchingColorTexture",q._colorsTexture,nt));let In=X.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&O.update(q,X,nn),(Wn||He.receiveShadow!==q.receiveShadow)&&(He.receiveShadow=q.receiveShadow,Tt.setValue(B,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&D.environment!==null&&(Zt.envMapIntensity.value=D.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=vv()),Wn){if(Tt.setValue(B,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&Y(Zt,Jn),me&&W.fog===!0&&pe.refreshFogUniforms(Zt,me),pe.refreshMaterialUniforms(Zt,W,we,We,T.state.transmissionRenderTarget[y.id]),He.needsLights&&He.numLightProbeGrids>0){let Lt=S,Ht=0;for(let Un of T.state.lightProbeGridArray)Un.texture!==null&&(Lt.textures[Ht]=Un.texture,Lt.min[Ht]=Un.boundingBox.min,Lt.max[Ht]=Un.boundingBox.max,Lt.resolution[Ht]=Un.resolution,Lt.intensity[Ht]=Un.intensity,Ht++);for(let Un in Lt)Lt[Un].length=Ht;Zt.probesSH.value=Lt.textures,Zt.probesMin.value=Lt.min,Zt.probesMax.value=Lt.max,Zt.probesResolution.value=Lt.resolution,Zt.probesIntensity.value=Lt.intensity}Mr.upload(B,Fr(He),Zt,nt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Mr.upload(B,Fr(He),Zt,nt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Tt.setValue(B,"center",q.center),Tt.setValue(B,"modelViewMatrix",q.modelViewMatrix),Tt.setValue(B,"normalMatrix",q.normalMatrix),Tt.setValue(B,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Lt=W.uniformsGroups;for(let Ht=0,Un=Lt.length;Ht<Un;Ht++){let Or=Lt[Ht];he.update(Or,nn),he.bind(Or,nn)}}return nn}function Y(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function le(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(y,D,X){let W=Pe.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Pe.get(y.texture).__webglTexture=D,Pe.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let X=Pe.get(y);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,X=0){H=y,N=D,I=X;let W=null,q=!1,me=!1;if(y){let ve=Pe.get(y);if(ve.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(B.FRAMEBUFFER,ve.__webglFramebuffer),re.copy(y.viewport),ge.copy(y.scissor),Q=y.scissorTest,ue.viewport(re),ue.scissor(ge),ue.setScissorTest(Q),V=-1;return}else if(ve.__webglFramebuffer===void 0)nt.setupRenderTarget(y);else if(ve.__hasExternalTextures)nt.rebindTextures(y,Pe.get(y.texture).__webglTexture,Pe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let je=y.depthTexture;if(ve.__boundDepthTexture!==je){if(je!==null&&Pe.has(je)&&(y.width!==je.image.width||y.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(y)}}let Te=y.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(me=!0);let Ve=Pe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ve[D])?W=Ve[D][X]:W=Ve[D],q=!0):y.samples>0&&nt.useMultisampledRTT(y)===!1?W=Pe.get(y).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[X]:W=Ve,re.copy(y.viewport),ge.copy(y.scissor),Q=y.scissorTest}else re.copy(Qe).multiplyScalar(we).round(),ge.copy(ot).multiplyScalar(we).round(),Q=at;if(X!==0&&(W=P),ue.bindFramebuffer(B.FRAMEBUFFER,W)&&ue.drawBuffers(y,W),ue.viewport(re),ue.scissor(ge),ue.setScissorTest(Q),q){let ve=Pe.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,ve.__webglTexture,X)}else if(me){let ve=D;for(let Te=0;Te<y.textures.length;Te++){let Ve=Pe.get(y.textures[Te]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Te,Ve.__webglTexture,X,ve)}}else if(y!==null&&X!==0){let ve=Pe.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,X)}V=-1};function _e(y){let D=Pe.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=dt.textureFormatReadable(y.format),D.__typeReadable=dt.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,X,W,q,me,Fe,ve=0){if(!(y&&y.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Pe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0&&(Te=Te[Fe]),Array.isArray(Te)&&(Te=Te[0]),Te){let Ve=ue.getBoundFramebuffer(B.READ_FRAMEBUFFER);ue.bindFramebuffer(B.READ_FRAMEBUFFER,Te);try{let je=y.textures[ve],lt=je.format,Ge=je.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve);let et=_e(je);if(et.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-W&&X>=0&&X<=y.height-q&&B.readPixels(D,X,W,q,be.convert(lt),be.convert(Ge),me)}finally{ue.bindFramebuffer(B.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(y,D,X,W,q,me,Fe,ve=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Pe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0&&(Te=Te[Fe]),Array.isArray(Te)&&(Te=Te[0]),Te)if(D>=0&&D<=y.width-W&&X>=0&&X<=y.height-q){let Ve=ue.getBoundFramebuffer(B.READ_FRAMEBUFFER);ue.bindFramebuffer(B.READ_FRAMEBUFFER,Te);let je=y.textures[ve],lt=je.format,Ge=je.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve);let et=_e(je);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Mt),B.bufferData(B.PIXEL_PACK_BUFFER,me.byteLength,B.STREAM_READ),B.readPixels(D,X,W,q,be.convert(lt),be.convert(Ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(B.READ_FRAMEBUFFER,Ve);let Nt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _f(B,Nt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Mt),B.deleteSync(Nt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,X=0){let W=Math.pow(2,-X),q=Math.floor(y.image.width*W),me=Math.floor(y.image.height*W),Fe=D!==null?D.x:0,ve=D!==null?D.y:0;nt.setTexture2D(y,0),ue.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Fe,ve,q,me),ue.unbindTexture()},this.copyTextureToTexture=function(y,D,X=null,W=null,q=0,me=0){let Fe,ve,Te,Ve,je,lt,Ge,et,Mt,Nt=y.isCompressedTexture?y.mipmaps[me]:y.image;if(X!==null)Fe=X.max.x-X.min.x,ve=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,Ve=X.min.x,je=X.min.y,lt=X.isBox3?X.min.z:0;else{let Tt=Math.pow(2,-q);Fe=Math.floor(y.width*Tt),ve=Math.floor(y.height*Tt),y.isDataArrayTexture?Te=Nt.depth:y.isData3DTexture?Te=Math.floor(Nt.depth*Tt):Te=1,Ve=0,je=0,lt=0}W!==null?(Ge=W.x,et=W.y,Mt=W.z):(Ge=0,et=0,Mt=0);let Pt=be.convert(D.format),Et=be.convert(D.type),He;D.isData3DTexture?(nt.setTexture3D(D,0),He=B.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(nt.setTexture2DArray(D,0),He=B.TEXTURE_2D_ARRAY):(nt.setTexture2D(D,0),He=B.TEXTURE_2D),ue.activeTexture(B.TEXTURE0),ue.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,D.flipY),ue.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ue.pixelStorei(B.UNPACK_ALIGNMENT,D.unpackAlignment);let ln=ue.getParameter(B.UNPACK_ROW_LENGTH),wt=ue.getParameter(B.UNPACK_IMAGE_HEIGHT),ui=ue.getParameter(B.UNPACK_SKIP_PIXELS),nn=ue.getParameter(B.UNPACK_SKIP_ROWS),Wi=ue.getParameter(B.UNPACK_SKIP_IMAGES);ue.pixelStorei(B.UNPACK_ROW_LENGTH,Nt.width),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Nt.height),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),ue.pixelStorei(B.UNPACK_SKIP_ROWS,je),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,lt);let Wn=y.isDataArrayTexture||y.isData3DTexture,Jn=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let Tt=Pe.get(y),Zt=Pe.get(D),In=Pe.get(Tt.__renderTarget),Lt=Pe.get(Zt.__renderTarget);ue.bindFramebuffer(B.READ_FRAMEBUFFER,In.__webglFramebuffer),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ht=0;Ht<Te;Ht++)Wn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.get(y).__webglTexture,q,lt+Ht),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.get(D).__webglTexture,me,Mt+Ht)),B.blitFramebuffer(Ve,je,Ve+Fe,je+ve,Ge,et,Ge+Fe,et+ve,B.DEPTH_BUFFER_BIT,B.NEAREST);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||y.isRenderTargetTexture||Pe.has(y)){let Tt=Pe.get(y),Zt=Pe.get(D);ue.bindFramebuffer(B.READ_FRAMEBUFFER,F),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let In=0;In<Te;In++)Wn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.__webglTexture,q,lt+In):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,q),Jn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.__webglTexture,me,Mt+In):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Zt.__webglTexture,me),q!==0?B.blitFramebuffer(Ve,je,Ve+Fe,je+ve,Ge,et,Ge+Fe,et+ve,B.COLOR_BUFFER_BIT,B.NEAREST):Jn?B.copyTexSubImage3D(He,me,Ge,et,Mt+In,Ve,je,Fe,ve):B.copyTexSubImage2D(He,me,Ge,et,Ve,je,Fe,ve);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Jn?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(He,me,Ge,et,Mt,Fe,ve,Te,Pt,Et,Nt.data):D.isCompressedArrayTexture?B.compressedTexSubImage3D(He,me,Ge,et,Mt,Nt.width,Nt.height,Te,Pt,Nt.data):B.texSubImage3D(He,me,Ge,et,Mt,Fe,ve,Te,Pt,Et,Nt):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,me,Ge,et,Fe,ve,Pt,Et,Nt.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,me,Ge,et,Nt.width,Nt.height,Pt,Nt.data):B.texSubImage2D(B.TEXTURE_2D,me,Ge,et,Fe,ve,Pt,Et,Nt);ue.pixelStorei(B.UNPACK_ROW_LENGTH,ln),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,ui),ue.pixelStorei(B.UNPACK_SKIP_ROWS,nn),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,Wi),me===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&B.generateMipmap(He),ue.unbindTexture()},this.initRenderTarget=function(y){Pe.get(y).__webglFramebuffer===void 0&&nt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?nt.setTextureCube(y,0):y.isData3DTexture?nt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?nt.setTexture2DArray(y,0):nt.setTexture2D(y,0),ue.unbindTexture()},this.resetState=function(){N=0,I=0,H=null,ue.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};function xc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Dt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ap(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=ap(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function ap(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?yn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Rt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var yv=new Float64Array(1),qS=new Int32Array(yv.buffer);var _c=!1,Mv=()=>{let i=new URLSearchParams(location.search).get("quality");if(i)return{low:0,medium:1,high:2}[i]??1;let e=document.createElement("canvas").getContext("webgl2");if(!e)return-1;let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)),s=e.getExtension("WEBGL_lose_context");s&&s.loseContext();try{if(sessionStorage.hxTier)return+sessionStorage.hxTier}catch{}let r=navigator.hardwareConcurrency||4,a=navigator.deviceMemory||4;return _c=/swiftshader|llvmpipe|software|basic render/i.test(n),_c||a<=2||r<=2?0:matchMedia("(pointer: coarse)").matches?/Mali-(4|T|G3|G5[0-7])|Adreno \(TM\) [1-5]|Adreno \(TM\) 6[01]|PowerVR/i.test(n)||a<=3?0:1:/Intel.*(HD|UHD)|Mali|Adreno/i.test(n)?1:r>=8?2:1},gt={tier:Mv()};gt.soft=_c;gt.aa=!_c||gt.tier>0;var Gt={t:{value:0},night:{value:0},top:{value:new $e},hor:{value:new $e},low:{value:new $e},sun:{value:new $e},dir:{value:new k(0,1,0)}},Zn=10217472,At=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ct=(i,e,t)=>i+(e-i)*t,pt=(i,e,t)=>{let n=At((t-i)/(e-i));return n*n*(3-2*n)},Na=i=>i<=0?0:i>=1?1:1-Math.cos(i*13)*Math.exp(-i*5.5)*(1-i),dn=(i,e=.5,t=0,n={})=>gt.tier>0?new bs({color:i,roughness:e,metalness:t,...n}):new pn({color:i,...n}),Me={white:dn(15988212,.55),silver:dn(12173507,.3,.7),dark:dn(1382683,.35,.3),black:dn(329223,.12,.4),lime:dn(Zn,.45,0,{emissive:Zn,emissiveIntensity:.35}),glow:new cn({color:Zn,toneMapped:!1}),glass:dn(2832960,.08,.6,{emissive:16763274,emissiveIntensity:0})},xu=new Map,Sv=(i,e,t)=>{let n=Math.min(i,e,t);if(Math.max(i,e,t)<.3||n<.05)return new Wt(i,e,t);let r=Math.min(.07,n*.28),a=new Wt(1,1,1,3,3,3),o=a.attributes.position,l=a.attributes.normal,c=[i/2,e/2,t/2];for(let h=0;h<o.count;h++){let u=[o.getX(h),o.getY(h),o.getZ(h)],d=u.map((v,w)=>Math.abs(v)>.4?Math.sign(v)*c[w]:Math.sign(v)*(c[w]-r)),f=d.map((v,w)=>At(v,-(c[w]-r),c[w]-r)),p=d.map((v,w)=>v-f[w]),_=Math.hypot(...p);p=p.map(v=>v/_),o.setXYZ(h,f[0]+p[0]*r,f[1]+p[1]*r,f[2]+p[2]*r);let g=[l.getX(h),l.getY(h),l.getZ(h)];u.filter(v=>Math.abs(v)>.4).length===1?l.setXYZ(h,...g):l.setXYZ(h,...p)}return a},Ie=(i,e,t,n,s=0,r=0,a=0)=>{let o=[i,e,t].map(c=>c.toFixed(3)).join();xu.has(o)||xu.set(o,Sv(i,e,t));let l=new st(xu.get(o),n);return l.position.set(s,r,a),l.castShadow=i*e*t>.12,l.receiveShadow=!0,l},yt=(i,...e)=>(i.add(...e),i),xt=(i=0,e=0,t=0)=>{let n=new wn;return n.position.set(i,e,t),n},Hn=(i,e,t,n=1)=>{let s=Math.max(0,gt.tier),r=Math.min([2.2,2.6,3.2][s]*n,[1500,1800,2048][s]/i),a=document.createElement("canvas");a.width=Math.round(i*r),a.height=Math.round(e*r);let o=a.getContext("2d"),l=new ji(a);return o.scale(r,r),l.colorSpace=Xt,l.anisotropy=16,l.ctx=o,l.redraw=(...c)=>{t(o,i,e,...c),l.needsUpdate=!0},l.redraw(0),l},vc=i=>(i.layers.set(1),i.userData.keep=!0,i),bv=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D( map, vMapUv, -0.6 );")},wi=(i,e,t,n=0,s=0,r=0)=>{let a=new cn({map:t,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8});a.onBeforeCompile=bv;let o=new st(new hn(i,e),a);return o.position.set(n,s,r),vc(o)},ri=(i,e=700)=>`${e} ${i}px Saira, sans-serif`,_u=(i,e,t)=>Hn(Math.round(e*130),Math.round(t*130),(n,s,r)=>{n.fillStyle="#9be800",n.fillRect(0,0,s,r),n.strokeStyle="#000",n.lineWidth=r*.035,n.strokeRect(r*.08,r*.08,s-r*.16,r*.84),n.fillStyle="#000",n.textAlign="center",n.textBaseline="middle";let a=r*.52;for(n.font=ri(a);n.measureText(i).width>s-r*.5&&a>8;)n.font=ri(--a);n.fillText(i,s/2,r*.53)}),vu=(i,e)=>{let t=new Map,n=[];i.traverse(a=>{a.isMesh&&!a.isInstancedMesh&&!a.material.map&&!a.userData.keep&&!a.children.length&&n.push(a)});let s=a=>(a.updateMatrix(),a.material.uuid+a.matrix.elements.map(o=>o.toFixed(3)).join()+(a.parent===i?"":a.visible));if(n.forEach(a=>t.set(a,s(a))),e)for(let a=0;a<14;a++){e(a*.83+.4,.016,At(a/6),(a-7)/7);for(let o of[...t.keys()])s(o)!==t.get(o)&&t.delete(o)}let r=new Map;for(let a of t.keys()){let o=a.parent.uuid+a.material.uuid;r.has(o)||r.set(o,[]),r.get(o).push(a)}for(let a of r.values()){if(a.length<2)continue;let o=a.map(c=>{let h=c.geometry.clone();h.index&&(h=h.toNonIndexed());for(let u of Object.keys(h.attributes))/^(position|normal|uv)$/.test(u)||h.deleteAttribute(u);return h.applyMatrix4(c.matrix)});if(new Set(o.map(c=>Object.keys(c.attributes).sort().join())).size>1)continue;let l=new st(xc(o),a[0].material);l.castShadow=a.some(c=>c.castShadow),l.receiveShadow=!0,a[0].parent.add(l),a.forEach(c=>c.removeFromParent())}};var Is=1.08,Tr=1.17,yu={punch:0,ribbon:1,curtain:2,balcony:3,fins:4,screen:5,shops:6},Fa=(()=>{let e=new Uint8Array(262144),t=(r,a)=>{let o=a,l=()=>(o=o*16807%2147483647)/2147483647,c=Float32Array.from({length:r*r},l);return(h,u)=>{let d=h/256*r,f=u/256*r,p=Math.floor(d),_=Math.floor(f),g=d-p,m=f-_;g=g*g*(3-2*g),m=m*m*(3-2*m);let v=(w,S)=>c[(S+r)%r*r+(w+r)%r];return(v(p,_)*(1-g)+v(p+1,_)*g)*(1-m)+(v(p,_+1)*(1-g)+v(p+1,_+1)*g)*m}},n=[4,8,16,32,64].map((r,a)=>t(r,91+a*77));for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=0,l=.5;for(let h of n)o+=h(a,r)*l,l*=.55;let c=(r*256+a)*4;e[c]=o*235,e[c+1]=n[2](a,r)*255,e[c+2]=n[4](a,r)*255,e[c+3]=255}let s=new Ji(e,256,256,En);return s.wrapS=s.wrapT=Di,s.magFilter=$t,s.minFilter=yi,s.generateMipmaps=!0,s.needsUpdate=!0,s})(),Ua=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),op=(i,e,t,n,s,r)=>{let a=document.createElement("canvas");a.width=n,a.height=n;let o=a.getContext("2d",{willReadFrequently:!0}),l=new Uint8Array(n*n*4*s);for(let h=0;h<s;h++){let u=i.width,d=e.width;o.drawImage(i,0,h*u,u,u,0,0,n,n);let f=o.getImageData(0,0,n,n).data;o.drawImage(e,0,h*d,d,d,0,0,n,n);let p=o.getImageData(0,0,n,n).data,_=h*n*n*4;for(let g=0;g<n;g++)for(let m=0;m<n;m++){let v=((n-1-g)*n+m)*4,w=_+(g*n+m)*4;l[w]=f[v],l[w+1]=f[v+1],l[w+2]=f[v+2],l[w+3]=p[v+t]}}let c=new fs(l,n,n,s);return c.format=En,c.colorSpace=r?Xt:si,c.wrapS=c.wrapT=Di,c.magFilter=$t,c.minFilter=yi,c.generateMipmaps=!0,c.anisotropy=[1,4,8][gt.tier],c.needsUpdate=!0,c},Mu={fa:{value:null},fb:{value:null}};async function lp(i){let[e,t,n]=await Promise.all([Ua(i.day),Ua(i.lit),Ua(i.mask)]),s=gt.tier===2?1024:512;Mu.fa.value=op(e,n,0,e.width<s?e.width:s,7,!0),await new Promise(r=>setTimeout(r)),Mu.fb.value=op(t,n,1,512,7,!0)}var cp=new pn({vertexColors:!0});cp.onBeforeCompile=i=>{Object.assign(i.uniforms,Mu,{uN:Gt.night,uHor:Gt.hor,uTop:Gt.top,uSun:Gt.sun,uDir:Gt.dir,uNz:{value:Fa},uT:Gt.t}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aU; varying vec4 vU; flat varying float sd; varying vec3 wP,wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU; sd=aU.w; wP=(modelMatrix*vec4(position,1.)).xyz; wN=normalize(mat3(modelMatrix)*normal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray fa,fb; uniform sampler2D uNz; uniform float uN,uT; uniform vec3 uHor,uTop,uSun,uDir; varying vec4 vU; flat varying float sd; varying vec3 wP,wN; float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4758.5);}`).replace("#include <color_fragment>",`float on=step(-.5,vU.z), ly=max(floor(vU.z+.5),0.); vec4 A=texture(fa,vec3(vU.xy,ly)), B=vec4(0.,0.,0.,.86); ${gt.tier?"":"if(uN>.02)"} B=texture(fb,vec3(vU.xy,ly)); float gl=A.a*on; A.rgb=mix(vec3(.86),A.rgb,on);
      diffuseColor.rgb=A.rgb*mix(vColor.rgb,vec3(.98),gl)*mix(.74,1.,smoothstep(-.1,2.2,wP.y));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=mix(1.,mix(min(B.a*1.16,1.),.22,gl),on);`).replace("#include <emissivemap_fragment>",`if(gl>.02){ vec3 N=normalize(wN), V=normalize(cameraPosition-wP); vec2 cell=floor(vU.xy*vec2(4.,4.)); float r1=hs(cell+floor(sd*97.)), nv=max(0.,dot(N,V));
      vec3 Rf=reflect(-V,normalize(N+vec3(r1-.5,hs(cell+3.1)-.5,hs(cell+7.7)-.5)*.035)); float F=.24+.76*(1.-nv)*(1.-nv)*(1.-nv), up=max(0.,Rf.y);
      vec3 sk=mix(uHor,uTop,sqrt(min(1.,up*1.6))); ${gt.tier?"float cl=smoothstep(.40,.66,textureLod(uNz,Rf.xz/(up+.16)*.055+uT*.0012,1.).r)*smoothstep(.02,.2,up); sk=mix(sk,uHor*1.12+.06*(1.-uN),cl*.6*(1.-uN*.8));":""}
      float th=.07+.34*textureLod(uNz,vec2((wP.x+wP.z)*.021+Rf.z*.9+Rf.x*.7,.37),1.).g; sk=mix(mix(uHor,uTop,.5)*.42,sk,smoothstep(th-.015,th+.015,Rf.y)); ${gt.tier?"sk+=uSun*pow(max(0.,dot(Rf,uDir)),420.)*5.*(1.-uN);":""}
      float lit=step(.40,r1)*smoothstep(.30+r1*.35,.62+r1*.35,uN); vec3 warm=B.rgb*(hs(cell+floor(sd*53.)+5.)>.94?vec3(.35,1.35,.12):vec3(1.12,1.,.86));
      totalEmissiveRadiance+=gl*(sk*F*.92+warm*lit*1.45*(1.-F*.6)); } totalEmissiveRadiance+=on*(1.-gl)*B.rgb*.8*smoothstep(.4,.9,uN);`)};var yc=new $e,Ar=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(e,t,n,s,r,a,o,l,c){let h=this.p.length/3,u=[e,t,n,s];yc.set(c),u.forEach((d,f)=>{this.p.push(...d),this.n.push(...Array.isArray(r[0])?r[f]:r),this.u.push(a?a[f][0]:0,a?a[f][1]:0,o,l),this.c.push(yc.r,yc.g,yc.b)}),this.i.push(h,h+1,h+2,h,h+2,h+3)}ring(e,t,n,s,r,a,o,l,c,h=.12,u=4*Tr,d){let f=n/2,p=s/2,_=[[[e-f+h,t+p],[e+f-h,t+p],[0,0,1]],[[e+f,t+p-h],[e+f,t-p+h],[1,0,0]],[[e+f-h,t-p],[e-f+h,t-p],[0,0,-1]],[[e-f,t-p+h],[e-f,t+p-h],[-1,0,0]]],g=Math.floor(l*4)/4;_.forEach(([m,v,w],S)=>{let R=Math.hypot(v[0]-m[0],v[1]-m[1]),T=R/(4*Is),x=(a-r)/u;this.quad([m[0],r,m[1]],[v[0],r,v[1]],[v[0],a,v[1]],[m[0],a,m[1]],w,[[g,0],[g+T,0],[g+T,x],[g,x]],o,l,c),g+=.25;let M=[e+f-h,e+f-h,e-f+h,e-f+h][S],E=[t+p-h,t-p+h,t-p+h,t+p-h][S],A=3;for(let L=0;L<A;L++){let z=Math.PI/2-S*Math.PI/2-L/A*Math.PI/2,P=z-Math.PI/2/A,F=[Math.cos(z),0,Math.sin(z)],U=[Math.cos(P),0,Math.sin(P)];this.quad([M+F[0]*h,r,E+F[2]*h],[M+U[0]*h,r,E+U[2]*h],[M+U[0]*h,a,E+U[2]*h],[M+F[0]*h,a,E+F[2]*h],[F,U,U,F],null,-1,l,d||c)}})}cap(e,t,n,s,r,a){let o=n/2,l=s/2;this.quad([e-o,r,t+l],[e+o,r,t+l],[e+o,r,t-l],[e-o,r,t-l],[0,1,0],null,-1,0,a)}slab(e,t,n,s,r,a,o){this.ring(e,t,n,s,r-a/2,r+a/2,-1,0,o,.02),this.cap(e,t,n,s,r+a/2,o);let l=n/2,c=s/2;this.quad([e-l,r-a/2,t-c],[e+l,r-a/2,t-c],[e+l,r-a/2,t+c],[e-l,r-a/2,t+c],[0,-1,0],null,-1,0,o)}drum(e,t,n,s,r,a,o=12){for(let l=0;l<o;l++){let c=-(l/o)*6.2832,h=-((l+1)/o)*6.2832,u=[Math.cos(c),0,Math.sin(c)],d=[Math.cos(h),0,Math.sin(h)];this.quad([e+u[0]*n,s,t+u[2]*n],[e+d[0]*n,s,t+d[2]*n],[e+d[0]*n,r,t+d[2]*n],[e+u[0]*n,r,t+u[2]*n],[u,d,d,u],null,-1,0,a),this.quad([e,r,t],[e+u[0]*n,r,t+u[2]*n],[e+d[0]*n,r,t+d[2]*n],[e,r,t],[0,1,0],null,-1,0,a)}}roof(e,t,n,s,r,a,o,l){this.cap(e,t,n-.3,s-.3,r+.02,"#b9bdba");let c=.14,h=.34,u=n/2-c/2,d=s/2-c/2;for(let p of[-1,1])this.slab(e,t+p*d,n,c,r+h/2,h,a),this.slab(e+p*u,t,c,s-2*c,r+h/2,h,a);if(!l)return;let f=p=>(o()-.5)*(p-1.6);this.slab(e+f(n)*.6,t+f(s)*.6,n*.34,s*.3,r+.55,1.1,a);for(let p=0;p<3;p++){let _=e+f(n),g=t+f(s);this.slab(_,g,.55,.42,r+.24,.42,"#d5d9d8"),this.slab(_,g+.215,.36,.01,r+.26,.28,"#3b4245")}if(o()<.6){let p=e+f(n),_=t+f(s);this.drum(p,_,.34,r+.35,r+1.15,"#23282a"),this.slab(p,_,.7,.7,r+.18,.34,"#9aa09e")}if(o()<.4)for(let _=0;_<3;_++)this.quad([e-n*.3,r+.2,t+.7-_*.7],[e+n*.3,r+.2,t+.7-_*.7],[e+n*.3,r+.5,t+.25-_*.7],[e-n*.3,r+.5,t+.25-_*.7],[0,.83,.55],null,-1,0,"#16283f");if(o()<.35){let p=e+f(n)*.5,_=t+f(s)*.5;this.slab(p,_,.05,.05,r+1.5,3,"#8d9497"),this.slab(p,_,.7,.03,r+2.3,.03,"#8d9497")}}building(e,t,n,s,r,a,o,l,c,h=!0){let u=l(),d=h?2*Tr:0,f=d+r*Tr,p=yu[a];h&&(this.ring(e,t,n,s,0,d,yu.shops,u,"#eef0ee",.12,d),this.slab(e,t,n+.24,s+.24,d,.1,"#e9ecea"));let _=f,g=n,m=s,v=r>7&&l()<.55;if(v){let w=d+Math.floor(r*(.45+l()*.25))*Tr;this.ring(e,t,n,s,d,w,p,u,o),this.roof(e,t,n,s,w,o,l,!1),g=n-2*Is,m=s-2*Is,this.ring(e,t,g,m,w,f,p,u+.13,o)}else this.ring(e,t,n,s,d,f,p,u,o);if(c&&(a==="ribbon"||a==="balcony")&&!v)for(let w=1;w<r;w++)this.slab(e,t,n+(a==="balcony"?.42:.14),s+(a==="balcony"?.42:.14),d+w*Tr-(a==="balcony"?.02:.3),.07,o);return this.roof(e,t,g,m,_,o,l,c||gt.tier>0),_}geometry(){let e=new Dt,t=(n,s)=>new Rt(new Float32Array(n),s);return e.setAttribute("position",t(this.p,3)),e.setAttribute("normal",t(this.n,3)),e.setAttribute("aU",t(this.u,4)),e.setAttribute("color",t(this.c,3)),e.setIndex(this.i),e}mesh(){let e=new st(this.geometry(),cp);return e.castShadow=e.receiveShadow=!0,e.userData.keep=1,e}},Er=(i,e,t,n,s="#ffffff",{y:r=0,seed:a=.3,vs:o,roof:l="#c9cdca",r:c=.12}={})=>{let h=new Ar;return h.ring(0,0,i,t,r-e/2,r+e/2,n==null?-1:yu[n],a,s,c,o||4*Tr),h.cap(0,0,i-c,t-c,r+e/2,l),h.cap(0,0,i-c*.3,t-c*.3,r+e/2-.001,l),h.mesh()};var Kt=(i=0,e=0,t=0,n=0,s=0,r=0,a=1)=>new ht().compose(new k(i,e,t),new Yn().setFromEuler(new $n(n,s,r)),typeof a=="number"?new k(a,a,a):new k(...a)),Mc=i=>{let e=i.map(([h,u])=>{let d=h.index?h.toNonIndexed():h.clone();return u&&d.applyMatrix4(u),d}),t=e.reduce((h,u)=>h+u.attributes.position.count,0),n=new Dt,s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t),l=new $e,c=0;return e.forEach((h,u)=>{s.set(h.attributes.position.array,c*3),r.set(h.attributes.normal.array,c*3),l.set(i[u][2]);let d=h.attributes.position.count;for(let f=c;f<c+d;f++)a[f*3]=l.r,a[f*3+1]=l.g,a[f*3+2]=l.b,o[f]=i[u][3]||0;c+=d}),n.setAttribute("position",new Rt(s,3)),n.setAttribute("normal",new Rt(r,3)),n.setAttribute("color",new Rt(a,3)),n.setAttribute("aE",new Rt(o,1)),n},Su=i=>(i.vertexColors=!0,i.onBeforeCompile=e=>{e.uniforms.uN=Gt.night,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aE; varying float vE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aE;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vE; uniform float uN;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*(vE>1.5?1.3:vE>.5?uN*2.4:0.);")},i),up=Su(new pn),wv=gt.tier>0?Su(new bs({roughness:.22,metalness:.35})):Su(new pn),Tv=i=>{let e=new pn({map:i,side:un,alphaTest:gt.tier>0?.28:.45});return gt.tier>0&&(e.alphaToCoverage=!0),e.onBeforeCompile=t=>{t.uniforms.uT=Gt.t,t.uniforms.uN=Gt.night,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uT; attribute float aW; varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 ip=instanceMatrix[3].xyz; float sw=aW*.055; transformed+=vec3(sin(uT*1.3+ip.z+position.y*2.)*sw,sin(uT*1.9+ip.x+position.x*3.)*sw*.6,cos(uT*1.1+ip.z)*sw*.6); vH=aW;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vH; uniform float uN;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float d=length(vViewPosition); if(d<4.6&&fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5)>smoothstep(2.4,4.6,d)) discard; }
diffuseColor.rgb*=mix(.42,1.18,clamp(vH,0.,1.));`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
normal=normalize(vNormal);
#endif`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*.16*(1.-uN);")},e},dp=i=>{let e=i.reduce((n,s)=>n+s.p.length/3,0),t=new Dt;for(let[n,s,r]of[["position","p",3],["normal","n",3],["uv","u",2],["aW","w",1]]){let a=new Float32Array(e*r),o=0;for(let l of i)a.set(l[s],o),o+=l[s].length;t.setAttribute(n,new Rt(a,r))}return t},Av=()=>Hn(160,320,(i,e,t)=>{i.clearRect(0,0,e,t),i.lineCap="round";for(let n=0;n<62;n++){let s=6+n*5,r=Math.sin(Math.min(1,(n+3)/20)*1.57)*(1-Math.max(0,n-44)/32),a=74*r;i.strokeStyle=`hsl(${82+Math.random()*18},${42+Math.random()*16}%,${22+Math.random()*15}%)`,i.lineWidth=3.2;for(let o of[-1,1])i.beginPath(),i.moveTo(80,s),i.quadraticCurveTo(80+o*a*.6,s-7,80+o*a,s-22-Math.random()*7),i.stroke()}i.strokeStyle="#8f9a4e",i.lineWidth=4,i.beginPath(),i.moveTo(80,0),i.lineTo(80,t),i.stroke()}),Ev=()=>Hn(256,256,(i,e)=>{i.clearRect(0,0,e,e);for(let t=0;t<260;t++){let n=Math.random()*6.28,s=Math.sqrt(Math.random())*112;i.save(),i.translate(128+Math.cos(n)*s,128+Math.sin(n)*s),i.rotate(Math.random()*6.28),i.fillStyle=`hsl(${84+Math.random()*26},${40+Math.random()*20}%,${19+Math.random()*22}%)`,i.beginPath(),i.ellipse(0,0,11.5,5,0,0,7),i.fill(),i.restore()}}),Rv=()=>{let i=[],e=gt.tier?17:9,t=gt.tier?6:4;for(let n=0;n<e;n++){let s=n/e*6.283+n%2*.2,r=[.95,.45,.02][n%3],a=1.8,o=[],l=[],c=[],h=[],u=(d,f)=>{let p=d*a,_=4.35+r*p-p*p*.42,g=Math.cos(r*.6)*p,m=.44*f;return[Math.cos(s)*g-Math.sin(s)*m,_-Math.abs(f)*.1,Math.sin(s)*g+Math.cos(s)*m]};for(let d=0;d<t;d++)for(let[f,p]of[[d,-1],[d+1,-1],[d,0],[d,0],[d+1,-1],[d+1,0],[d,0],[d+1,0],[d,1],[d,1],[d+1,0],[d+1,1]])o.push(...u(f/t,p)),l.push(Math.cos(s)*.35*(f/t),.9,Math.sin(s)*.35*(f/t)),c.push(.5+p*.5,1-f/t),h.push(.3+f/t*.85);i.push({p:o,n:l,u:c,w:h})}return dp(i)},hp=i=>{let e=i,t=()=>(e=e*16807%2147483647)/2147483647,n=[],s=[24,60,84][gt.tier];for(let r=0;r<s;r++){let a=1-r/(s-1)*1.5,o=Math.sqrt(Math.max(.02,1-a*a*.8)),l=r*2.4,c=.62+t()*.42,h=new k(Math.cos(l)*o*1.3*c,a*.86*c+2.95,Math.sin(l)*o*1.3*c),u=new hn(1.15,1.15).toNonIndexed();u.applyMatrix4(Kt(0,0,0,t()*3-1.5,t()*6.3,t()*6)),u.translate(h.x,h.y,h.z);let d=[...u.attributes.position.array],f=[],p=[];for(let _=0;_<d.length;_+=3){let g=new k(d[_],(d[_+1]-2.7)*1.15,d[_+2]),m=g.length();g.normalize(),f.push(g.x,g.y,g.z),p.push(At((d[_+1]-1.95)/2.1*.7+m*.32))}n.push({p:d,n:f,u:[...u.attributes.uv.array],w:p})}return dp(n)},Rr=new Yt,bu=(i,e,t,n,s,r=0,a=1,o=0,l=0)=>{Rr.position.set(t,n,s),Rr.rotation.set(o,r,l),typeof a=="number"?Rr.scale.setScalar(a):Rr.scale.set(...a),Rr.updateMatrix(),i.setMatrixAt(e,Rr.matrix)};function fp(i,e,t){let n=[7036239,6181189],s=[new Wt(1.05,.12,1.05),Kt(0,.05,0),13225418],r=[new Wt(.86,.13,.86),Kt(0,.055,0),3878951],a=gt.tier?9:5,o=Mc([...Array.from({length:7},(h,u)=>[new sn(.076-u*.004,.086-u*.004,.66,a),Kt(Math.pow(u/7,2)*.24,.32+u*.63,0,0,0,-u*.017),u%2?9141352:8023130]),...[[.3,4.2,.1],[.2,4.17,-.11],[.24,4.12,.02]].map(h=>[new An(.1,8,6),Kt(...h),7174700]),s,r]),l=Mc([[new sn(.075,.15,2.1,a),Kt(0,1.05,0),n[1]],[new sn(.03,.065,1.3,a),Kt(.3,2.35,.1,.2,0,-.55),n[1]],[new sn(.03,.06,1.3,a),Kt(-.28,2.35,-.1,-.3,0,.6),n[1]],[new sn(.025,.055,1.2,a),Kt(.02,2.45,.24,.5,0,0),n[1]],s,r]),c=[[e.filter((h,u)=>u%3===2),o,Rv(),Av()],[e.filter((h,u)=>u%3===0),l,hp(11),Ev()],[e.filter((h,u)=>u%3===1),l,hp(77),null]];c[2][3]=c[1][3];for(let[h,u,d,f]of c){if(!h.length)continue;let p=new vn(u,up,h.length),_=new vn(d,Tv(f),h.length),g=new $e;h.forEach(([m,v],w)=>{let S=.86+t()*.3,R=t()*6.3;bu(p,w,m,0,v,R,S),bu(_,w,m,0,v,R,S),_.setColorAt(w,g.setHSL(.27,0,.86+t()*.14))}),p.castShadow=_.castShadow=!0,p.frustumCulled=_.frustumCulled=!1,i.add(p,_)}}function pp(i,e){let t=Mc([[new sn(.035,.065,3.7,10),Kt(0,1.85,0),2830644],[new sn(.09,.12,.22,10),Kt(0,.11,0),2830644],[new sn(.026,.03,1.25,8),Kt(-.58,3.72,0,0,0,1.42),2830644],[new gs(.06,.42,3,8),Kt(-1.2,3.8,0,0,0,1.5),2830644],[new Wt(.42,.02,.1),Kt(-1.2,3.745,0,0,0,-.07),16770752,1]]),n=new vn(t,up,e.length);e.forEach(([s,r,a],o)=>bu(n,o,s,0,r,a>0?0:Math.PI)),n.castShadow=!0,n.frustumCulled=!1,i.add(n)}function mp(i){let e=gt.tier?[28,16]:[10,7],t=new An(1,...e),n=new An(1,...e),s=t.attributes.position;for(let o=0;o<s.count;o++){let l=s.getY(o),c=s.getZ(o);s.setY(o,l<0?l*.62:l*.9*(1-.25*Math.max(0,-c)))}t.computeVertexNormals();let r=Mc([[t,Kt(0,0,0,0,0,0,[.36,.2,.86]),15922419],[n,Kt(0,.085,.02,.05,0,0,[.265,.165,.5]),791576],...[-1,1].flatMap(o=>[[new gs(.075,.5,4,10),Kt(o*.4,-.05,.38,Math.PI/2,0,0),2765108],[new gs(.06,.3,4,10),Kt(o*.36,-.06,-.42,Math.PI/2,0,0),2765108],[new sn(.05,.05,.03,12),Kt(o*.4,-.05,.715,Math.PI/2,0,0),10217472,2],[new Wt(.13,.022,.03),Kt(o*.17,0,-.8,0,o*.35,0),16777215,2]])]),a=new vn(r,wv,i);return a.frustumCulled=!1,a}var gp={back:[[170,777],[179.25,766.3],[188.73,755.78],[198.43,745.46],[208.34,735.34],[218.46,725.43],[228.78,715.73],[239.3,706.25],[250,697],[262.91,686.39],[276.12,676.13],[289.6,666.21],[303.31,656.61],[317.24,647.31],[331.35,638.29],[345.61,629.52],[360,621],[374.48,612.74],[389.11,604.72],[403.89,596.98],[418.82,589.53],[433.9,582.39],[449.13,575.57],[464.49,569.1],[480,563],[493.73,558.09],[507.62,553.64],[521.63,549.54],[535.71,545.66],[549.83,541.88],[563.94,538.1],[578.01,534.17],[592,530],[606.12,525.76],[620.31,521.69],[634.51,517.63],[648.65,513.39],[662.65,508.82],[676.46,503.75],[690,498],[702.69,491.75],[715.07,484.9],[727.21,477.61],[739.2,470.02],[751.11,462.29],[763.01,454.57],[775,447],[787.15,439.29],[799.18,431.37],[811.15,423.37],[823.14,415.4],[835.23,407.6],[847.49,400.09],[860,393],[872.97,386.05],[886.03,379.26],[899.24,372.74],[912.61,366.61],[926.19,360.99],[940,356],[953.68,351.73],[967.53,347.97],[981.51,344.7],[995.6,341.95],[1009.77,339.71],[1024,338],[1012.54,322.11],[1003,305],[997.1,291.11],[992.46,276.71],[989,262],[986.52,245.46],[985.51,228.72],[986,212],[999.68,224.56],[1014.4,235.93],[1030,246],[1043.63,253.06],[1057.76,259.16],[1072,265],[1085.57,270.57],[1099.24,275.9],[1113,281],[1112.97,271.48],[1112,262],[1109.29,249.77],[1105,238],[1114.66,253.98],[1127,268],[1138.69,277],[1151.67,284.32],[1165,291],[1181.51,298.01],[1198.47,304.04],[1215,311],[1228.76,318.28],[1242.15,326.24],[1255,335],[1268.91,346.02],[1282,358],[1284,380],[1297.91,389.97],[1311,401],[1324.07,413.97],[1336,428],[1306,421],[1268,388],[1267.73,377.44],[1263,368],[1253.93,361.67],[1243,360],[1235.97,351.56],[1228,344],[1212.28,333.7],[1195,326],[1175.32,319.77],[1155,316],[1136.03,314.51],[1117,315],[1101.01,306.48],[1085,298],[1071.54,291.21],[1058.08,284.45],[1045,277],[1029.62,266.62],[1014.93,255.26],[1001,243],[1003.6,262.3],[1009,281],[1016.78,298.18],[1027,314],[1037.84,326.27],[1050.29,337.04],[1064,346],[1047.96,348.42],[1032.01,351.43],[1016.18,355.04],[1000.5,359.23],[985,364],[970.58,368.97],[956.32,374.4],[942.26,380.36],[928.47,386.87],[915,394],[900.67,402.6],[886.78,411.92],[873.25,421.78],[860,432],[847.58,442.5],[835.69,453.63],[824.01,465],[812.22,476.25],[800,487],[788.49,496.69],[776.95,506.41],[765.16,515.79],[752.92,524.44],[740,532],[725.56,538.59],[710.6,544.02],[695.34,548.69],[680,553],[665.53,556.51],[650.89,559.26],[636.14,561.57],[621.37,563.75],[606.63,566.12],[592,569],[577.84,572.25],[563.72,575.68],[549.64,579.28],[535.6,583.07],[521.62,587.04],[507.69,591.18],[493.81,595.5],[480,600],[466.52,604.58],[453.09,609.34],[439.72,614.26],[426.42,619.35],[413.18,624.6],[400,630],[386.9,635.48],[373.83,641.04],[360.81,646.73],[347.89,652.62],[335.09,658.76],[322.45,665.2],[310,672],[297.04,679.59],[284.27,687.53],[271.69,695.77],[259.29,704.28],[247.07,713.04],[235,722],[223.75,730.66],[212.66,739.53],[201.74,748.6],[190.98,757.87],[180.4,767.34]],body:[[60,937],[69.2,924.64],[78.68,912.49],[88.44,900.54],[98.45,888.81],[108.72,877.3],[119.24,866.03],[130,855],[143.27,842.13],[156.94,829.67],[170.97,817.59],[185.31,805.87],[199.93,794.48],[214.78,783.39],[229.81,772.57],[245,762],[263.42,749.66],[282.13,737.72],[301.12,726.2],[320.38,715.14],[339.91,704.57],[359.7,694.5],[379.73,684.97],[400,676],[418.21,668.5],[436.61,661.42],[455.17,654.77],[473.89,648.54],[492.75,642.75],[511.73,637.39],[530.82,632.48],[550,628],[570.42,624.28],[591.07,621.81],[611.85,620.13],[632.69,618.79],[653.51,617.36],[674.22,615.38],[694.74,612.41],[715,608],[730.37,604.05],[745.76,599.97],[760.97,595.36],[775.78,589.84],[790,583],[804.81,573.79],[818.79,563.28],[832.13,551.87],[845,540],[854.91,529.87],[864.15,519.12],[873.01,508],[881.75,496.78],[890.66,485.69],[900,475],[909.5,464.46],[918.97,453.84],[928.69,443.48],[938.93,433.75],[950,425],[964.08,416.06],[978.91,408.33],[994.29,401.68],[1010,396],[1024.62,391.71],[1039.51,388.35],[1054.59,385.84],[1069.78,384.09],[1085,383],[1101.06,382.58],[1117.15,382.98],[1133.21,384.18],[1149.18,386.19],[1165,389],[1148.87,388.89],[1132.72,389.74],[1116.64,391.55],[1100.7,394.31],[1085,398],[1069.4,402.47],[1054.02,407.76],[1039.12,414.17],[1025,422],[1012.65,430.87],[1001.17,440.93],[990.36,451.77],[980,463],[970.54,473.99],[961.58,485.42],[953.15,497.25],[945.28,509.46],[938,522],[956.06,513.82],[975,508],[989.84,505.2],[1004.91,503.85],[1020,504],[1040.28,506.62],[1060,512],[1078.09,519.85],[1095,530],[1110.88,542.52],[1125,557],[1141.54,553.34],[1158.22,550.34],[1175,548],[1193.28,546.13],[1211.64,545.04],[1230,545],[1244.16,545.69],[1258.3,546.93],[1272.38,548.82],[1286.3,551.48],[1300,555],[1313.7,558.99],[1327.32,563.5],[1340.29,569.26],[1352,577],[1363.48,587.01],[1373.37,598.56],[1379,612],[1379.1,629.16],[1373,645],[1359.45,657.36],[1342,663],[1353.6,652.37],[1360,638],[1358.98,621.91],[1352,607],[1339.75,596.32],[1323.63,590.04],[1307,585],[1291.11,580.41],[1274.82,577.29],[1258.27,575.36],[1241.62,574.36],[1225,574],[1209.95,574.29],[1194.91,575.31],[1179.92,576.92],[1165,579],[1151.12,581.34],[1137.31,584.13],[1123.6,587.35],[1110,591],[1098.52,577.93],[1085,567],[1068.18,557.96],[1050,552],[1032.62,549.42],[1015,549],[996.46,550.3],[978.08,553.47],[960,558],[946.02,562.79],[932.51,568.83],[919.32,575.71],[906.29,582.98],[893.23,590.22],[880,597],[866.12,603.89],[852.32,610.98],[838.46,617.92],[824.4,624.37],[810,630],[796.27,634.35],[782.35,638.04],[768.28,641.26],[754.14,644.18],[740,647],[721.66,650.16],[703.2,652.48],[684.64,654.24],[666.04,655.71],[647.43,657.15],[628.86,658.83],[610.37,661.03],[592,664],[568.79,668.64],[545.66,673.8],[522.64,679.47],[499.75,685.68],[477.02,692.43],[454.47,699.73],[432.12,707.58],[410,716],[391.93,723.37],[374.01,731.13],[356.25,739.26],[338.65,747.75],[321.22,756.58],[303.97,765.74],[286.89,775.22],[270,785],[255.78,793.64],[241.74,802.58],[227.87,811.78],[214.14,821.19],[200.51,830.76],[186.96,840.46],[173.47,850.22],[160,860],[147.27,869.32],[134.6,878.72],[122,888.21],[109.46,897.8],[96.99,907.47],[84.59,917.23],[72.26,927.07]],belly:[[440,755],[458.33,746.97],[476.9,739.44],[495.68,732.4],[514.64,725.88],[533.78,719.87],[553.07,714.38],[572.48,709.42],[592,705],[605.87,702.27],[619.81,699.9],[633.8,697.82],[647.83,695.96],[661.88,694.25],[675.95,692.62],[690,691],[704.27,689.57],[718.59,688.49],[732.92,687.57],[747.25,686.64],[761.55,685.52],[775.81,684.03],[790,682],[804.63,679.39],[819.21,676.44],[833.73,673.17],[848.17,669.58],[862.53,665.66],[876.8,661.42],[890.96,656.87],[905,652],[891.53,659.59],[877.73,666.63],[863.63,673.1],[849.27,678.99],[834.69,684.28],[819.92,688.95],[805,693],[789.42,696.23],[773.66,698.45],[757.77,700],[741.83,701.21],[725.88,702.43],[710,704],[695.24,705.65],[680.46,707.19],[665.67,708.68],[650.89,710.21],[636.12,711.84],[621.37,713.63],[606.66,715.66],[592,718],[572.75,721.48],[553.56,725.29],[534.43,729.43],[515.37,733.9],[496.38,738.69],[477.49,743.8],[458.69,749.24]],under:[[915,693],[930.16,690.03],[945.26,686.78],[960.31,683.25],[975.28,679.44],[990.18,675.36],[1005,671],[1019.31,666.25],[1033.44,660.97],[1047.48,655.43],[1061.53,649.91],[1075.67,644.67],[1090,640],[1103.98,635.92],[1118.03,632.04],[1132.16,628.43],[1146.36,625.17],[1160.64,622.34],[1175,620],[1189.19,618.18],[1203.44,616.78],[1217.74,615.79],[1232.06,615.22],[1246.39,615.06],[1260.71,615.32],[1275,616],[1260.75,617.07],[1246.52,618.45],[1232.32,620.13],[1218.16,622.12],[1204.05,624.41],[1190,627],[1176.24,629.93],[1162.58,633.28],[1148.99,636.94],[1135.46,640.83],[1121.96,644.86],[1108.48,648.95],[1095,653],[1080.82,657.48],[1066.74,662.28],[1052.68,667.18],[1038.58,671.93],[1024.38,676.29],[1010,680],[994.36,683.33],[978.62,686.2],[962.79,688.61],[946.9,690.54],[930.96,692.01]],jaw:[[1136,526],[1142.57,510.68],[1152.48,497.01],[1165,486],[1178.31,478.59],[1192.96,473.96],[1208,473],[1220.32,475.36],[1232,480],[1239.39,485.25],[1247,490],[1257.4,491.9],[1268,491],[1279.88,486.61],[1290,479],[1290.39,489.28],[1287,499],[1276.18,507.99],[1262,512],[1244.1,510.9],[1228,503],[1228.58,495.77],[1226,489],[1217.1,484.54],[1206,484],[1188.55,486.28],[1172,493],[1158.07,501.68],[1145.86,512.87]],nose:[[1336,434],[1330.45,440.08],[1326,447],[1323.78,454.68],[1321,462],[1314.8,467.86],[1307,471],[1299.11,470.46],[1292,467],[1300.8,463.92],[1308,458],[1312.32,450.5],[1314,442]],tooth:[[1232,468],[1243.82,465.04],[1256,465],[1266.37,467.43],[1276,472],[1269.44,479.93],[1260,484],[1252.85,483.51],[1246,481],[1238.01,475.56]],eye:[[1190,363],[1208.21,363.13],[1226,367],[1243.02,374.79],[1258,386],[1245.55,393.87],[1230.59,397.08],[1216,395],[1198.91,382.33]],ring:[[515,250],[525.23,239.33],[535.73,228.92],[546.5,218.77],[557.52,208.9],[568.78,199.3],[580.28,190],[592,181],[604.71,171.79],[617.7,162.96],[630.94,154.49],[644.4,146.36],[658.07,138.56],[671.91,131.08],[685.89,123.9],[700,117],[715.69,109.74],[731.57,102.87],[747.63,96.38],[763.84,90.29],[780.2,84.6],[796.69,79.32],[813.29,74.45],[830,70],[848.43,65.52],[866.99,61.43],[885.66,57.79],[904.42,54.68],[923.26,52.17],[942.15,50.34],[961.07,49.26],[980,49],[999.01,49.52],[1018.03,50.74],[1037.02,52.65],[1055.94,55.27],[1074.74,58.61],[1093.38,62.67],[1111.82,67.46],[1130,73],[1148.63,79.56],[1167.01,86.94],[1185.08,95.09],[1202.84,103.98],[1220.24,113.55],[1237.25,123.77],[1253.85,134.6],[1270,146],[1286.25,158.41],[1302.05,171.47],[1317.36,185.16],[1332.12,199.44],[1346.31,214.3],[1359.88,229.69],[1372.79,245.6],[1385,262],[1395.22,276.85],[1404.97,292.08],[1414.2,307.65],[1422.87,323.55],[1430.92,339.75],[1438.33,356.24],[1445.04,373],[1451,390],[1455.82,405.78],[1460.07,421.76],[1463.73,437.91],[1466.8,454.19],[1469.27,470.57],[1471.14,487.03],[1472.38,503.51],[1473,520],[1473,536.41],[1472.41,552.85],[1471.22,569.28],[1469.42,585.66],[1467,601.96],[1463.96,618.14],[1460.3,634.17],[1456,650],[1450.47,667.26],[1444.14,684.29],[1437.04,701.04],[1429.23,717.5],[1420.77,733.65],[1411.71,749.47],[1402.1,764.93],[1392,780],[1377.92,799.22],[1362.84,817.79],[1346.83,835.63],[1329.96,852.7],[1312.27,868.93],[1293.84,884.27],[1274.73,898.64],[1255,912],[1272.86,897.43],[1290.11,882.03],[1306.69,865.85],[1322.55,848.93],[1337.66,831.34],[1351.97,813.12],[1365.43,794.33],[1378,775],[1387.45,759.16],[1396.38,742.97],[1404.77,726.46],[1412.56,709.66],[1419.72,692.59],[1426.21,675.27],[1431.98,657.74],[1437,640],[1440.48,625.9],[1443.59,611.68],[1446.3,597.36],[1448.55,582.96],[1450.29,568.5],[1451.48,554.01],[1452.06,539.5],[1452,525],[1451.17,509.04],[1449.6,493.1],[1447.32,477.22],[1444.39,461.44],[1440.83,445.79],[1436.69,430.3],[1432,415],[1426.14,398.31],[1419.52,381.86],[1412.19,365.68],[1404.17,349.8],[1395.51,334.26],[1386.24,319.1],[1376.39,304.33],[1366,290],[1354.3,275.21],[1341.92,260.92],[1328.9,247.16],[1315.31,233.94],[1301.17,221.29],[1286.55,209.24],[1271.47,197.8],[1256,187],[1240.22,176.97],[1223.99,167.64],[1207.35,158.98],[1190.37,150.97],[1173.09,143.6],[1155.56,136.82],[1137.85,130.63],[1120,125],[1101.72,119.9],[1083.23,115.47],[1064.58,111.7],[1045.79,108.56],[1026.91,106.04],[1007.96,104.11],[988.98,102.78],[970,102],[950.52,101.87],[931.04,102.47],[911.56,103.75],[892.12,105.62],[872.72,108.05],[853.39,110.96],[834.15,114.3],[815,118],[799.08,121.37],[783.22,125.04],[767.43,129.02],[751.72,133.33],[736.1,137.96],[720.6,142.95],[705.23,148.29],[690,154],[675.6,159.81],[661.33,165.96],[647.2,172.43],[633.2,179.19],[619.33,186.22],[605.6,193.5],[592,201],[578.81,208.58],[565.75,216.39],[552.83,224.45],[540.06,232.74],[527.45,241.26]],p1:[[358,282],[586,282],[586,532],[570.6,535.46],[555.27,539.24],[540.02,543.35],[524.85,547.79],[509.79,552.54],[494.83,557.61],[480,563],[464.2,569.14],[448.54,575.64],[433.02,582.5],[417.65,589.71],[402.46,597.28],[387.44,605.18],[372.62,613.43],[358,622]],p2:[[358,786],[371.53,780.79],[385.11,775.72],[398.76,770.81],[412.45,766.05],[426.2,761.45],[440,757],[457.99,751.45],[476.07,746.16],[494.23,741.14],[512.46,736.38],[530.76,731.88],[549.12,727.65],[567.54,723.69],[586,720],[586,918],[358,918]],p3:[[913,694],[929.29,692.97],[945.55,691.48],[961.77,689.54],[977.94,687.14],[994.02,684.3],[1010,681],[1024.36,677.63],[1038.65,673.9],[1052.85,669.8],[1066.94,665.34],[1080.91,660.53],[1094.76,655.36],[1108.46,649.85],[1122,644],[1122,918],[913,918]]};var jt=(i,e,t,n,s,r,a)=>{i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,s,r),i.fill()},Ti=(i,e,t,n,s,r,a=0)=>{i.fillStyle=r,i.beginPath(),i.ellipse(e,t,n,s,a,0,7),i.fill()},Ps=(i,e,t,...n)=>{let s=i.createLinearGradient(0,e,0,t);return n.forEach((r,a)=>s.addColorStop(a/(n.length-1),r)),s},xp=(i,e)=>{i.save(),i.scale(e,e),Ti(i,0,62,120,16,"#0000002a"),Ti(i,0,6,118,58,Ps(i,-52,64,"#f0b469","#c97a35","#8d4a1c")),i.lineCap="round";for(let t=-2;t<=2;t++)i.strokeStyle="#fbe3bd",i.lineWidth=11,i.beginPath(),i.moveTo(t*40-16,26),i.quadraticCurveTo(t*40-2,-8,t*40+17,-30+Math.abs(t)*7),i.stroke(),i.strokeStyle="#a85f28",i.lineWidth=3,i.beginPath(),i.moveTo(t*40-11,30),i.quadraticCurveTo(t*40+5,-4,t*40+23,-25+Math.abs(t)*7),i.stroke();i.restore()},_p=(i,e,t,n)=>{i.save(),i.scale(e,e),Ti(i,0,84,150,12,"#00000022");for(let s of[-104,96])jt(i,s,60,9,24,2,"#7a5230");jt(i,-120,-58,240,92,20,Ps(i,-58,34,t,n)),jt(i,-108,4,106,38,10,t),jt(i,2,4,106,38,10,t),jt(i,-140,-14,40,80,16,n),jt(i,100,-14,40,80,16,n),jt(i,-118,38,236,26,8,n),i.rotate(-.12),jt(i,-88,-36,52,44,9,"#ffd36b"),i.restore()},vp=(i,e,t)=>{i.save(),i.beginPath(),i.roundRect(0,0,e,t,18),i.clip(),i.fillStyle=Ps(i,0,t,"#ff9a62","#ffd39a","#ffe9c9"),i.fillRect(0,0,e,t),Ti(i,e*.64,t*.42,t*.11,t*.11,"#fff6dc"),[["#6f8f97",.36,.17,3],["#37656b",.44,.13,5],["#174a4a",.52,.07,8]].forEach(([n,s,r,a],o)=>{i.fillStyle=n,i.beginPath(),i.moveTo(0,t);for(let l=0;l<=60;l++){let c=l/60;i.lineTo(c*e,t*(s+r*Math.sin(c*a+o*2.1)*.6-r*Math.abs(Math.sin(c*a*1.9+o))*.5))}i.lineTo(e,t),i.fill()}),i.fillStyle=Ps(i,t*.58,t,"#f6b98a","#2f7f83","#0e4a4d"),i.fillRect(0,t*.58,e,t),i.fillStyle="#fff3d6aa";for(let n=0;n<12;n++){let s=n/12;i.fillRect(e*.64-(12+s*46)*(n%2?1:.6),t*(.6+s*.32),(24+s*92)*(n%2?1:.6),t*.007)}jt(i,e*.1,t*.5,e*.24,t*.13,3,"#fff"),i.fillStyle="#8a3b22",i.beginPath(),i.moveTo(e*.07,t*.5),i.lineTo(e*.22,t*.38),i.lineTo(e*.37,t*.5),i.fill();for(let n=0;n<4;n++)jt(i,e*(.125+n*.053),t*.54,e*.034,t*.055,2,"#ffca6b");i.fillStyle="#5c3a22",i.fillRect(e*.08,t*.625,e*.36,t*.014),i.restore()},Iv={Bakery:[["Sourdough","Rs 650"],["Rye loaf","Rs 720"],["Seeded bun","Rs 180"],["Brioche","Rs 540"]],Hotel:[["Lake room","Rs 18,500"],["Garden room","Rs 14,200"],["Family suite","Rs 27,900"],["Boat tour","Rs 4,500"]],Furniture:[["Sofa","Rs 98,000"],["Oak table","Rs 64,000"],["Lamp","Rs 9,800"],["Chair","Rs 21,500"]]},Pv=(i,e,t)=>{if(e==="Bakery")if(t===2){Ti(i,0,6,36,28,Ps(i,-24,34,"#f0b469","#a35c25"));for(let n=0;n<9;n++)Ti(i,-22+n*17%46,-10+n*7%18,3.4,1.9,"#fff1d0",n)}else xp(i,[.44,.38,0,.42][t]);else if(e==="Hotel"){if(i.translate(-62,-40),i.save(),i.scale(.31,.31),vp(i,400,258),i.restore(),t===1){i.fillStyle="#1f6b3acc";for(let n=0;n<6;n++)i.beginPath(),i.moveTo(8+n*21,80),i.lineTo(18+n*21,34+n%3*8),i.lineTo(28+n*21,80),i.fill()}t===3&&(i.fillStyle="#7a3d1e",i.beginPath(),i.moveTo(52,58),i.lineTo(104,58),i.lineTo(94,68),i.lineTo(62,68),i.fill(),i.fillStyle="#fff",i.beginPath(),i.moveTo(78,56),i.lineTo(78,24),i.lineTo(98,54),i.fill())}else if(t===0)_p(i,.38,"#5b73f2","#3346d3");else if(t===1){jt(i,-54,-12,108,10,3,"#b67b45");for(let n of[-46,38])jt(i,n,-4,8,44,2,"#8c5a30")}else if(t===2)jt(i,-2.5,-8,5,46,2,"#4a4f5c"),Ti(i,0,38,20,5,"#4a4f5c"),i.fillStyle=Ps(i,-38,-4,"#ffe08a","#ffbf45"),i.beginPath(),i.moveTo(-14,-38),i.lineTo(14,-38),i.lineTo(28,-4),i.lineTo(-28,-4),i.fill();else{jt(i,-24,-40,48,44,10,"#ff9a6b"),jt(i,-28,6,56,12,5,"#e97b49");for(let n of[-24,18])jt(i,n,16,6,28,2,"#8c5a30")}},yp=[{bg:["#f9e6da","#f0cdb8"],ac:"#c4472b",ink:"#2b1510",h:"Fresh from the oven",p:"Baked every morning. Order before 9, collect by 12.",b:"Order now",nm:"Bakery",pic:(i,e)=>{Ti(i,0,0,150*e,150*e,"#c4472b"),i.save(),i.translate(0,14*e),xp(i,1.28*e),i.restore()}},{bg:["#0e4a46","#082f2d"],ac:"#ff8a5b",ink:"#eafaf4",h:"Stay by the lake",p:"Twelve quiet rooms, breakfast on the water.",b:"Book a room",nm:"Hotel",pic:(i,e)=>{i.translate(-190*e,-138*e),vp(i,380*e,276*e)}},{bg:["#f3f4ff","#dcE0ff"],ac:"#3346d3",ink:"#10143a",h:"Furniture that lasts",p:"Made to order in solid wood, with a ten-year promise.",b:"See the range",nm:"Furniture",pic:(i,e)=>{Ti(i,0,0,150*e,150*e,"#c3caff"),i.translate(0,26*e),_p(i,1.06*e,"#5b73f2","#3346d3")}}],Mp=(i,e,t,n,s,r)=>{let a=e/(s?300:900);i.save(),i.fillStyle=Ps(i,0,t,...n.bg),i.fillRect(0,0,e,t),i.scale(a,a),i.textAlign="left",i.textBaseline="alphabetic";let o=(l,c,h,u,d)=>{let f="";for(let p of l.split(" "))i.measureText(f+p).width>u&&(i.fillText(f,c,h),h+=d,f=""),f+=p+" ";return i.fillText(f,c,h),h};if(i.fillStyle=n.ink,s){i.font=r(27),i.fillText(n.nm,26,74);for(let c=0;c<3;c++)i.fillRect(246,56+c*8,28,3.4);i.font=r(43,750);let l=o(n.h,26,136,236,44);i.font=r(17.5,500),i.globalAlpha=.82,l=o(n.p,26,l+32,236,23),i.globalAlpha=1,jt(i,26,l+20,148,46,9,n.ac),i.fillStyle="#fff",i.font=r(19,650),i.fillText(n.b,42,l+50),i.save(),i.translate(150,478),n.pic(i,.62),i.restore()}else{i.font=r(31),i.fillText(n.nm,40,108),i.font=r(20,550),i.textAlign="right",i.fillText((n.nm==="Hotel"?"Rooms":"Shop")+"       About       Contact",860,106),i.textAlign="left",i.font=r(66,750);let l=o(n.h,40,200,420,66);i.font=r(20,500),i.globalAlpha=.82,l=o(n.p,40,l+40,400,27),i.globalAlpha=1,jt(i,40,l+20,168,50,9,n.ac),i.fillStyle="#fff",i.font=r(21,650),i.fillText(n.b,62,l+52),i.save(),i.translate(676,282),n.pic(i,1),i.restore();for(let c=0;c<4;c++){let h=40+c*208;jt(i,h,438,194,152,12,n.nm==="Hotel"?"#ffffff1c":"#ffffff"),i.save(),i.translate(h+97,486),Pv(i,n.nm,c),i.restore();let[u,d]=Iv[n.nm][c];i.fillStyle=n.ink,i.font=r(17,650),i.fillText(u,h+14,557),i.font=r(16,500),i.globalAlpha=.8,i.fillText(d,h+14,578),i.globalAlpha=1}}i.restore(),s?(i.fillStyle="#000",i.beginPath(),i.roundRect(e*.33,-10,e*.34,e*.07+10,e*.03),i.fill()):(i.save(),i.scale(a,a),i.fillStyle="#101415",i.fillRect(0,0,900,52),["#ff7a45","#d6dcde","#9be800"].forEach((l,c)=>Ti(i,30+c*30,26,9,9,l)),jt(i,130,11,730,30,15,"#2c3436"),i.fillStyle="#aab5b8",i.font=r(17,500),i.fillText("Your "+n.nm.toLowerCase()+" website",150,32),i.restore())};var ai=(i,e,t,n,s=0,r=0,a=0,o=24)=>{let l=new st(new sn(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=l.receiveShadow=!0,l};function wu(i,e){let t=new wn,n=1/300,s=dn(14672869,.2,1),r=dn(16777215,.24,.7),a=new cn({color:11861818,toneMapped:!1,fog:!1});e&&[s,r].forEach(c=>{c.emissive.set(14674148),c.emissiveIntensity=.95,c.fog=!1});let l=r.clone();e&&(l.fog=!1),l.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying float vX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vX=position.x;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vX;`).replace("#include <color_fragment>",`#include <color_fragment>
float tl=1.-smoothstep(-.42,-.1,vX); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.8,0.),tl);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(.2,.5,0.),tl);`)};for(let[c,h]of Object.entries(gp)){let u=c[0]==="p"&&c.length===2,d=c==="ring",f=new pr(new vs(h.map(([_,g])=>new Ee((_-765)*n,(484-g)*n))),{depth:u?.22:.13,bevelThickness:.022,bevelSize:.012,bevelOffset:-.009,bevelSegments:2,curveSegments:1});f.translate(0,0,u?0:d?.04:.24);let p=new st(f,c==="body"?l:c==="eye"?a:u||d?s:r);p.castShadow=!e,t.add(p)}return t.scale.setScalar(i),t}function Sp(){let i=xt(),e=1.72;yt(i,Ie(9.6,6.6,.5,Me.black,0,4.1,0),Ie(10.6,.8,2.6,Me.white,0,.4,.2),Ie(9.6,.07,.56,Me.glow,0,.84,0));let t=wu(e);t.position.set(0,4.15,.32),i.add(t);let n=dn(16777215,.4,0,{transparent:!0});return{g:i,tick(s){t.position.y=4.15+Math.sin(s*1.4)*.03}}}function bp(){let i=xt(),e=[],t=9;i.add(Ie(8.4,.5,8.4,Me.white,0,.25,0),Ie(2.2,13,2.2,Me.glass,0,6.5,0),Ie(2.6,.5,2.6,Me.silver,0,13.1,0));for(let c=0;c<t;c++){let h=xt(0,1.15+c*1.32,0),u=5.6-c%3*.55;yt(h,Er(u,1.08,u,c%4===2?"curtain":c%2?"fins":"ribbon",c%4===2?"#8b979c":"#ffffff",{vs:4.32,seed:c*.37%1,r:.3}),Ie(u+.34,.13,u+.34,Me.white,0,.6,0)),c%4===2&&h.add(Ie(u+.37,.05,u+.37,Me.glow,0,.6,0)),e.push(h),i.add(h)}let n=["Sales","Stock","Staff"],s=n.map((c,h)=>Hn(420,280,(u,d,f,p)=>{if(u.fillStyle="#060909",u.fillRect(0,0,d,f),u.fillStyle="#9be800",u.fillRect(0,0,d,10),u.fillStyle="#fff",u.font=ri(38),u.textAlign="left",u.fillText(c,26,64),h===0)for(let _=0;_<8;_++){let g=40+90*Math.abs(Math.sin(_*1.3+p*.6));u.fillStyle=_===7?"#9be800":"#59666a",u.fillRect(26+_*46,f-26-g,32,g)}if(h===1&&["Chairs","Desks","Lamps"].forEach((_,g)=>{let m=.35+.5*Math.abs(Math.sin(p*.4+g*1.7));u.fillStyle="#c8d0d2",u.font=ri(26,500),u.fillText(_,26,116+g*54),u.fillStyle="#2b3336",u.fillRect(140,97+g*54,250,20),u.fillStyle=m<.45?"#ff7a45":"#9be800",u.fillRect(140,97+g*54,250*m,20)}),h===2)for(let _=0;_<10;_++){let g=(_*7+Math.floor(p*.7))%5;u.fillStyle=g?"#9be800":"#3a4447",u.beginPath(),u.arc(56+_%5*76,130+Math.floor(_/5)*78,26,0,7),u.fill()}})),r=s.map((c,h)=>{let u=xt();return yt(u,Ie(4.05,2.75,.14,Me.black),wi(3.9,2.6,c,0,0,.08)),i.add(u),u}),a=[[-3.6,3.6,4.1,.25],[3.3,5.6,4,-.25],[-2.7,8,3.8,.2]],o=-1,l=0;return{g:i,tick(c,h,u){e.forEach((d,f)=>{let p=Na(At(u*2.1-f*.11)),_=f%2?1:-1;d.position.x=(1-p)*9*_,d.position.y=1.15+f*1.32+(1-At(p))*1.5,d.scale.setScalar(Math.max(.001,At(p*1.4))),d.rotation.y=(1-p)*1.2*_}),r.forEach((d,f)=>{let p=pt(.62+f*.1,.8+f*.1,u),_=a[f];d.position.set(_[0],_[1]+Math.sin(c*1.1+f*2)*.12,_[2]*p),d.rotation.y=_[3],d.scale.setScalar(Math.max(.001,p))}),u>.3&&c-o>.07&&(o=c,s[l=(l+1)%3].redraw(c))}}}function wp(){let i=xt(),e=gt.tier===2?2.27:gt.tier?2:1.65,t=(c,h,u)=>yp.map(d=>Hn(c,h,(f,p,_)=>Mp(f,p,_,d,u,ri),u?1:e/[2.2,2.6,3.2][gt.tier])),n=(c,h,u,d,f,p,_)=>{let g=new zt({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8,uniforms:{a:{value:c[0]},b:{value:c[1]},k:{value:0},bar:{value:d}},vertexShader:"varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D a,b; uniform float k,bar; varying vec2 u; void main(){ vec2 dx=dFdx(u)*.66,dy=dFdy(u)*.66; float off=(1.-k)*(1.-bar); vec2 v=vec2(u.x,u.y+off); vec3 c=(k>0.&&v.y<1.-bar)?textureGrad(b,v,dx,dy).rgb:textureGrad(a,u,dx,dy).rgb; gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}),m=vc(new st(new hn(h,u),g));return m.position.set(f,p,_),m.userData.T=c,m},s=(c,h)=>{let u=c.userData.T,d=Math.floor(h/4)%3,f=c.material.uniforms;f.a.value=u[d],f.b.value=u[(d+1)%3],f.k.value=pt(.84,1,h/4%1)},r=n(t(900,600),8.6,5.75,52/600,0,5.05,1.29),a=n(t(300,600,1),2.12,4.3,0,0,0,.14);yt(i,Ie(10.6,.4,7,Me.white,0,.2,0),Er(9.4,8,4.4,"punch","#ffffff",{y:0,seed:.21,vs:8/7*4}).translateY(4.2).translateZ(-1.2),Ie(9.7,.26,4.9,Me.white,0,8.25,-1.2),Ie(1.1,.7,.9,Me.silver,2.6,8.7,-1.6),Ie(.8,.5,.7,Me.silver,-2.9,8.6,-1.9),Ie(8.9,6.05,.3,Me.black,0,5.05,1.12),r);for(let c=0;c<9;c++){let h=Ie(1.01,.12,1.5,c%2?Me.white:Me.lime,-4.04+c*1.01,1.95,1.7);h.rotation.x=.32,i.add(h)}yt(i,Er(9.1,1.62,.2,"shops","#ffffff",{seed:.02,vs:2.05,r:.02}).translateY(1.21).translateZ(1.04));let o=xt(5.2,3.4,3.1);yt(o,Ie(2.35,4.6,.26,Me.black),a),o.rotation.y=-.22,i.add(o);let l=[0,1,2,3].map(c=>{let h=xt();yt(h,Ie(.5,.42,.5,c%2?Me.lime:dn(12884588,.8),0,-.4,0),Ie(.62,.12,.3,Me.dark));for(let u of[-1,1])for(let d of[-1,1]){let f=Ie(.5,.025,.06,Me.silver,u*.38,.1,d*.3);f.userData.r=1,h.add(f)}return i.add(h),h});return{g:i,texs:[r,a].flatMap(c=>c.userData.T),tick(c,h,u){o.position.y=3.4+Math.sin(c*1.2)*.14,o.rotation.y=-.22+Math.sin(c*.7)*.1,l.forEach((d,f)=>{let p=(c*.13+f/4)%1;d.position.set(ct(-3+f*1.6,-9+f*7,p),1.3+Math.sin(p*Math.PI*.6)*10,2.4+p*9),d.rotation.set(-.15,p*2,Math.sin(c*2+f)*.1),d.scale.setScalar(pt(0,.08,p)*(1-pt(.9,1,p))+.001),d.children.forEach(_=>{_.userData.r&&(_.rotation.y=c*30)})}),s(r,c),s(a,c+1.1)}}}function Tp(){let i=xt(),e=11.4,t=1.5,n=2.4;yt(i,Ie(13,.5,8.4,Me.white,0,.25,0),Ie(12.4,.06,.1,Me.glow,0,.53,4.1),Ie(e,.5,1.5,Me.dark,0,1.15,1),Ie(e,.12,1.7,Me.silver,0,.92,1));for(let f=0;f<4;f++)i.add(Ie(.25,.7,1.3,Me.silver,-4.5+f*3,.6,1));let s=[];for(let f=0;f<24;f++){let p=Ie(.09,.06,1.42,Me.silver,0,1.41,1);s.push(p),i.add(p)}let r=f=>{let p=xt(f,.5,-1.6),_=xt(0,.75,0),g=xt(0,.25,0),m=xt(0,2.3,0),v=xt(0,2,0);return yt(p,ai(.62,.78,.75,Me.dark,0,.37,0),_),yt(_,ai(.5,.55,.4,Me.lime),g),yt(g,Ie(.5,2.5,.5,Me.white,0,1.15,0),ai(.36,.36,.66,Me.dark,0,2.3,0),m),g.children[1].rotation.z=Math.PI/2,yt(m,Ie(.36,2,.36,Me.lime,0,1,0),v),yt(v,Ie(.5,.22,.5,Me.dark),Ie(.08,.36,.3,Me.silver,-.2,.25,0),Ie(.08,.36,.3,Me.silver,.2,.25,0)),i.add(p),{y:_,u:g,f:m,h:v}},a=[r(-2.4),r(2.4)],o=dn(12160867,.85),l=[];for(let f=0;f<5;f++){let p=xt(0,1.9,1);yt(p,Ie(.95,.8,.95,o));let _=Ie(1,.16,1,Me.lime,0,.44,0),g=Ie(.5,.4,.02,Me.white,0,.02,.49);yt(p,_,g),i.add(p),l.push([p,_,g])}let c=xt(0,.5,1);yt(c,Ie(.3,2.9,.3,Me.white,0,1.45,-1.05),Ie(.3,2.9,.3,Me.white,0,1.45,1.05),Ie(.4,.35,2.5,Me.white,0,3,0),Ie(.06,.06,1.8,Me.glow,0,2.8,0)),i.add(c);let h=new st(new Wt(.05,1.9,1.8),new cn({color:Zn,transparent:!0,opacity:.3,blending:Ui,depthWrite:!1}));h.position.set(0,2.35,1),i.add(h);let u=Hn(520,150,(f,p,_,g)=>{f.fillStyle="#060909",f.fillRect(0,0,p,_),f.fillStyle="#fff",f.font=ri(44,600),f.textAlign="left",f.fillText("Orders finished",28,94),f.fillStyle="#9be800",f.textAlign="right",f.font=ri(78),f.fillText(String(g),p-28,104)});yt(i,Ie(5.4,1.65,.16,Me.black,0,6.2,-2.6),wi(5.2,1.5,u,0,6.2,-2.51),Ie(.16,5.6,.16,Me.silver,-2.2,2.9,-2.7),Ie(.16,5.6,.16,Me.silver,2.2,2.9,-2.7));let d=0;return{g:i,tick(f){let p=f*t;s.forEach((g,m)=>{g.position.x=(m*e/24+p)%e-e/2}),l.forEach(([g,m,v],w)=>{let S=(w*n+p)%(n*5)-n*2.5;g.position.x=S,g.visible=Math.abs(S)<5.6,m.visible=S>-2.35,v.visible=S>2.45}),a.forEach((g,m)=>{let v=m?2.4:-2.4,w=((p-v-n*2.5)%n+n)%n/n,S=Math.max(pt(.72,.97,w),1-pt(.03,.3,w));g.y.rotation.y=ct(m?-1.5:1.5,0,S),g.u.rotation.x=ct(-.25,.32,S),g.f.rotation.x=ct(1.25,1.72,S),g.h.rotation.x=ct(.4,1.05,S)}),h.material.opacity=.18+.25*Math.abs(Math.sin(f*6));let _=120+Math.floor(p/n)%800;_!==d&&u.redraw(d=_)}}}var Ap=()=>new zt({uniforms:{t:{value:0},o:{value:Math.random()},a:{value:1}},transparent:!0,depthWrite:!1,blending:Ui,vertexShader:"varying float u; void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,o,a; varying float u; void main(){float d=fract(t*.45+o-u); float g=smoothstep(.8,1.,1.-d); gl_FragColor=vec4(vec3(.5,1.,.05)*(.28+g*1.6)*a,1.);}"});function Ep(){let i=xt(),e=[],t=[];yt(i,Ie(10,.5,8,Me.white,0,.25,0),ai(.5,1.5,12,Me.white,0,6.4,0,40),ai(.12,.3,3.6,Me.silver,0,14,0,20),new st(new An(.32,16,12),Me.glow)),i.children[3].position.y=15.8;for(let c=0;c<3;c++){let h=new st(new Ss(2.7-c*.55,.13,14,72),c===1?Me.glow:Me.silver);h.rotation.x=Math.PI/2;let u=xt(0,5.4+c*2.5,0);u.add(h);for(let d=0;d<3;d++){let f=d*2.094;u.add(Ie(.7,.55,.7,Me.dark,Math.cos(f)*(2.7-c*.55),0,Math.sin(f)*(2.7-c*.55)))}i.add(u),e.push(u)}let n=new $e(Zn),s=new $e(2831152),r=new ht,a=new vn(new Wt(.11,.1,.03),new cn({toneMapped:!1}),120),o=0;for(let c=0;c<5;c++){let h=xt(-4+c*2,.5,2.6);h.add(Ie(1.5,3,1.3,Me.dark,0,1.5,0));for(let u=0;u<6;u++){h.add(Ie(1.2,.05,.02,Me.silver,0,.45+u*.45,.66));for(let d=0;d<4;d++)a.setMatrixAt(o,r.makeTranslation(-4+c*2-.45+d*.2,1.12+u*.4,3.27)),a.setColorAt(o++,s)}i.add(h)}for(let c=0;c<11;c++){let h=c*.571+.2,u=15+c%4*6,d=Ap();i.add(new st(new gr(new _s(new k(0,15.8,0),new k(Math.cos(h)*u*.5,21+c%3*3,Math.sin(h)*u*.5),new k(Math.cos(h)*u,2+c%5*1.6,Math.sin(h)*u)),40,.045,5),d)),t.push(d)}a.frustumCulled=!1,i.add(a);let l=0;return{g:i,tick(c,h,u,d){if(e.forEach((f,p)=>{f.rotation.y=c*(p%2?-.7:.5)}),t.forEach(f=>{f.uniforms.t.value=c,f.uniforms.a.value=(.35+u*.65)*(1-pt(.35,.8,d))}),c-l>.14){l=c;for(let f=0;f<120;f++)Math.random()<.25&&a.setColorAt(f,Math.random()<.6?n:s);a.instanceColor.needsUpdate=!0}}}}var Lv=[["const core = new Engine({","  mode: 'realtime',","  nodes: 12","})","","core.link(systems)","core.on('data', d => {","  render(d.stream)","})","await core.start()"],["export function build(app) {","  const plan = design(app)","  const code = write(plan)","","  test(code)","  if (code.ok) {","    ship(code)","  }","  return monitor(app)","}"]];function Rp(){let i=xt(),e=xt(0,6.1,0),t=xt(),n=dn(14675686,.08,.2,{transparent:!0,opacity:.36,emissive:Zn,emissiveIntensity:.12});yt(i,Ie(10.6,.5,8,Me.white,0,.25,0),ai(3.3,3.7,.7,Me.dark,0,.85,0,40),ai(3.36,3.36,.06,Me.glow,0,1.2,0,40),ai(3.14,3.14,.1,Me.dark,0,1.22,0,40),ai(.5,1.7,1.3,Me.silver,0,1.85,0,32),e);let s=new st(new Wt(2,2,2),n),r=new st(new mr(.62),Me.glow),a=new lr(new hr(new Wt(2.02,2.02,2.02)),new ms({color:15400912}));s.add(a),yt(e,t,s,r);let o=3.55,l=new Ms(o,0).getAttribute("position"),c=[];for(let E=0;E<l.count;E++){let A=new k().fromBufferAttribute(l,E);c.some(L=>L.distanceTo(A)<.1)||c.push(A)}let h=dn(13226707,.16,.9);c.forEach(E=>{let A=new st(new An(.34,20,14),h);A.position.copy(E),A.castShadow=!0,t.add(A)});let u=[],d=(E,A,L)=>{let z=new gr(new dr(E,A),1,L,5),P=z.getAttribute("uv"),F=Math.random();for(let U=0;U<P.count;U++)P.setX(U,P.getX(U)+F);u.push(z)};c.forEach((E,A)=>{d(new k,E,.028),c.forEach((L,z)=>{z>A&&E.distanceTo(L)<o*1.1&&d(E,L,.045)})});let f=Ap();t.add(new st(xc(u),f));let p=xt(0,12.1,0),_=dn(16777215,.75,0,{emissive:12574975,emissiveIntensity:.12});[[0,.35,0,1.55],[-1.65,-.1,.1,1.1],[1.6,-.05,0,1.2],[-2.8,-.45,0,.75],[2.85,-.4,0,.8],[.5,-.2,.9,1.1],[-.8,-.3,-.8,1.05]].forEach(([E,A,L,z])=>{let P=new st(new An(z,22,16),_);P.position.set(E,A,L),P.scale.y=.82,P.castShadow=!0,p.add(P)}),i.add(p);let g=42,m=new vn(new Wt(.07,.36,.07),Me.glow,g),v=new ht;m.frustumCulled=!1,i.add(m);let w=0,S=Lv.map((E,A)=>{let L=Hn(620,440,(P,F,U,N)=>{P.fillStyle="#0a1412",P.fillRect(0,0,F,U),P.fillStyle="#24312f",P.fillRect(0,0,F,46),["#9be800","#e8eeee","#6f7d7c"].forEach((V,Z)=>{P.fillStyle=V,P.beginPath(),P.arc(28+Z*28,23,8,0,7),P.fill()}),P.font="500 27px ui-monospace, Menlo, Consolas, monospace",P.textAlign="left";let I=E.join(`
`),H=Math.floor((N*16+A*60)%(I.length+70));H=Math.min(H,I.length),I.slice(0,H).split(`
`).forEach((V,Z,re)=>{P.fillStyle=/^(const|export|await|  const|  if|  return)/.test(V)?"#c9ff7a":"#b8d6c4",P.fillText(V+(Z===re.length-1&&N%1<.6?"\u258C":""),28,88+Z*34)})},.85),z=xt();return yt(z,Ie(4.55,3.27,.12,Me.black),wi(4.4,3.12,L,0,0,.07)),i.add(z),{t:L,p:z}}),R=xt(5.1,9,-.6);for(let E=0;E<4;E++){let A=Ie(2.1,2.1,.14,E===2?Me.lime:Me.silver);A.userData.i=E,R.add(A)}i.add(R);let T=(E,A,L,z)=>{let P=xt(E,A,L),F=(U,N)=>{let I=new vs([[-1,.62],[0,-.1],[1,.62],[1,.08],[0,-.66],[-1,.08]].map(V=>new Ee(...V))),H=new st(new pr(I,{depth:.5,bevelEnabled:!1}),U);return H.position.set(0,N,-.25),H.castShadow=!0,H};return yt(P,F(Me.silver,.32),F(Me.lime,-.32)),P.scale.setScalar(z),i.add(P),P},x=[T(4.9,2.6,2.7,.95),T(-4.7,1.9,3.1,.7)],M=-1;return{g:i,tick(E,A,L){t.rotation.set(Math.sin(E*.21)*.16,E*.16,0),s.rotation.set(E*.31,E*.43,0),r.rotation.y=-E*1.3,r.scale.setScalar(.85+Math.sin(E*2.4)*.14);let z=.55+.45*pt(0,.8,L);e.scale.setScalar(z),f.uniforms.t.value=E,f.uniforms.a.value=.45+L*.55,p.position.y=12.1+Math.sin(E*.7)*.18,p.rotation.y=Math.sin(E*.2)*.2;for(let P=0;P<g;P++){let F=(E*.42+P*.377)%1,U=P*2.4;v.makeTranslation(Math.cos(U)*(1.7-F*1.2),11.1-F*3.3,Math.sin(U)*(1.1-F*.7)),m.setMatrixAt(P,v)}m.instanceMatrix.needsUpdate=!0,S.forEach(({p:P},F)=>{let U=pt(.45+F*.12,.8+F*.12,L);P.position.set(F?-4.3:-4.6,(F?4.3:8.6)+Math.sin(E+F*2)*.12,1.6+U*1.6+F*.8),P.rotation.y=.3,P.scale.setScalar(Math.max(.001,U))}),R.children.forEach((P,F)=>{P.position.set(F*.12,F*.1,F*(.24+Math.sin(E*.9)*.07))}),R.rotation.set(.12,-.42+Math.sin(E*.5)*.12,.04),R.position.y=9+Math.sin(E*.8)*.15,x.forEach((P,F)=>{P.rotation.set(.25,.3+Math.sin(E*.6+F)*.35,0),P.position.y=(F?1.9:2.6)+Math.sin(E*1.1+F*2)*.12}),L>.35&&E-M>.08&&(M=E,S[w^=1].t.redraw(E))}}}function Cp(i=[]){let e=xt(),t=16728016,n=3531007,s=U=>new cn({color:U,toneMapped:!1}),r=s(t),a=s(n),o=dn(724500,.3,.35),l=new ji(Object.assign(document.createElement("canvas"),{width:4,height:4})),c=[],h=gt.tier?1600:1280,u=h*9/16,d=async U=>{let N=new Image;N.src=U,await N.decode();let I=document.createElement("canvas");I.width=h,I.height=u;let H=I.getContext("2d"),V=Math.max(h/N.naturalWidth,u/N.naturalHeight),Z=N.naturalWidth*V,re=N.naturalHeight*V;H.imageSmoothingQuality="high",H.drawImage(N,(h-Z)/2,(u-re)*.2,Z,re),H.getImageData(0,0,1,1);let ge=new ji(I);ge.colorSpace=Xt,ge.anisotropy=16,c.push(ge)},f=async()=>(await new Promise(U=>{let N=document.createElement("script");N.src="textures/games.js",N.onload=N.onerror=U,document.head.append(N)}),window.HX_GAMES||[]),p=(async()=>{if(location.protocol!=="file:")for(let U of i.map(N=>N.image).filter(Boolean).slice(0,6))await d(U).catch(()=>{});if(!c.length)for(let U of await f())await d(U).catch(()=>{});return c})();yt(e,Ie(12.4,.5,8.6,Me.dark,0,.25,0),Ie(12.55,.09,8.75,r,0,.42,0),Ie(11.4,9.6,4.6,o,0,5.2,-1.6),Ie(11.7,.14,4.9,r,0,10.05,-1.6),Ie(.16,9.4,.16,a,-5.72,5.2,.74),Ie(.16,9.4,.16,a,5.72,5.2,.74),Ie(11.6,.12,.16,a,0,3.42,.8));let _=new zt({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8,uniforms:{a:{value:l},b:{value:l},k:{value:0},z:{value:1},l:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D a,b; uniform float k,z,l; varying vec2 u;
    void main(){ vec2 dx=dFdx(u)*.66,dy=dFdy(u)*.66,p=(u-.5)*z+.5,q=(u-.5)*1.+.5; float e=(u.x*.86+u.y*.14)-k*1.02+.01, w=step(e,0.)*step(.0001,k); vec3 c=mix(textureGrad(a,p,dx,dy).rgb,textureGrad(b,q,dx,dy).rgb,w); c+=vec3(.33,.8,0.)*exp(-abs(e)*90.)*step(.0001,k)*step(k,.999); gl_FragColor=vec4(c*l,1.);
      #include <colorspace_fragment>
    }`}),g=vc(new st(new hn(10.2,5.74),_));g.position.set(0,6.6,.86),yt(e,Ie(10.6,6.1,.3,Me.black,0,6.6,.66),g);let m=72,v=new vn(new Wt(.13,.13,.08),new cn({toneMapped:!1}),m),w=new ht,S=new $e(Zn),R=new $e(2306074),T=2*(10.5+6);for(let U=0;U<m;U++){let N=U/m*T,I,H;N<10.5?(I=N-5.25,H=3):(N-=10.5)<6?(I=5.25,H=3-N):(N-=6)<10.5?(I=5.25-N,H=-3):(I=-5.25,H=N-10.5-3),v.setMatrixAt(U,w.makeTranslation(I,6.6+H,.84)),v.setColorAt(U,R)}e.add(v);let x=Hn(1024,260,(U,N,I)=>{U.clearRect(0,0,N,I),U.textAlign="center",U.textBaseline="middle",U.font=ri(215,800),U.lineJoin="round";for(let[H,V,Z]of[["#9be800",16,34],["#c8ff5a",9,12],["#f6ffe0",4,0]])U.shadowColor="#9be800",U.shadowBlur=Z,U.strokeStyle=H,U.lineWidth=V,U.strokeText("GAMES",N/2,I*.54)}),M=wi(10.4,2.64,x,0,11.75,.5);M.material.transparent=!0,M.material.depthWrite=!1,yt(e,M,Ie(.14,1.6,.14,Me.silver,-3.4,10.8,.2),Ie(.14,1.6,.14,Me.silver,3.4,10.8,.2));let E=["#9be800","#ff3fd0","#35e0ff","#ff8a3d"],A=E.map((U,N)=>{let I=Hn(160,120,(re,ge,Q,J)=>{re.fillStyle="#05070c",re.fillRect(0,0,ge,Q),re.fillStyle="#ffffff55";for(let Se=0;Se<14;Se++)re.fillRect(ge-(J*(30+Se*9)+Se*47)%ge,Se*37%Q,9,1.5);let ae=Q/2+Math.sin(J*1.7+N)*34;re.fillStyle=U,re.beginPath(),re.moveTo(16,ae-9),re.lineTo(42,ae),re.lineTo(16,ae+9),re.fill();for(let Se=0;Se<4;Se++)re.fillRect(48+(J*90+Se*30)%110,ae-1.5,9,3);re.fillStyle="#ff5a8a";for(let Se=0;Se<3;Se++){let We=ge-(J*34+Se*58)%(ge+20);re.fillRect(We,Q/2+Math.sin(Se*3+J)*38-6,12,12)}}),H=xt(-4.35+N*2.9,.5,2.75),V=dn(new $e(U).getHex(),.4),Z=wi(1.22,.92,I,0,1.86,.33);return Z.rotation.x=-.24,yt(H,Ie(1.5,1.35,1.15,V,0,.68,0),Ie(1.5,1.5,.75,o,0,2,-.2),Ie(1.56,.34,.95,V,0,2.86,-.1),Ie(1.3,.09,.42,o,0,1.37,.42),Ie(.07,.2,.07,Me.silver,-.35,1.5,.45),Ie(.12,.05,.12,r,.2,1.44,.45),Ie(.12,.05,.12,a,.42,1.44,.45),Z),H.rotation.y=(1.5-N)*-.06,e.add(H),I}),L=[0,1].map(U=>{let N=xt(),I=new st(new mr(.62),Me.dark);I.scale.set(1.4,.7,1);let H=new st(new An(.17,12,10),U?Me.glow:r);return H.position.set(0,.02,.56),yt(N,I,H,Ie(2.3,.06,.24,Me.silver)),e.add(N),N}),z=-1,P=-1,F=0;return{g:e,texs:p,tick(U,N,I){{let H=_.uniforms,V=c.length,Z=Math.floor(U/5),re=U/5%1;V&&(H.a.value=c[Z%V],H.b.value=c[(Z+1)%V],H.k.value=V>1?pt(.86,1,re):0,H.z.value=1-.035*pt(0,1,re)),H.l.value=V?.4+.6*pt(.1,.7,I):0}if(M.material.opacity=I<.2?.7:Math.sin(U*37)>.96||U%6<.35&&Math.sin(U*60)>0?.35:1,U-P>.09){P=U;let H=Math.floor(U*11);for(let V=0;V<m;V++)v.setColorAt(V,(V+H)%6<3?S:R);v.instanceColor.needsUpdate=!0}L.forEach((H,V)=>{let Z=U*(.45+V*.12)+V*3;H.position.set(Math.cos(Z)*6.4,8.6+V*2.6+Math.sin(U*1.4+V)*.4,3.4+Math.sin(Z)*1.8),H.rotation.set(.15,Math.sin(Z)*.7,-Math.sin(Z)*.2)}),I>.4&&U-z>.03&&(z=U,A[F=(F+1)%4].redraw(U))}}}function Ip(i,e){let t=xt(),n=Hn(1024,640,(c,h,u)=>{c.fillStyle="#0b1011",c.fillRect(0,0,h,u),c.fillStyle="#9be800",c.font=ri(72),c.textAlign="center",c.fillText(i.name||"Project",h/2,u/2+20,h-80)}),s=(i.images||[])[0],r=[1024,1280,1440][gt.tier],a=r*.625;if(s){let c=new Image;c.onload=()=>{let h=document.createElement("canvas");h.width=r,h.height=a;let u=h.getContext("2d"),d=Math.max(r/c.width,a/c.height);u.imageSmoothingQuality="high",u.drawImage(c,(r-c.width*d)/2,Math.min(0,(a-c.height*d)/4),c.width*d,c.height*d);try{u.getImageData(0,0,1,1),n.dispose(),n.image=h,n.needsUpdate=!0}catch{}},c.src=s}let o=xt(0,4.7,0),l=_u(i.name||"Project",5.2,.8);return yt(o,Ie(8.3,5.3,.35,Me.black),wi(8,5,n,0,0,.19),Ie(8.3,.1,.5,Me.glow,0,-2.7,0),Ie(5.3,.9,.2,Me.black,-1.4,3.12,0),wi(5.2,.8,l,-1.4,3.12,.12)),yt(t,Ie(.4,2.4,.4,Me.silver,-2.4,1.2,-.1),Ie(.4,2.4,.4,Me.silver,2.4,1.2,-.1),o),{g:t,tick(c,h,u,d){t.children.forEach(p=>{p.visible=d<.75});let f=Na(u*1.3);o.rotation.x=(1-At(f))*-1.35,o.position.y=4.7-(1-At(f))*1.8}}}var Sc=[["Website",16777215],["Online shop",16747099],["Stock and sales",10217472],["Customer records",5879753],["Staff and leave",15910724],["Automation",10217472],["Reports",16777215],["Office network",5879753],["Computers",14015196]];function Pp(){let i=xt(),e=Sc.map(([u,d],f)=>{let p=xt(),_=5.4-f%3*.3,g=Hn(620,120,(m,v,w)=>{m.fillStyle="#060909",m.fillRect(0,0,v,w),m.fillStyle="#fff",m.textAlign="center",m.font=ri(66),m.fillText(u,v/2,84)});yt(p,Er(_,1.2,_,["curtain","ribbon","fins"][f%3],"#"+new $e(d).lerp(new $e(16777215),.25).getHexString(),{vs:4.8,seed:f*.11,r:.2}),Ie(_+.26,.13,_+.26,Me.white,0,.66,0));for(let m of[0,1,-1]){let v=wi(_*.62,_*.12,g);v.position.set(Math.sin(m*Math.PI/2)*(_/2+.03),-.22,Math.cos(m*Math.PI/2)*(_/2+.03)),v.rotation.y=m*Math.PI/2,p.add(v)}return p.visible=!1,i.add(p),{f:p,k:0,y:0,on:!1}}),t=new lr(new hr(new Wt(5.6,7,5.6)),new ms({color:Zn,transparent:!0}));t.position.y=4;let n=xt();yt(n,Ie(5,.25,5,Me.glow),ai(.06,.1,2.2,Me.silver,1.5,1.1,1.5));let s=xt(-5.2,0,-3),r=xt(0,14,0);yt(s,Ie(.5,14,.5,Me.lime,0,7,0),r),yt(r,Ie(10,.4,.4,Me.lime,3,0,0),Ie(1.4,.9,.9,Me.dark,-2.2,0,0));let a=Ie(.05,1,.05,Me.dark),o=Ie(.4,.3,.4,Me.dark);r.add(a,o),yt(i,Ie(8,.5,8,Me.white,0,.25,0),Ie(7,.08,7,Me.dark,0,.53,0),t,n,s);let l=u=>{e.forEach((d,f)=>{let p=u.indexOf(Sc[f][0]);p>=0?(d.y=1.25+p*1.34,d.on||(d.on=!0,d.k=0,d.cy=d.y)):d.on=!1}),c.n=u.length},c={n:0},h=.5;return{g:i,set:l,tick(u,d){e.forEach(_=>{_.k=At(_.k+(_.on?d/1.1:-d/.3)),_.f.visible=_.k>.01,_.cy=ct(_.cy??_.y,_.y,1-Math.exp(-d*8));let g=_.on?Na(_.k):_.k;_.f.position.y=_.cy+(_.on?(1-pt(0,.38,_.k))*9:0);let m=_.on?1:g;_.f.scale.set(m*(1+(_.on?Math.sin(At(_.k-.38,0,1)*16)*.05*(1-_.k):0)),m,m)});let f=1.25+c.n*1.34;h=ct(h,f-.45,1-Math.exp(-d*3)),n.position.y=h,n.visible=c.n>0,t.material.opacity=c.n?0:.5+Math.sin(u*3)*.35,t.visible=!c.n,r.rotation.y=-.6+Math.sin(u*.35)*.35;let p=2.5+Math.sin(u*.6);a.scale.y=p,a.position.set(6.4,-p/2,0),o.position.set(6.4,-p,0)}}}function Lp(i,e){let t=xt(),n=xt(0,6.1,0);return yt(t,Ie(.5,6.2,.7,Me.white,-4.4,3.1,0),Ie(.5,6.2,.7,Me.white,4.4,3.1,0),Ie(.12,6.2,.74,Me.glow,-4.1,3.1,0),Ie(.12,6.2,.74,Me.glow,4.1,3.1,0),n),yt(n,Ie(9.3,1.9,.5,Me.black),wi(9,1.65,_u(`${i}  ${e}`,9,1.65),0,0,.27)),{g:t,tick(s,r,a,o){t.children.forEach(l=>{l.visible=o<.6}),t.scale.y=Math.max(.001,pt(0,.35,a)),n.position.y=6.1+(1-Na(a*1.2))*5}}}function Dp(i){let e=xt(),t=i.map((n,s)=>{let r=6.5+[1.5,4,2.6,0][s%4],a=(s-(i.length-1)/2)*3.5,o=dn(15330796,.35,.1),l=xt(a,0,s%2?-1:.4);o.emissive.set(Zn),o.emissiveIntensity=0;{let h=Math.max(4,Math.round(r/1.05));l.add(Er(2.74,r,2.74,["curtain","fins","ribbon","screen"][s%4],"#ffffff",{vs:r/h*4,seed:.17+s*.21,r:.2}).translateY(r/2))}for(let h of[-1,1])for(let u of[-1,1])l.add(Ie(.1,r,.1,o,h*1.36,r/2,u*1.36));l.add(Ie(2.86,.16,2.86,o,0,r+.02,0));let c=new st(new sn(1.5,.5,22,20,1,!0),new zt({uniforms:{a:{value:0}},transparent:!0,depthWrite:!1,side:un,blending:Ui,vertexShader:"varying float v; void main(){v=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float a; varying float v; void main(){gl_FragColor=vec4(vec3(.5,1.,.05)*pow(1.-v,1.6)*.5*a,1.);}"}));return c.position.y=r+11,l.add(c),l.add(ai(.75,.85,.3,Me.dark,0,r+.15,0)),e.add(l),{m:o,b:c,k:0,q:l}});return e.add(Ie(16,.5,7,Me.white,0,.25,0)),{g:e,active:0,tick(n,s){t.forEach((r,a)=>{r.k=ct(r.k,this.active===a?1:0,1-Math.exp(-s*6)),r.m.emissiveIntensity=r.k*.75,r.b.material.uniforms.a.value=.12+r.k*.9,r.q.scale.y=1+r.k*.09})}}}var Ba=2.2,Cr=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)},Oa=[["root",-1,0,.55,.05],["front",0,0,.56,0],["rear",0,0,.56,.08],["neck",1,0,.57,-.33],["head",3,0,.694,-.486],["t1",2,0,.62,.41],["t2",-9,0,.572,.6],["t3",-9,0,.51,.77],["t4",-9,0,.478,.94],["t5",-9,0,.497,1.1],["jaw",4,0,.6756,-.5589],["ear",4,.0731,.8092,-.5274],["ear",4,-.0731,.8092,-.5274]];for(let i of[1,-1])Oa.push(["fa",1,i*.07,.54,-.29],["fb",-9,i*.08,.385,-.245],["fc",-9,i*.074,.1,-.292]);for(let i of[1,-1])Oa.push(["ha",2,i*.07,.54,.3],["hb",-9,i*.088,.375,.195],["hc",-9,i*.078,.215,.405],["hd",-9,i*.076,.062,.366]);var Nv=i=>i===11?12:i>=13&&i<16?i+3:i>=19&&i<23?i+4:i,Uv=`vec3 env(vec3 r,float n){ float y=r.y; vec3 d=mix(vec3(.93,.96,1.),vec3(.36,.60,.93),smoothstep(.02,.75,y)); d=mix(vec3(.30,.31,.33),d,smoothstep(-.07,.03,y)); d=mix(vec3(.62,.62,.61),d,smoothstep(-.75,-.12,y)); d+=vec3(1.,.96,.86)*pow(max(0.,dot(r,normalize(vec3(-.45,.72,.40)))),40.)*1.5;
  vec3 k=mix(vec3(.26,.32,.40),vec3(.05,.08,.15),smoothstep(0.,.6,y)); k=mix(vec3(.07,.07,.10),k,smoothstep(-.05,.03,y)); k+=vec3(1.,.78,.45)*smoothstep(0.,.10,y)*(1.-smoothstep(.12,.42,y))*.20*(.6+.4*sin(atan(r.x,r.z)*7.)); k+=vec3(.20,.42,.08)*(1.-smoothstep(-.9,-.2,y))*.10; k+=vec3(1.,.74,.42)*pow(max(0.,sin(atan(r.x,r.z)*5.+.6)),12.)*smoothstep(.04,.20,y)*(1.-smoothstep(.34,.60,y))*1.5; k+=vec3(.50,.70,1.)*smoothstep(.50,.96,y)*.34; return mix(d,k,n); }`;async function Np(i=window.HX_LYNX){let e=i.n,t=Cr(i.p,Uint16Array),n=Cr(i.nl,Int8Array),s=Cr(i.m,Uint8Array),r=Cr(i.i,Uint32Array),a=Cr(i.s,Uint8Array),o=Cr(i.w,Uint8Array),l=e*2,c=new Float32Array(l*3),h=new Int8Array(l*4),u=new Uint8Array(l*4),d=new Uint8Array(l*4),f=new Float32Array(l*4),p=new Uint32Array(r.length*2);for(let $=0;$<e;$++){let xe=$+e,B=o[$*4]+o[$*4+1]+o[$*4+2]+o[$*4+3]||1;for(let Ye=0;Ye<3;Ye++){let Xe=i.lo[Ye]+t[$*3+Ye]/65535*(i.hi[Ye]-i.lo[Ye]),dt=n[$*4+Ye],ue=Ye?1:-1;c[$*3+Ye]=Xe,c[xe*3+Ye]=Xe*ue,h[$*4+Ye]=dt,h[xe*4+Ye]=dt*ue}for(let Ye=0;Ye<4;Ye++)u[$*4+Ye]=u[xe*4+Ye]=s[$*4+Ye],d[$*4+Ye]=a[$*4+Ye],d[xe*4+Ye]=Nv(a[$*4+Ye]),f[$*4+Ye]=f[xe*4+Ye]=o[$*4+Ye]/B}for(let $=0;$<r.length;$+=3){p[$]=r[$],p[$+1]=r[$+1],p[$+2]=r[$+2];let xe=r.length+$;p[xe]=r[$]+e,p[xe+1]=r[$+2]+e,p[xe+2]=r[$+1]+e}let _=Oa.map(([$])=>{let xe=new ar;return xe.name=$,xe}),g=Oa.map($=>new k($[2],$[3],$[4]));Oa.forEach(($,xe)=>{let B=$[1]===-9?xe-1:$[1];B<0?_[xe].position.copy(g[xe]):(_[B].add(_[xe]),_[xe].position.copy(g[xe]).sub(g[B]))});let m=new wn;m.add(_[0]),m.updateMatrixWorld(!0);let v=new na(_),w=new ht,S=new Dt;S.setAttribute("position",new Rt(c,3)),S.setAttribute("normal",new Rt(h,4,!0)),S.setAttribute("mk",new Rt(u,4,!0)),S.setAttribute("skinIndex",new Rt(d,4)),S.setAttribute("skinWeight",new Rt(f,4)),S.setIndex(new Rt(p,1)),S.boundingSphere=new kn(new k(0,.4,0),3);let R={uN:Gt.night,uT:Gt.t,go:{value:0},open:{value:1}},T=new pn;T.onBeforeCompile=$=>{Object.assign($.uniforms,R),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 mk; varying vec4 vM; varying vec3 rP,vV;`).replace("#include <begin_vertex>",`#include <begin_vertex>
rP=position; vM=mk;`).replace("#include <project_vertex>",`#include <project_vertex>
vV=-mvPosition.xyz;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN,uT,go,open; varying vec4 vM; varying vec3 rP,vV; ${Uv}
      float hh(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); } float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`float grain=vn(rP*vec3(240.,30.,30.))*.45+vn(rP*20.)*.55, tone=vM.x, glow=smoothstep(.2,.5,vM.y), rough=step(.004,vM.y)*(1.-glow), ed=(vM.w-.5)*2., sh=clamp(vM.z,0.,1.);
        vec3 metal=mix(vec3(.010,.011,.013),vec3(.060,.066,.076),tone*tone*1.3)*(.80+.40*grain); metal=mix(metal,vec3(.008),rough); diffuseColor.rgb=metal*.6*mix(.25,1.,sh);`).replace("#include <emissivemap_fragment>",`vec3 N0=normalize(vNormal), V0=normalize(vV); N0=normalize(N0+(vec3(vn(rP*90.),vn(rP*90.+9.),vn(rP*90.+21.))-.5)*.05);
        vec3 rw=normalize((vec4(reflect(-V0,N0),0.)*viewMatrix).xyz), nw=(vec4(N0,0.)*viewMatrix).xyz; float nv=clamp(dot(N0,V0),0.,1.), fr=pow(1.-nv,4.); vec3 ev=env(rw,uN), soft=env(normalize(mix(rw,nw,.6)),uN);
        float gloss=mix(1.,.10,rough), wear=smoothstep(.10,.7,ed), dirt=smoothstep(-.08,-.7,ed);
        vec3 tint=mix(vec3(.010,.011,.013),vec3(.150,.165,.195),tone*tone*1.7)*(.78+.44*grain);
        vec3 lit=(ev*.75+soft*.45)*(tint+fr*.30)*gloss*mix(.12,1.,sh)+vec3(1.,.97,.9)*pow(max(0.,dot(rw,normalize(vec3(-.45,.72,.40)))),38.)*(.10+tone*.85)*(1.-uN*.65)*sh*gloss+wear*(soft*.30+.02)*tone*sh+mix(vec3(.02,.025,.03),vec3(.03,.045,.05),uN)*pow(1.-nv,2.)*sh*(1.-rough*.7);
        lit*=mix(.40,1.18,smoothstep(-.55,.85,nw.y)); lit+=wear*soft*.16*sh; lit*=.86+uN*.95; lit+=vec3(.16,.24,.25)*uN*(pow(1.-nv,3.2)*.42+max(0.,nw.y)*.05)*sh*(.35+tone)*(1.-rough*.7); lit*=1.-dirt*.8; lit+=vec3(.04,.30,.03)*pow(1.-sh,1.5)*(.10+.22*uN); // the joints light the plates around them
        float beat=.88+.12*sin(uT*2.2+rP.z*7.)+go*.2; vec3 lamp=mix(vec3(.14,.95,.12),vec3(.80,1.,.70),smoothstep(.35,.98,nv))*(1.02+.5*uN)*beat; if(rP.y>.735&&rP.z<-.57) lamp=mix(vec3(.10,.92,.08),vec3(.86,1.,.80),smoothstep(.70,.99,nv))*(1.15+.4*uN)*mix(.12,1.,open);
        totalEmissiveRadiance+=mix(lit,lamp,glow); diffuseColor.rgb*=1.-glow;`)};let x=new ta(S,T);x.bind(v,w),x.frustumCulled=!1,x.castShadow=gt.tier>0,m.add(x);let M=($,xe,B,Ye,Xe)=>(xe.position.set(B,Ye,Xe).sub(g[$]),_[$].add(xe),xe),E=new pn({color:12173510,emissive:2237994});for(let $ of[-1,1])M(4,new st(new cr(.0052,.026,10),E),$*.0185,.6882,-.666).rotation.set(Math.PI-.12,0,0),M(10,new st(new cr(.004,.018,8),E),$*.0149,.6864,-.6534).rotation.set(-.12,0,0);let A=gt.tier?34:22,L=new Float32Array(A*6),z=new Float32Array(A*4),P=new Dt,F=[];for(let $=0;$<A;$++){let xe=$/(A-1);z.set([xe,-1,xe,1],$*4),$<A-1&&F.push($*2,$*2+1,$*2+2,$*2+2,$*2+1,$*2+3)}P.setAttribute("position",new Rt(L,3).setUsage(qh)),P.setAttribute("k",new Rt(z,2)),P.setIndex(F);let U={a:{value:0},uN:Gt.night},N=new st(P,new zt({transparent:!0,depthWrite:!1,side:un,uniforms:U,vertexShader:"attribute vec2 k; varying vec2 u; void main(){u=k; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform float a,uN; varying vec2 u; void main(){ float e=1.-abs(u.y), s=smoothstep(0.,.35,e), c=smoothstep(.45,1.,e); vec3 l=mix(vec3(.33,.80,0.),vec3(.80,1.,.45),c*(1.-u.x)); gl_FragColor=vec4(l,a*s*pow(1.-u.x,1.4)*smoothstep(0.,.03,u.x+.02));
    #include <colorspace_fragment>
  }`}));N.frustumCulled=!1,N.renderOrder=4,N.visible=!1;let I=Array.from({length:A},()=>new k),H=new k,V=new k,Z=!1,re=0,ge=4,Q=$=>_[$].rotation,[J,ae,Se,We,we,Ze,_t]=[1,2,3,4,10,11,12].map(Q),Qe=[5,6,7,8,9].map(Q),ot=new k,at=0,oe=3,ye=0,fe=5,Ne=[0,0],Ce=0,it=[[13,.25,.5],[16,.75,.62]],qe=[[19,0,0],[23,.5,.05]],ne=($,xe,B,Ye,Xe,dt=0)=>{let ue=Math.abs(B),ze=pt(0,.16,ue),Pe=pt(1.7,4.4,ue),nt=Math.max(ct(ct(.46,.8,pt(.1,1.5,ue)),1.62+ue*.09,Pe),ue/3.9);at=(at+At(Ye/nt,-.2,.2)+10)%1,ye+=(At(dt*.1,-.3,.3)-ye)*(1-Math.exp(-$*6));let C=Math.PI*2,b=ct(.62,.34,Pe),G=ct(ct(.32,.56,pt(.1,1.5,ue)),.88,Pe)*ze,ce=Math.sin(C*(at+.62))*.13*Pe,K=Math.sin(C*(at+.3))*Pe,pe=Math.sin(xe*1.9)*(1-ze),de=he=>{let De=(at+he)%1;if(De<b){let Ue=De/b;return[ct(1,-1,Ue),0]}let ie=(De-b)/(1-b),Je=ie*ie*(3-2*ie);return[ct(-1,1,Je),Math.sin(ie*Math.PI)]};Q(0).set(ce,0,-ye*.8),_[0].position.y=.55+(Math.sin(C*(at*(Pe>.5?1:2)+.1))*ct(.008,.05,Pe)-ct(0,.045,Pe))*ze+pe*.0015,_[0].position.x=Math.sin(C*at)*.008*ze*(1-Pe)+Math.sin(xe*.5)*.004*(1-ze),J.set(K*.2,ye*.55,0),ae.set(-K*.27,-ye*.7,Math.sin(C*at)*.03*ze*(1-Pe));for(let[he,De,ie]of it){let[Je,Ue]=de(ct(De,ie,Pe)),Ae=Je*G-.05*ze,Ke=Ue*ct(.75,1.25,Pe)*ze+.06*ze;Q(he).x=Ae-K*.1,Q(he+1).x=Ke,Q(he+2).x=-Ue*ct(1.1,1.7,Pe)*ze-(1-Math.min(1,Ue*3))*(Ae+Ke+ce+K*.1)*.9}for(let[he,De,ie]of qe){let[Je,Ue]=de(ct(De,ie,Pe)),Ae=Je*G*.95+.04*ze,Ke=-Ue*ct(.7,1.15,Pe)*ze-.05*ze,Ot=Ue*ct(.6,.95,Pe)*ze;Q(he).x=Ae+K*.12,Q(he+1).x=Ke,Q(he+2).x=Ot+(Je<0&&Ue===0?Je*.25*G:0),Q(he+3).x=-Ue*.8*ze-(1-Math.min(1,Ue*3))*(Ae+Ke+Ot+ce-K*.15)*.9}{let he=1-ze,De=[[13,.17,.06],[16,-.13,.05],[19,-.14,-.04],[23,.15,-.1]];for(let[ie,Je,Ue]of De){Q(ie).x+=Je*he,Q(ie+1).x+=Ue*he;let Ae=ie<19?2:3;Q(ie+Ae).x-=(Je+Ue)*he}}let j=Math.sin(xe*.37)*Math.sin(xe*.23+1),te=1-Math.exp(-$*4);Ne[0]+=(At(Xe[0]*.75+j*.4,-.95,.95)-Ne[0])*te,Ne[1]+=(Xe[1]*.3-Ne[1])*te;let Re=1-ze*.85;Se.set(ct(-.1,-.34,Pe)-K*.1-ce*.4,Ne[0]*.42*Re+ye*.4,0),We.set(ct(.06,.32,Pe)-ce*.5+Ne[1]*Re+pe*.012,Ne[0]*.62*Re+ye*.4,j*.09*Re),(fe-=$)<-1.5&&(fe=7+Math.random()*7);let ke=fe<0?pt(0,.25,-fe)*pt(1.5,1,-fe)*(1-Pe):0;we.x=ct(0,-.24,Pe)-ke*.42,We.x+=ke*.16,Se.x+=ke*.08;let O=Math.max(0,Math.sin(xe*.9+2)-.96)*9;Ze.set(Pe*.75+ke*.45+Math.sin(xe*23)*O*.12,0,-Pe*.12),_t.set(Pe*.75+ke*.45,0,Pe*.12),Ce+=(At(-dt*.1,-.4,.4)-Ce)*(1-Math.exp(-$*5));let ee=C*at,se=[.1,.02,-.06,-.12,-.16];Qe.forEach((he,De)=>{let ie=De/4;he.set(ct(se[De]+Math.sin(xe*1.5-De*.8)*(.03+ie*.09),(De?.02:.16)+Math.sin(ee-De*.9)*(.05+ie*.07)-ce*(De?0:1),Pe),Math.sin(xe*1.15-De*.75)*ct(.07+ie*.12,.03,Pe)+Ce*(.5+ie*.5),0)}),m.updateMatrixWorld(!0);let be=0;for(let[he,De]of[[15,-.06],[18,-.06],[22,-.08],[26,-.08]])for(let ie of[De,.02])be=Math.min(be,(ot.set(0,he<19?-.1:-.062,ie).applyMatrix4(_[he].matrixWorld).y-m.position.y)/Ba);_[0].position.y-=be,(oe-=$)<-.16&&(oe=2+Math.random()*5),R.open.value=oe<0?1-Math.sin(-oe/.16*Math.PI)*.96:1,R.go.value+=(Pe-R.go.value)*(1-Math.exp(-$*5)),re+=((Pe>.02?Pe:0)*.92-re)*(1-Math.exp(-$*(Pe>.02?6:3.5))),H.set(0,.14,.03).applyMatrix4(_[6].matrixWorld),(!Z||H.distanceTo(I[0])>14)&&(Z=!0,I.forEach(he=>he.copy(H))),N.visible=re>.02||ge-- >0;let Le=.2;I[0].copy(H);for(let he=1;he<A;he++){let De=I[he].distanceTo(I[he-1]);De>Le&&I[he].lerp(I[he-1],1-Le/De)}if(N.visible){for(let he=0;he<A;he++){let De=I[he],ie=he/(A-1),Je=.085*Math.min(1,ie*9+.12)*(1-ie)**.8;V.copy(I[Math.max(0,he-1)]).sub(I[Math.min(A-1,he+1)]);let Ue=Math.hypot(V.x,V.z)||1,Ae=-V.z/Ue*Je*.8,Ke=V.x/Ue*Je*.8;L.set([De.x-Ae,De.y-Je*.6,De.z-Ke,De.x+Ae,De.y+Je*.6,De.z+Ke],he*6)}P.attributes.position.needsUpdate=!0,U.a.value=re}};return m.scale.setScalar(Ba),{root:m,trail:N,tick:ne,body:x,bones:_,lighter(){}}}var Up=(i,e,t)=>{let n=null,s={c:{value:null},d:{value:null},px:{value:new Ee},k:{value:0}},r=new Zi,a=new ws(-1,1,1,-1,0,1),o=new zt({uniforms:s,depthFunc:Js,depthTest:!0,depthWrite:!0,blending:Ni,toneMapped:!1,vertexShader:"varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D c; uniform highp sampler2D d; uniform vec2 px; uniform float k; varying vec2 u;
    void main(){ vec3 o=texture2D(c,u).rgb; ${t?"if(false){":"if(k>0.){"} vec3 n=texture2D(c,u+vec2(0.,px.y)).rgb,s=texture2D(c,u-vec2(0.,px.y)).rgb,e=texture2D(c,u+vec2(px.x,0.)).rgb,w=texture2D(c,u-vec2(px.x,0.)).rgb; vec3 a=min(o,min(min(n,s),min(e,w))),b=max(o,max(max(n,s),max(e,w))); o=clamp(o+(o*4.-n-s-e-w)*k,a,b); } gl_FragColor=vec4(o,1.); gl_FragDepth=texture2D(d,u).r; }`}),l=new st(new hn(2,2),o);return l.frustumCulled=!1,r.add(l),{fit(c,h,u,d){if(c=Math.max(2,Math.round(c)),h=Math.max(2,Math.round(h)),n&&n.width===c&&n.height===h)return;n&&(n.depthTexture.dispose(),n.dispose());let f=new ni(c,h,Vn);f.minFilter=f.magFilter=kt,n=new Tn(c,h,{samples:e?4:0,depthTexture:f,minFilter:$t,magFilter:$t,generateMipmaps:!1}),n.texture.colorSpace=Xt,n.texture.internalFormat="RGBA8",n.isXRRenderTarget=!0,s.c.value=n.texture,s.d.value=f,s.px.value.set(1/c,1/h),s.k.value=u>c*1.02?Math.min(.24,.1+(u/c-1)*.16):u<c?0:.06},render(c,h,u=0){u<2&&(i.setRenderTarget(n),h.layers.set(0),i.render(c,h)),i.setRenderTarget(null),u!==1&&(i.autoClear=!1,u<3&&i.render(r,a),u!==2&&(h.layers.set(1),i.render(c,h),h.layers.set(0)),i.autoClear=!0)},get size(){return[n.width,n.height]}}};function Fp({scene:i,stops:e,walls:t,posts:n,spots:s,END:r,CURB:a,small:o}){let l={on:!1,mix:0,x:0,z:0,y:0,vy:0,face:0,sp:0,yaw:0,pitch:.2,turnCam:0,cp:new k,ct:new k,got:new Set,near:-1,in:{x:0,y:0,run:!1,jump:!1},onGet:null,onStep:null},c=s.length,h=new wn,u=new vn(new Ms(.34,0),new cn({color:14221194,toneMapped:!1}),c),d=new vn(new Ss(.72,.035,8,40),new cn({color:Zn,toneMapped:!1}),c*2),f=new vn(new sn(.34,.62,26,20,1,!0),new zt({transparent:!0,depthWrite:!1,side:un,blending:Ui,vertexShader:"varying float h; void main(){ h=uv.y; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"varying float h; void main(){ gl_FragColor=vec4(.36,.85,.05,.42*pow(1.-h,2.2)); }"}),c);f.renderOrder=5;for(let x of[u,d,f])x.frustumCulled=!1,h.add(x);h.visible=!1,i.add(h);let p=new Yt,_=new Float32Array(c).fill(-1),g=x=>{for(let M=0;M<c;M++){let E=s[M],A=l.got.has(M),L=A?At((x-_[M])/.55):0,z=A?1-L:1,P=1.25+Math.sin(x*1.7+M)*.12+L*3.2;p.position.set(E.x,P,E.z),p.rotation.set(x*.7,x*1.3+M,0),p.scale.setScalar(Math.max(1e-4,z*(1+L))),p.updateMatrix(),u.setMatrixAt(M,p.matrix);for(let F=0;F<2;F++)p.rotation.set(1.1+F*1.2+Math.sin(x+M)*.2,x*(F?-1.1:.9),0),p.scale.setScalar(Math.max(1e-4,z*(1+L*2.4)*(1-F*.16))),p.updateMatrix(),d.setMatrixAt(M*2+F,p.matrix);p.rotation.set(0,0,0),p.position.y=13,p.scale.set(Math.max(1e-4,z),1,Math.max(1e-4,z)),z<.02&&p.scale.setScalar(1e-4),p.updateMatrix(),f.setMatrixAt(M,p.matrix)}u.instanceMatrix.needsUpdate=d.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=!0},m=x=>Math.abs(((x+36)%22+22)%22-11),v=(x,M)=>-a*(1-Math.min(pt(3.1,3.5,Math.abs(x)),pt(1.8,2.15,m(M))));l.ground=v;let w=.8,S=(x,M)=>{for(let[E,A,L,z,P=0]of t){if(Math.abs(A-x.z)>9+z||Math.abs(E-x.x)>9+L)continue;let F=Math.cos(P),U=Math.sin(P),N=x.x-E,I=x.z-A,H=N*F-I*U,V=N*U+I*F,Z=L+M-Math.abs(H),re=z+M-Math.abs(V);if(Z<=0||re<=0)continue;let ge=H,Q=V;Z<re?ge=Math.sign(H||1)*(L+M):Q=Math.sign(V||1)*(z+M),x.x=E+ge*F+Q*U,x.z=A-ge*U+Q*F}for(let[E,A,L]of n){let z=x.x-E,P=x.z-A,F=Math.hypot(z,P),U=L+M*.55;F<U&&F>1e-4&&(x.x=E+z/F*U,x.z=A+P/F*U)}},R=(x,M,E)=>{for(let[A,L,z,P,F=0]of t){if(Math.abs(L-M)>9+P||Math.abs(A-x)>9+z)continue;let U=Math.cos(F),N=Math.sin(F),I=x-A,H=M-L;if(Math.abs(I*U-H*N)<z+E&&Math.abs(I*N+H*U)<P+E)return!0}return!1};l.start=(x,M,E)=>{Object.assign(l,{on:!0,x,z:M,y:0,vy:0,face:E,yaw:E,pitch:.2,sp:0,vx:0,vz:0,dist:6}),l.got.clear(),_.fill(-1),h.visible=!0},l.stop=()=>{l.on=!1,h.visible=!1};let T={x:0,z:0};return l.step=(x,M,E)=>{if(l.mix+=((l.on?1:0)-l.mix)*(1-Math.exp(-x*3.2)),!l.on&&l.mix<.004&&(l.mix=0),!l.on)return;let A=l.in,L=Math.min(1,Math.hypot(A.x,A.y)),z=A.run?13.5:7.2,P=L*z;if(l.sp+=(P-l.sp)*(1-Math.exp(-x*(P>l.sp?3.6:7))),L>.08){let Se=(l.yaw+Math.atan2(-A.x,A.y)-l.face+Math.PI*3)%(Math.PI*2)-Math.PI;Se<-Math.PI&&(Se+=Math.PI*2),l.face+=At(Se*(1-Math.exp(-x*8)),-5.5*x,5.5*x),l.slip=Math.abs(Se)}else l.slip=0;let F=l.sp*(1-.45*pt(.6,2.4,l.slip));T.x=At(l.x-Math.sin(l.face)*F*x,-46,46),T.z=At(l.z-Math.cos(l.face)*F*x,r-6.6,40),S(T,w),S(T,w);let U=Math.hypot(T.x-l.x,T.z-l.z)/Math.max(x,.001);if(U<F*.35&&(l.sp=Math.max(U,l.sp*.9)),l.x=T.x,l.z=T.z,A.jump&&l.y<=.001&&(l.vy=6.6),A.jump=!1,l.vy-=17*x,l.y=Math.max(0,l.y+l.vy*x),l.y||(l.vy=Math.max(0,l.vy)),M>(l.held||0)&&L>.1){let ae=(l.face-l.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;ae<-Math.PI&&(ae+=Math.PI*2),Math.abs(ae)<2.6&&(l.yaw+=ae*(1-Math.exp(-x*1.7*L))),l.pitch+=(.2-l.pitch)*(1-Math.exp(-x*1.2))}l.yaw+=(l.turnCam||0)*x;let N=(E?8.4:6.8)+pt(7,13,l.sp)*1.6,I=1.6,H=Math.sin(l.yaw),V=Math.cos(l.yaw),Z=Math.cos(l.pitch);for(let ae=1.6;ae<=N&&!R(l.x+H*ae*Z,l.z+V*ae*Z,.35);ae+=.35)I=ae;l.dist+=(I-l.dist)*(1-Math.exp(-x*(I<l.dist?14:3)));let re=l.dist,ge=v(l.x,l.z);l.cp.set(l.x+H*re*Z,ge+1.5+Math.sin(l.pitch)*re+(N-re)*.22,l.z+V*re*Z),l.ct.set(l.x-H*2.2,ge+1.35+l.y*.4,l.z-V*2.2);let Q=-1,J=1e9;for(let ae=0;ae<c;ae++){if(l.got.has(ae))continue;let Se=Math.hypot(s[ae].x-l.x,s[ae].z-l.z);Se<J&&(s[ae].id!=="secret"||l.got.size===c-1)&&(J=Se,Q=ae),Se<1.7&&(l.got.add(ae),_[ae]=M,l.onGet&&l.onGet(ae,s[ae],l.got.size,c))}if(l.next=Q,l.nextD=J,Q>=0){let ae=s[Q];l.bearing=Math.atan2(-(ae.x-l.x),-(ae.z-l.z))-l.yaw}g(M)},g(0),l}var Op=i=>new Promise((e,t)=>{let n=document.createElement("script");n.src=i,n.onload=e,n.onerror=()=>{n.remove(),t(new Error("missing "+i))},document.head.append(n)}),Bp=i=>Op(i).catch(()=>Op("textures/"+i)),Rn=(i,e,t)=>new k(i,e,t),Tu=7,Cn=()=>(Tu=Tu*16807%2147483647,Tu/2147483647),Oi=()=>new Promise(i=>setTimeout(i,0));async function kp(i,{work:e,people:t,games:n,reduced:s,small:r,progress:a}){if(gt.tier<0)throw new Error("no webgl2");let o=gt.tier,l=new pc({canvas:i,antialias:gt.aa,powerPreference:"high-performance",stencil:!1});l.toneMapping=Ma,l.shadowMap.enabled=o>0,l.shadowMap.type=Ts,l.shadowMap.autoUpdate=!1;let c=devicePixelRatio||1,h=gt.soft?Math.min(c,1.25):[Math.min(c,1.5),Math.min(Math.max(c,1.25),2),Math.min(Math.max(c,1.5),2)][o],u=1,d=!1;a(.08),await Promise.all([Bp(`city-${o===2?"d":"m"}.js?v=6`),Bp(`robot-${o===2?"d":"m"}.js?v=6`)]);let f=window.HX_TEX;await lp(f),a(.18),await Oi();let p=async(Y,le)=>{let _e=new fn(await Ua(Y));return _e.wrapS=_e.wrapT=Di,_e.colorSpace=Xt,_e.anisotropy=[1,4,8][o],_e.needsUpdate=!0,_e},_=await p(f.pave),g=await p(f.road),m=new Zi,v=new bn(45,1,.2,420);m.fog=new ea(16777215,26,150);let w=[],S=[],R=(Y,le,_e,y,D,X,W,q,me=1)=>{le.g.position.set(_e,0,y),_e&&(le.g.rotation.y=Math.atan2(D[0]-_e,D[2]-y)*me),vu(le.g,le.tick.bind(le)),m.add(le.g),S.push({p:le,stop:w.length,x:_e,z:y}),w.push({id:Y,c:Rn(...D),t:Rn(_e,X,y),side:W,day:q})};R("top",Sp(),7.4,-2,[-1.4,3.1,14.5],4,1,0,.8),R("software",bp(),13,-25,[-1.2,6.2,-10],5.9,1,.08),R("websites",wp(),-13,-47,[1.2,4.6,-31.5],4.7,-1,.16),R("automation",Tp(),13,-69,[-1,6.4,-55],3.2,1,.26),R("networks",Ep(),-13.5,-92,[1.6,6.5,-73.5],8.2,-1,.34),a(.25),await Oi(),R("cloud",Rp(),13.2,-114,[-1.4,6.6,-96.5],7.4,1,.42);let T=-136;e.forEach((Y,le)=>{let _e=le%2?-1:1;R("work",Ip(Y,le),_e*6.9,T,[-_e*1.2,4.2,T+13.5],4.6,_e,.47+.13*(le/Math.max(1,e.length-1)),.75),T-=17}),a(.4),await Oi(),n.length&&(T-=10,R("games",Cp(n),-13.4,T,[1.5,5.6,T+17.5],6.6,-1,.74),T-=16),T-=8;let x=Pp();R("build",x,13,T,[-1.4,7.2,T+16.5],5.6,1,.78),T-=22,["Talk","Plan","Build","Support"].forEach((Y,le)=>{R("process",Lp(le+1,Y),0,T,[0,3.2,T+12.5],4.2,1,.82+le*.03),T-=13}),T-=14;let M=Dp(t);R("founders",M,-13.5,T,[2,5.6,T+18.5],6,-1,.95),T-=30;let E=T,A=wu(7.2,!0);vu(A),A.position.set(10,17,E-62),m.add(A),w.push({id:"contact",c:Rn(0,6.2,E),t:Rn(10,13.5,E-62),side:1,day:1});let L=w.length,z=new xs(w.map(Y=>Y.c),!1,"centripetal"),P=new xs(w.map(Y=>Y.t)),F={top:["#5fa3cc","#5a7fbb","#02070c"],hor:["#e4eff3","#ffc3a0","#12302f"],low:["#dfe7e5","#b9aab0","#061312"],sun:["#fff6e6","#ffb98a","#8fc6c4"],si:[3.3,2.7,.55],hi:[2,1.3,.45],ei:[.55,.5,.35]};for(let Y of["top","hor","low","sun"])F[Y]=F[Y].map(le=>new $e(le));let U=(Y,le,_e)=>{let y=le<.5?0:1,D=pt(0,1,(le-y*.5)*2);return _e?_e.copy(F[Y][y]).lerp(F[Y][y+1],D):ct(F[Y][y],F[Y][y+1],D)},N={top:Gt.top,hor:Gt.hor,low:Gt.low,sun:Gt.sun,dir:Gt.dir,night:Gt.night,t:Gt.t,nz:{value:Fa}},I=new zt({side:mn,depthWrite:!1,fog:!1,uniforms:N,vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`uniform vec3 top,hor,low,sun,dir; uniform float night,t; uniform sampler2D nz; varying vec3 d;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){ vec3 v=normalize(d); vec3 c=mix(hor,top,pow(clamp(v.y*1.7,0.,1.),.7)); if(v.y<0.) c=mix(hor,low,min(1.,-v.y*6.));
        float s=max(0.,dot(v,dir)); c+=sun*(pow(s,900.)*3.+pow(s,14.)*.32)*(1.-night*.8);
        if(v.y>.015){ vec2 cu=v.xz/(v.y+.13); float a=texture2D(nz,cu*.052+t*vec2(.0011,.0005)).r, b=texture2D(nz,cu*.17+t*vec2(.0022,.0011)).r; float dn=a*.72+b*.34; float cl=smoothstep(.44,.66,dn)*smoothstep(.015,.17,v.y); float sh=texture2D(nz,cu*.052+t*vec2(.0011,.0005)+dir.xz*.018).r;
          vec3 lt=mix(hor*1.02,vec3(1.)*dot(sun,vec3(.34)),.5*(1.-night)); vec3 cc=mix(lt,mix(hor,top,.55)*.86,smoothstep(.40,.72,sh)*.75); cc+=sun*pow(s,7.)*.35*(1.-night); c=mix(c,mix(cc,top*2.2+vec3(.006,.012,.013),night*.92),cl*(.90-night*.35)); }
        if(night>.02&&v.y>.03){ vec2 su=v.xz/(v.y+.55)*46., sc=floor(su), sf=fract(su)-.5; float r=h(vec3(sc,2.)), r2=h(vec3(sc,5.)); vec2 of=(vec2(h(vec3(sc,7.)),h(vec3(sc,9.)))-.5)*.6; float dd=length(sf-of)/max(fwidth(su.y),.02); c+=vec3(.85,.95,1.)*step(.80,r)*exp(-dd*dd*(.5+r2))*(.35+.65*r2)*(.7+.3*sin(t*2.+r2*40.))*smoothstep(.05,.3,v.y)*night; }
        c+=(h(vec3(gl_FragCoord.xy,1.))-.5)/160.; gl_FragColor=vec4(c,1.); }`}),H=new st(new An(300,32,20),I);H.frustumCulled=!1,H.renderOrder=.5,m.add(H);let V=new va(16777215,3),Z=new xa(16777215,12107966,1);if(m.add(V,V.target,Z),o){V.castShadow=!0,V.shadow.mapSize.setScalar(o===2?3072:r?1536:2048);let Y=V.shadow.camera;Y.left=Y.bottom=-36,Y.right=Y.top=36,Y.far=140,V.shadow.bias=-5e-4,V.shadow.normalBias=.045}let re=[],ge={lx:{value:Rn(0,0,0)}},Q=new pn;Q.onBeforeCompile=Y=>{Object.assign(Y.uniforms,{uT:Gt.t,uN:Gt.night,uL:ge.lx,tar:{value:g},nz:{value:Fa}}),Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uT,uN; uniform vec3 uL; uniform sampler2D tar,nz; float gG;`).replace("#include <color_fragment>",`float ax=abs(vW.x), fw=fwidth(vW.x)+.002, fz=fwidth(vW.z)+.002; float cz=abs(mod(vW.z+36.,22.)-11.), cs=mod(vW.z+36.,22.)-11.;
        vec3 a=texture2D(tar,vW.xz*.22).rgb; a*=mix(.82,1.16,texture2D(nz,vW.xz*.013).r)*(1.-.10*exp(-pow((ax-1.55)*2.6,2.))); diffuseColor.rgb=a*.92;
        float off=smoothstep(1.7,1.7+fz,cz); float wear=.72+.28*smoothstep(.35,.6,texture2D(nz,vW.xz*.31).g);
        float zeb=step(.5,fract(vW.x*1.02+.5))*(1.-smoothstep(.36,.36+fz,abs(cz-2.25)))*step(ax,3.2); float cd=step(.5,fract(vW.x*.42))*(1.-smoothstep(.045,.045+fz,abs(cs)))*step(4.6,ax);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.82,.80),max(zeb,cd)*wear*.9);
        float dash=step(.45,fract(vW.z*.22+uT*.12))*(1.-smoothstep(.065,.065+fw,ax))*step(2.9,cz); float edge=(1.-smoothstep(.045,.045+fw,abs(ax-3.02)))*off;
        float run=exp(-abs(vW.z-uL.z-3.)*.22)*step(uL.z-.5,vW.z)*exp(-pow((vW.x-uL.x)*2.2,2.))*uL.y;
        gG=dash*.9+edge*(.45+.55*smoothstep(.86,1.,fract(-vW.z*.03-uT*.18)))+run*.8; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.8,0.),clamp(gG,0.,1.)*mix(wear,1.,.5));
        diffuseColor.rgb*=mix(.62,1.,smoothstep(0.,.35,min(abs(ax-3.3)+(1.-off)*9.,abs(cz-1.98)+step(ax,3.3)*9.)));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(.33,.8,0.)*gG*(.10+uN*.9);`)};let J=new pn;J.onBeforeCompile=Y=>{Y.uniforms.pv={value:_},Y.uniforms.nz={value:Fa},Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D pv,nz;`).replace("#include <color_fragment>","float kerb=smoothstep(3.62,3.60,abs(vW.x)); diffuseColor.rgb=texture2D(pv,vW.xz*.21).rgb*mix(.88,1.08,texture2D(nz,vW.xz*.017).r); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80)*mix(.93,1.05,texture2D(nz,vW.xz*.6).g)*(1.-.4*smoothstep(.02,.0,abs(fract(vW.z*.5)-.5))),kerb); diffuseColor.rgb*=1.-.3*smoothstep(.03,.0,abs(abs(vW.x)-3.62));")};let ae=.12,Se=60-E+8,We=new st(new hn(240,Se,1,1),Q);We.rotation.x=-Math.PI/2,We.position.set(0,-ae,60-Se/2),We.receiveShadow=!0,m.add(We);{let Y=new Ar;for(let _e=66;_e>E-8;_e-=22){let y=Math.min(_e-3-1.98,60),D=Math.max(_e-25+1.98+0,E-8);if(!(y-D<.5))for(let X of[-1,1])Y.slab(X*(3.3+58),(D+y)/2,116,y-D,-.25,.5,"#ffffff")}let le=new st(Y.geometry(),J);le.receiveShadow=!0,m.add(le)}let we=new st(new Wt(240,2,1),Me.white);we.position.set(0,-.98,E-8),m.add(we);let Ze=new st(new hn(500,260),new zt({transparent:!1,uniforms:{...N,fc:{value:new $e}},vertexShader:"varying vec3 w; void main(){vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform vec3 hor,top; uniform float t; uniform sampler2D nz; varying vec3 w; void main(){ float D=length(w-cameraPosition), fd=1./(1.+D*.035); vec2 n1=texture2D(nz,w.xz*vec2(.021,.055)+t*vec2(.006,.011)).rg-.42, n2=texture2D(nz,w.xz*vec2(.07,.19)-t*vec2(.011,-.021)).rg-.45; float r=clamp(.5+(n1.x*1.3+n2.x*.9*fd)*1.9,0.,1.), far=smoothstep(0.,170.,D); vec2 o=(n1*7.+n2*4.*fd);
      vec3 c=mix(top*1.5+vec3(.004,.014,.016),hor,far*.75+r*r*.16); float col=exp(-pow((w.x+o.x*2.2-10.)/(5.5+far*4.),2.)); c+=vec3(.5,.62,.58)*col*pow(r,3.)*.9; float g=exp(-pow((w.x+o.x*2.-1.)/(3.+far*4.),2.)); c+=vec3(.2,.55,0.)*g*pow(r,3.)*.7; gl_FragColor=vec4(c,1.); }`}));Ze.rotation.x=-Math.PI/2,Ze.position.set(0,-.9,E-138),m.add(Ze);let _t=(Y,le,_e,y)=>{let D=y.x-_e.x,X=y.z-_e.z,W=At(((Y-_e.x)*D+(le-_e.z)*X)/(D*D+X*X));return Math.hypot(Y-_e.x-D*W,le-_e.z-X*W)},Qe=(Y,le,_e)=>{if(Y>0&&Y<21+_e&&le>-5-_e&&le<24||le>-17&&Y<0&&Y>-19&&le<20)return!1;for(let y of w){if(y.id==="contact"){if(Math.abs(le-E)<11&&Math.abs(Y)<19)return!1;continue}if(Math.hypot(Y-y.t.x,le-y.t.z)<_e+(y.id==="work"?6.6:y.id==="process"?0:7.2)||y.id!=="process"&&(_t(Y,le,y.c,y.t)<_e+(y.id==="work"?4.6:2.6)||(r||/cloud|games|build|founders/.test(y.id))&&y.id!=="top"&&_t(Y,le,Rn(y.c.x,0,y.c.z+11),y.t)<_e+(r&&/soft|web|auto|net/.test(y.id)?4.4:2)))return!1}return!0},ot=["punch","ribbon","curtain","balcony","fins","screen"],at=["#ffffff","#f3f1ec","#e9edee","#fbfaf6","#d9dedf","#e6ddd0","#c9d2d4","#f7f7f5"],oe=[],ye=new Map,fe=34,Ne=[],Ce=Y=>{let le=Math.floor(Y/fe);return ye.has(le)||ye.set(le,new Ar),ye.get(le)},it=0;for(let Y=63;Y>E-4;Y-=22)for(let le of[-1,1]){let _e=Y-1.98-.55,y=Y-22+1.98+.55,D=o?6:3;for(let X=0;X<D;X++){let q=le*(9.3+X*7.1+(X>1?2.2:0)),me=_e;for(;me-y>3.8;){let Fe=Math.min(3+Math.floor(Cn()*3),Math.floor((me-y-.24)/Is)),ve=Fe*Is+.24,Te=me-ve/2,Ve=(X?4:4+Math.floor(Cn()*2))*Is+.24,je=le*(6.7+Ve/2+X*7.1+(X>1?2.2:0));if(me-=ve+(Cn()<.35?.9:.06),Te>44||Te<E+1||!Qe(je,Te,Math.max(ve,Ve)/2*1.05))continue;let lt=Cn()<.1+X*.02,Ge=Math.round((X===0?3+Cn()*5:5+Cn()*6+X*1.5)+(lt?9+Cn()*5:0)),et=lt?["curtain","fins","curtain","ribbon"][Math.floor(Cn()*4)]:ot[Math.floor(Cn()*6)];Ce(Te).building(je,Te,Ve,ve,Ge,et,at[Math.floor(Cn()*at.length)],Cn,X<(o?2:1),X<(o?2:1)),Ne.push([je,Te,Ve/2,ve/2]),it++}}}[...ye].sort((Y,le)=>le[0]-Y[0]).forEach(([Y,le])=>{let _e=le.mesh();_e.frustumCulled=!1,_e.renderOrder=-Y*.001,m.add(_e),oe.push({m:_e,a:Y*fe-4,b:Y*fe+fe+4})});for(let Y of S)if(Y.x){let[le,_e]={work:[3,1],top:[5.3,1.4]}[w[Y.stop].id]||[4.6,4];Ne.push([Y.x,Y.z,le,_e,Y.p.g.rotation.y])}{let Y=[],le=[],_e=[];for(let[X,W,q,me,Fe=0]of Ne){let ve=Math.cos(Fe),Te=Math.sin(Fe),Ve=(et,Mt)=>Y.push(X+et*ve+Mt*Te,.012,W-et*Te+Mt*ve),je=1.5,lt=Y.length/3,Ge=[[-q,-me],[q,-me],[q,me],[-q,me]];Ge.forEach(([et,Mt])=>{Ve(et,Mt),le.push(0,0,0,.5)}),Ge.forEach(([et,Mt])=>{Ve(et+Math.sign(et)*je,Mt+Math.sign(Mt)*je),le.push(0,0,0,0)});for(let et=0;et<4;et++){let Mt=(et+1)%4;_e.push(lt+et,lt+4+Mt,lt+4+et,lt+et,lt+Mt,lt+4+Mt)}}let y=new Dt;y.setAttribute("position",new Rt(new Float32Array(Y),3)),y.setAttribute("color",new Rt(new Float32Array(le),4)),y.setIndex(_e);let D=new st(y,new cn({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2}));D.frustumCulled=!1,D.renderOrder=1,m.add(D)}a(.5),await Oi();let qe=(Y,le,_e)=>Math.abs(((le+36)%22+22)%22-11)>3.4&&!w.some(y=>y.id!=="process"&&y.t.x*Y>0&&_t(Y,le,r?Rn(y.c.x*1,0,y.c.z+10):y.c,y.t)<_e)&&!w.some(y=>y.id==="process"&&Math.abs(y.t.z-le)<2.7)&&!(le>-4&&Y>0)&&!(Y<0&&le>9.5&&le<15),ne=[],$=[];for(let Y=26,le=0;Y>E+5;Y-=r?5.2:3.9,le++)for(let _e of[-1,1]){let y=Y+(Cn()-.5)*.6;qe(_e*4.75,y,r?5.2:3.6)&&ne.push([_e*4.75,y])}fp(m,ne,Cn);for(let Y=22;Y>E+3;Y-=11)for(let le of[-1,1])qe(le*4.05,Y,3)&&$.push([le*4.05,Y,le]);pp(m,$);let xe=o?r?16:34:9,B=mp(xe),Ye=[];for(let Y=0;Y<xe;Y++)Ye.push([(Y%2?1:-1)*(7.6+Y%5*3.4),10.5+Y%7*1.6,Cn(),5+Cn()*6,Y%2?1:-1]);m.add(B);let Xe=await Np();m.add(Xe.root,Xe.trail);let dt=new st(new hn(1.8,3.5),new zt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u; void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; void main(){float d=length(u); gl_FragColor=vec4(0.,0.,0.,.5*pow(max(0.,1.-d),1.4));}"}));dt.rotation.x=-Math.PI/2,dt.renderOrder=2,m.add(dt);let ue=[];for(let Y of["software","websites","automation","networks","cloud","work","games","build","process","founders"]){let le=w.find(W=>W.id===Y);if(!le)continue;let _e=le.c.x-le.t.x,y=le.c.z-le.t.z,D=Math.hypot(_e,y),X=Y==="work"?3.4:Y==="process"?0:6.4;ue.push({id:Y,x:Y==="process"?0:le.t.x+_e/D*X,z:Y==="process"?le.t.z:le.t.z+y/D*X})}ue.push({id:"contact",x:.6,z:E-4.4},{id:"secret",x:31,z:-47});let ze=Fp({scene:m,stops:w,walls:Ne,posts:[...ne.map(Y=>[Y[0],Y[1],.35]),...$.map(Y=>[Y[0],Y[1],.12])],spots:ue,END:E,CURB:ae,small:r}),Pe=Up(l,gt.aa,gt.soft);m.traverse(Y=>{Y.isLight&&Y.layers.enableAll()});let nt=/[?&]still/.test(location.search),C=new Yt,b={u:0,mx:0,my:0,mode:null,vu:0},G={mx:0,my:0,u:0,day:0,lx:6,lz:3,face:0,go:0},ce=0,K=1,pe=1,de=!1,j=0,te=0,Re=1e9,ke=9,O=.016,ee=0,se=Rn(0,0,0),be=Rn(0,0,0),Le=Rn(0,0,0),he=new $e,De=()=>{K=i.clientWidth,pe=i.clientHeight;let Y=Math.min(c,o?3:2,Math.sqrt(55e5/Math.max(1,K*pe)));(Math.abs(l.getPixelRatio()-Y)>.001||i.width!==Math.floor(K*Y)||i.height!==Math.floor(pe*Y))&&(l.setPixelRatio(Y),l.setSize(K,pe,!1));let le=h*u*(gt.soft?ie?.8:1.16:1);Pe.fit(K*le,pe*le,i.width,i.height),de=K/pe<.95,v.aspect=K/pe,v.fov=de?58:K/pe<1.35?52:45},ie=!1,Je=0;De(),b.day=0;let Ue=null,Ae=[],Ke={x:0,z:0},Ot=Y=>{let le=Y.c.x-Y.t.x,_e=Y.c.z-Y.t.z,y=Math.hypot(le,_e),D={top:de?.95:4.9,work:3.6,process:de?.6:3.4,founders:5.6,networks:5.6,cloud:de?4.6:5.3,software:5.4}[Y.id]||(de?5.9:6.3),X={top:de?1.6:-.9,process:de?1.4:2,networks:-1.5}[Y.id]??(de?.4:Y.side*-1.2);return Y.id==="contact"?{x:de?1.6:2.6,z:E-4.6}:Y.id==="process"?{x:X,z:Y.t.z+D}:{x:Y.t.x+le/y*D+_e/y*X,z:Y.t.z+_e/y*D-le/y*X}},Nn=()=>{Ae=w.map((Y,le)=>{let _e=Ot(Y);if(le===L-1)return{..._e,len:0,d:[0],p:[_e]};let y=Ot(w[le+1]),D=Y.id==="process"&&w[le+1].id==="process"?_e.x:de?.8:.4,X=[],W=[0];for(let q=0;q<=64;q++){let me=q/64,Fe=At(me/.42),ve=At((me-.58)/.42),Te=me<.5?ct(_e.x,D,1-(1-Fe)**2):ct(D,y.x,ve*ve);X.push({x:Te,z:ct(_e.z,y.z,me)}),q&&W.push(W[q-1]+Math.hypot(Te-X[q-1].x,X[q].z-X[q-1].z))}return{..._e,len:W[64],d:W,p:X}})},Ur=Y=>{let le=Math.min(L-2,Math.floor(Y)),_e=Ae[le],y=(Y-le)*_e.len,D=1;for(;D<64&&_e.d[D]<y;)D++;let X=At((y-_e.d[D-1])/(_e.d[D]-_e.d[D-1]));Ke.x=ct(_e.p[D-1].x,_e.p[D].x,X),Ke.z=ct(_e.p[D-1].z,_e.p[D].z,X)};function Gi(Y){let le=Y/1e3,_e=le-j||.016,y=O=nt?.12:ct(O,Math.min(.05,_e),.35),D=!j,X=ft=>1-Math.exp(-y*ft);j=le,G.mx+=(b.mx-G.mx)*X(3),G.my+=(b.my-G.my)*X(3),N.t.value=le%1e3,ze.step(y,le,de);let W=At(b.u,0,L-1);if(ze.on){W=0;let ft=1e9;w.forEach((Sn,Pn)=>{let Ai=Math.abs(Sn.t.z-ze.z);Ai<ft&&(ft=Ai,W=Pn)})}let q=pt(0,1,ze.mix),me=Math.min(L-2,Math.floor(W)),Fe=W-me,ve=w[me],Te=w[me+1],Ve=Math.sin(Fe*Math.PI);z.getPoint(W/(L-1),se),be.copy(ve.t).lerp(Te.t,pt(.25,.85,Fe)),Le.set(se.x*.4,se.y*.72,se.z-16),be.lerp(Le,Math.pow(Ve,.8)*.72);let je=s?0:1;if(se.x+=G.mx*.9+Math.sin(le*.3)*.2*je,se.y+=-G.my*.6+Math.sin(le*.43)*.1*je,de){let ft=1-Ve*.7,Sn=Pn=>({top:4.2,work:4.2,build:12,cloud:9,games:9,contact:0,process:5,founders:10})[Pn.id]??7;se.z+=ct(Sn(ve),Sn(Te),pt(.2,.8,Fe))*ft,se.y+=1.2*ft}q&&(se.lerp(ze.cp,q),be.lerp(ze.ct,q)),v.position.copy(se),v.lookAt(be),v.rotation.z+=Math.sin(Fe*6.283)*.03*(Te.side-ve.side)*je*(1-q);let lt=q>.3?v.getWorldDirection(Le).z:-1,Ge=lt>-.75,et=lt<.75,Mt=ct(ve.side,Te.side,pt(.2,.8,Fe))*(1-Ve*.55),Nt=1-Ve*.5;v.setViewOffset(K,pe,de?0:-Mt*K*(K/pe<1.35?.2:.19)*(1-q),(1-q)*(de?pe*ct(ve.id==="build"?.31:.2,Te.id==="build"?.31:.2,pt(.2,.8,Fe))*Nt:pe*.08),K,pe);let Pt=b.mode==="day"?.08:b.mode==="night"?1:ct(ve.day,Te.day,Fe);G.day+=(Pt-G.day)*(j?X(b.mode?2.2:5):1);let Et=G.day;b.day=Et;for(let ft of["top","hor","low","sun"])U(ft,Et,N[ft].value);N.night.value=pt(.45,.9,Et);let He=ct(.95,-.05,pt(0,.62,Et));N.dir.value.set(-.55,Math.max(.04,He),-.62).normalize(),m.fog.color.copy(N.hor.value),m.fog.near=ct(38,26,Et),m.fog.far=ct(175,150,Et),V.color.copy(N.sun.value),V.intensity=U("si",Et),Z.intensity=U("hi",Et),Z.color.copy(N.top.value).lerp(N.hor.value,.6),Z.groundColor.copy(N.low.value);{let ft=Rn(Et>.6?20:-26,Et>.6?40:24+26*(1-pt(0,.6,Et)),Et>.6?26:30),Sn=ct(se.z-17,ze.z,q);if(V.target.position.set(0,0,Sn),V.position.copy(ft).add(V.target.position),o){let Pn=ft.clone().normalize(),Ai=Rn(0,1,0).cross(Pn).normalize(),zu=Pn.clone().cross(Ai),io=72/V.shadow.mapSize.x,Uc=V.target.position,Gu=Uc.dot(Ai),Vu=Uc.dot(zu),Hu=Ai.multiplyScalar(Math.round(Gu/io)*io-Gu).add(zu.multiplyScalar(Math.round(Vu/io)*io-Vu));Uc.add(Hu),V.position.add(Hu)}}o&&re.length?(m.environment=re[Math.round(Et*6)],m.environmentIntensity=U("ei",Et)):Z.intensity*=1.1;for(let ft of oe)ft.m.visible=!d||(Ge?ft.a-se.z<m.fog.far:ft.a-se.z<14)&&(et?ft.b-se.z>-m.fog.far:ft.b-se.z>-14);if(o){let ft=Math.abs(se.z-Re)>(ce?1.6:o===2?.02:.5)||Math.abs(Et-ke)>.02;(!d||ft&&(o===2||te%2===0)||te%(ce?30:o===2?2:5)===0)&&(l.shadowMap.needsUpdate=!0,Re=se.z,ke=Et),te++}H.position.copy(se),Me.lime.emissiveIntensity=.12+N.night.value*.6,Me.glass.emissiveIntensity=N.night.value*.55;for(let ft of S){let Sn=ze.on?pt(46,24,Math.hypot(ft.x-ze.x,ft.z-ze.z)):At(1.05-Math.abs(W-ft.stop)*1.15+(W>ft.stop?.35:0)),Pn=ft.z-se.z,Ai=o?95:72;ft.p.g.visible=!d||(Ge?Pn<Ai:Pn<14)&&(et?Pn>-Ai:Pn>-14),ft.p.g.visible&&ft.p.tick(s?20:le,y,Sn,ze.on?0:W-ft.stop)}A.visible=Ze.visible=!d||se.z<E+120,A.position.y=17+Math.sin(le*.5)*.25*je,A.rotation.y=-.1+G.mx*.12,de?(A.position.x=0,A.scale.setScalar(4.9),w[L-1].t.x=0):(A.position.x=10,A.scale.setScalar(7.2),w[L-1].t.x=10),Ue!==de&&(Ue=de,Nn()),ze.on?(Ke.x=ze.x,Ke.z=ze.z):Ur(W);let ln=!ze.on&&W<.05,wt=w[Math.round(W)],ui=wt.id==="contact";D&&(G.px=Ke.x,G.pz=Ke.z,G.sp=0,G.face=de?1.75:2.05);let nn=At(_e,.004,.1),Wi=Ke.x-G.px,Wn=Ke.z-G.pz,Jn=Math.hypot(Wi,Wn),Tt=nt?0:Jn/nn;G.px=G.lx=Ke.x,G.pz=G.lz=Ke.z,G.sp+=(Tt-G.sp)*(1-Math.exp(-nn*14)),G.on=G.sp>(G.on?.25:.6);let Zt=ze.on?ze.face:ui?.35:ln?de?1.75:2.05:Math.atan2(-(se.x-G.lx),-(se.z-G.lz))+.85*wt.side,In=ze.on?ze.face:G.on&&Jn>1e-5?Math.atan2(-Wi,-Wn):G.on?G.want:Zt;G.want=In;let Lt=(In-G.face+Math.PI*3)%(Math.PI*2)-Math.PI;Lt<-Math.PI&&(Lt+=Math.PI*2);let Ht=At(Lt*(1-Math.exp(-y*(G.on?9:3))),-10*y,10*y);G.face+=Ht;let Un=Jn<1e-6?0:-Math.sin(G.face)*Wi-Math.cos(G.face)*Wn,Or=Math.abs(Ht)*.32,hm=Math.abs(Un)>Or?Un:Or,um=!ze.on&&de&&W<.6?pt(1.2,.2,Math.hypot(G.lx-Ae[0].x,G.lz-Ae[0].z)):0,Nc=ze.on?ze.ground(G.lx,G.lz)+ze.y:-ae*(1-pt(3.1,3.5,Math.abs(G.lx)))+um*.8;Xe.root.position.set(G.lx,Nc,G.lz),Xe.root.rotation.y=G.face,Xe.tick(y,s?0:le,Math.max(G.sp,Math.abs(Ht/y)*.32)/Ba,hm/Ba,[-G.mx+(ui?0:ln?.7:.55*wt.side),G.my],Ht/y),ge.lx.value.set(G.lx,ze.on?0:At(G.sp/10),G.lz),dt.position.set(G.lx,(ze.on?Nc-ze.y:Nc)+.02,G.lz),dt.rotation.z=G.face;let no=170;for(let ft=0;ft<xe;ft++){let Sn=Ye[ft],Pn=se.z+30-((Sn[2]*no+le*Sn[3]*Sn[4]*je+se.z)%no+no)%no;C.rotation.set(Math.sin(le*.8+ft)*.02,Sn[4]>0?0:Math.PI,Math.sin(le*.6+ft*2)*.05),C.position.set(Sn[0],Sn[1]+Math.sin(le*.7+ft)*.12,Pn),C.scale.setScalar(Pn<E?1e-4:1.15),C.updateMatrix(),B.setMatrixAt(ft,C.matrix)}if(B.instanceMatrix.needsUpdate=!0,gt.soft&&!nt&&d){Je=Math.abs(b.vu)>.03||ze.on&&ze.sp>.3?0:Je+_e;let ft=Je<.35;ft!==ie&&(ie=ft,De())}Pe.render(m,v)}if(a(.55),await Oi(),o){let Y=new Sr(l),le=new Zi;le.add(new st(new An(50,24,16),I));for(let _e=0;_e<7;_e++){let y=_e/6;for(let D of["top","hor","low","sun"])U(D,y,N[D].value);N.night.value=pt(.45,.9,y),N.dir.value.set(-.55,Math.max(.04,ct(.95,-.05,pt(0,.62,y))),-.62).normalize(),re.push(Y.fromScene(le,.02).texture),await Oi()}}Gi(performance.now()),a(.7),l.compileAsync&&await l.compileAsync(m,v).catch(()=>{}),a(.82),await Oi();for(let Y of S)if(Y.p.texs)for(let le of await Y.p.texs)l.initTexture(le);let Ka=new Set;m.traverse(Y=>{let le=Y.material;le&&le.map&&!Ka.has(le.map)&&(Ka.add(le.map),l.initTexture(le.map))}),m.traverse(Y=>{Y.isMesh&&(Y.userData.fc=Y.frustumCulled,Y.userData.vi=Y.visible,Y.frustumCulled=!1)}),Gi(performance.now()),m.traverse(Y=>{Y.isMesh&&(Y.frustumCulled=Y.userData.fc)}),d=!0,a(.9),await Oi();let ja=new Uint8Array(4),Ds=l.getContext(),ci=async Y=>{b.u=Y;let le=[];for(let _e=0;_e<6;_e++){let y=performance.now();Gi(y+_e),Ds.readPixels(0,0,1,1,Ds.RGBA,Ds.UNSIGNED_BYTE,ja),le.push(performance.now()-y),_e%3===2&&await Oi()}return le.sort((_e,y)=>_e-y),le[2]},hi=await ci(.5);hi=Math.max(hi,await ci(Math.min(5,L-2))),b.u=0,j=0,a(1);let rs=0,Vi=0,as=0,Ns=Y=>{Y=At(Y,gt.soft?.5:Math.min(1,Math.max(.7,1/h)),1),!/[?&]still/.test(location.search)&&Math.abs(Y-u)>.02&&(u=Y,De())};hi>15&&Ns(Math.sqrt(15/hi));let Qa=Y=>{let le=Y-as;if(as=Y,!(le>250)){if(le>23?(Vi+=le>40?2:1,rs=0):(Vi=Math.max(0,Vi-.6),rs++),Vi>14){Vi=0;let _e=u;if(Ns(u*.88),u===_e&&ce<2)if(ce++,ce===1)Xe.lighter(),B.count=Math.ceil(xe/3);else try{sessionStorage.hxTier=Math.max(0,o-1)}catch{}}rs>900&&u<1&&hi<15&&(rs=0,Ns(u*1.08))}},Hi=new ya,eo=new Ee,Fr=Rn(0,0,0),to=S.map(Y=>new Bn(Rn(Y.x-5.4,0,Y.z-4),Rn(Y.x+5.4,/software|cloud|games/.test(w[Y.stop].id)?12.5:8.5,Y.z+4))),Dc=(Y,le)=>{eo.set(Y/K*2-1,-(le/pe)*2+1),Hi.setFromCamera(eo,v);let _e=-1,y=1e9;return S.forEach((D,X)=>{if(D.p.g.visible&&Hi.ray.intersectBox(to[X],Fr)){let W=Fr.distanceTo(v.position);W<y&&(y=W,_e=D.stop)}}),_e};return{S:b,G:ze,spots:ue,END:E,walls:Ne,R:l,scene:m,cam:v,lynx:Xe,cur:G,city:Pe,along:Y=>(Ur(Y),{...Ke}),info:l.info,frame:Y=>{Qa(Y),Gi(Y)},resize:De,stops:w,lot:x,crew:M,pick:Dc,ms:hi,tier:o,get scale(){return u}}}var Ir=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},zp={side:{goal:"Destroy the drones. You have three lives.",dir:0,speed:1,rate:.17,color:"#9be800",foe:"#ff3fd0"},climb:{goal:"Climb the city. Shoot what comes down.",dir:1,speed:1.05,rate:.16,color:"#ff5ad8",foe:"#35e0ff"},forge:{goal:"Collect the cores to forge a stronger shot.",dir:0,speed:.82,rate:.24,color:"#52e3f2",foe:"#ff9a3d",cores:1},hunt:{goal:"They hunt you. Hunt them first.",dir:0,speed:1.3,rate:.11,color:"#ff8a3d",foe:"#7df0ff",chase:1}};function ka(i){let e=zp[i.mode]||zp.side,t=Ir("dialog","play"),n=Ir("canvas"),s=n.getContext("2d"),r=innerWidth<700&&innerHeight>innerWidth,a=r?620:960,o=r?840:540,l="helynx-best-"+i.name;t.setAttribute("aria-label",i.name);let c=Ir("div","play-h"),h=Ir("button","x");h.setAttribute("aria-label","Close game"),h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',c.append(Ir("h2","",i.name),h),n.tabIndex=0,n.setAttribute("role","img"),n.setAttribute("aria-label","Arcade teaser game"),t.append(c,n,Ir("p","","Browser teaser. Move with the arrow keys, WASD, mouse or finger. Your ship fires by itself.")),document.body.append(t);let u=Math.min(2,devicePixelRatio||1);n.style.aspectRatio=a+"/"+o,n.width=a*u,n.height=o*u;let d=0;try{d=+localStorage[l]||0}catch{}let f=new Image;f.src=i.image;let p={},_=0,g=0,m="ready",v,w=0,S=Array.from({length:46},()=>[Math.random()*a,Math.random()*o,.4+Math.random()]),R=()=>{v={x:e.dir?a/2:130,y:e.dir?o-90:o/2,tx:null,ty:null,lives:3,score:0,t:0,shot:0,spawn:.6,core:5,power:1,safe:0,shake:0,B:[],E:[],P:[],C:[]}};R();let T=(N,I,H,V=14)=>{for(let Z=0;Z<V;Z++){let re=Math.random()*6.3,ge=60+Math.random()*260;v.P.push([N,I,Math.cos(re)*ge,Math.sin(re)*ge,.5+Math.random()*.4,H])}},x=N=>{v.t+=N,v.safe-=N,v.shake=Math.max(0,v.shake-N*3);let I=460*N,H=p.arrowleft||p.a,V=p.arrowright||p.d,Z=p.arrowup||p.w,re=p.arrowdown||p.s;if((H||V||Z||re)&&(v.tx=null),v.x+=((V?1:0)-(H?1:0))*I,v.y+=((re?1:0)-(Z?1:0))*I,v.tx!=null){let Q=1-Math.exp(-N*11);v.x+=(v.tx-v.x)*Q,v.y+=(v.ty-v.y)*Q}if(v.x=Math.min(e.dir?a-40:a*.62,Math.max(40,v.x)),v.y=Math.min(o-40,Math.max(e.dir?o*.35:74,v.y)),(v.shot-=N)<0){v.shot=e.rate;for(let Q=0;Q<v.power;Q++){let J=(Q-(v.power-1)/2)*20;v.B.push(e.dir?[v.x+J,v.y-34]:[v.x+40,v.y+J])}}let ge=1+Math.min(1.6,v.t/55);if((v.spawn-=N)<0){v.spawn=.95/ge*(.6+Math.random()*.7);let Q=Math.random()<.13,J=60+Math.random()*((e.dir?a:o)-120);v.E.push({x:e.dir?J:a+40,y:e.dir?-40:Math.max(80,J),r:Q?36:21,hp:Q?5:1,big:Q,v:(Q?95:150+Math.random()*120)*e.speed*ge,w:Math.random()*6,a:0})}e.cores&&(v.core-=N)<0&&(v.core=7,v.C.push([a+20,90+Math.random()*(o-150)])),v.B=v.B.filter(Q=>(e.dir?Q[1]-=900*N:Q[0]+=900*N,Q[0]<a+30&&Q[1]>-30)),v.P=v.P.filter(Q=>(Q[0]+=Q[2]*N,Q[1]+=Q[3]*N,(Q[4]-=N)>0)),v.C=v.C.filter(Q=>(Q[0]-=170*N,Math.hypot(Q[0]-v.x,Q[1]-v.y)<44?(v.power=Math.min(5,v.power+1),v.score+=50,T(Q[0],Q[1],e.color),0):Q[0]>-30)),v.E=v.E.filter(Q=>{Q.a+=N*2;let J=Math.sin(v.t*2.4+Q.w)*70*N;e.dir?(Q.y+=Q.v*N,Q.x+=J):(Q.x-=Q.v*N,Q.y+=J,e.chase&&(Q.y+=Math.sign(v.y-Q.y)*62*N));for(let ae of v.B)if(!ae.hit&&Math.hypot(ae[0]-Q.x,ae[1]-Q.y)<Q.r+9){if(ae.hit=1,--Q.hp<1)return v.score+=Q.big?60:10,T(Q.x,Q.y,e.foe,Q.big?34:14),0;T(ae[0],ae[1],"#fff",3)}if(v.safe<0&&Math.hypot(Q.x-v.x,Q.y-v.y)<Q.r+19){if(v.lives--,v.safe=1.6,v.shake=1,v.power=Math.max(1,v.power-1),T(v.x,v.y,e.color,30),v.lives<1&&(m="over",w=v.t,v.score>d)){d=v.score;try{localStorage[l]=d}catch{}}return 0}return e.dir?Q.y<o+50:Q.x>-50}),v.B=v.B.filter(Q=>!Q.hit)},M=(N,I,H,V,Z=700)=>{s.fillStyle=V,s.font=`${Z} ${H}px Saira, sans-serif`,s.textAlign="center",s.fillText(N,a/2,I,a-60)},E=N=>{if(s.setTransform(u,0,0,u,0,0),s.fillStyle="#04060b",s.fillRect(0,0,a,o),v.shake>0&&s.translate((Math.random()-.5)*14*v.shake,(Math.random()-.5)*14*v.shake),f.complete&&f.naturalWidth){let I=Math.max(a/f.naturalWidth,o/f.naturalHeight)*1.06,H=Math.sin(performance.now()/5e3)*12;s.globalAlpha=.34,s.drawImage(f,(a-f.naturalWidth*I)/2+H,(o-f.naturalHeight*I)/2,f.naturalWidth*I,f.naturalHeight*I),s.globalAlpha=1}for(let I of S){let H=I[2]*420*e.speed*N;e.dir?(I[1]+=H,I[1]>o&&(I[1]=-30)):(I[0]-=H,I[0]<-40&&(I[0]=a)),s.fillStyle=I[2]>1.1?e.color+"88":"#ffffff40",e.dir?s.fillRect(I[0],I[1],2,34*I[2]):s.fillRect(I[0],I[1],34*I[2],2)}for(let I of v.B)s.fillStyle=e.color,e.dir?s.fillRect(I[0]-3,I[1]-13,6,26):s.fillRect(I[0]-16,I[1]-3,32,6),s.fillStyle="#fff",e.dir?s.fillRect(I[0]-1.5,I[1]-13,3,13):s.fillRect(I[0],I[1]-1.5,16,3);for(let I of v.C)s.save(),s.translate(I[0],I[1]),s.rotate(v.t*2),s.strokeStyle="#fff",s.lineWidth=3,s.strokeRect(-13,-13,26,26),s.fillStyle=e.color,s.fillRect(-7,-7,14,14),s.restore();for(let I of v.E){s.save(),s.translate(I.x,I.y),s.rotate(I.a*(I.big?.4:1)),s.beginPath();let H=I.big?6:5;for(let V=0;V<H;V++)s.lineTo(Math.cos(V/H*6.283)*I.r,Math.sin(V/H*6.283)*I.r);s.closePath(),s.fillStyle="#59646f",s.fill(),s.strokeStyle="#dfe6ea",s.lineWidth=2.5,s.stroke(),s.beginPath(),s.arc(0,0,I.r*.38,0,7),s.fillStyle=e.foe,s.fill(),s.restore()}for(let I of v.P)s.globalAlpha=Math.max(0,I[4]*1.6),s.fillStyle=I[5],s.fillRect(I[0]-2.5,I[1]-2.5,5,5);if(s.globalAlpha=1,m!=="over"&&!(v.safe>0&&Math.sin(v.t*40)>0)){s.save(),s.translate(v.x,v.y),e.dir&&s.rotate(-Math.PI/2);let I=16+Math.random()*14;s.fillStyle=e.color,s.beginPath(),s.moveTo(-26,-7),s.lineTo(-26-I,0),s.lineTo(-26,7),s.fill(),s.fillStyle="#eef2f4",s.beginPath(),s.moveTo(-28,-26),s.lineTo(-6,-26),s.lineTo(44,0),s.lineTo(-22,0),s.fill(),s.fillStyle="#8d979f",s.beginPath(),s.moveTo(-28,26),s.lineTo(-6,26),s.lineTo(44,0),s.lineTo(-22,0),s.fill(),s.fillStyle=e.color,s.beginPath(),s.moveTo(-14,-5),s.lineTo(18,-5),s.lineTo(8,5),s.lineTo(-20,5),s.fill(),s.restore()}s.setTransform(u,0,0,u,0,0),s.font="700 24px Saira, sans-serif",s.textAlign="left",s.fillStyle="#fff",s.fillText("Score "+v.score,26,42),s.textAlign="right",s.fillStyle="#c7d0d4",s.fillText("Best "+Math.max(d,v.score),a-26,42);for(let I=0;I<3;I++){s.fillStyle=I<v.lives?e.color:"#ffffff2e",s.beginPath();let H=a/2-44+I*30;s.moveTo(H+8,24),s.lineTo(H+26,24),s.lineTo(H+18,42),s.lineTo(H,42),s.fill()}m==="ready"&&(M("Ready, pilot?",238,62,"#fff",750),M(e.goal,290,26,"#dbe3e7",550),M(r?"Tap to start":"Click, tap or press Enter to start",346,26,e.color)),m==="over"&&(M("Good run",238,62,"#fff",750),M(`You scored ${v.score}. Best ${d}.`,290,26,"#dbe3e7",550),M(r?"Tap to play again":"Click, tap or press Enter to play again",346,26,e.color))},A=()=>{m==="play"||m==="over"&&performance.now()-L<700||(R(),m="play")},L=0,z=N=>{let I=Math.min(.034,(N-g)/1e3||.016);g=N,m==="play"?(x(I),m==="over"&&(L=N)):v.P=v.P.filter(H=>(H[0]+=H[2]*I,H[1]+=H[3]*I,(H[4]-=I)>0)),E(I),_=requestAnimationFrame(z)},P=N=>{let I=n.getBoundingClientRect();v.tx=(N.clientX-I.left)/I.width*a+(N.pointerType==="touch"&&!e.dir?70:0),v.ty=(N.clientY-I.top)/I.height*o-(N.pointerType==="touch"&&e.dir?70:0)};n.addEventListener("pointermove",P),n.addEventListener("pointerdown",N=>{N.preventDefault(),n.focus({preventScroll:!0}),n.setPointerCapture(N.pointerId),A(),P(N)});let F=N=>{let I=N.key.toLowerCase();I==="enter"&&document.activeElement!==h&&A(),/^(arrow|[wasd]$| $)/.test(I)&&((document.activeElement!==h||I!==" ")&&N.preventDefault(),p[I]=1),N.stopPropagation()},U=N=>{p[N.key.toLowerCase()]=0};t.addEventListener("keydown",F),t.addEventListener("keyup",U),h.addEventListener("click",()=>t.close()),t.addEventListener("click",N=>{N.target===t&&t.close()}),t.addEventListener("close",()=>{cancelAnimationFrame(_),document.documentElement.style.overflow="",t.remove()}),document.documentElement.style.overflow="hidden",t.showModal(),n.focus({preventScroll:!0}),_=requestAnimationFrame(z),/[?&]still/.test(location.search)&&(window.helynxGame={get s(){return v},get state(){return m}})}var Be=(i,e=document)=>e.querySelector(i),wc=(i,e=document)=>[...e.querySelectorAll(i)],Ut=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},Au=i=>{document.documentElement.style.overflow=i?"hidden":""},Eu=i=>(i.sample?"Sample design. ":"")+(i.about||""),za=Be("#menu"),bc=Be(".links");if(za&&bc){let i=e=>{za.setAttribute("aria-expanded",e),bc.classList.toggle("open",e)};za.addEventListener("click",()=>i(za.getAttribute("aria-expanded")!=="true")),bc.addEventListener("click",()=>i(!1)),addEventListener("keydown",e=>{e.key==="Escape"&&bc.classList.contains("open")&&(i(!1),za.focus())}),document.addEventListener("pointerdown",e=>{e.target.closest(".links,#menu")||i(!1)})}var Ft=Be("#case"),Gp=i=>{let e=Ut("div","tags");return(i||[]).forEach(t=>e.append(Ut("span","",t))),e};Ft&&(Ft.addEventListener("close",()=>Au(!1)),Be(".close",Ft).addEventListener("click",()=>Ft.close()),Ft.addEventListener("click",i=>{i.target===Ft&&Ft.close()}));var Vp=(i,e)=>{Be(".shots",Ft).classList.toggle("short",/^data:image\/svg/.test(i.images[0]||"")),Be(".shots",Ft).replaceChildren(...i.images.map((r,a)=>{let o=Ut("img");return o.src=r,o.alt=`${i.name}, picture ${a+1}`,o})),Be("h3",Ft).textContent=i.name,Be(".info p",Ft).textContent=Eu(i)+(i.more?" "+i.more:"");let t=Be(".info .tags",Ft);t&&t.remove(),Be(".info p",Ft).after(Gp(i.tags));let n=Be(".info .row",Ft);if(n.replaceChildren(),i.url){let r=Ut("a","btn","Visit the site");r.href=i.url,r.target="_blank",r.rel="noopener",n.append(r)}let s=Ut("button",i.url?"btn plain":"btn","Discuss a project like this");s.type="button",s.addEventListener("click",()=>{Ft.close(),e(`Something like your \u201C${i.name}\u201D.`)}),n.append(s),Ft.showModal(),Ft.scrollTop=0,Au(!0)},Hp=i=>{Be(".shots",Ft).classList.add("short"),Be(".shots",Ft).replaceChildren(Object.assign(Ut("img"),{src:i.image,alt:`${i.name} artwork`})),Be("h3",Ft).textContent=i.name,Be(".info p",Ft).textContent=i.more||i.about;let e=Be(".info .tags",Ft);e&&e.remove(),Be(".info p",Ft).after(Gp(i.tags));let t=Ut("button","btn","Play now");t.type="button",t.addEventListener("click",()=>{Ft.close(),ka(i)}),Be(".info .row",Ft).replaceChildren(t),Ft.showModal(),Ft.scrollTop=0,Au(!0)};var Bi="#9be800",Ec="#36d987",Yp="#3cc6f4",Fv="#0e1826",$p="#223147",Ha="#8b9bb0",on=(i,e,t,n,s,r=4,a="")=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="${r}" fill="${s}" ${a}/>`,Qt=(i,e,t,n)=>on(i,e,t,n,Fv,10,`stroke="${$p}" stroke-width="1.5"`),Cu=(i,e,t,n,s="",r="#e8eef2")=>`<text x="${i}" y="${e}" font-family="Saira,Arial,sans-serif" font-weight="600" font-size="${t}" fill="${r}" ${s}>${n}</text>`,Ru=(i,e,t,n,s)=>s.map((r,a)=>on(i+a*t/s.length,e+n*(1-r),t/s.length*.5,n*r,a%3?Ec:Bi,2)).join(""),Pr=(i,e,t,n,s,r)=>{let a=s.map((o,l)=>[i+l*t/(s.length-1),e+n*(1-o)]);return`<path d="M${a.map(o=>o.map(l=>l.toFixed(1)).join(" ")).join("L")}L${i+t} ${e+n}L${i} ${e+n}Z" fill="${r}" opacity=".2"/><path d="M${a.map(o=>o.map(l=>l.toFixed(1)).join(" ")).join("L")}" fill="none" stroke="${r}" stroke-width="3.5" stroke-linejoin="round"/>`},Tc=(i,e,t,n)=>{let s=2*Math.PI*t;return`<g fill="none" stroke-width="${t*.3}" transform="rotate(-90 ${i} ${e})"><circle cx="${i}" cy="${e}" r="${t}" stroke="${$p}"/><circle cx="${i}" cy="${e}" r="${t}" stroke="${Yp}" stroke-dasharray="${s*n/100} ${s}"/><circle cx="${i}" cy="${e}" r="${t}" stroke="${Bi}" stroke-dasharray="${s*n/160} ${s}"/></g>`+Cu(i,e+t*.16,t*.46,n+"%",'text-anchor="middle"')},Ga=(i,e,t,n,s=25)=>Array.from({length:n},(r,a)=>`<circle cx="${i+5}" cy="${e+a*s}" r="4.5" fill="${Ha}"/>`+on(i+18,e-4+a*s,t*.34,8,Ha,4)+on(i+t*.56,e-4+a*s,t*(.18+a*7%4*.07),8,a%2?Ec:"#4a5a70",4)).join(""),Va=(i,e)=>'<rect width="800" height="450" fill="#070d16"/>'+on(0,0,154,450,"#0b1422",0)+on(20,24,22,22,Bi,5)+on(52,29,74,12,"#e8eef2",6)+on(14,74,126,30,"#1c3514",7)+Array.from({length:6},(t,n)=>on(26,84+n*40,10,10,n?"#4a5a70":Bi,2)+on(50,84+n*40,48+n*13%26,10,n?"#4a5a70":"#9fb0a0",5)).join("")+on(176,24,224,24,"#0f1b2b",12)+'<circle cx="736" cy="36" r="7" fill="#3a4a62"/><circle cx="764" cy="36" r="12" fill="#cfd8de"/>'+Cu(176,82,20,i)+e,Wp=(i,e)=>Va(i,Qt(176,98,410,328)+`<g fill="none" stroke="#e8eef2" stroke-width="3.5" transform="translate(381 166)"><ellipse rx="32" ry="12"/><ellipse rx="32" ry="12" transform="rotate(60)"/><ellipse rx="32" ry="12" transform="rotate(120)"/><circle r="5" fill="${Bi}" stroke="none"/></g>`+Cu(381,232,20,"How can I help?",'text-anchor="middle"')+on(200,254,362,40,"#16233a",8)+on(218,269,226,10,Ha,5)+on(200,304,362,40,"#16233a",8)+on(218,319,168,10,Ha,5)+on(200,364,362,40,"none",20,`stroke="${Bi}" stroke-width="2"`)+on(220,379,124,10,"#5d6d84",5)+`<circle cx="540" cy="384" r="12" fill="${Bi}"/>`+Qt(606,98,174,328)+Array.from({length:7},(t,n)=>on(624,122+n*42,70+n*11%28,9,Ha,5)+on(730,117+n*42,34,19,e.includes(n)?"#5fb312":"#26364e",10)+`<circle cx="${e.includes(n)?754:740}" cy="${126.5+n*42}" r="7" fill="#fff"/>`).join("")),Ac=(i,e,t,n,s,r,a)=>`<path d="M${i} ${e-t/2}L${i+t} ${e}L${i} ${e+t/2}L${i-t} ${e}Z" fill="${s}"/><path d="M${i-t} ${e}L${i} ${e+t/2}V${e+t/2+n}L${i-t} ${e+n}Z" fill="${r}"/><path d="M${i+t} ${e}L${i} ${e+t/2}V${e+t/2+n}L${i+t} ${e+n}Z" fill="${a}"/>`,Ov=(i,e)=>Ac(i,e+22,34,9,"#36455a","#1c2838","#28364a")+`<path d="M${i-30} ${e+14}V${e-22}L${i+2} ${e-40}V${e-4}Z" fill="#58a6ff"/>`,Xp=i=>{let e=[400,278],t=[[150,150,1],[230,118],[648,92,1],[676,212],[626,322,1],[168,334]].map(([n,s,r])=>[i?800-n:n,s,r]);return`<defs><radialGradient id="g"><stop stop-color="#1c3b73"/><stop offset="1" stop-color="#1c3b73" stop-opacity="0"/></radialGradient><linearGradient id="c" x2="0" y2="1"><stop stop-color="#e2f3ff"/><stop offset="1" stop-color="#3d8bea"/></linearGradient></defs><rect width="800" height="450" fill="#0a1120"/><ellipse cx="400" cy="230" rx="330" ry="210" fill="url(#g)"/><g stroke="${Bi}" stroke-width="2.5" stroke-dasharray="8 8">`+t.map(([n,s])=>`<path d="M${e}L${n} ${s}"/>`).join("")+'</g><g stroke="#a9d6ff" stroke-width="4" stroke-dasharray="8 9"><path d="M376 158V282M400 158V282M424 158V282"/></g>'+t.map(([n,s,r])=>r?Ov(n,s):Ac(n,s-20,28,54,"#7bbcff","#1f5fbf","#3a86e8")).join("")+Ac(400,350,130,8,"#2b3a50","#172232","#1f2c40")+[[0,-44],[-50,-22],[50,-22],[-100,0],[0,0],[100,0],[-50,22],[50,22]].map(([n,s])=>Ac(400+n,336+s,24,22,"#8cc6ff","#1f5fbf","#3f8cf0")).join("")+'<path d="M316 160a40 40 0 0 1 4-80 62 62 0 0 1 116-24 48 48 0 0 1 58 48 29 29 0 0 1 2 56Z" fill="url(#c)"/>'},qp={dash:()=>Va("Dashboard",Qt(176,98,410,178)+Ru(200,122,376,136,[.86,.5,.66,.8,.52,.42,.62,.56,.82,.4,.55,.95,.5,.78])+Qt(606,98,174,178)+Tc(693,187,52,68)+Qt(176,294,410,134)+Ga(196,318,370,4,28)+Qt(606,294,174,134)+Ga(622,318,150,4,28)),crm:()=>Va("Customers",Qt(176,98,196,104)+Pr(192,122,164,66,[.3,.45,.35,.6,.5,.95],Ec)+Qt(390,98,196,104)+Pr(406,122,164,66,[.2,.5,.4,.7,.55,.85],Yp)+Qt(606,98,174,104)+Tc(693,150,32,81)+Qt(176,220,410,208)+Pr(196,246,370,162,[.35,.42,.28,.5,.36,.62,.4,.9],"#35d0b0")+Qt(606,220,174,208)+Ga(622,248,150,6,30)),models:()=>Va("Models",Qt(176,98,260,162)+Pr(196,124,220,116,[.3,.4,.25,.65,.45,.55,.85],Bi)+Qt(454,98,326,162)+Ru(476,120,296,122,[.9,.5,.42,.7,.55,.78,.86,.6,.92,.5,.88])+Qt(176,278,410,150)+Ga(196,304,370,5,25)+Qt(606,278,174,150)+Tc(693,353,46,74)),usage:()=>Va("Overview",Qt(176,98,196,124)+Pr(192,124,164,78,[.2,.35,.28,.6,.45,.8,.7],"#6f9dff")+Qt(390,98,196,124)+Pr(406,124,164,78,[.25,.4,.35,.7,.5,.75],Ec)+Qt(606,98,174,124)+Ga(622,122,150,4,26)+Qt(176,240,410,188)+Ru(198,262,376,148,[.75,.55,.9,.5,.82,.95,.4,.7,.58,1,.45,.66,.92,.6])+Qt(606,240,174,188)+Tc(693,334,54,56)),chat:()=>Wp("AI Interface",[0,3,6]),assist:()=>Wp("Assistants",[2,5]),cloud:()=>Xp(0),connect:()=>Xp(1)},Zp=i=>qp[i]?"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="1920" height="1080">${qp[i]()}</svg>`):"";var gn=window.HELYNX||{},Lr=gn.founders||[],Ls=gn.games||[],Bv=(gn.work||[]).map(i=>({...i,images:i.images&&i.images.length?i.images:i.art?[Zp(i.art)]:[]})),ki=Bv.filter(i=>i.city!==!1).slice(0,14);var kv={software:["Software","Your whole business on one screen. Our Alpha Zone Gym System runs check-in, sales, stock and staff."],websites:["Websites and online shops","Sakura Store sells Japanese goods across Sri Lanka from a website we built."],automation:["Automation","An order comes in, the invoice goes out, the payment is matched. Nobody types it twice."],networks:["Networks and security","ISO-standard networks, CCTV, fingerprint doors and attendance, set up and looked after."],cloud:["Cloud, data protection and AI","Nightly backups, clear access rules, and AI that helps you decide."],work:["Our work","The big screens on this street show our real projects. Run past them and we will tell you about each one."],games:["Games","We make games too. You are playing one now."],build:["Build your own","Choose the parts your business needs. We join them into one system."],process:["How we work","Talk, plan, build, support. You see every stage and agree the price first."],founders:["Who we are","Helynx (Pvt) Ltd, a technology company in Sri Lanka. Four founders, each looking after a part of your project."],contact:["Talk to us","One line about what you need is enough to begin."],secret:["Hidden core","You left the main road and found the secret one. Well spotted."]},Iu=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`;function Jp(i,{work:e=[],onEnter:t,onLeave:n,ask:s}){let r=i.G,a=document.body,o=new Set,l=matchMedia("(pointer: coarse)").matches,c=0,h=0,u=!1,d=null,f=!1,p=Ut("div","hud");p.innerHTML=`<div class="h-top"><b class="h-n"><span>0</span> of ${i.spots.length} cores</b><i class="h-pips"></i><time>0:00</time></div><div class="h-go"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l11 30-11-7-11 7z"/></svg><span></span></div><canvas class="h-map" width="168" height="400" aria-hidden="true"></canvas><div class="h-btns"><button type="button" class="h-snd" aria-pressed="false">Sound on</button><button type="button" class="h-end">Leave the game</button></div><div class="h-msg" role="status"><b></b><p></p></div><p class="h-help">${l?"Left thumb to run. Drag the street to look around.":"<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or arrows to run, <kbd>Shift</kbd> to sprint, <kbd>Space</kbd> to jump, drag to look around"}</p><div class="stick"><i></i></div><button type="button" class="h-jump">Jump</button><button type="button" class="h-run">Sprint</button>`,a.append(p);let _=ne=>Be(ne,p),g=_(".h-n span"),m=_(".h-pips"),v=_("time"),w=_(".h-go svg"),S=_(".h-go span"),R=_(".h-msg"),T=_(".h-map"),x=T.getContext("2d");i.spots.forEach(()=>m.append(Ut("i")));let M=Ut("dialog","win");M.innerHTML='<h2>You found every core</h2><p class="w-t"></p><p>The big screens on the way were real projects from Helynx. Tell us what you need, and yours can be the next one.</p><div class="row"><button type="button" class="btn big w-ask">Tell us what you need</button><button type="button" class="btn plain big w-again">Play again</button></div><p><a class="more" href="projects.html">See all our projects</a></p><button type="button" class="more w-out">Back to the city tour</button>',a.append(M);let E=(ne,$,xe=.18,B=.09,Ye="triangle")=>{if(f||!d)return;let Xe=d.createOscillator(),dt=d.createGain(),ue=d.currentTime+$;Xe.type=Ye,Xe.frequency.setValueAtTime(ne,ue),dt.gain.setValueAtTime(0,ue),dt.gain.linearRampToValueAtTime(B,ue+.012),dt.gain.exponentialRampToValueAtTime(8e-4,ue+xe),Xe.connect(dt).connect(d.destination),Xe.start(ue),Xe.stop(ue+xe+.02)},A=ne=>{let $=392*2**([0,2,4,7,9,12,14,16,19,21,24,26][ne%12]/12);[0,4,7,12].forEach((xe,B)=>E($*2**(xe/12),B*.065,.32))},L=document.createElement("canvas");L.width=168,L.height=400;let z=40,P=i.END-8,F=400/(z-P),U=168/96,N=ne=>84+ne*U,I=ne=>(z-ne)*F;{let ne=L.getContext("2d");ne.fillStyle="#0b1214e6",ne.beginPath(),ne.roundRect(0,0,168,400,18),ne.fill(),ne.clip(),ne.fillStyle="#26353a",ne.fillRect(N(-3.3),0,6.6*U,400);for(let $=63;$>P;$-=22)ne.fillRect(0,I($),168,4*F);ne.fillStyle="#4b5d63";for(let[$,xe,B,Ye]of i.walls)ne.fillRect(N($-B),I(xe+Ye),B*2*U,Ye*2*F)}let H=ne=>{x.clearRect(0,0,168,400),x.drawImage(L,0,0),i.spots.forEach(($,xe)=>{if(r.got.has(xe)||$.id==="secret"&&xe!==r.next)return;let B=xe===r.next?3+Math.sin(ne*6)*1.6:0;x.fillStyle="#b6ff3a",x.beginPath(),x.arc(N($.x),I($.z),5+B,0,7),x.fill()}),x.save(),x.translate(N(r.x),I(r.z)),x.rotate(-r.face),x.fillStyle="#fff",x.strokeStyle="#000",x.lineWidth=2,x.beginPath(),x.moveTo(0,-11),x.lineTo(8,9),x.lineTo(0,4),x.lineTo(-8,9),x.closePath(),x.fill(),x.stroke(),x.restore()},V=0,Z=(ne,$)=>{Be("b",R).textContent=ne,Be("p",R).textContent=$,R.classList.add("on"),clearTimeout(V),V=setTimeout(()=>R.classList.remove("on"),5200)};r.onGet=(ne,$,xe,B)=>{g.textContent=xe,m.children[xe-1].className="on",A(xe-1),fe=2.6,Z(...kv[$.id]||["Core",""]),navigator.vibrate&&l&&navigator.vibrate(30),xe===B&&setTimeout(re,1500)};let re=()=>{if(!u)return;u=!1;let ne=h,$=0;try{$=+localStorage.hxBest||0,(!$||ne<$)&&(localStorage.hxBest=ne)}catch{}Be(".w-t",M).textContent=`Your time: ${Iu(ne)}.`+($&&$<ne?` Your best: ${Iu($)}.`:$?" A new best time.":""),[0,4,7,12,16].forEach((xe,B)=>E(523*2**(xe/12),B*.11,.5)),ge(),M.showModal()},ge=()=>{o.clear(),Object.assign(r.in,{x:0,y:0,run:!1,jump:!1})},Q=()=>{if(!d)try{d=new(window.AudioContext||window.webkitAudioContext)}catch{}let ne=i.cur;t(),r.start(0,Math.min(18,Math.max(i.END,ne.lz+5)),0),h=0,u=!0,fe=4,ye.forEach($=>{$.told=!1}),g.textContent=0,[...m.children].forEach($=>{$.className=""}),a.classList.add("playing"),window.scrollTo(0,scrollY),document.documentElement.style.overflow="hidden",_(".h-help").classList.remove("gone"),setTimeout(()=>_(".h-help").classList.add("gone"),9e3),Z("Find the 12 glowing cores","Follow the arrow, or explore on your own. Each core, and each big screen you pass, shows you something we do."),document.activeElement&&document.activeElement.blur()},J=()=>{u=!1,ge(),r.stop(),a.classList.remove("playing"),document.documentElement.style.overflow="",n()};_(".h-end").addEventListener("click",J),_(".h-snd").addEventListener("click",ne=>{f=!f,ne.target.textContent=f?"Sound off":"Sound on",ne.target.setAttribute("aria-pressed",f),ne.target.blur()}),Be(".w-again",M).addEventListener("click",()=>{M.close(),Q()}),Be(".w-out",M).addEventListener("click",()=>M.close()),Be(".w-ask",M).addEventListener("click",()=>{M.close(),s()}),M.addEventListener("close",()=>{!u&&r.on&&J()});let ae={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",ShiftLeft:"run",ShiftRight:"run",Space:"jump"},Se=()=>{r.in.x=(o.has("r")?1:0)-(o.has("l")?1:0),r.in.y=(o.has("u")?1:0)-(o.has("d")?1:0),r.in.run=o.has("run")};addEventListener("keydown",ne=>{if(!r.on||M.open)return;if(ne.code==="Escape")return J();let $=ae[ne.code];if(!(!$||ne.target.tagName==="BUTTON"&&$==="jump")){if(ne.preventDefault(),ne.stopImmediatePropagation(),$==="jump"){ne.repeat||(r.in.jump=!0);return}o.add($),Se()}},!0),addEventListener("keyup",ne=>{let $=ae[ne.code];$&&r.on&&(o.delete($),Se())},!0),addEventListener("blur",()=>{r.on&&ge()});let We=Be("#track"),we=null,Ze=ne=>{!we||ne.pointerId!==we.id||(r.yaw-=(ne.clientX-we.x)*.0052,r.pitch=Math.min(.75,Math.max(.02,r.pitch+(ne.clientY-we.y)*.0035)),we.x=ne.clientX,we.y=ne.clientY,r.held=performance.now()/1e3+1.6)};p.addEventListener("pointerdown",ne=>{ne.target!==p||we||(we={id:ne.pointerId,x:ne.clientX,y:ne.clientY},p.setPointerCapture(ne.pointerId))}),p.addEventListener("pointermove",Ze);for(let ne of["pointerup","pointercancel"])p.addEventListener(ne,$=>{we&&$.pointerId===we.id&&(we=null)});let _t=_(".stick"),Qe=Be("i",_t),ot=null,at=ne=>{let $=_t.getBoundingClientRect(),xe=$.width/2,B=(ne.clientX-$.left-xe)/xe,Ye=(ne.clientY-$.top-xe)/xe,Xe=Math.hypot(B,Ye);Xe>1&&(B/=Xe,Ye/=Xe),Qe.style.translate=`${B*xe*.62}px ${Ye*xe*.62}px`,r.in.x=B,r.in.y=-Ye};_t.addEventListener("pointerdown",ne=>{ot=ne.pointerId,_t.setPointerCapture(ot),at(ne),ne.stopPropagation()}),_t.addEventListener("pointermove",ne=>{ne.pointerId===ot&&at(ne)});for(let ne of["pointerup","pointercancel"])_t.addEventListener(ne,$=>{$.pointerId===ot&&(ot=null,Qe.style.translate="",r.in.x=r.in.y=0)});_(".h-jump").addEventListener("pointerdown",ne=>{ne.preventDefault(),r.in.jump=!0});let oe=_(".h-run");oe.addEventListener("pointerdown",ne=>{ne.preventDefault(),r.in.run=!r.in.run,oe.classList.toggle("on",r.in.run)});let ye=i.stops.filter(ne=>ne.id==="work").map((ne,$)=>({x:ne.t.x,z:ne.t.z,w:e[$],told:!1})),fe=0,Ne=ne=>{if(fe-=ne,!(fe>0)){for(let $ of ye)if(!$.told&&$.w&&Math.abs($.z-r.z+7)<8&&Math.abs($.x-r.x)<13){$.told=!0,fe=2.2,Z($.w.name,$.w.about);return}}},Ce=-1,it=0;return{enter:Q,leave:J,tick:ne=>{if(!r.on)return;u&&r.got.size<i.spots.length&&(h+=ne);let $=Math.floor(h);$!==Ce&&(Ce=$,v.textContent=Iu($)),Ne(ne),w.style.rotate=`${-(r.bearing||0)*180/Math.PI}deg`;let xe=r.next<0?"All found":`${Math.round(r.nextD)} m`;S.textContent!==xe&&(S.textContent=xe),it+=ne,it>.05&&(it=0,H(performance.now()/1e3))},get on(){return r.on}}}var Ic=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Qp=i=>i*i*(3-2*i)*.6+i*.4,Ou=matchMedia("(prefers-reduced-motion: reduce)").matches,zv=Math.min(innerWidth,innerHeight)<700;Be("#yr").textContent=new Date().getFullYear();ki.length||Be("[data-id=work]").remove();Ls.length||(Be("[data-id=games]").remove(),Be('.links a[href="games.html"]').remove());var qa=Be(".status"),Ya=Be("#b-why"),Pu=Be("#b-kind"),Gv=Be("#send"),$a=(gn.whatsapp||"").replace(/\D/g,""),Vv=()=>{let i=e=>Be(e).value.trim();return i("#b-why")?["Hello Helynx,",Pu.value&&`I need: ${Pu.value}`,i("#b-why"),i("#b-name")&&`Name: ${i("#b-name")}`,i("#b-reach")&&`Reach me at: ${i("#b-reach")}`].filter(Boolean).join(`
`):(qa.textContent="Write one line about what you need, and your message is ready.",Ya.focus(),null)},Bu=(i,e,t)=>{let n=Ut("button",e?"btn plain":"btn",i);n.type="button",n.addEventListener("click",()=>{let s=Vv();s&&t(s)}),Gv.append(n)};$a&&Bu("Send on WhatsApp",0,i=>window.open(`https://wa.me/${$a}?text=${encodeURIComponent(i)}`,"_blank","noopener"));gn.email&&Bu("Send by email",!!$a,i=>{location.href=`mailto:${gn.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(i)}`,qa.textContent=`Your email app should open. If it doesn\u2019t, write to ${gn.email}.`});Bu("Copy message",!!($a||gn.email),async i=>{try{await navigator.clipboard.writeText(i),qa.textContent="Message copied."}catch{qa.textContent=i}});!gn.email&&!$a&&!gn.phone&&(qa.textContent="");Be("#brief").addEventListener("submit",i=>i.preventDefault());var Pc=(i,e,t)=>{if(!e)return;let n=Ut("div"),s=Ut("dd");if(t){let r=Ut("a","",e);r.href=t,s.append(r)}else s.textContent=e;n.append(Ut("dt","",i),s),Be("#details").append(n)};Pc("Phone",gn.phone,"tel:"+(gn.phone||"").replace(/[^+\d]/g,""));Pc("Email",gn.email,"mailto:"+gn.email);Pc("Address",gn.address);(gn.social||[]).forEach(i=>Pc(i.label,i.url.replace(/^https?:\/\/(www\.)?/,""),i.url));var Vt=null,Lu=Be("#loader"),Hv=Be("#loader i"),em=()=>{Vt=null,Lu.remove(),document.body.classList.add("flat","night")},Wa=(i,e)=>{try{if(e==null)return sessionStorage[i];sessionStorage[i]=e}catch{}};Be("#stage").addEventListener("webglcontextlost",i=>{if(i.preventDefault(),!Vt)return;let e=+Wa("hxLost")||0;Wa("hxLost",e+1),Wa("hxTier",0),e<2?location.reload():em()});var Wv=async()=>{try{let i=await kp(Be("#stage"),{work:ki,people:Lr,games:Ls,reduced:Ou,small:zv,progress:e=>{Hv.style.transform=`scaleX(${e})`}});if(i.ms>34&&i.tier>0&&!/quality=/.test(location.search)){let e=i.ms>80?0:i.tier-1;if(Wa("hxTier",e),+Wa("hxTier")===e)return location.reload(),new Promise(()=>{})}Vt=i}catch(i){console.warn(i),em()}},Qb=Be("#case"),Du=0,tm=()=>!!Be("dialog[open]"),Xv=i=>{Ya.value||(Ya.value=i),Lc("contact")},nm=i=>{Dn(),Vp(ki[i],Xv)};ki.length&&Be("#w-open").addEventListener("click",()=>nm(Du));if(Ls.length){let i=Be("#g-list");Ls.forEach(e=>{let t=Ut("button","",e.name);t.type="button",t.addEventListener("click",()=>{Dn(),Hp(e)}),i.append(t)}),Be("#g-play").addEventListener("click",()=>{Dn(),ka(Ls[0])})}{let i=new URLSearchParams(location.search).get("like");i==="game"?Pu.value="Game development":i&&(Ya.value=`Something like your \u201C${i.slice(0,80)}\u201D.`)}var zi=[],qv=Be("#parts"),im=()=>{Vt&&Vt.lot.set(zi),Be("#p-count").textContent=zi.length?`${zi.length} ${zi.length===1?"floor":"floors"} high`:""};Sc.forEach(([i])=>{let e=Ut("button","",i);e.type="button",e.setAttribute("aria-pressed","false"),e.addEventListener("click",()=>{let t=zi.indexOf(i);t<0?zi.push(i):zi.splice(t,1),e.setAttribute("aria-pressed",t<0),im(),Dn()}),qv.append(e)});Be("#plan").addEventListener("click",()=>{if(!zi.length){Be("#p-count").textContent="Tap at least one part first.";return}Ya.value=`I need: ${zi.join(", ")}.`+(Be("#size").value?` People who will use it: ${Be("#size").value}.`:""),Lc("contact")});var sm=Be("#f-list"),Nu=i=>{Vt&&(Vt.crew.active=i),[...sm.children].forEach((e,t)=>{e.classList.toggle("cur",t===i),e.firstChild.setAttribute("aria-expanded",t===i)})},ku=!0;Lr.forEach((i,e)=>{let t=Ut("li"),n=Ut("button"),s=Ut("span");if(n.type="button",i.photo){let a=Ut("img");a.src=i.photo,a.alt="",n.append(a)}s.append(Ut("b","",i.name||i.role)),i.name&&s.append(Ut("i","",i.role)),s.append(Ut("em","",i.about)),n.append(s),t.append(n),sm.append(t);let r=()=>{ku=!1,Nu(e)};n.addEventListener("click",r),n.addEventListener("focus",r),n.addEventListener("pointerenter",a=>a.pointerType==="mouse"&&r())});var Cc={top:"Start",software:"Software",websites:"Websites",automation:"Automation",networks:"Networks and security",cloud:"Cloud and AI",games:"Games",work:"Our work",build:"Build your own",process:"How it works",founders:"Who we are",contact:"Talk to us"},tn=[],en=[],Uu=[],Kp=()=>{let i=innerHeight,e=0;tn=en.map((t,n)=>{let s=n&&en[n-1].id===t.id,r=n?s?t.id==="process"?.65:1:t.id==="contact"?1.7:1.5:0,a=t.id==="contact"?0:t.id==="process"?.3:s||t.id==="work"?.45:t.id==="top"?.12:.65,o=e+r*i,l=o+a*i;return e=l,[o,l]}),Be("#track").style.height=e+"px"},li=i=>{for(let e=0;e<tn.length;e++)if(i<=tn[e][1]){if(i>=tn[e][0])return e;let t=tn[e-1][1];return e-1+Qp(Ic((i-t)/(tn[e][0]-t)))}return tn.length-1},Xa=i=>i===0?0:i===tn.length-1?tn[i][0]:(tn[i][0]+tn[i][1])/2,Yv=i=>{let e=Math.floor(i),t=i-e;if(t<1e-4)return Xa(e);let n=0,s=1;for(let r=0;r<18;r++){let a=(n+s)/2;Qp(a)<t?n=a:s=a}return tn[e][1]+n*(tn[e+1][0]-tn[e][1])},Dr=0,$v=(i,e)=>{cancelAnimationFrame(Dr);let t=li(scrollY),n=Xa(i),s=performance.now();if(Ou||Math.abs(t-i)<.002){scrollTo(0,n);return}let r=a=>{let o=Ic((a-s)/e),l=o*o*o*(o*(o*6-15)+10),c=Math.abs(i-t)>1.2?(l+o*o*(3-2*o))/2:o*o*(3-2*o);scrollTo(0,o<1?Yv(t+(i-t)*c):n),o<1&&(Dr=requestAnimationFrame(r))};Dr=requestAnimationFrame(r)},rm=()=>Math.round(li(scrollY)),Ja=(i,e)=>{i=Ic(i,0,en.length-1),$v(i,e||Ic(1300+Math.abs(i-li(scrollY))*850,1700,7e3))},Lc=i=>{if(!Vt){(Be("#"+i)||Be(`[data-id="${i}"]`)||document.body).scrollIntoView();return}let e=en.findIndex(t=>t.id===i);e>=0&&Ja(e)};document.addEventListener("click",i=>{let e=i.target.closest('a[href^="#"]');e&&(i.preventDefault(),Dn(),Lc(e.getAttribute("href").slice(1)))});var Nr=0,Za=Be("#tour"),Dn=()=>{Nr&&(clearTimeout(Nr),Nr=0,Za.setAttribute("aria-pressed","false"),Za.setAttribute("aria-label","Play the tour"))},am=()=>{let i=Math.floor(li(scrollY)+.02)+1;if(i>=en.length)return Dn();Ja(i,3e3),Nr=setTimeout(i===en.length-1?Dn:am,3e3+(en[i].id==="process"?1700:3300))},om=()=>{rm()>=en.length-1&&scrollTo(0,0),Za.setAttribute("aria-pressed","true"),Za.setAttribute("aria-label","Pause the tour"),Nr=1,am()};Za.addEventListener("click",()=>{Nr?(Dn(),cancelAnimationFrame(Dr)):om()});Be("#start").addEventListener("click",()=>{Vt&&om()});for(let i of["wheel","touchmove"])addEventListener(i,()=>{Dn(),cancelAnimationFrame(Dr)},{passive:!0});Be("#prev").addEventListener("click",()=>{Dn(),Ja(Math.ceil(li(scrollY)-.02)-1)});Be("#next").addEventListener("click",()=>{Dn(),Ja(Math.floor(li(scrollY)+.02)+1)});addEventListener("keydown",i=>{/INPUT|TEXTAREA|SELECT/.test(i.target.tagName)||tm()||!Vt||oi&&oi.on||(i.key==="ArrowRight"&&Be("#next").click(),i.key==="ArrowLeft"&&Be("#prev").click(),/Page|Home|End|Arrow(Up|Down)|^ $/.test(i.key)&&Dn())});Be("#light").addEventListener("click",()=>{if(!Vt)return;let i=Vt.S;i.mode=i.mode?null:i.day>.55?"day":"night"});var lm=wc(".hero,.card"),cm=Be("#route"),Zv=Be("#here"),Jv=Be(".dock"),Fu="",Rc="",Kv=i=>{let e=Math.round(i),t=en[e],n=Math.abs(i-e)<(t.id==="process"||t.id==="work"?.6:.2)||(en[e-1]||{}).id===t.id&&i<e?t.id:"";if(n!==Fu&&(Fu=n,lm.forEach(s=>s.classList.toggle("on",s.dataset.id===n)),n==="founders"&&(ku=!0)),t.id!==Rc){Rc=t.id,Zv.textContent=Cc[Rc];let s=Uu.indexOf(Rc);[...cm.children].forEach((r,a)=>{r.classList.toggle("cur",a===s),r.classList.toggle("past",a<s),a===s?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current")})}if(t.id==="work"){Be("[data-id=work]").classList.toggle("right",t.side<0);let s=e-en.findIndex(r=>r.id==="work");(s!==Du||!Be("#w-name").textContent)&&(Du=s,Be("#w-name").textContent=ki[s].name,Be("#w-about").textContent=Eu(ki[s]),Be("#w-count").textContent=`${s+1} of ${ki.length}`)}if(t.id==="process"){let s=e-en.findIndex(r=>r.id==="process");wc("#steps li").forEach((r,a)=>r.classList.toggle("cur",a===s))}document.body.classList.toggle("night",Vt.S.day>.6),Jv.classList.toggle("away",scrollY>tn[tn.length-1][0]+(innerWidth<761?-4:innerHeight*.12))},oi=null,jp=async()=>{if(await Wv(),!Vt)return;en=Vt.stops,Uu=[...new Set(en.map(_=>_.id))],Uu.forEach(_=>{let g=Ut("a");g.href="#"+_,g.append(Ut("span","",Cc[_])),g.title=Cc[_],cm.append(g)}),lm.forEach(_=>{let g=en.find(m=>m.id===_.dataset.id);g&&g.side<0&&_.classList.add("right")});let i=Be("#veil"),e=_=>{i.classList.add("on"),setTimeout(()=>{_(),setTimeout(()=>i.classList.remove("on"),120)},260)};oi=Jp(Vt,{work:ki,onEnter:()=>{Dn(),cancelAnimationFrame(Dr)},onLeave:()=>{},ask:()=>{e(()=>{oi.leave(),scrollTo(0,Xa(en.length-1))})}});let t=()=>e(oi.enter);wc(".go-play").forEach(_=>_.addEventListener("click",t)),window.helynxCity={game:oi,goTo:Lc,info:Vt.info,world:Vt,toU:()=>li(scrollY)},Kp(),Lr.length&&Nu(0),im();let n=innerWidth;addEventListener("resize",()=>{if(Math.abs(innerWidth-n)>1||innerWidth>760){let _=rm();n=innerWidth,Kp(),_&&scrollY<tn[tn.length-1][0]&&scrollTo(0,Xa(_))}Vt.resize()});let s=Vt.S;addEventListener("pointermove",_=>{s.mx=_.clientX/innerWidth*2-1,s.my=_.clientY/innerHeight*2-1,_.pointerType==="mouse"&&(r=_)},{passive:!0});let r=null,a=null,o=li(scrollY),l=performance.now(),c=0,h=0,u=0,d=_=>_===document.documentElement||_===document.body||_.id==="track"||_.tagName==="MAIN";addEventListener("pointerdown",_=>{a=[_.clientX,_.clientY]}),addEventListener("click",_=>{if(!d(_.target)||!a||Math.hypot(_.clientX-a[0],_.clientY-a[1])>8)return;let g=Vt.pick(_.clientX,_.clientY);if(!(g<0)){if(Dn(),en[g].id==="games"&&Math.abs(li(scrollY)-g)<.3)return ka(Ls[0]);en[g].id==="work"&&Math.abs(li(scrollY)-g)<.3?nm(g-en.findIndex(m=>m.id==="work")):Ja(g)}});let f=_=>{let g=Math.min(.1,(_-l)/1e3)||.016;l=_;let m=li(scrollY),v=o;if(Ou)o=m;else{let R=o-m,T=u+8.5*R,x=Math.exp(-8.5*g);o=m+(R+T*g)*x,u=(u-8.5*T*g)*x,Math.abs(m-o)<3e-4&&Math.abs(u)<.002&&(o=m,u=0)}if(s.u=o,s.vu=(o-v)/g,oi&&oi.tick(g),!oi||!oi.on?Kv(o):document.body.classList.toggle("night",s.day>.6),Fu==="founders"&&ku&&Lr.length&&(c+=g)>2.6&&(c=0,Nu((Vt.crew.active+1)%Lr.length)),r&&Math.abs(s.vu)<.05&&(document.body.style.cursor=d(r.target)&&Vt.pick(r.clientX,r.clientY)>=0?"pointer":"",r=null),!Vt)return;(!(tm()||scrollY>tn[tn.length-1][0]+innerHeight*.4)||(h=(h+1)%4)===0)&&Vt.frame(_),requestAnimationFrame(f)};requestAnimationFrame(f),Lu.classList.add("gone"),setTimeout(()=>Lu.remove(),900);let p=location.hash.slice(1);p==="play"?oi.enter():p&&Cc[p]&&scrollTo(0,Xa(en.findIndex(_=>_.id===p)))};Promise.race([document.fonts?document.fonts.load("700 40px Saira"):0,new Promise(i=>setTimeout(i,1500))]).then(jp,jp);})();
