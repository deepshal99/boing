var jm=0,Nf=1,Jm=2;var Df=0,rl=1,Km=2,Go=3,Ci=0,hn=1,At=2,Ys=0,Wo=1,ol=2,Ff=3,Uf=4,$s=5;var Vr=100,Qm=101,e0=102,t0=103,n0=104,i0=200,Ms=201,s0=202,r0=203,Of=204,dr=205,o0=206,a0=207,l0=208,c0=209,u0=210,h0=211,f0=212,d0=213,p0=214,Ic=0,Lc=1,Nc=2,yo=3,Dc=4,Fc=5,Uc=6,Oc=7,zf=0,m0=1,g0=2,Pi=0,Bf=1,kf=2,Hf=3,Vf=4,Gf=5,Wf=6,qf=7,vf="attached",x0="detached",Xf=300,Zs=301,pr=302,al=303,ll=304,hi=1e3,ii=1001,_o=1002,Ot=1003,qo=1004;var cl=1005;var cn=1006,au=1007;var Ii=1008;var Hn=1009,Yf=1010,$f=1011,Xo=1012,lu=1013,es=1014,In=1015,mi=1016,cu=1017,uu=1018,Gr=1020,Zf=35902,jf=35899,Jf=1021,Kf=1022,Li=1023,ps=1026,bs=1027,hu=1028,fu=1029,Ss=1030,du=1031;var pu=1033,ul=33776,hl=33777,fl=33778,dl=33779,mu=35840,gu=35841,xu=35842,vu=35843,yu=36196,_u=37492,Mu=37496,bu=37488,Su=37489,pl=37490,wu=37491,Eu=37808,Tu=37809,Au=37810,Ru=37811,Cu=37812,Pu=37813,Iu=37814,Lu=37815,Nu=37816,Du=37817,Fu=37818,Uu=37819,Ou=37820,zu=37821,Bu=36492,ku=36494,Hu=36495,Vu=36283,Gu=36284,ml=36285,Wu=36286;var Nr=2300,Dr=2301,Cc=2302,yf=2303,_f=2400,Mf=2401,bf=2402,v0=2500;var Qf=0,gl=1,Yo=2,y0=3200;var qu=0,_0=1,yn="",sn="srgb",$n="srgb-linear",La="linear",Ft="srgb";var Pc=7680;var M0=519,b0=512,S0=513,w0=514,ed=515,E0=516,T0=517,td=518,nd=519,id=35044;var xl="300 es",wi=2e3,Mo=2001;function iv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var sv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sv.Float16Array=Float16Array);function rv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function A0(){let i=bo("canvas");return i.style.display="block",i}var tm={},So=null;function Na(...i){let e="THREE."+i.shift();So?So("log",e,...i):console.log(e,...i)}function R0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=R0(i);let e="THREE."+i.shift();if(So)So("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=R0(i);let e="THREE."+i.shift();if(So)So("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ei(...i){let e=i.join(" ");e in tm||(tm[e]=!0,it(...i))}function C0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var P0={[Ic]:Ic,[Nc]:Uc,[Dc]:Dc,[yo]:Fc,[Lc]:Lc,[Uc]:Nc,[Oc]:Oc,[Fc]:yo},ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nm=1234567,Ra=Math.PI/180,Fr=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function sd(i,e){return(i%e+e)%e}function ov(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function av(i,e,t){return i!==e?(t-i)/(e-i):0}function Ca(i,e,t){return(1-t)*i+t*e}function lv(i,e,t,n){return Ca(i,e,1-Math.exp(-t*n))}function cv(i,e=1){return e-Math.abs(sd(i,e*2)-e)}function uv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dv(i,e){return i+Math.random()*(e-i)}function pv(i){return i*(.5-Math.random())}function mv(i){i!==void 0&&(nm=i);let e=nm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gv(i){return i*Ra}function xv(i){return i*Fr}function vv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function vl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _v(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(l*u,a*h,a*d,l*c);break;case"YZY":i.set(a*d,l*u,a*h,l*c);break;case"ZXZ":i.set(a*h,a*d,l*u,l*c);break;case"XZX":i.set(l*u,a*x,a*f,l*c);break;case"YXY":i.set(a*f,l*u,a*x,l*c);break;case"ZYZ":i.set(a*x,a*f,l*u,l*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function od(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _n={DEG2RAD:Ra,RAD2DEG:Fr,generateUUID:ts,clamp:yt,euclideanModulo:sd,mapLinear:ov,inverseLerp:av,lerp:Ca,damp:lv,pingpong:cv,smoothstep:uv,smootherstep:hv,randInt:fv,randFloat:dv,randFloatSpread:pv,seededRandom:mv,degToRad:gv,radToDeg:xv,isPowerOfTwo:vv,ceilPowerOfTwo:yv,floorPowerOfTwo:vl,setQuaternionFromProperEuler:_v,normalize:od,denormalize:rd},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],_=r[o+3];if(h!==_||a!==d||c!==f||u!==x){let m=a*d+c*f+u*x+h*_;m<0&&(d=-d,f=-f,x=-x,_=-_,m=-m);let g=1-l;if(m<.9995){let w=Math.acos(m),T=Math.sin(w);g=Math.sin(g*w)/T,l=Math.sin(l*w)/T,a=a*g+d*l,c=c*g+f*l,u=u*g+x*l,h=h*g+_*l}else{a=a*g+d*l,c=c*g+f*l,u=u*g+x*l,h=h*g+_*l;let w=1/Math.sqrt(a*a+c*c+u*u+h*h);a*=w,c*=w,u*=w,h*=w}}e[t]=a,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=l*x+u*h+a*f-c*d,e[t+1]=a*x+u*d+c*h-l*f,e[t+2]=c*x+u*f+l*d-a*h,e[t+3]=u*x-l*h-a*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),d=a(n/2),f=a(s/2),x=a(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],u=t[6],h=t[10],d=n+l+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>l&&n>h){let f=2*Math.sqrt(1+n-l-h);this._w=(u-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(l>h){let f=2*Math.sqrt(1+l-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+h-n-l);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+s*c-r*a,this._y=s*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-s*l,this._w=o*u-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);a=Math.sin(a*c)/u,t=Math.sin(t*c)/u,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(im.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(im.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),u=2*(l*t-r*s),h=2*(r*n-o*t);return this.x=t+a*c+o*h-l*u,this.y=n+a*u+l*c-r*h,this.z=s+a*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vh.copy(this).projectOnVector(e),this.sub(Vh)}reflect(e){return this.sub(Vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vh=new q,im=new Yt,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],x=n[8],_=s[0],m=s[3],g=s[6],w=s[1],T=s[4],E=s[7],R=s[2],b=s[5],p=s[8];return r[0]=o*_+l*w+a*R,r[3]=o*m+l*T+a*b,r[6]=o*g+l*E+a*p,r[1]=c*_+u*w+h*R,r[4]=c*m+u*T+h*b,r[7]=c*g+u*E+h*p,r[2]=d*_+f*w+x*R,r[5]=d*m+f*T+x*b,r[8]=d*g+f*E+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*r*u+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],h=u*o-l*c,d=l*a-u*r,f=c*r-o*a,x=t*h+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(l*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*a)*_,e[5]=(s*r-l*t)*_,e[6]=f*_,e[7]=(n*a-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new ut,sm=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mv(){let i={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$n]:{primaries:e,whitePoint:n,transfer:La,toXYZ:sm,fromXYZ:rm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:sm,fromXYZ:rm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var wt=Mv();function ks(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var io,zc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{io===void 0&&(io=bo("canvas")),io.width=e.width,io.height=e.height;let s=io.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=io}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ks(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ks(t[n]/255)*255):t[n]=ks(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bv=0,wo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Wh(s[o].image)):r.push(Wh(s[o]))}else r=Wh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Sv=0,qh=new q,xn=class i extends ms{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=cn,o=Ii,l=Li,a=Hn,c=i.DEFAULT_ANISOTROPY,u=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=ts(),this.name="",this.source=new wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qh).x}get height(){return this.source.getSize(qh).y}get depth(){return this.source.getSize(qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Xf;xn.DEFAULT_ANISOTROPY=1;var at=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],u=a[4],h=a[8],d=a[1],f=a[5],x=a[9],_=a[2],m=a[6],g=a[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(f+1)/2,R=(g+1)/2,b=(u+d)/4,p=(h+_)/4,v=(x+m)/4;return T>E&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=p/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=v/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(h-_)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Bc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Da=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,l,a,c,u,h,d,f,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,u,h,d,f,x,_,m)}set(e,t,n,s,r,o,l,a,c,u,h,d,f,x,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=x,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/so.setFromMatrixColumn(e,0).length(),r=1/so.setFromMatrixColumn(e,1).length(),o=1/so.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,x=l*u,_=l*h;t[0]=a*u,t[4]=-a*h,t[8]=c,t[1]=f+x*c,t[5]=d-_*c,t[9]=-l*a,t[2]=_-d*c,t[6]=x+f*c,t[10]=o*a}else if(e.order==="YXZ"){let d=a*u,f=a*h,x=c*u,_=c*h;t[0]=d+_*l,t[4]=x*l-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-l,t[2]=f*l-x,t[6]=_+d*l,t[10]=o*a}else if(e.order==="ZXY"){let d=a*u,f=a*h,x=c*u,_=c*h;t[0]=d-_*l,t[4]=-o*h,t[8]=x+f*l,t[1]=f+x*l,t[5]=o*u,t[9]=_-d*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let d=o*u,f=o*h,x=l*u,_=l*h;t[0]=a*u,t[4]=x*c-f,t[8]=d*c+_,t[1]=a*h,t[5]=_*c+d,t[9]=f*c-x,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,f=o*c,x=l*a,_=l*c;t[0]=a*u,t[4]=_-d*h,t[8]=x*h+f,t[1]=h,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=f*h+x,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*a,f=o*c,x=l*a,_=l*c;t[0]=a*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-x,t[2]=x*h-f,t[6]=l*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wv,e,Ev)}lookAt(e,t,n){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),ir.crossVectors(n,ci),ir.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),ir.crossVectors(n,ci)),ir.normalize(),Jl.crossVectors(ci,ir),s[0]=ir.x,s[4]=Jl.x,s[8]=ci.x,s[1]=ir.y,s[5]=Jl.y,s[9]=ci.y,s[2]=ir.z,s[6]=Jl.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],x=n[2],_=n[6],m=n[10],g=n[14],w=n[3],T=n[7],E=n[11],R=n[15],b=s[0],p=s[4],v=s[8],M=s[12],y=s[1],S=s[5],C=s[9],A=s[13],L=s[2],N=s[6],V=s[10],B=s[14],U=s[3],I=s[7],k=s[11],O=s[15];return r[0]=o*b+l*y+a*L+c*U,r[4]=o*p+l*S+a*N+c*I,r[8]=o*v+l*C+a*V+c*k,r[12]=o*M+l*A+a*B+c*O,r[1]=u*b+h*y+d*L+f*U,r[5]=u*p+h*S+d*N+f*I,r[9]=u*v+h*C+d*V+f*k,r[13]=u*M+h*A+d*B+f*O,r[2]=x*b+_*y+m*L+g*U,r[6]=x*p+_*S+m*N+g*I,r[10]=x*v+_*C+m*V+g*k,r[14]=x*M+_*A+m*B+g*O,r[3]=w*b+T*y+E*L+R*U,r[7]=w*p+T*S+E*N+R*I,r[11]=w*v+T*C+E*V+R*k,r[15]=w*M+T*A+E*B+R*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],x=e[3],_=e[7],m=e[11],g=e[15],w=a*f-c*d,T=l*f-c*h,E=l*d-a*h,R=o*f-c*u,b=o*d-a*u,p=o*h-l*u;return t*(_*w-m*T+g*E)-n*(x*w-m*R+g*b)+s*(x*T-_*R+g*p)-r*(x*E-_*b+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],u=e[10];return t*(o*u-l*c)-n*(r*u-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],x=e[12],_=e[13],m=e[14],g=e[15],w=t*l-n*o,T=t*a-s*o,E=t*c-r*o,R=n*a-s*l,b=n*c-r*l,p=s*c-r*a,v=u*_-h*x,M=u*m-d*x,y=u*g-f*x,S=h*m-d*_,C=h*g-f*_,A=d*g-f*m,L=w*A-T*C+E*S+R*y-b*M+p*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return e[0]=(l*A-a*C+c*S)*N,e[1]=(s*C-n*A-r*S)*N,e[2]=(_*p-m*b+g*R)*N,e[3]=(d*b-h*p-f*R)*N,e[4]=(a*y-o*A-c*M)*N,e[5]=(t*A-s*y+r*M)*N,e[6]=(m*E-x*p-g*T)*N,e[7]=(u*p-d*E+f*T)*N,e[8]=(o*C-l*y+c*v)*N,e[9]=(n*y-t*C-r*v)*N,e[10]=(x*b-_*E+g*w)*N,e[11]=(h*E-u*b-f*w)*N,e[12]=(l*M-o*S-a*v)*N,e[13]=(t*S-n*M+s*v)*N,e[14]=(_*T-x*R-m*w)*N,e[15]=(u*R-h*T+d*w)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,u*l+n,u*a-s*o,0,c*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,u=o+o,h=l+l,d=r*c,f=r*u,x=r*h,_=o*u,m=o*h,g=l*h,w=a*c,T=a*u,E=a*h,R=n.x,b=n.y,p=n.z;return s[0]=(1-(_+g))*R,s[1]=(f+E)*R,s[2]=(x-T)*R,s[3]=0,s[4]=(f-E)*b,s[5]=(1-(d+g))*b,s[6]=(m+w)*b,s[7]=0,s[8]=(x+T)*p,s[9]=(m-w)*p,s[10]=(1-(d+_))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=so.set(s[0],s[1],s[2]).length(),l=so.set(s[4],s[5],s[6]).length(),a=so.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yi.copy(this);let c=1/o,u=1/l,h=1/a;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=u,Yi.elements[5]*=u,Yi.elements[6]*=u,Yi.elements[8]*=h,Yi.elements[9]*=h,Yi.elements[10]*=h,t.setFromRotationMatrix(Yi),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=wi,a=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),x,_;if(a)x=r/(o-r),_=o*r/(o-r);else if(l===wi)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Mo)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=wi,a=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),x,_;if(a)x=1/(o-r),_=o/(o-r);else if(l===wi)x=-2/(o-r),_=-(o+r)/(o-r);else if(l===Mo)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},so=new q,Yi=new qe,wv=new q(0,0,0),Ev=new q(1,1,1),ir=new q,Jl=new q,ci=new q,om=new qe,am=new Yt,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return om.makeRotationFromQuaternion(e),this.setFromRotationMatrix(om,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return am.setFromEuler(this),this.setFromQuaternion(am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tv=0,lm=new q,ro=new Yt,Ds=new qe,Kl=new q,xa=new q,Av=new q,Rv=new Yt,cm=new q(1,0,0),um=new q(0,1,0),hm=new q(0,0,1),fm={type:"added"},Cv={type:"removed"},oo={type:"childadded",child:null},Xh={type:"childremoved",child:null},Yh=!0,$h=!0,un=class i extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new zn,n=new Yt,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new ut}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Yh,this.matrixWorldAutoUpdate=$h,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.multiply(ro),this}rotateOnWorldAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.premultiply(ro),this}rotateX(e){return this.rotateOnAxis(cm,e)}rotateY(e){return this.rotateOnAxis(um,e)}rotateZ(e){return this.rotateOnAxis(hm,e)}translateOnAxis(e,t){return lm.copy(e).applyQuaternion(this.quaternion),this.position.add(lm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cm,e)}translateY(e){return this.translateOnAxis(um,e)}translateZ(e){return this.translateOnAxis(hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kl.copy(e):Kl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ds.lookAt(xa,Kl,this.up):Ds.lookAt(Kl,xa,this.up),this.quaternion.setFromRotationMatrix(Ds),s&&(Ds.extractRotation(s.matrixWorld),ro.setFromRotationMatrix(Ds),this.quaternion.premultiply(ro.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fm),oo.child=e,this.dispatchEvent(oo),oo.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cv),Xh.child=e,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fm),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,Av),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Rv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){let h=a[c];r(e.shapes,h)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){let a=[];for(let c in l){let u=l[c];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h=e}};un.DEFAULT_UP=new q(0,1,0);var Lt=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pv={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Zh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=sd(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zh(o,r,e+1/3),this.g=Zh(o,r,e),this.b=Zh(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=I0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return wt.workingToColorSpace(On.copy(this),e),Math.round(yt(On.r*255,0,255))*65536+Math.round(yt(On.g*255,0,255))*256+Math.round(yt(On.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(On.copy(this),t);let n=On.r,s=On.g,r=On.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,u=(l+o)/2;if(l===o)a=0,c=0;else{let h=o-l;switch(c=u<=.5?h/(o+l):h/(2-o-l),o){case n:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-n)/h+2;break;case r:a=(n-s)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=sn){wt.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,s=On.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Rr),$i.s===0&&($i.h=Rr.h),Rr.s===0&&(Rr.h=$i.h);let n=Ca($i.h,Rr.h,t),s=Ca($i.s,Rr.s,t),r=Ca($i.l,Rr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Ie;Ie.NAMES=I0;var lr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zi=new q,Fs=new q,jh=new q,Us=new q,ao=new q,lo=new q,dm=new q,Jh=new q,Kh=new q,Qh=new q,ef=new at,tf=new at,nf=new at,Ua=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zi.subVectors(e,t),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zi.subVectors(s,t),Fs.subVectors(n,t),jh.subVectors(e,t);let o=Zi.dot(Zi),l=Zi.dot(Fs),a=Zi.dot(jh),c=Fs.dot(Fs),u=Fs.dot(jh),h=o*c-l*l;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*a-l*u)*d,x=(o*u-l*a)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Us)===null?!1:Us.x>=0&&Us.y>=0&&Us.x+Us.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,Us)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Us.x),a.addScaledVector(o,Us.y),a.addScaledVector(l,Us.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return ef.setScalar(0),tf.setScalar(0),nf.setScalar(0),ef.fromBufferAttribute(e,t),tf.fromBufferAttribute(e,n),nf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ef,r.x),o.addScaledVector(tf,r.y),o.addScaledVector(nf,r.z),o}static isFrontFacing(e,t,n,s){return Zi.subVectors(n,t),Fs.subVectors(e,t),Zi.cross(Fs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Fs.subVectors(this.a,this.b),Zi.cross(Fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;ao.subVectors(s,n),lo.subVectors(r,n),Jh.subVectors(e,n);let a=ao.dot(Jh),c=lo.dot(Jh);if(a<=0&&c<=0)return t.copy(n);Kh.subVectors(e,s);let u=ao.dot(Kh),h=lo.dot(Kh);if(u>=0&&h<=u)return t.copy(s);let d=a*h-u*c;if(d<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(ao,o);Qh.subVectors(e,r);let f=ao.dot(Qh),x=lo.dot(Qh);if(x>=0&&f<=x)return t.copy(r);let _=f*c-a*x;if(_<=0&&c>=0&&x<=0)return l=c/(c-x),t.copy(n).addScaledVector(lo,l);let m=u*x-f*h;if(m<=0&&h-u>=0&&f-x>=0)return dm.subVectors(r,s),l=(h-u)/(h-u+(f-x)),t.copy(s).addScaledVector(dm,l);let g=1/(m+_+d);return o=_*g,l=d*g,t.copy(n).addScaledVector(ao,o).addScaledVector(lo,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ql.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ql.copy(n.boundingBox)),Ql.applyMatrix4(e.matrixWorld),this.union(Ql)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),ec.subVectors(this.max,va),co.subVectors(e.a,va),uo.subVectors(e.b,va),ho.subVectors(e.c,va),!sf(Iv,co,uo,ho,ec)))return!1;sr.subVectors(uo,co),rr.subVectors(ho,uo),Cr.subVectors(co,ho);let t=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Cr.z,Cr.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Cr.z,0,-Cr.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Cr.y,Cr.x,0];return sf(t,co,uo,ho,ec)?(tc.crossVectors(sr,rr),t=[tc.x,tc.y,tc.z],sf(t,co,uo,ho,ec)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Os=[new q,new q,new q,new q,new q,new q,new q,new q],ji=new q,Ql=new Pn,co=new q,uo=new q,ho=new q,sr=new q,rr=new q,Cr=new q,va=new q,ec=new q,tc=new q,Pr=new q,Iv=[1,0,0,0,1,0,0,0,1];function sf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pr.fromArray(i,r);let l=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),a=e.dot(Pr),c=t.dot(Pr),u=n.dot(Pr);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}var dn=new q,nc=new ye,Lv=0,Ut=class extends ms{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?Xu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):od(e,this.array)}};var To=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ao=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nv=new Pn,ya=new q,rf=new q,Bn=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ya,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(rf)),this.expandByPoint(ya.copy(e.center).sub(rf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dv=0,Si=new qe,of=new un,fo=new q,ui=new Pn,_a=new Pn,us=new q,ic=new q,sc=new q,dt=class i extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iv(e)?Ao:To)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return of.lookAt(e),of.updateMatrix(),this.applyMatrix4(of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ic.addVectors(this.boundingBox.min,ui.min),sc.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(ic),this.boundingBox.expandByPoint(sc)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];_a.setFromBufferAttribute(l),this.morphTargetsRelative?(ic.addVectors(ui.min,_a.min),sc.addVectors(ui.max,_a.max),ui.expandByPoint(ic),ui.expandByPoint(sc)):(ui.expandByPoint(_a.min),ui.expandByPoint(_a.max))}ui.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)us.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(us));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)us.fromBufferAttribute(l,c),a&&(fo.fromBufferAttribute(e,c),us.add(fo)),s=Math.max(s,n.distanceToSquared(us))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let M=0;M<n.count;M++)l[M]=new q,a[M]=new q;let u=new q,h=new q,d=new q,f=new ye,x=new ye,_=new ye,m=new q,g=new q;function w(M,y,S){c[M]=c[y]=c[S]=1,u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,S),f.fromBufferAttribute(r,M),x.fromBufferAttribute(r,y),_.fromBufferAttribute(r,S),h.sub(u),d.sub(u),x.sub(f),_.sub(f);let C=1/(x.x*_.y-_.x*x.y);isFinite(C)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-x.y).multiplyScalar(C),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-_.x).multiplyScalar(C),l[M].add(m),l[y].add(m),l[S].add(m),a[M].add(g),a[y].add(g),a[S].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let M=0,y=T.length;M<y;++M){let S=T[M],C=S.start,A=S.count;for(let L=C,N=Math.min(e.count,C+A);L<N;L+=3)w(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let E=new q,R=new q,b=new q,p=new q;function v(M){b.fromBufferAttribute(s,M),p.copy(b);let y=l[M];E.copy(y),E.sub(b.multiplyScalar(b.dot(y))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),R.crossVectors(p,y);let C=R.dot(a[M])<0?-1:1;o.setXYZW(M,E.x,E.y,E.z,C)}for(let M=0,y=n.count;M<y;++M)c[M]&&v(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new q,r=new q,o=new q,l=new q,a=new q,c=new q,u=new q,h=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,x),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.add(u),a.add(u),c.add(u),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)us.fromBufferAttribute(e,t),us.normalize(),e.setXYZ(t,us.x,us.y,us.z)}toNonIndexed(){function e(l,a){let c=l.array,u=l.itemSize,h=l.normalized,d=new c.constructor(a.length*u),f=0,x=0;for(let _=0,m=a.length;_<m;_++){l.isInterleavedBufferAttribute?f=a[_]*l.data.stride+l.offset:f=a[_]*u;for(let g=0;g<u;g++)d[x++]=c[f++]}return new Ut(d,u,h)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);a.push(f)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=id,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ts()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yn=new q,Co=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Xu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):od(e,this.data.array)}},af=new q,Fv=new q,Uv=new ut,Ji=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=af.subVectors(n,t).cross(Fv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(af),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Uv.getNormalMatrix(e),s=this.coplanarPoint(af).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ov=0,si=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Wo,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Of,this.blendDst=dr,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ji().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zs=new q,lf=new q,rc=new q,oc=new q,Ur=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zs.copy(this.origin).addScaledVector(this.direction,t),zs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lf.copy(e).add(t).multiplyScalar(.5),rc.copy(t).sub(e).normalize(),oc.copy(this.origin).sub(lf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(rc),l=oc.dot(this.direction),a=-oc.dot(rc),c=oc.lengthSq(),u=Math.abs(1-o*o),h,d,f,x;if(u>0)if(h=o*a-l,d=o*l-a,x=r*u,h>=0)if(d>=-x)if(d<=x){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*l)+d*(o*h+d+2*a)+c}else d=r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;else d=-r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;else d<=-x?(h=Math.max(0,-(-o*r+l)),d=h>0?-r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+c):(h=Math.max(0,-(o*r+l)),d=h>0?r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lf).addScaledVector(rc,d),f}intersectSphere(e,t){if(e.radius<0)return null;zs.subVectors(e.center,this.origin);let n=zs.dot(this.direction),s=zs.dot(zs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(l=(e.min.z-d.z)*h,a=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,a=(e.min.z-d.z)*h),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,u=l.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,x=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,w=n.y-o.y,T=n.z-o.z,E=Math.abs(a),R=Math.abs(c),b=Math.abs(u),p,v,M,y,S,C,A,L,N,V,B,U;if(E>=R&&E>=b?(M=a,C=h,N=x,U=g,a>=0?(p=c,v=u,y=d,S=f,A=_,L=m,V=w,B=T):(p=u,v=c,y=f,S=d,A=m,L=_,V=T,B=w)):R>=b?(M=c,C=d,N=_,U=w,c>=0?(p=u,v=a,y=f,S=h,A=m,L=x,V=T,B=g):(p=a,v=u,y=h,S=f,A=x,L=m,V=g,B=T)):(M=u,C=f,N=m,U=T,u>=0?(p=a,v=c,y=h,S=d,A=x,L=_,V=g,B=w):(p=c,v=a,y=d,S=h,A=_,L=x,V=w,B=g)),M===0)return null;let I=p/M,k=v/M,O=1/M,P=y-I*C,H=S-k*C,z=A-I*N,W=L-k*N,X=V-I*U,$=B-k*U,Y=X*W-$*z,K=P*$-H*X,pe=z*H-W*P;if(s){if(Y<0||K<0||pe<0)return null}else if((Y<0||K<0||pe<0)&&(Y>0||K>0||pe>0))return null;let oe=Y+K+pe;if(oe===0)return null;let ee=O*(Y*C+K*N+pe*U);return(oe>0?ee<0:ee>0)?null:this.at(ee/oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gs=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mm=new qe,Ir=new Ur,ac=new Bn,gm=new q,lc=new q,cc=new q,uc=new q,xm=new q,vm=new q,ym=new q,hc=new ye,fc=new ye,dc=new ye,cf=new at,pc=new at,_m=new q,mc=new q,mt=class extends un{constructor(e=new dt,t=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){pc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=a[c];h!==0&&(cf.fromBufferAttribute(o[c],t),l?pc.addScaledVector(cf,h):pc.addScaledVector(cf.sub(n),h))}n.add(pc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),Ir.copy(e.ray).recast(e.near),!(ac.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(ac,gm)===null||Ir.origin.distanceToSquared(gm)>(e.far-e.near)**2))&&(mm.copy(r).invert(),Ir.copy(e.ray).applyMatrix4(mm),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let m=d[x],g=o[m.materialIndex],w=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=w,R=T;E<R;E+=3){let b=l.getX(E),p=l.getX(E+1),v=l.getX(E+2);s=gc(this,g,e,n,c,u,h,b,p,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=x,g=_;m<g;m+=3){let w=l.getX(m),T=l.getX(m+1),E=l.getX(m+2);s=gc(this,o,e,n,c,u,h,w,T,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let m=d[x],g=o[m.materialIndex],w=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=w,R=T;E<R;E+=3){let b=E,p=E+1,v=E+2;s=gc(this,g,e,n,c,u,h,b,p,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=x,g=_;m<g;m+=3){let w=m,T=m+1,E=m+2;s=gc(this,o,e,n,c,u,h,w,T,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zv(i,e,t,n,s,r,o,l){let a;if(e.side===hn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Ci,l),a===null)return null;mc.copy(l),mc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mc);return c<t.near||c>t.far?null:{distance:c,point:mc.clone(),object:i}}function gc(i,e,t,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,lc),i.getVertexAttribute("position",a,cc),i.getVertexAttribute("position",c,uc);let u=zv(i,e,t,n,lc,cc,uc,_m);if(u){let h=new q;Ua.getBarycoord(_m,lc,cc,uc,h),s&&(i.getVertexAttribute("uv",l,hc),i.getVertexAttribute("uv",a,fc),i.getVertexAttribute("uv",c,dc),u.uv=new ye().addScaledVector(hc,h.x).addScaledVector(fc,h.y).addScaledVector(dc,h.z)),r&&(i.getVertexAttribute("uv1",l,hc),i.getVertexAttribute("uv1",a,fc),i.getVertexAttribute("uv1",c,dc),u.uv1=new ye().addScaledVector(hc,h.x).addScaledVector(fc,h.y).addScaledVector(dc,h.z)),o&&(i.getVertexAttribute("normal",l,xm),i.getVertexAttribute("normal",a,vm),i.getVertexAttribute("normal",c,ym),u.normal=new q().addScaledVector(xm,h.x).addScaledVector(vm,h.y).addScaledVector(ym,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new q,materialIndex:0};Ua.getNormal(lc,cc,uc,d.normal),u.face=d,u.barycoord=h}return u}var Ma=new at,Mm=new at,bm=new at,Sm=new at,ba=new at,xc=new q,uf=new Bn,wm=new qe,hf=new Ur,Oa=class extends mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vf,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xc),this.boundingBox.expandByPoint(xc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xc),this.boundingSphere.expandByPoint(xc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uf.copy(this.boundingSphere),uf.applyMatrix4(s),e.ray.intersectsSphere(uf)!==!1&&(wm.copy(s).invert(),hf.copy(e.ray).applyMatrix4(wm),!(this.boundingBox!==null&&hf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ba.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ba),n.x=ba.x,n.y=ba.y,n.z=ba.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===x0?this.bindMatrixInverse.copy(this.bindMatrix).invert():it("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mm.fromBufferAttribute(s.attributes.skinIndex,e),bm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ma.copy(t),t.set(0,0,0,0)):(Ma.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ma.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=bm.getComponent(r);if(o!==0){let l=Mm.getComponent(r);Sm.copy(Ma).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(Sm,o)}}return t.isVector4&&(t.w=Ma.w),t.applyMatrix4(this.bindMatrixInverse)}},Po=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},xs=class extends xn{constructor(e=null,t=1,n=1,s,r,o,l,a,c=Ot,u=Ot,h,d){super(null,o,l,a,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Em=new qe,Bv=new qe,za=class i{constructor(e=[],t=[]){this.uuid=ts(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){it("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let l=e[r]?e[r].matrixWorld:Bv;Em.multiplyMatrices(l,t[r]),Em.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xs(t,e,e,Li,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(it("Skeleton: No bone found with UUID:",r),o=new Po),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},kn=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},po=new qe,Tm=new qe,vc=[],Am=new Pn,kv=new qe,Sa=new mt,wa=new Bn,fi=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,po),Am.copy(e.boundingBox).applyMatrix4(po),this.boundingBox.union(Am)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,po),wa.copy(e.boundingSphere).applyMatrix4(po),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,po),Tm.multiplyMatrices(n,po),Sa.matrixWorld=Tm,Sa.raycast(e,vc);for(let o=0,l=vc.length;o<l;o++){let a=vc[o];a.instanceId=r,a.object=this,t.push(a)}vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(s*this.count),s,this.count,hu,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Lr=new Bn,Hv=new ye(.5,.5),yc=new q,cr=class{constructor(e=new Ji,t=new Ji,n=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],_=r[9],m=r[10],g=r[11],w=r[12],T=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-o,f-u,g-x,R-w).normalize(),s[1].setComponents(c+o,f+u,g+x,R+w).normalize(),s[2].setComponents(c+l,f+h,g+_,R+T).normalize(),s[3].setComponents(c-l,f-h,g-_,R-T).normalize(),n)s[4].setComponents(a,d,m,E).normalize(),s[5].setComponents(c-a,f-d,g-m,R-E).normalize();else if(s[4].setComponents(c-a,f-d,g-m,R-E).normalize(),t===wi)s[5].setComponents(c+a,f+d,g+m,R+E).normalize();else if(t===Mo)s[5].setComponents(a,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){Lr.center.set(0,0,0);let t=Hv.distanceTo(e.center);return Lr.radius=.7071067811865476+t,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yc.x=s.normal.x>0?e.max.x:e.min.x,yc.y=s.normal.y>0?e.max.y:e.min.y,yc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rm=new qe,Hc=class i{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cr),n[s].setFromProjectionMatrix(Rm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Io=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vc=new q,Gc=new q,Cm=new qe,Ea=new Ur,_c=new Bn,ff=new q,Pm=new q,Or=class extends un{constructor(e=new dt,t=new Io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vc.fromBufferAttribute(t,s-1),Gc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vc.distanceTo(Gc);e.setAttribute("lineDistance",new Ve(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;Cm.copy(s).invert(),Ea.copy(e.ray).applyMatrix4(Cm);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=f,m=x-1;_<m;_+=c){let g=u.getX(_),w=u.getX(_+1),T=Mc(this,e,Ea,a,g,w,_);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(x-1),m=u.getX(f),g=Mc(this,e,Ea,a,_,m,x-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let _=f,m=x-1;_<m;_+=c){let g=Mc(this,e,Ea,a,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Mc(this,e,Ea,a,x-1,f,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Mc(i,e,t,n,s,r,o){let l=i.geometry.attributes.position;if(Vc.fromBufferAttribute(l,s),Gc.fromBufferAttribute(l,r),t.distanceSqToSegment(Vc,Gc,ff,Pm)>n)return;ff.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ff);if(!(c<e.near||c>e.far))return{distance:c,point:Pm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Im=new q,Lm=new q,Ba=class extends Or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Im.fromBufferAttribute(t,s),Lm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Im.distanceTo(Lm);e.setAttribute("lineDistance",new Ve(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ka=class extends Or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Lo=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nm=new qe,Sf=new Ur,bc=new Bn,Sc=new q,Ha=class extends un{constructor(e=new dt,t=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,e.ray.intersectsSphere(bc)===!1)return;Nm.copy(s).invert(),Sf.copy(e.ray).applyMatrix4(Nm);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,_=f;x<_;x++){let m=c.getX(x);Sc.fromBufferAttribute(h,m),Dm(Sc,m,a,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=d,_=f;x<_;x++)Sc.fromBufferAttribute(h,x),Dm(Sc,x,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Dm(i,e,t,n,s,r,o){let l=Sf.distanceSqToPoint(i);if(l<t){let a=new q;Sf.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Va=class extends xn{constructor(e=[],t=Zs,n,s,r,o,l,a,c,u){super(e,t,n,s,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ga=class extends xn{constructor(e,t,n,s,r,o,l,a,c){super(e,t,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends xn{constructor(e,t,n=es,s,r,o,l=Ot,a=Ot,c,u=ps,h=1){if(u!==ps&&u!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wa=class extends Ki{constructor(e,t=es,n=Zs,s,r,o=Ot,l=Ot,a,c=ps){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,l,a,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qa=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2));function x(_,m,g,w,T,E,R,b,p,v,M){let y=E/p,S=R/v,C=E/2,A=R/2,L=b/2,N=p+1,V=v+1,B=0,U=0,I=new q;for(let k=0;k<V;k++){let O=k*S-A;for(let P=0;P<N;P++){let H=P*y-C;I[_]=H*w,I[m]=O*T,I[g]=L,c.push(I.x,I.y,I.z),I[_]=0,I[m]=0,I[g]=b>0?1:-1,u.push(I.x,I.y,I.z),h.push(P/p),h.push(1-k/v),B+=1}}for(let k=0;k<v;k++)for(let O=0;O<p;O++){let P=d+O+N*k,H=d+O+N*(k+1),z=d+(O+1)+N*(k+1),W=d+(O+1)+N*k;a.push(P,H,W),a.push(H,z,W),U+=6}l.addGroup(f,U,M),f+=U,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Xa=class i extends dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,x=n*2+r,_=s+1,m=new q,g=new q;for(let w=0;w<=x;w++){let T=0,E=0,R=0,b=0;if(w<=n){let M=w/n,y=M*Math.PI/2;E=-u-e*Math.cos(y),R=e*Math.sin(y),b=-e*Math.cos(y),T=M*h}else if(w<=n+r){let M=(w-n)/r;E=-u+M*t,R=e,b=0,T=h+M*d}else{let M=(w-n-r)/n,y=M*Math.PI/2;E=u+e*Math.sin(y),R=e*Math.cos(y),b=e*Math.sin(y),T=h+d+M*h}let p=Math.max(0,Math.min(1,T/f)),v=0;w===0?v=-.5/s:w===x&&(v=.5/s);for(let M=0;M<=s;M++){let y=M/s,S=y*Math.PI*2,C=Math.sin(S),A=Math.cos(S);g.x=-R*A,g.y=E,g.z=R*C,l.push(g.x,g.y,g.z),m.set(-R*A,b,R*C),m.normalize(),a.push(m.x,m.y,m.z),c.push(y+v,p)}if(w>0){let M=(w-1)*_;for(let y=0;y<s;y++){let S=M+y,C=M+y+1,A=w*_+y,L=w*_+y+1;o.push(S,C,A),o.push(C,L,A)}}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ht=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],x=0,_=[],m=n/2,g=0;w(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function w(){let E=new q,R=new q,b=0,p=(t-e)/n;for(let v=0;v<=r;v++){let M=[],y=v/r,S=y*(t-e)+e;for(let C=0;C<=s;C++){let A=C/s,L=A*a+l,N=Math.sin(L),V=Math.cos(L);R.x=S*N,R.y=-y*n+m,R.z=S*V,h.push(R.x,R.y,R.z),E.set(N,p,V).normalize(),d.push(E.x,E.y,E.z),f.push(A,1-y),M.push(x++)}_.push(M)}for(let v=0;v<s;v++)for(let M=0;M<r;M++){let y=_[M][v],S=_[M+1][v],C=_[M+1][v+1],A=_[M][v+1];(e>0||M!==0)&&(u.push(y,S,A),b+=3),(t>0||M!==r-1)&&(u.push(S,C,A),b+=3)}c.addGroup(g,b,0),g+=b}function T(E){let R=x,b=new ye,p=new q,v=0,M=E===!0?e:t,y=E===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),x++;let S=x;for(let C=0;C<=s;C++){let L=C/s*a+l,N=Math.cos(L),V=Math.sin(L);p.x=M*V,p.y=m*y,p.z=M*N,h.push(p.x,p.y,p.z),d.push(0,y,0),b.x=N*.5+.5,b.y=V*.5*y+.5,f.push(b.x,b.y),x++}for(let C=0;C<s;C++){let A=R+C,L=S+C;E===!0?u.push(L,L+1,A):u.push(L+1,L,A),v+=3}c.addGroup(g,v,E===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},No=class i extends Ht{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wc=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),u(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(w){let T=new q,E=new q,R=new q;for(let b=0;b<t.length;b+=3)f(t[b+0],T),f(t[b+1],E),f(t[b+2],R),a(T,E,R,w)}function a(w,T,E,R){let b=R+1,p=[];for(let v=0;v<=b;v++){p[v]=[];let M=w.clone().lerp(E,v/b),y=T.clone().lerp(E,v/b),S=b-v;for(let C=0;C<=S;C++)C===0&&v===b?p[v][C]=M:p[v][C]=M.clone().lerp(y,C/S)}for(let v=0;v<b;v++)for(let M=0;M<2*(b-v)-1;M++){let y=Math.floor(M/2);M%2===0?(d(p[v][y+1]),d(p[v+1][y]),d(p[v][y])):(d(p[v][y+1]),d(p[v+1][y+1]),d(p[v+1][y]))}}function c(w){let T=new q;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(w),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function u(){let w=new q;for(let T=0;T<r.length;T+=3){w.x=r[T+0],w.y=r[T+1],w.z=r[T+2];let E=m(w)/2/Math.PI+.5,R=g(w)/Math.PI+.5;o.push(E,1-R)}x(),h()}function h(){for(let w=0;w<o.length;w+=6){let T=o[w+0],E=o[w+2],R=o[w+4],b=Math.max(T,E,R),p=Math.min(T,E,R);b>.9&&p<.1&&(T<.2&&(o[w+0]+=1),E<.2&&(o[w+2]+=1),R<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,T){let E=w*3;T.x=e[E+0],T.y=e[E+1],T.z=e[E+2]}function x(){let w=new q,T=new q,E=new q,R=new q,b=new ye,p=new ye,v=new ye;for(let M=0,y=0;M<r.length;M+=9,y+=6){w.set(r[M+0],r[M+1],r[M+2]),T.set(r[M+3],r[M+4],r[M+5]),E.set(r[M+6],r[M+7],r[M+8]),b.set(o[y+0],o[y+1]),p.set(o[y+2],o[y+3]),v.set(o[y+4],o[y+5]),R.copy(w).add(T).add(E).divideScalar(3);let S=m(R);_(b,y+0,w,S),_(p,y+2,T,S),_(v,y+4,E,S)}}function _(w,T,E,R){R<0&&w.x===1&&(o[T]=w.x-1),E.x===0&&E.z===0&&(o[T]=R/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=t||(o.isVector2?new ye:new q);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],o=[],l=new q,a=new qe;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(yt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(a.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Do=class extends di{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,f=c-this.aY;a=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qc=class extends Do{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ad(){let i=0,e=0,t=0,n=0;function s(r,o,l,a){i=r,e=l,t=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,u,h){let d=(o-r)/c-(l-r)/(c+u)+(l-o)/u,f=(l-o)/u-(a-o)/(u+h)+(a-l)/h;d*=u,f*=u,s(o,l,d,f)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var Fm=new q,Um=new q,df=new ad,pf=new ad,mf=new ad,pi=class extends di{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Um.subVectors(s[0],s[1]).add(s[0]),c=Um);let h=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Fm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),df.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,x,_,m),pf.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,x,_,m),mf.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,x,_,m)}else this.curveType==="catmullrom"&&(df.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),pf.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),mf.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(df.calc(a),pf.calc(a),mf.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Om(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,l=i*i,a=i*l;return(2*t-2*n+r+o)*a+(-3*t+3*n-2*r-o)*l+r*i+t}function Vv(i,e){let t=1-i;return t*t*e}function Gv(i,e){return 2*(1-i)*i*e}function Wv(i,e){return i*i*e}function Pa(i,e,t,n){return Vv(i,e)+Gv(i,t)+Wv(i,n)}function qv(i,e){let t=1-i;return t*t*t*e}function Xv(i,e){let t=1-i;return 3*t*t*i*e}function Yv(i,e){return 3*(1-i)*i*i*e}function $v(i,e){return i*i*i*e}function Ia(i,e,t,n,s){return qv(i,e)+Xv(i,t)+Yv(i,n)+$v(i,s)}var Ya=class extends di{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Ia(e,s.x,r.x,o.x,l.x),Ia(e,s.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xc=class extends di{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Ia(e,s.x,r.x,o.x,l.x),Ia(e,s.y,r.y,o.y,l.y),Ia(e,s.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends di{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends di{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends di{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Pa(e,s.x,r.x,o.x),Pa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends di{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Pa(e,s.x,r.x,o.x),Pa(e,s.y,r.y,o.y),Pa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Om(l,a.x,c.x,u.x,h.x),Om(l,a.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},$c=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:pi,CubicBezierCurve:Ya,CubicBezierCurve3:Xc,EllipseCurve:Do,LineCurve:$a,LineCurve3:Yc,QuadraticBezierCurve:Za,QuadraticBezierCurve3:ja,SplineCurve:ur}),Zc=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(l);for(let c=0;c<a.length;c++){let u=a[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $c[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},hr=class extends Zc{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $a(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Za(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let l=new Ya(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+l,t+a,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,l,a){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,l,a),this}absellipse(e,t,n,s,r,o,l,a){let c=new Do(e,t,n,s,r,o,l,a);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jn=class extends hr{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new hr().fromJSON(s))}return this}};function Zv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=L0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=e1(i,e,r,t)),i.length>80*t){l=i[0],a=i[1];let u=l,h=a;for(let d=t;d<s;d+=t){let f=i[d],x=i[d+1];f<l&&(l=f),x<a&&(a=x),f>u&&(u=f),x>h&&(h=x)}c=Math.max(u-l,h-a),c=c!==0?32767/c:0}return Ja(r,o,t,l,a,c,0),o}function L0(i,e,t,n,s){let r;if(s===h1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=zm(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=zm(o/n|0,i[o],i[o+1],r);return r&&Fo(r,r.next)&&(Qa(r),r=r.next),r}function zr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fo(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ja(i,e,t,n,s,r,o){if(!i)return;!o&&r&&r1(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?Jv(i,n,s,r):jv(i)){e.push(a.i,i.i,c.i),Qa(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=Kv(zr(i),e),Ja(i,e,t,n,s,r,2)):o===2&&Qv(i,e,t,n,s,r):Ja(zr(i),e,t,n,s,r,1);break}}}function jv(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,l=e.y,a=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(l,a,c),d=Math.max(s,r,o),f=Math.max(l,a,c),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=d&&x.y>=h&&x.y<=f&&Ta(s,l,r,a,o,c,x.x,x.y)&&Qt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Jv(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(l,a,c),x=Math.min(u,h,d),_=Math.max(l,a,c),m=Math.max(u,h,d),g=wf(f,x,e,t,n),w=wf(_,m,e,t,n),T=i.prevZ,E=i.nextZ;for(;T&&T.z>=g&&E&&E.z<=w;){if(T.x>=f&&T.x<=_&&T.y>=x&&T.y<=m&&T!==s&&T!==o&&Ta(l,u,a,h,c,d,T.x,T.y)&&Qt(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=f&&E.x<=_&&E.y>=x&&E.y<=m&&E!==s&&E!==o&&Ta(l,u,a,h,c,d,E.x,E.y)&&Qt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=_&&T.y>=x&&T.y<=m&&T!==s&&T!==o&&Ta(l,u,a,h,c,d,T.x,T.y)&&Qt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=w;){if(E.x>=f&&E.x<=_&&E.y>=x&&E.y<=m&&E!==s&&E!==o&&Ta(l,u,a,h,c,d,E.x,E.y)&&Qt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Kv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Fo(n,s)&&D0(n,t,t.next,s)&&Ka(n,s)&&Ka(s,n)&&(e.push(n.i,t.i,s.i),Qa(t),Qa(t.next),t=i=s),t=t.next}while(t!==i);return zr(t)}function Qv(i,e,t,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&l1(o,l)){let a=F0(o,l);o=zr(o,o.next),a=zr(a,a.next),Ja(o,e,t,n,s,r,0),Ja(a,e,t,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function e1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let l=e[r]*n,a=r<o-1?e[r+1]*n:i.length,c=L0(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(a1(c))}s.sort(t1);for(let r=0;r<s.length;r++)t=n1(s[r],t);return t}function t1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function n1(i,e){let t=i1(i,e);if(!t)return e;let n=F0(t,i);return zr(n,n.next),zr(t,t.next)}function i1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Fo(i,t))return t;do{if(Fo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let l=o,a=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&N0(s<c?n:r,s,a,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ka(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&s1(o,t)))&&(o=t,u=h)}t=t.next}while(t!==l);return o}function s1(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function r1(i,e,t,n){let s=i;do s.z===0&&(s.z=wf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,o1(s)}function o1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,l=0;for(let c=0;c<t&&(l++,o=o.nextZ,!!o);c++);let a=t;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function wf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function a1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function N0(i,e,t,n,s,r,o,l){return(s-o)*(e-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(n-l)}function Ta(i,e,t,n,s,r,o,l){return!(i===o&&e===l)&&N0(i,e,t,n,s,r,o,l)}function l1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!c1(i,e)&&(Ka(i,e)&&Ka(e,i)&&u1(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||Fo(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fo(i,e){return i.x===e.x&&i.y===e.y}function D0(i,e,t,n){let s=Ec(Qt(i,e,t)),r=Ec(Qt(i,e,n)),o=Ec(Qt(t,n,i)),l=Ec(Qt(t,n,e));return!!(s!==r&&o!==l||s===0&&wc(i,t,e)||r===0&&wc(i,n,e)||o===0&&wc(t,i,n)||l===0&&wc(t,e,n))}function wc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ec(i){return i>0?1:i<0?-1:0}function c1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&D0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ka(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function u1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function F0(i,e){let t=Ef(i.i,i.x,i.y),n=Ef(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zm(i,e,t,n){let s=Ef(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ef(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Tf=class{static triangulate(e,t,n=2){return Zv(e,t,n)}},fs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bm(e),km(n,e);let o=e.length;t.forEach(Bm);for(let a=0;a<t.length;a++)s.push(o),o+=t[a].length,km(n,t[a]);let l=Tf.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Bm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function km(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fr=class i extends dt{constructor(e=new jn([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,a=e.length;l<a;l++){let c=e[l];o(c)}this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(r,2)),this.computeVertexNormals();function o(l){let a=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:f1,T,E=!1,R,b,p,v;if(g){T=g.getSpacedPoints(u),E=!0,d=!1;let j=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(u,j),b=new q,p=new q,v=new q}d||(m=0,f=0,x=0,_=0);let M=l.extractPoints(c),y=M.shape,S=M.holes;!fs.isClockWise(y)&&(y=y.reverse());for(let j=0,ne=S.length;j<ne;j++){let se=S[j];fs.isClockWise(se)&&(S[j]=se.reverse())}function A(j){let se=10000000000000001e-36,de=j[0];for(let le=1;le<=j.length;le++){let Te=le%j.length,ve=j[Te],Oe=ve.x-de.x,Le=ve.y-de.y,ke=Oe*Oe+Le*Le,J=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(de.x),Math.abs(de.y)),xt=se*J*J;if(ke<=xt){j.splice(Te,1),le--;continue}de=ve}}A(y),S.forEach(A);let L=S.length,N=y;for(let j=0;j<L;j++){let ne=S[j];y=y.concat(ne)}function V(j,ne,se){return ne||lt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ne,se)}let B=y.length;function U(j,ne,se){let de,le,Te,ve=j.x-ne.x,Oe=j.y-ne.y,Le=se.x-j.x,ke=se.y-j.y,J=ve*ve+Oe*Oe,xt=ve*ke-Oe*Le;if(Math.abs(xt)>Number.EPSILON){let st=Math.sqrt(J),et=Math.sqrt(Le*Le+ke*ke),we=ne.x-Oe/st,St=ne.y+ve/st,Ye=se.x-ke/et,Ke=se.y+Le/et,G=((Ye-we)*ke-(Ke-St)*Le)/(ve*ke-Oe*Le);de=we+ve*G-j.x,le=St+Oe*G-j.y;let D=de*de+le*le;if(D<=2)return new ye(de,le);Te=Math.sqrt(D/2)}else{let st=!1;ve>Number.EPSILON?Le>Number.EPSILON&&(st=!0):ve<-Number.EPSILON?Le<-Number.EPSILON&&(st=!0):Math.sign(Oe)===Math.sign(ke)&&(st=!0),st?(de=-Oe,le=ve,Te=Math.sqrt(J)):(de=ve,le=Oe,Te=Math.sqrt(J/2))}return new ye(de/Te,le/Te)}let I=[];for(let j=0,ne=N.length,se=ne-1,de=j+1;j<ne;j++,se++,de++)se===ne&&(se=0),de===ne&&(de=0),I[j]=U(N[j],N[se],N[de]);let k=[],O,P=I.concat();for(let j=0,ne=L;j<ne;j++){let se=S[j];O=[];for(let de=0,le=se.length,Te=le-1,ve=de+1;de<le;de++,Te++,ve++)Te===le&&(Te=0),ve===le&&(ve=0),O[de]=U(se[de],se[Te],se[ve]);k.push(O),P=P.concat(O)}let H;if(m===0)H=fs.triangulateShape(N,S);else{let j=[],ne=[];for(let se=0;se<m;se++){let de=se/m,le=f*Math.cos(de*Math.PI/2),Te=x*Math.sin(de*Math.PI/2)+_;for(let ve=0,Oe=N.length;ve<Oe;ve++){let Le=V(N[ve],I[ve],Te);K(Le.x,Le.y,-le),de===0&&j.push(Le)}for(let ve=0,Oe=L;ve<Oe;ve++){let Le=S[ve];O=k[ve];let ke=[];for(let J=0,xt=Le.length;J<xt;J++){let st=V(Le[J],O[J],Te);K(st.x,st.y,-le),de===0&&ke.push(st)}de===0&&ne.push(ke)}}H=fs.triangulateShape(j,ne)}let z=H.length,W=x+_;for(let j=0;j<B;j++){let ne=d?V(y[j],P[j],W):y[j];E?(p.copy(R.normals[0]).multiplyScalar(ne.x),b.copy(R.binormals[0]).multiplyScalar(ne.y),v.copy(T[0]).add(p).add(b),K(v.x,v.y,v.z)):K(ne.x,ne.y,0)}for(let j=1;j<=u;j++)for(let ne=0;ne<B;ne++){let se=d?V(y[ne],P[ne],W):y[ne];E?(p.copy(R.normals[j]).multiplyScalar(se.x),b.copy(R.binormals[j]).multiplyScalar(se.y),v.copy(T[j]).add(p).add(b),K(v.x,v.y,v.z)):K(se.x,se.y,h/u*j)}for(let j=m-1;j>=0;j--){let ne=j/m,se=f*Math.cos(ne*Math.PI/2),de=x*Math.sin(ne*Math.PI/2)+_;for(let le=0,Te=N.length;le<Te;le++){let ve=V(N[le],I[le],de);K(ve.x,ve.y,h+se)}for(let le=0,Te=S.length;le<Te;le++){let ve=S[le];O=k[le];for(let Oe=0,Le=ve.length;Oe<Le;Oe++){let ke=V(ve[Oe],O[Oe],de);E?K(ke.x,ke.y+T[u-1].y,T[u-1].x+se):K(ke.x,ke.y,h+se)}}}X(),$();function X(){let j=s.length/3;if(d){let ne=0,se=B*ne;for(let de=0;de<z;de++){let le=H[de];pe(le[2]+se,le[1]+se,le[0]+se)}ne=u+m*2,se=B*ne;for(let de=0;de<z;de++){let le=H[de];pe(le[0]+se,le[1]+se,le[2]+se)}}else{for(let ne=0;ne<z;ne++){let se=H[ne];pe(se[2],se[1],se[0])}for(let ne=0;ne<z;ne++){let se=H[ne];pe(se[0]+B*u,se[1]+B*u,se[2]+B*u)}}n.addGroup(j,s.length/3-j,0)}function $(){let j=s.length/3,ne=0;Y(N,ne),ne+=N.length;for(let se=0,de=S.length;se<de;se++){let le=S[se];Y(le,ne),ne+=le.length}n.addGroup(j,s.length/3-j,1)}function Y(j,ne){let se=j.length;for(;--se>=0;){let de=se,le=se-1;le<0&&(le=j.length-1);for(let Te=0,ve=u+m*2;Te<ve;Te++){let Oe=B*Te,Le=B*(Te+1),ke=ne+de+Oe,J=ne+le+Oe,xt=ne+le+Le,st=ne+de+Le;oe(ke,J,xt,st)}}}function K(j,ne,se){a.push(j),a.push(ne),a.push(se)}function pe(j,ne,se){ee(j),ee(ne),ee(se);let de=s.length/3,le=w.generateTopUV(n,s,de-3,de-2,de-1);he(le[0]),he(le[1]),he(le[2])}function oe(j,ne,se,de){ee(j),ee(ne),ee(de),ee(ne),ee(se),ee(de);let le=s.length/3,Te=w.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);he(Te[0]),he(Te[1]),he(Te[3]),he(Te[1]),he(Te[2]),he(Te[3])}function ee(j){s.push(a[j*3+0]),s.push(a[j*3+1]),s.push(a[j*3+2])}function he(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return d1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $c[s.type]().fromJSON(s)),new i(n,e.options)}},f1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],l=e[n*3],a=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ye(r,o),new ye(l,a),new ye(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],l=e[t*3+1],a=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],x=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(l-u)<Math.abs(o-c)?[new ye(o,1-a),new ye(c,1-h),new ye(d,1-x),new ye(_,1-g)]:[new ye(l,1-a),new ye(u,1-h),new ye(f,1-x),new ye(m,1-g)]}};function d1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var el=class i extends Wc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Jn=class i extends dt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],u=1/t,h=new q,d=new ye,f=new q,x=new q,_=new q,m=0,g=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,g=e[w+1].y-e[w].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),a.push(_.x,_.y,_.z);break;default:m=e[w+1].x-e[w].x,g=e[w+1].y-e[w].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),a.push(f.x,f.y,f.z),_.copy(x)}for(let w=0;w<=t;w++){let T=n+w*u*s,E=Math.sin(T),R=Math.cos(T);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*E,h.y=e[b].y,h.z=e[b].x*R,o.push(h.x,h.y,h.z),d.x=w/t,d.y=b/(e.length-1),l.push(d.x,d.y);let p=a[3*b+0]*E,v=a[3*b+1],M=a[3*b+0]*R;c.push(p,v,M)}}for(let w=0;w<t;w++)for(let T=0;T<e.length-1;T++){let E=T+w*e.length,R=E,b=E+e.length,p=E+e.length+1,v=E+1;r.push(R,b,v),r.push(p,v,b)}this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vn=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,u=a+1,h=e/l,d=t/a,f=[],x=[],_=[],m=[];for(let g=0;g<u;g++){let w=g*d-o;for(let T=0;T<c;T++){let E=T*h-r;x.push(E,-w,0),_.push(0,0,1),m.push(T/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let w=0;w<l;w++){let T=w+c*g,E=w+c*(g+1),R=w+1+c*(g+1),b=w+1+c*g;f.push(T,E,b),f.push(E,R,b)}this.setIndex(f),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Uo=class i extends dt{constructor(e=new jn([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(l,a,u),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(o,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,x=d.holes;fs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=x.length;m<g;m++){let w=x[m];fs.isClockWise(w)===!0&&(x[m]=w.reverse())}let _=fs.triangulateShape(f,x);for(let m=0,g=x.length;m<g;m++){let w=x[m];f=f.concat(w)}for(let m=0,g=f.length;m<g;m++){let w=f[m];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let m=0,g=_.length;m<g;m++){let w=_[m],T=w[0]+h,E=w[1]+h,R=w[2]+h;n.push(T,E,R),a+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return p1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function p1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var rn=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,u=[],h=new q,d=new q,f=[],x=[],_=[],m=[];for(let g=0;g<=n;g++){let w=[],T=g/n,E=o+T*l,R=e*Math.cos(E),b=Math.sqrt(e*e-R*R),p=0;g===0&&o===0?p=.5/t:g===n&&a===Math.PI&&(p=-.5/t);for(let v=0;v<=t;v++){let M=v/t,y=s+M*r;h.x=-b*Math.cos(y),h.y=R,h.z=b*Math.sin(y),x.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(M+p,1-T),w.push(c++)}u.push(w)}for(let g=0;g<n;g++)for(let w=0;w<t;w++){let T=u[g][w+1],E=u[g][w],R=u[g+1][w],b=u[g+1][w+1];(g!==0||o>0)&&f.push(T,E,b),(g!==n-1||a<Math.PI)&&f.push(E,R,b)}this.setIndex(f),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ai=class i extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],u=[],h=[],d=new q,f=new q,x=new q;for(let _=0;_<=n;_++){let m=o+_/n*l;for(let g=0;g<=s;g++){let w=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(w),f.y=(e+t*Math.cos(m))*Math.sin(w),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(w),d.y=e*Math.sin(w),x.subVectors(f,d).normalize(),u.push(x.x,x.y,x.z),h.push(g/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,w=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,E=(s+1)*_+m;a.push(g,w,E),a.push(w,T,E)}this.setIndex(a),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ri=class i extends dt{constructor(e=new ja(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new q,a=new q,c=new ye,u=new q,h=[],d=[],f=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function _(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),w(),g()}function m(T){u=e.getPointAt(T/t,u);let E=o.normals[T],R=o.binormals[T];for(let b=0;b<=s;b++){let p=b/s*Math.PI*2,v=Math.sin(p),M=-Math.cos(p);a.x=M*E.x+v*R.x,a.y=M*E.y+v*R.y,a.z=M*E.z+v*R.z,a.normalize(),d.push(a.x,a.y,a.z),l.x=u.x+n*a.x,l.y=u.y+n*a.y,l.z=u.z+n*a.z,h.push(l.x,l.y,l.z)}}function g(){for(let T=1;T<=t;T++)for(let E=1;E<=s;E++){let R=(s+1)*(T-1)+(E-1),b=(s+1)*T+(E-1),p=(s+1)*T+E,v=(s+1)*(T-1)+E;x.push(R,b,v),x.push(b,p,v)}}function w(){for(let T=0;T<=t;T++)for(let E=0;E<=s;E++)c.x=T/t,c.y=E/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $c[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hm(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hm(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=Wr(i[t]);for(let s in n)e[s]=n[s]}return e}function Hm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function m1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var U0={clone:Wr,merge:Vn},g1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=m1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jc=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qi=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends Qi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Jc=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kc=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function v1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Vm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let l=t[r]*e;for(let a=0;a!==e;++a)s[o++]=i[l+a]}return s}function y1(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_f,endingEnd:_f}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Mf:r=e,l=2*t-n;break;case bf:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Mf:o=e,a=2*n-t;break;case bf:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),_=x*x,m=_*x,g=-d*m+2*d*_-d*x,w=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*x+1,T=(-1-f)*m+(1.5+f)*_+.5*x,E=f*m-f*_;for(let R=0;R!==l;++R)r[R]=g*o[u+R]+w*o[c+R]+T*o[a+R]+E*o[h+R];return r}},eu=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==l;++d)r[d]=o[c+d]*h+o[a+d]*u;return r}},tu=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nu=class extends vs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-t)/(s-t),_=1-x;for(let m=0;m!==l;++m)r[m]=o[c+m]*_+o[a+m]*x;return r}let d=l*2,f=e-1;for(let x=0;x!==l;++x){let _=o[c+x],m=o[a+x],g=f*d+x*2,w=h[g],T=h[g+1],E=e*d+x*2,R=u[E],b=u[E+1],p=M1(n,t,w,R,s);r[x]=O0(p,_,T,b,m)}return r}};function O0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function M1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=O0(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=_1(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ar(t,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ar(e.times,Array),values:ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Aa(e.settings)&&(n.settings={inTangents:ar(e.settings.inTangents,Array),outTangents:ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case Dr:t=this.InterpolantFactoryMethodLinear;break;case Cc:t=this.InterpolantFactoryMethodSmooth;break;case yf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return Cc;case this.InterpolantFactoryMethodBezier:return yf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Aa(this.settings)&&(Gm(this.settings.inTangents,e),Gm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Aa(this.settings)&&(Wm(this.settings.inTangents,e),Wm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){lt("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){lt("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&rv(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cc,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)a=!0;else{let h=l*n,d=h-n,f=h+n;for(let x=0;x!==n;++x){let _=t[h+x];if(_!==t[d+x]||_!==t[f+x]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let h=l*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Dr;var Hs=class extends ri{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Nr;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="color";var Vs=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Vs.prototype.ValueTypeName="number";var iu=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)Yt.slerpFlat(r,0,o,c-l,o,c,a);return r}},ys=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends ri{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Nr;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Ws.prototype.ValueTypeName="vector";var Oo=class{constructor(e="",t=-1,n=[],s=v0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ts(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(S1(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ri.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let l=0;l<r;l++){let a=[],c=[];a.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let u=v1(a);a=Vm(a,1,u),c=Vm(c,1,u),!s&&a[0]===0&&(a.push(r),c.push(c[0])),o.push(new Vs(".morphTargetInfluences["+t[l].name+"]",a,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let c=e[l],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let l in s)o.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function b1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vs;case"vector":case"vector2":case"vector3":case"vector4":return Ws;case"color":return tl;case"quaternion":return ys;case"bool":case"boolean":return Hs;case"string":return Gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function S1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=b1(i.type);if(i.times===void 0){let n=[],s=[];y1(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Aa(i.settings)&&(t.settings={inTangents:ar(i.settings.inTangents,Float32Array),outTangents:ar(i.settings.outTangents,Float32Array)}),t}var ds={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var su=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},z0=new su,_s=class{constructor(e){this.manager=e!==void 0?e:z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_s.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs={},Af=class extends Error{constructor(e,t){super(e),this.response=t}},zo=class extends _s{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ds.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Bs[e]!==void 0){Bs[e].push({onLoad:t,onProgress:n,onError:s});return}Bs[e]=[],Bs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&it("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Bs[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,_=0,m=new ReadableStream({start(g){w();function w(){h.read().then(({done:T,value:E})=>{if(T)g.close();else{_+=E.byteLength;let R=new ProgressEvent("progress",{lengthComputable:x,loaded:_,total:f});for(let b=0,p=u.length;b<p;b++){let v=u[b];v.onProgress&&v.onProgress(R)}g.enqueue(E),w()}},T=>{g.error(T)})}}});return new Response(m)}else throw new Af(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{ds.add(`file:${e}`,c);let u=Bs[e];delete Bs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Bs[e];if(u===void 0)throw this.manager.itemError(e),c;delete Bs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mo=new WeakMap,ru=class extends _s{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ds.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=mo.get(o);h===void 0&&(h=[],mo.set(o,h)),h.push({onLoad:t,onError:s})}return o}let l=bo("img");function a(){u(),t&&t(this);let h=mo.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}mo.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ds.remove(`image:${e}`);let d=mo.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}mo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ds.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var qs=class extends _s{constructor(e){super(e)}load(e,t,n,s){let r=new xn,o=new ru(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Bo=class extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var gf=new qe,Xm=new q,Ym=new q,ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xm),Ym.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ym),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Mo||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tc=new q,Ac=new Yt,hs=new q,Br=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tc,Ac,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,hs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tc,Ac,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,hs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},or=new q,$m=new ye,Zm=new ye,ln=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,$m,Zm),t.subVectors(Zm,$m)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rf=class extends ko{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nl=class extends Bo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Rf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Cf=class extends ko{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},il=class extends Bo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kr=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pf=class extends ko{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ho=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xf=new WeakMap,sl=class extends _s{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&it("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&it("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ds.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{xf.has(o)===!0?(s&&s(xf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ds.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),xf.set(a,c),ds.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ds.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var go=-90,xo=1,Vo=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(go,xo,e,t);s.layers=this.layers,this.add(s);let r=new ln(go,xo,e,t);r.layers=this.layers,this.add(r);let o=new ln(go,xo,e,t);o.layers=this.layers,this.add(o);let l=new ln(go,xo,e,t);l.layers=this.layers,this.add(l);let a=new ln(go,xo,e,t);a.layers=this.layers,this.add(a);let c=new ln(go,xo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ou=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cd="\\[\\]\\.:\\/",w1=new RegExp("["+cd+"]","g"),ud="[^"+cd+"]",E1="[^"+cd.replace("\\.","")+"]",T1=/((?:WC+[\/:])*)/.source.replace("WC",ud),A1=/(WCOD+)?/.source.replace("WCOD",E1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),C1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),P1=new RegExp("^"+T1+A1+R1+C1+"$"),I1=["material","materials","bones","map"],Rc=["__proto__","constructor","prototype"],If=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(w1,"")}static parseTrackName(e){let t=P1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);I1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rc.includes(n)||Rc.includes(t.objectIndex)||Rc.includes(s)||Rc.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=If;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yw=new Float32Array(1);var Lf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function hd(i,e,t,n){let s=L1(n);switch(t){case Jf:return i*e;case hu:return i*e/s.components*s.byteLength;case fu:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case Kf:return i*e*3/s.components*s.byteLength;case Li:return i*e*4/s.components*s.byteLength;case pu:return i*e*4/s.components*s.byteLength;case ul:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gu:case vu:return Math.max(i,16)*Math.max(e,8)/4;case mu:case xu:return Math.max(i,8)*Math.max(e,8)/2;case yu:case _u:case bu:case Su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mu:case pl:case wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Au:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Du:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bu:case ku:case Hu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vu:case Gu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ml:case Wu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L1(i){switch(i){case Hn:case Yf:return{byteLength:1,components:1};case Xo:case $f:case mi:return{byteLength:2,components:1};case cu:case uu:return{byteLength:2,components:4};case es:case lu:case In:return{byteLength:4,components:1};case Zf:case jf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function og(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function U1(i){let e=new WeakMap;function t(a,c){let u=a.array,h=a.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),a.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let _=d[f],m=d[x];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let x=0,_=d.length;x<_;x++){let m=d[x];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:o,update:l}}var O1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z1=`#ifdef USE_ALPHAHASH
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
#endif`,B1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G1=`#ifdef USE_AOMAP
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
#endif`,W1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q1=`#ifdef USE_BATCHING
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
#endif`,X1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j1=`#ifdef USE_IRIDESCENCE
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
#endif`,J1=`#ifdef USE_BUMPMAP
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
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,oy=`#define PI 3.141592653589793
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
} // validated`,ay=`vec3 transformedNormal = objectNormal;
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
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fy="gl_FragColor = linearToOutputTexel( gl_FragColor );",dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,xy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,My=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,by=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sy=`#ifdef USE_GRADIENTMAP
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
}`,wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ay=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ry=`#ifdef USE_ANISOTROPY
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
#endif`,Cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ny=`PhysicalMaterial material;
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
#endif`,Dy=`uniform sampler2D dfgLUT;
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
}`,Fy=`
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Oy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xy=`#if defined( USE_POINTS_UV )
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
#endif`,Yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`#ifdef USE_MORPHTARGETS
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
#endif`,Qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r_=`#ifdef USE_NORMALMAP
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
#endif`,o_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,b_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,T_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O_=`uniform sampler2D t2D;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform float backgroundBlurriness;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`#include <common>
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
}`,G_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,q_=`#define DISTANCE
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,K_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,eM=`#define MATCAP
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
}`,tM=`#define MATCAP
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
}`,nM=`#define NORMAL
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
}`,iM=`#define NORMAL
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
}`,sM=`#define PHONG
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
}`,rM=`#define PHONG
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
}`,oM=`#define STANDARD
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
}`,aM=`#define STANDARD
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
}`,lM=`#define TOON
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
}`,cM=`#define TOON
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
}`,uM=`uniform float size;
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
}`,hM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,dM=`uniform vec3 color;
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
}`,pM=`uniform float rotation;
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
}`,mM=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:O1,alphahash_pars_fragment:z1,alphamap_fragment:B1,alphamap_pars_fragment:k1,alphatest_fragment:H1,alphatest_pars_fragment:V1,aomap_fragment:G1,aomap_pars_fragment:W1,batching_pars_vertex:q1,batching_vertex:X1,begin_vertex:Y1,beginnormal_vertex:$1,bsdfs:Z1,iridescence_fragment:j1,bumpmap_pars_fragment:J1,clipping_planes_fragment:K1,clipping_planes_pars_fragment:Q1,clipping_planes_pars_vertex:ey,clipping_planes_vertex:ty,color_fragment:ny,color_pars_fragment:iy,color_pars_vertex:sy,color_vertex:ry,common:oy,defaultnormal_vertex:ay,displacementmap_pars_vertex:ly,displacementmap_vertex:cy,emissivemap_fragment:uy,emissivemap_pars_fragment:hy,colorspace_fragment:fy,colorspace_pars_fragment:dy,envmap_fragment:py,envmap_common_pars_fragment:my,envmap_pars_fragment:gy,envmap_pars_vertex:xy,envmap_physical_pars_fragment:Ry,envmap_vertex:vy,fog_vertex:yy,fog_pars_vertex:_y,fog_fragment:My,fog_pars_fragment:by,gradientmap_pars_fragment:Sy,lightmap_pars_fragment:wy,lights_lambert_fragment:Ey,lights_lambert_pars_fragment:Ty,lights_pars_begin:Ay,lights_toon_fragment:Cy,lights_toon_pars_fragment:Py,lights_phong_fragment:Iy,lights_phong_pars_fragment:Ly,lights_physical_fragment:Ny,lights_physical_pars_fragment:Dy,lights_fragment_begin:Fy,lights_fragment_maps:Uy,lights_fragment_end:Oy,lightprobes_pars_fragment:zy,logdepthbuf_fragment:By,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:Hy,logdepthbuf_vertex:Vy,map_fragment:Gy,map_pars_fragment:Wy,map_particle_fragment:qy,map_particle_pars_fragment:Xy,metalnessmap_fragment:Yy,metalnessmap_pars_fragment:$y,morphinstance_vertex:Zy,morphcolor_vertex:jy,morphnormal_vertex:Jy,morphtarget_pars_vertex:Ky,morphtarget_vertex:Qy,normal_fragment_begin:e_,normal_fragment_maps:t_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:s_,normalmap_pars_fragment:r_,clearcoat_normal_fragment_begin:o_,clearcoat_normal_fragment_maps:a_,clearcoat_pars_fragment:l_,iridescence_pars_fragment:c_,opaque_fragment:u_,packing:h_,premultiplied_alpha_fragment:f_,project_vertex:d_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:v_,shadowmap_pars_vertex:y_,shadowmap_vertex:__,shadowmask_pars_fragment:M_,skinbase_vertex:b_,skinning_pars_vertex:S_,skinning_vertex:w_,skinnormal_vertex:E_,specularmap_fragment:T_,specularmap_pars_fragment:A_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:P_,transmission_pars_fragment:I_,uv_pars_fragment:L_,uv_pars_vertex:N_,uv_vertex:D_,worldpos_vertex:F_,background_vert:U_,background_frag:O_,backgroundCube_vert:z_,backgroundCube_frag:B_,cube_vert:k_,cube_frag:H_,depth_vert:V_,depth_frag:G_,distance_vert:W_,distance_frag:q_,equirect_vert:X_,equirect_frag:Y_,linedashed_vert:$_,linedashed_frag:Z_,meshbasic_vert:j_,meshbasic_frag:J_,meshlambert_vert:K_,meshlambert_frag:Q_,meshmatcap_vert:eM,meshmatcap_frag:tM,meshnormal_vert:nM,meshnormal_frag:iM,meshphong_vert:sM,meshphong_frag:rM,meshphysical_vert:oM,meshphysical_frag:aM,meshtoon_vert:lM,meshtoon_frag:cM,points_vert:uM,points_frag:hM,shadow_vert:fM,shadow_frag:dM,sprite_vert:pM,sprite_frag:mM},Ml=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Va(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Ys});r.uniforms.tEquirect.value=t;let o=new mt(s,r),l=t.minFilter;return t.minFilter===Ii&&(t.minFilter=cn),new Vo(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Zu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vo(1,10,null),this._boxMesh=new mt(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Zs||e.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=k0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=B0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ju(i,e,t){return new Ml(i,{minFilter:Ii,generateMipmaps:e,type:mi,colorSpace:$n,depthBuffer:t})}function jo(i,e,t){return new $t({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:hn,blending:Ys,depthTest:!1,depthWrite:!1})}function B0(i){return jo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function k0(i){return jo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gM=256,H0=256,xM=512,pd=class{constructor(e){this._cubeMapGenerator=new Zu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(vl(6/r),16),gM),l=Math.min(2*o,H0),a=2/l,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ju(o,!1,!1),n.texture.minFilter=cn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vM());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Zs||e.mapping===pr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vl(s),H0),xM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ju(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vM(){return jo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Es={basic:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Vn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Vn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ie(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Vn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Vn([Be.points,Be.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Vn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Vn([Be.common,Be.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Vn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Vn([Be.sprite,Be.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Vn([Be.common,Be.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Vn([Be.lights,Be.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Es.physical={uniforms:Vn([Es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Yu={r:0,b:0,g:0},yM=new qe,ag=new ut;ag.set(-1,0,0,0,1,0,0,0,1);function _M(i,e,t,n,s,r){let o=new Ie(0),l=s===!0?0:1,a,c,u=null,h=0,d=null,f=new WeakMap,x=null;function _(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Zs||p===pr||p===al||p===ll)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(R):b=e.get(b)}return b}function m(R){let b=R.background,p=f.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(R,p));let v=R.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==v){let M=b.image;if(!(M&&(b.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;x===null&&(x=new pd(i)),p.renderTarget=x.fromTexture(b,v,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function g(R){let b=!1,p=_(R);p===null?T(o,l):p&&p.isColor&&(T(p,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(R,b){let p=_(b);p&&p.isCubeTexture?(c===void 0&&(c=new mt(new Ti(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Wr(Es.backgroundCube.uniforms),vertexShader:Es.backgroundCube.vertexShader,fragmentShader:Es.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,M,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yM.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ag),c.material.toneMapped=wt.getTransfer(p.colorSpace)!==Ft,(u!==p||h!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new mt(new vn(2,2),new $t({name:"BackgroundMaterial",uniforms:Wr(Es.background.uniforms),vertexShader:Es.background.vertexShader,fragmentShader:Es.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,a.material.toneMapped=wt.getTransfer(p.colorSpace)!==Ft,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,u=p,h=p.version,d=i.toneMapping),a.layers.enableAll(),R.unshift(a,a.geometry,a.material,0,0,null))}function T(R,b){R.getRGB(Yu,ld(i)),t.buffers.color.setClear(Yu.r,Yu.g,Yu.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(R,b=1){o.set(R),l=b,T(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,T(o,l)},render:g,addToRenderList:w,dispose:E}}function MM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(S,C,A,L,N){let V=!1,B=h(S,L,A,C);r!==B&&(r=B,c(r.object)),V=f(S,L,A,N),V&&x(S,L,A,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,E(S,C,A,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function a(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,C,A,L){let N=L.wireframe===!0,V=n[C.id];V===void 0&&(V={},n[C.id]=V);let B=S.isInstancedMesh===!0?S.id:0,U=V[B];U===void 0&&(U={},V[B]=U);let I=U[A.id];I===void 0&&(I={},U[A.id]=I);let k=I[N];return k===void 0&&(k=d(a()),I[N]=k),k}function d(S){let C=[],A=[],L=[];for(let N=0;N<t;N++)C[N]=0,A[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:A,attributeDivisors:L,object:S,attributes:{},index:null}}function f(S,C,A,L){let N=r.attributes,V=C.attributes,B=0,U=A.getAttributes();for(let I in U)if(U[I].location>=0){let O=N[I],P=V[I];if(P===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(P=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(P=S.instanceColor)),O===void 0||O.attribute!==P||P&&O.data!==P.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function x(S,C,A,L){let N={},V=C.attributes,B=0,U=A.getAttributes();for(let I in U)if(U[I].location>=0){let O=V[I];O===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(O=S.instanceColor));let P={};P.attribute=O,O&&O.data&&(P.data=O.data),N[I]=P,B++}r.attributes=N,r.attributesNum=B,r.index=L}function _(){let S=r.newAttributes;for(let C=0,A=S.length;C<A;C++)S[C]=0}function m(S){g(S,0)}function g(S,C){let A=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;A[S]=1,L[S]===0&&(i.enableVertexAttribArray(S),L[S]=1),N[S]!==C&&(i.vertexAttribDivisor(S,C),N[S]=C)}function w(){let S=r.newAttributes,C=r.enabledAttributes;for(let A=0,L=C.length;A<L;A++)C[A]!==S[A]&&(i.disableVertexAttribArray(A),C[A]=0)}function T(S,C,A,L,N,V,B){B===!0?i.vertexAttribIPointer(S,C,A,N,V):i.vertexAttribPointer(S,C,A,L,N,V)}function E(S,C,A,L){_();let N=L.attributes,V=A.getAttributes(),B=C.defaultAttributeValues;for(let U in V){let I=V[U];if(I.location>=0){let k=N[U];if(k===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),k!==void 0){let O=k.normalized,P=k.itemSize,H=e.get(k);if(H===void 0)continue;let z=H.buffer,W=H.type,X=H.bytesPerElement,$=W===i.INT||W===i.UNSIGNED_INT||k.gpuType===lu;if(k.isInterleavedBufferAttribute){let Y=k.data,K=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,pe=k.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let oe=0;oe<I.locationSize;oe++)g(I.location+oe,Y.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let oe=0;oe<I.locationSize;oe++)m(I.location+oe);i.bindBuffer(i.ARRAY_BUFFER,z);for(let oe=0;oe<I.locationSize;oe++)T(I.location+oe,P/I.locationSize,W,O,K*X,(pe+P/I.locationSize*oe)*X,$)}else{if(k.isInstancedBufferAttribute){for(let Y=0;Y<I.locationSize;Y++)g(I.location+Y,k.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Y=0;Y<I.locationSize;Y++)m(I.location+Y);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Y=0;Y<I.locationSize;Y++)T(I.location+Y,P/I.locationSize,W,O,P*X,P/I.locationSize*Y*X,$)}}else if(B!==void 0){let O=B[U];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(I.location,O);break;case 3:i.vertexAttrib3fv(I.location,O);break;case 4:i.vertexAttrib4fv(I.location,O);break;default:i.vertexAttrib1fv(I.location,O)}}}}w()}function R(){M();for(let S in n){let C=n[S];for(let A in C){let L=C[A];for(let N in L){let V=L[N];for(let B in V)u(V[B].object),delete V[B];delete L[N]}}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let A in C){let L=C[A];for(let N in L){let V=L[N];for(let B in V)u(V[B].object),delete V[B];delete L[N]}}delete n[S.id]}function p(S){for(let C in n){let A=n[C];for(let L in A){let N=A[L];if(N[S.id]===void 0)continue;let V=N[S.id];for(let B in V)u(V[B].object),delete V[B];delete N[S.id]}}}function v(S){for(let C in n){let A=n[C],L=S.isInstancedMesh===!0?S.id:0,N=A[L];if(N!==void 0){for(let V in N){let B=N[V];for(let U in B)u(B[U].object),delete B[U];delete N[V]}delete A[L],Object.keys(A).length===0&&delete n[C]}}}function M(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:M,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function bM(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,u){u!==0&&(i.drawArraysInstanced(n,a,c,u),t.update(c,n,u))}function l(a,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function SM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Li&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let v=p===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Hn&&p!==In&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=a(c);u!==c&&(it("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:E,maxSamples:R,samples:b}}function wM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ji,l=new ut,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let w=r?0:n,T=w*4,E=g.clippingState||null;a.value=E,E=u(x,d,T,f);for(let R=0;R!==T;++R)E[R]=t[R];g.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,x){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=a.value,x!==!0||m===null){let g=f+_*4,w=d.matrixWorldInverse;l.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,E=f;T!==_;++T,E+=4)o.copy(h[T]).applyMatrix4(w,l),o.normal.toArray(m,E),m[E+3]=o.constant}a.value=m,a.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var V0=256,EM=3,TM=20,lg=256,cg=16,AM=3,RM=new q,CM=new Ie,Zo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=RM}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,x=a.autoClearStencil,_=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(e.background=a.getClearColor(CM));let m=new Vo(n,s,u);return m.position.copy(l),m.update(a,e),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=x,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(V0,vl(e))}_fromTexture(e,t){e.mapping===Zs||e.mapping===pr?this._setSize(e.image.length===0?V0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ju(e,!1,!1),n=Math.log2(e)-EM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ju(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=PM(),this._integrationMaterial=IM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cg);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-AM)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(lg*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=LM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function PM(){return jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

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
	`)}function IM(){return jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cg}},`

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
	`)}function LM(){return jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${TM}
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
	`)}function NM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===al||f===ll)if(e.has(d)){let x=e.get(d).texture;return l(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new Ml(x.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),l(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===al||f===ll,_=f===Zs||f===pr;if(x||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Zo(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let w=d.image;return x&&w&&w.height>0||_&&w&&a(w)?(n===null&&(n=new Zo(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function l(d,f){return f===al?d.mapping=Zs:f===ll&&(d.mapping=pr),d}function a(d){let f=0,x=6;for(let _=0;_<x;_++)d[_]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function DM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function FM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function l(x){a(x.target)}function a(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",l),delete s[x.id],o.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(x){let _=x.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(x){let _=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let w=_!==null?_.count:m.count-1,T=m.count>=65535?Ao:To,E=new T(Math.ceil(w/3)*6,1),R=E.array;if(_!==null){let p=_.array;g=_.version;for(let v=0,M=0;v<w;v+=3){let y=p[v+0],S=p[v+1],C=p[v+2];R[M++]=y,R[M++]=S,R[M++]=S,R[M++]=C,R[M++]=C,R[M++]=y}}else{g=m.version;for(let p=0,v=0;p<w;p+=3){let M=p+0,y=p+1,S=p+2;R[v++]=M,R[v++]=y,R[v++]=y,R[v++]=S,R[v++]=S,R[v++]=M}}E.version=g;let b=r.get(x);b&&e.remove(b),r.set(x,E)}function d(x){let _=r.get(x);if(_){let m=x.index;m!==null&&_.version<m.version&&h(x)}else h(x);return r.get(x)}function f(){for(let x in s){let _=s[x].deref();_!==void 0&&a(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function UM(i,e,t){let n;function s(h){n=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function a(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function OM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zM(i,e,t){let n=new WeakMap,s=new at;function r(o,l,a){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(l);if(d===void 0||d.count!==h){let M=function(){p.dispose(),n.delete(l),l.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),_===!0&&(T=3);let E=l.attributes.position.count*T,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let b=new Float32Array(E*R*4*h),p=new Da(b,E,R,h);p.type=In,p.needsUpdate=!0;let v=T*4;for(let y=0;y<h;y++){let S=m[y],C=g[y],A=w[y],L=E*R*4*y;for(let N=0;N<S.count;N++){let V=N*v;f===!0&&(s.fromBufferAttribute(S,N),b[L+V+0]=s.x,b[L+V+1]=s.y,b[L+V+2]=s.z,b[L+V+3]=0),x===!0&&(s.fromBufferAttribute(C,N),b[L+V+4]=s.x,b[L+V+5]=s.y,b[L+V+6]=s.z,b[L+V+7]=0),_===!0&&(s.fromBufferAttribute(A,N),b[L+V+8]=s.x,b[L+V+9]=s.y,b[L+V+10]=s.z,b[L+V+11]=A.itemSize===4?s.w:1)}}d={count:h,texture:p,size:new ye(E,R)},n.set(l,d),l.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let x=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",x),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function BM(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function l(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var kM={[Bf]:"LINEAR_TONE_MAPPING",[kf]:"REINHARD_TONE_MAPPING",[Hf]:"CINEON_TONE_MAPPING",[Vf]:"ACES_FILMIC_TONE_MAPPING",[Wf]:"AGX_TONE_MAPPING",[qf]:"NEUTRAL_TONE_MAPPING",[Gf]:"CUSTOM_TONE_MAPPING"};function HM(i,e,t,n,s,r){let o=new Zn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,u=new dt;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let h=new jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new mt(u,h),f=new kr(-1,1,1,-1,0,1),x=null,_=null,m=!1,g,w=null,T=[],E=!1,R=performance.now();this.setSize=function(b,p){o.setSize(b,p),l!==null&&l.setSize(b,p),a!==null&&a.setSize(b,p);for(let v=0;v<T.length;v++){let M=T[v];M.setSize&&M.setSize(b,p)}},this.setEffects=function(b){T=b,E=T.length>0&&T[0].isRenderPass===!0;let p=o.width,v=o.height;T.length>0&&l===null&&(l=new Zn(p,v,{type:mi,depthBuffer:!1,stencilBuffer:!1}),a=new Zn(p,v,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&T.some(y=>y.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ki(p,v),r===!0&&(c.format=bs,c.type=Gr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let y=0;y<T.length;y++){let S=T[y];S.setSize&&S.setSize(p,v),M&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(c)}},this.begin=function(b,p){if(m||b.toneMapping===Pi&&T.length===0)return!1;if(w=p,p!==null){let v=p.width,M=p.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return E===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Pi,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=g,m=!0;let p=performance.now(),v=(p-R)/1e3;R=p;let M=o,y=l;for(let S=0;S<T.length;S++){let C=T[S];C.enabled!==!1&&(C.render(b,y,M,v),C.needsSwap!==!1&&(M=y,y=y===l?a:l))}if(x!==b.outputColorSpace||_!==b.toneMapping){x=b.outputColorSpace,_=b.toneMapping,h.defines={},wt.getTransfer(x)===Ft&&(h.defines.SRGB_TRANSFER="");let S=kM[_];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(w),b.render(d,f),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var ug=new xn,hg=new Ki(1,1),fg=new Wa(1),dg=new Da,pg=new kc,mg=new Va,G0=[],W0=[],q0=new Float32Array(16),X0=new Float32Array(9),Y0=new Float32Array(4);function Jo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=G0[s];if(r===void 0&&(r=new Float32Array(s),G0[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ku(i,e){let t=W0[e];t===void 0&&(t=new Int32Array(e),W0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function VM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function GM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function qM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function XM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,n))return;Y0.set(n),i.uniformMatrix2fv(this.addr,!1,Y0),bn(t,n)}}function YM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,n))return;X0.set(n),i.uniformMatrix3fv(this.addr,!1,X0),bn(t,n)}}function $M(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,n))return;q0.set(n),i.uniformMatrix4fv(this.addr,!1,q0),bn(t,n)}}function ZM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function JM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function KM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function QM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function Qu(i){return i.version===0&&(i.compareFunction=nd,i.needsUpdate=!0),i}function ib(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qu(hg):r=ug,t.setTexture2D(e||r,s)}function sb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pg,s)}function rb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qu(fg):r=mg,t.setTextureCube(e||r,s)}function ob(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dg,s)}function ab(i){switch(i){case 5126:return VM;case 35664:return GM;case 35665:return WM;case 35666:return qM;case 35674:return XM;case 35675:return YM;case 35676:return $M;case 5124:case 35670:return ZM;case 35667:case 35671:return jM;case 35668:case 35672:return JM;case 35669:case 35673:return KM;case 5125:return QM;case 36294:return eb;case 36295:return tb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return ob}}function lb(i,e){i.uniform1fv(this.addr,e)}function cb(i,e){let t=Jo(e,this.size,2);i.uniform2fv(this.addr,t)}function ub(i,e){let t=Jo(e,this.size,3);i.uniform3fv(this.addr,t)}function hb(i,e){let t=Jo(e,this.size,4);i.uniform4fv(this.addr,t)}function fb(i,e){let t=Jo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function db(i,e){let t=Jo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pb(i,e){let t=Jo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mb(i,e){i.uniform1iv(this.addr,e)}function gb(i,e){i.uniform2iv(this.addr,e)}function xb(i,e){i.uniform3iv(this.addr,e)}function vb(i,e){i.uniform4iv(this.addr,e)}function yb(i,e){i.uniform1uiv(this.addr,e)}function _b(i,e){i.uniform2uiv(this.addr,e)}function Mb(i,e){i.uniform3uiv(this.addr,e)}function bb(i,e){i.uniform4uiv(this.addr,e)}function Sb(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Qu(hg):o=ug;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function wb(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pg,r[o])}function Eb(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Qu(fg):o=mg;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function Tb(i,e,t){let n=this.cache,s=e.length,r=Ku(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dg,r[o])}function Ab(i){switch(i){case 5126:return lb;case 35664:return cb;case 35665:return ub;case 35666:return hb;case 35674:return fb;case 35675:return db;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return xb;case 35669:case 35673:return vb;case 5125:return yb;case 36294:return _b;case 36295:return Mb;case 36296:return bb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return Tb}}var md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ab(t.type)}},gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ab(t.type)}},xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},fd=/(\w+)(\])?(\[|\.)?/g;function $0(i,e){i.seq.push(e),i.map[e.id]=e}function Rb(i,e,t){let n=i.name,s=n.length;for(fd.lastIndex=0;;){let r=fd.exec(n),o=fd.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){$0(t,c===void 0?new md(l,i,e):new gd(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new xd(l),$0(t,h)),t=h}}}var $o=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);Rb(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Z0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cb=37297,Pb=0;function Ib(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var j0=new ut;function Lb(i){wt._getMatrix(j0,wt.workingColorSpace,i);let e=`mat3( ${j0.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case La:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function J0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ib(i.getShaderSource(e),l)}else return r}function Nb(i,e){let t=Lb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Db={[Bf]:"Linear",[kf]:"Reinhard",[Hf]:"Cineon",[Vf]:"ACESFilmic",[Wf]:"AgX",[qf]:"Neutral",[Gf]:"Custom"};function Fb(i,e){let t=Db[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $u=new q;function Ub(){wt.getLuminanceCoefficients($u);let i=$u.x.toFixed(4),e=$u.y.toFixed(4),t=$u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ob(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function zb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function _l(i){return i!==""}function K0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Q0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(i){return i.replace(kb,Hb)}function Hb(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vd(t)}var Vb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(i){return i.replace(Vb,Gb)}function Gb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Wb={[rl]:"SHADOWMAP_TYPE_PCF",[Go]:"SHADOWMAP_TYPE_VSM"};function qb(i){return Wb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xb={[pr]:"ENVMAP_MODE_REFRACTION"};function Yb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $b={[zf]:"ENVMAP_BLENDING_MULTIPLY",[m0]:"ENVMAP_BLENDING_MIX",[g0]:"ENVMAP_BLENDING_ADD"};function Zb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$b[i.combine]||"ENVMAP_BLENDING_NONE"}function jb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=qb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Yb(t),h=Zb(t),d=Ob(t),f=zb(r),x=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_l).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_l).join(`
`),m.length>0&&(m+=`
`)):(_=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),m=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?gt.tonemapping_pars_fragment:"",t.toneMapping!==Pi?Fb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Nb("linearToOutputTexel",t.outputColorSpace),Ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_l).join(`
`)),o=vd(o),o=K0(o,t),o=Q0(o,t),l=vd(l),l=K0(l,t),l=Q0(l,t),o=eg(o),l=eg(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+_+o,T=g+m+l,E=Z0(s,s.VERTEX_SHADER,w),R=Z0(s,s.FRAGMENT_SHADER,T);s.attachShader(x,E),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(y){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(E)||"",A=s.getShaderInfoLog(R)||"",L=S.trim(),N=C.trim(),V=A.trim(),B=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,R);else{let I=J0(s,E,"vertex"),k=J0(s,R,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+L+`
`+I+`
`+k)}else L!==""?it("WebGLProgram: Program Info Log:",L):(N===""||V==="")&&(U=!1);U&&(y.diagnostics={runnable:B,programLog:L,vertexShader:{log:N,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(E),s.deleteShader(R),p=new $o(s,x),v=Bb(s,x)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Cb)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=R,this}var Jb=0,yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _d(e),t.set(e,n)),n}},_d=class{constructor(e){this.id=Jb++,this.code=e,this.usedTimes=0}};function Kb(i){return i===Ss||i===pl||i===ml}function Qb(i,e,t,n,s,r){let o=new Fa,l=new yd,a=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return a.add(p),p===0?"uv":`uv${p}`}function x(p,v,M,y,S,C){let A=y.fog,L=S.geometry,N=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?y.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=e.get(p.envMap||N,V),U=d[p.type],I=n.precision;p.precision!==null&&(I=n.getMaxPrecision(p.precision),I!==p.precision&&it("WebGLProgram.getParameters:",p.precision,"not supported, using",I,"instead."));let k=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,O=k!==void 0?k.length:0,P=0;L.morphAttributes.position!==void 0&&(P=1),L.morphAttributes.normal!==void 0&&(P=2),L.morphAttributes.color!==void 0&&(P=3);let H,z,W,X;if(U){let ze=Es[U];H=ze.vertexShader,z=ze.fragmentShader}else{H=p.vertexShader,z=p.fragmentShader;let ze=l.getVertexShaderStage(p),Mt=l.getFragmentShaderStage(p);l.update(p,ze,Mt),W=ze.id,X=Mt.id}let $=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),K=S.isInstancedMesh===!0,pe=S.isBatchedMesh===!0,oe=!!p.map,ee=!!p.matcap,he=!!B,j=he&&B.isPMREMTexture===!0,ne=!!p.aoMap,se=!!p.lightMap,de=!!p.bumpMap&&p.wireframe===!1,le=!!p.normalMap,Te=!!p.displacementMap,ve=!!p.emissiveMap,Oe=!!p.metalnessMap,Le=!!p.roughnessMap,ke=p.anisotropy>0,J=p.clearcoat>0,xt=p.diffuseRoughness>0,st=p.dispersion>0,et=p.retroreflectivity>0,we=p.iridescence>0,St=p.sheen>0,Ye=p.transmission>0,Ke=ke&&!!p.anisotropyMap,G=J&&!!p.clearcoatMap,D=J&&!!p.clearcoatNormalMap,ie=J&&!!p.clearcoatRoughnessMap,xe=xt&&!!p.diffuseRoughnessMap,me=we&&!!p.iridescenceMap,Se=we&&!!p.iridescenceThicknessMap,ge=St&&!!p.sheenColorMap,te=St&&!!p.sheenRoughnessMap,ue=!!p.specularMap,Ae=!!p.specularColorMap,Ge=!!p.specularIntensityMap,Z=Ye&&!!p.transmissionMap,fe=Ye&&!!p.thicknessMap,_e=!!p.gradientMap,Ee=!!p.alphaMap,Ce=p.alphaTest>0,Pe=!!p.alphaHash,He=!!p.extensions,Me=Pi;p.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Me=i.toneMapping);let vt=j?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,nt={shaderID:U,shaderType:p.type,shaderName:p.name,vertexShader:H,fragmentShader:z,defines:p.defines,customVertexShaderID:W,customFragmentShaderID:X,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:I,batching:pe,batchingColor:pe&&S._colorsTexture!==null,instancing:K,instancingColor:K&&S.instanceColor!==null,instancingMorph:K&&S.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:oe,matcap:ee,envMap:he,envMapMode:he&&B.mapping,envMapPMREM:j,envMapMaxLod:j?vt.length-1:null,envMapSize:j?vt[0].width:null,aoMap:ne,lightMap:se,bumpMap:de,normalMap:le,displacementMap:Te,emissiveMap:ve,normalMapObjectSpace:le&&p.normalMapType===_0,normalMapTangentSpace:le&&p.normalMapType===qu,packedNormalMap:le&&p.normalMapType===qu&&Kb(p.normalMap.format),metalnessMap:Oe,roughnessMap:Le,anisotropy:ke,anisotropyMap:Ke,clearcoat:J,clearcoatMap:G,clearcoatNormalMap:D,clearcoatRoughnessMap:ie,diffuseRoughness:xt,diffuseRoughnessMap:xe,dispersion:st,retroreflection:et,iridescence:we,iridescenceMap:me,iridescenceThicknessMap:Se,sheen:St,sheenColorMap:ge,sheenRoughnessMap:te,specularMap:ue,specularColorMap:Ae,specularIntensityMap:Ge,transmission:Ye,transmissionMap:Z,thicknessMap:fe,gradientMap:_e,opaque:p.transparent===!1&&p.blending===Wo&&p.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ce,alphaHash:Pe,combine:p.combine,mapUv:oe&&f(p.map.channel),aoMapUv:ne&&f(p.aoMap.channel),lightMapUv:se&&f(p.lightMap.channel),bumpMapUv:de&&f(p.bumpMap.channel),normalMapUv:le&&f(p.normalMap.channel),displacementMapUv:Te&&f(p.displacementMap.channel),emissiveMapUv:ve&&f(p.emissiveMap.channel),metalnessMapUv:Oe&&f(p.metalnessMap.channel),roughnessMapUv:Le&&f(p.roughnessMap.channel),anisotropyMapUv:Ke&&f(p.anisotropyMap.channel),clearcoatMapUv:G&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:D&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:me&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(p.sheenRoughnessMap.channel),specularMapUv:ue&&f(p.specularMap.channel),specularColorMapUv:Ae&&f(p.specularColorMap.channel),specularIntensityMapUv:Ge&&f(p.specularIntensityMap.channel),transmissionMapUv:Z&&f(p.transmissionMap.channel),thicknessMapUv:fe&&f(p.thicknessMap.channel),alphaMapUv:Ee&&f(p.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(le||ke),vertexNormals:!!L.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!L.attributes.uv&&(oe||Ee),fog:!!A,useFog:p.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||L.attributes.normal===void 0&&le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:P,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:oe&&p.map.isVideoTexture===!0&&wt.getTransfer(p.map.colorSpace)===Ft,decodeVideoTextureEmissive:ve&&p.emissiveMap.isVideoTexture===!0&&wt.getTransfer(p.emissiveMap.colorSpace)===Ft,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===At,flipSided:p.side===hn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:He&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&p.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return nt.vertexUv1s=a.has(1),nt.vertexUv2s=a.has(2),nt.vertexUv3s=a.has(3),a.clear(),nt}function _(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let M in p.defines)v.push(M),v.push(p.defines[M]);return p.isRawShaderMaterial===!1&&(m(v,p),g(v,p)),v.push(p.customProgramCacheKey),v.join()}function m(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function g(p,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function w(p){let v=d[p.type],M;if(v){let y=Es[v];M=U0.clone(y.uniforms)}else M=p.uniforms;return M}function T(p,v){let M=u.get(v);return M!==void 0?++M.usedTimes:(M=new jb(i,v,p,s),c.push(M),u.set(v,M)),M}function E(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function R(p){l.remove(p)}function b(){l.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:w,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:b}}function eS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ig(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,x,_,m,g){let w=i[e];return w===void 0?(w={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[e]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=x,w.materialVariant=o(d),w.groupOrder=_,w.renderOrder=d.renderOrder,w.z=m,w.group=g),e++,w}function a(d,f,x,_,m,g,w){w.reversedDepth===!0&&(m=-m);let T=l(d,f,x,_,m,g);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):t.push(T)}function c(d,f,x,_,m,g){let w=l(d,f,x,_,m,g);x.transmission>0?n.unshift(w):x.transparent===!0?s.unshift(w):t.unshift(w)}function u(d,f){t.length>1&&t.sort(d||tS),n.length>1&&n.sort(f||ng),s.length>1&&s.sort(f||ng)}function h(){for(let d=e,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:u}}function nS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ig,i.set(n,[o])):s>=r.length?(o=new ig,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function iS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new Ie};break;case"SpotLight":t={position:new q,direction:new q,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function sS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rS=0;function oS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function aS(i){let e=new iS,t=sS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new qe,o=new qe;function l(c){let u=0,h=0,d=0,f=0,x=0,_=0,m=0,g=0,w=0,T=0,E=0,R=0,b=0,p=0,v=0,M=0;c.sort(oS);for(let S=0,C=c.length;S<C;S++){let A=c[S],L=A.color,N=A.intensity,V=A.distance,B=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ss?B=A.shadow.map.texture:B=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=L.r*N,h+=L.g*N,d+=L.b*N;else if(A.isSunLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let I=A.shadow,k=t.get(A);k.shadowIntensity=I.intensity,k.shadowBias=I.bias,k.shadowNormalBias=I.normalBias,k.shadowRadius=I.radius,k.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[x]=k,n.sunShadowMap[x]=B;let O=I.getViewportCount();for(let P=0;P<O;P++)n.sunShadowMatrix[_+P]=I.getMatrix(P),n.sunShadowCascade[_+P]=I._cascadeData[P];_+=O,x++}n.sun[f]=U,f++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let I=A.shadow,k=t.get(A);k.shadowIntensity=I.intensity,k.shadowBias=I.bias,k.shadowNormalBias=I.normalBias,k.shadowRadius=I.radius,k.shadowMapSize=I.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=A.shadow.matrix,R++}n.directional[m]=U,m++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(L).multiplyScalar(N),U.distance=V,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[w]=U;let I=A.shadow;if(A.map&&(n.spotLightMap[v]=A.map,v++,I.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[w]=I.matrix,A.castShadow){let k=t.get(A);k.shadowIntensity=I.intensity,k.shadowBias=I.bias,k.shadowNormalBias=I.normalBias,k.shadowRadius=I.radius,k.shadowMapSize=I.mapSize,n.spotShadow[w]=k,n.spotShadowMap[w]=B,p++}w++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(L).multiplyScalar(N),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[T]=U,T++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let I=A.shadow,k=t.get(A);k.shadowIntensity=I.intensity,k.shadowBias=I.bias,k.shadowNormalBias=I.normalBias,k.shadowRadius=I.radius,k.shadowMapSize=I.mapSize,k.shadowCameraNear=I.camera.near,k.shadowCameraFar=I.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=U,g++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(N),U.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[E]=U,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let y=n.hash;(y.sunLength!==f||y.directionalLength!==m||y.pointLength!==g||y.spotLength!==w||y.rectAreaLength!==T||y.hemiLength!==E||y.numSunShadows!==x||y.numDirectionalShadows!==R||y.numPointShadows!==b||y.numSpotShadows!==p||y.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=w,n.rectArea.length=T,n.point.length=g,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-M,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=M,y.sunLength=f,y.directionalLength=m,y.pointLength=g,y.spotLength=w,y.rectAreaLength=T,y.hemiLength=E,y.numSunShadows=x,y.numDirectionalShadows=R,y.numPointShadows=b,y.numSpotShadows=p,y.numSpotMaps=v,n.version=rS++)}function a(c,u){let h=0,d=0,f=0,x=0,_=0,m=0,g=u.matrixWorldInverse;for(let w=0,T=c.length;w<T;w++){let E=c[w];if(E.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),h++}else if(E.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(E.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),x++}else if(E.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function sg(i){let e=new aS(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){n.push(h)}function a(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function lS(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new sg(i),e.set(s,[l])):r>=o.length?(l=new sg(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var cS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uS=`uniform sampler2D shadow_pass;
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
}`,hS=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],fS=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],rg=new qe,yl=new q,dd=new q;function dS(i,e,t){let n=new cr,s=new ye,r=new ye,o=new at,l=new Jc,a=new Kc,c={},u=t.maxTextureSize,h={[Ci]:hn,[hn]:Ci,[At]:At},d=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:cS,fragmentShader:uS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new dt;x.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let g=this.type;this.render=function(b,p,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Km&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rl);let M=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ys),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let A=g!==this.type;A&&p.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=b.length;L<N;L++){let V=b[L],B=V.shadow;if(B===void 0){it("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let U=B.getFrameExtents();s.multiply(U),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/U.x),s.x=r.x*U.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/U.y),s.y=r.y*U.y,B.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=I,B.map===null||A===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Go){if(V.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Zn(s.x,s.y,{format:Ss,type:mi,minFilter:cn,magFilter:cn,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Ki(s.x,s.y,In),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=ps,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ot,B.map.depthTexture.magFilter=Ot}else V.isPointLight?(B.map=new Ml(s.x),B.map.depthTexture=new Wa(s.x,es)):(B.map=new Zn(s.x,s.y),B.map.depthTexture=new Ki(s.x,s.y,es)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=ps,this.type===rl?(B.map.depthTexture.compareFunction=I?td:ed,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ot,B.map.depthTexture.magFilter=Ot);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let k=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,v);let O=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let P=0;P<k;P++){let H=B.getCamera(P);if(V.isPointLight){let z=B.camera,W=B.matrix,X=V.distance||z.far;X!==z.far&&(z.far=X,z.updateProjectionMatrix()),yl.setFromMatrixPosition(V.matrixWorld),z.position.copy(yl),dd.copy(z.position),dd.add(hS[P]),z.up.copy(fS[P]),z.lookAt(dd),z.updateMatrixWorld(),W.makeTranslation(-yl.x,-yl.y,-yl.z),rg.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(rg,z.coordinateSystem,z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,P),i.clear();else{P===0&&(i.setRenderTarget(B.map),i.clear());let z=B.getViewport(P);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),C.viewport(o)}n=B.getFrustum(P),E(p,v,H,V,O,this.type)}B.isPointLightShadow!==!0&&this.type===Go&&w(B,v),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,S)};function w(b,p){let v=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Zn(s.x,s.y,{format:Ss,type:mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,v,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,v,f,_,null)}function T(b,p,v,M){let y=null,S=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(S!==void 0)y=S;else if(y=v.isPointLight===!0?a:l,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let C=y.uuid,A=p.uuid,L=c[C];L===void 0&&(L={},c[C]=L);let N=L[A];N===void 0&&(N=y.clone(),L[A]=N,p.addEventListener("dispose",R)),y=N}if(y.visible=p.visible,y.wireframe=p.wireframe,M===Go?y.side=p.shadowSide!==null?p.shadowSide:p.side:y.side=p.shadowSide!==null?p.shadowSide:h[p.side],y.alphaMap=p.alphaMap,y.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,y.map=p.map,y.clipShadows=p.clipShadows,y.clippingPlanes=p.clippingPlanes,y.clipIntersection=p.clipIntersection,y.displacementMap=p.displacementMap,y.displacementScale=p.displacementScale,y.displacementBias=p.displacementBias,y.wireframeLinewidth=p.wireframeLinewidth,y.linewidth=p.linewidth,v.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let C=i.properties.get(y);C.light=v}return y}function E(b,p,v,M,y,S){if(b.visible===!1)return;if(b.layers.test(y)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Go)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let L=e.update(b),N=b.material;if(Array.isArray(N)){let V=L.groups;for(let B=0,U=V.length;B<U;B++){let I=V[B],k=N[I.materialIndex];if(k&&k.visible){let O=T(b,k,M,S);b.onBeforeShadow(i,b,p,v,L,O,I),i.renderBufferDirect(v,null,L,O,b,I),b.onAfterShadow(i,b,p,v,L,O,I)}}}else if(N.visible){let V=T(b,N,M,S);b.onBeforeShadow(i,b,p,v,L,V,null),i.renderBufferDirect(v,null,L,V,b,null),b.onAfterShadow(i,b,p,v,L,V,null)}}let A=b.children;for(let L=0,N=A.length;L<N;L++)E(A[L],p,v,M,y,S)}function R(b){b.target.removeEventListener("dispose",R);for(let v in c){let M=c[v],y=b.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}function pS(i,e){function t(){let Z=!1,fe=new at,_e=null,Ee=new at(0,0,0,0);return{setMask:function(Ce){_e!==Ce&&!Z&&(i.colorMask(Ce,Ce,Ce,Ce),_e=Ce)},setLocked:function(Ce){Z=Ce},setClear:function(Ce,Pe,He,Me,vt){vt===!0&&(Ce*=Me,Pe*=Me,He*=Me),fe.set(Ce,Pe,He,Me),Ee.equals(fe)===!1&&(i.clearColor(Ce,Pe,He,Me),Ee.copy(fe))},reset:function(){Z=!1,_e=null,Ee.set(-1,0,0,0)}}}function n(){let Z=!1,fe=!1,_e=null,Ee=null,Ce=null;return{setReversed:function(Pe){if(fe!==Pe){let He=e.get("EXT_clip_control");Pe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),fe=Pe;let Me=Ce;Ce=null,this.setClear(Me)}},getReversed:function(){return fe},setTest:function(Pe){Pe?Y(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Pe){_e!==Pe&&!Z&&(i.depthMask(Pe),_e=Pe)},setFunc:function(Pe){if(fe&&(Pe=P0[Pe]),Ee!==Pe){switch(Pe){case Ic:i.depthFunc(i.NEVER);break;case Lc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case yo:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Pe}},setLocked:function(Pe){Z=Pe},setClear:function(Pe){Ce!==Pe&&(Ce=Pe,fe&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){Z=!1,_e=null,Ee=null,Ce=null,fe=!1}}}function s(){let Z=!1,fe=null,_e=null,Ee=null,Ce=null,Pe=null,He=null,Me=null,vt=null;return{setTest:function(nt){Z||(nt?Y(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(nt){fe!==nt&&!Z&&(i.stencilMask(nt),fe=nt)},setFunc:function(nt,ze,Mt){(_e!==nt||Ee!==ze||Ce!==Mt)&&(i.stencilFunc(nt,ze,Mt),_e=nt,Ee=ze,Ce=Mt)},setOp:function(nt,ze,Mt){(Pe!==nt||He!==ze||Me!==Mt)&&(i.stencilOp(nt,ze,Mt),Pe=nt,He=ze,Me=Mt)},setLocked:function(nt){Z=nt},setClear:function(nt){vt!==nt&&(i.clearStencil(nt),vt=nt)},reset:function(){Z=!1,fe=null,_e=null,Ee=null,Ce=null,Pe=null,He=null,Me=null,vt=null}}}let r=new t,o=new n,l=new s,a={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],_=null,m=!1,g=null,w=null,T=null,E=null,R=null,b=null,p=null,v=new Ie(0,0,0),M=0,y=!1,S=null,C=null,A=null,L=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,U=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(I)[1]),B=U>=1):I.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),B=U>=2);let k=null,O={},P=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),z=new at().fromArray(P),W=new at().fromArray(H);function X(Z,fe,_e,Ee){let Ce=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(Z,Pe),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<_e;He++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(fe+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Pe}let $={};$[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Y(i.DEPTH_TEST),o.setFunc(yo),le(!1),Te(Nf),Y(i.CULL_FACE),se(Ys);function Y(Z){u[Z]!==!0&&(i.enable(Z),u[Z]=!0)}function K(Z){u[Z]!==!1&&(i.disable(Z),u[Z]=!1)}function pe(Z,fe){return Z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===fe&&d[i.READ_FRAMEBUFFER]===fe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,fe),d[i.DRAW_FRAMEBUFFER]=fe,d[i.READ_FRAMEBUFFER]=fe,!0):d[Z]===fe?!1:(i.bindFramebuffer(Z,fe),d[Z]=fe,!0)}function oe(Z){return Z===i.FRAMEBUFFER&&(Z=i.DRAW_FRAMEBUFFER),d[Z]||null}function ee(Z,fe){let _e=x,Ee=!1;if(Z){_e=f.get(fe),_e===void 0&&(_e=[],f.set(fe,_e));let Ce=Z.textures;if(_e.length!==Ce.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,He=Ce.length;Pe<He;Pe++)_e[Pe]=i.COLOR_ATTACHMENT0+Pe;_e.length=Ce.length,Ee=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(_e)}function he(Z){return _!==Z?(i.useProgram(Z),_=Z,!0):!1}let j={[Vr]:i.FUNC_ADD,[Qm]:i.FUNC_SUBTRACT,[e0]:i.FUNC_REVERSE_SUBTRACT};j[t0]=i.MIN,j[n0]=i.MAX;let ne={[i0]:i.ZERO,[Ms]:i.ONE,[s0]:i.SRC_COLOR,[Of]:i.SRC_ALPHA,[u0]:i.SRC_ALPHA_SATURATE,[l0]:i.DST_COLOR,[o0]:i.DST_ALPHA,[r0]:i.ONE_MINUS_SRC_COLOR,[dr]:i.ONE_MINUS_SRC_ALPHA,[c0]:i.ONE_MINUS_DST_COLOR,[a0]:i.ONE_MINUS_DST_ALPHA,[h0]:i.CONSTANT_COLOR,[f0]:i.ONE_MINUS_CONSTANT_COLOR,[d0]:i.CONSTANT_ALPHA,[p0]:i.ONE_MINUS_CONSTANT_ALPHA};function se(Z,fe,_e,Ee,Ce,Pe,He,Me,vt,nt){if(Z===Ys){m===!0&&(K(i.BLEND),m=!1);return}if(m===!1&&(Y(i.BLEND),m=!0),Z!==$s){if(Z!==g||nt!==y){if((w!==Vr||R!==Vr)&&(i.blendEquation(i.FUNC_ADD),w=Vr,R=Vr),nt)switch(Z){case Wo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.ONE,i.ONE);break;case Ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ff:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uf:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",Z);break}T=null,E=null,b=null,p=null,v.set(0,0,0),M=0,g=Z,y=nt}return}Ce=Ce||fe,Pe=Pe||_e,He=He||Ee,(fe!==w||Ce!==R)&&(i.blendEquationSeparate(j[fe],j[Ce]),w=fe,R=Ce),(_e!==T||Ee!==E||Pe!==b||He!==p)&&(i.blendFuncSeparate(ne[_e],ne[Ee],ne[Pe],ne[He]),T=_e,E=Ee,b=Pe,p=He),(Me.equals(v)===!1||vt!==M)&&(i.blendColor(Me.r,Me.g,Me.b,vt),v.copy(Me),M=vt),g=Z,y=!1}function de(Z,fe){Z.side===At?K(i.CULL_FACE):Y(i.CULL_FACE);let _e=Z.side===hn;fe&&(_e=!_e),le(_e),Z.blending===Wo&&Z.transparent===!1?se(Ys):se(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Ee=Z.stencilWrite;l.setTest(Ee),Ee&&(l.setMask(Z.stencilWriteMask),l.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),l.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Oe(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(Z){S!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),S=Z)}function Te(Z){Z!==jm?(Y(i.CULL_FACE),Z!==C&&(Z===Nf?i.cullFace(i.BACK):Z===Jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),C=Z}function ve(Z){Z!==A&&(B&&i.lineWidth(Z),A=Z)}function Oe(Z,fe,_e){Z?(Y(i.POLYGON_OFFSET_FILL),(L!==fe||N!==_e)&&(L=fe,N=_e,o.getReversed()&&(fe=-fe,_e=-_e),i.polygonOffset(fe,_e))):K(i.POLYGON_OFFSET_FILL)}function Le(Z){Z?Y(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function ke(Z){Z===void 0&&(Z=i.TEXTURE0+V-1),k!==Z&&(i.activeTexture(Z),k=Z)}function J(Z,fe,_e){_e===void 0&&(k===null?_e=i.TEXTURE0+V-1:_e=k);let Ee=O[_e];Ee===void 0&&(Ee={type:void 0,texture:void 0},O[_e]=Ee),(Ee.type!==Z||Ee.texture!==fe)&&(k!==_e&&(i.activeTexture(_e),k=_e),i.bindTexture(Z,fe||$[Z]),Ee.type=Z,Ee.texture=fe)}function xt(){let Z=O[k];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(Z){lt("WebGLState:",Z)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(Z){lt("WebGLState:",Z)}}function we(){try{i.texSubImage2D(...arguments)}catch(Z){lt("WebGLState:",Z)}}function St(){try{i.texSubImage3D(...arguments)}catch(Z){lt("WebGLState:",Z)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){lt("WebGLState:",Z)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){lt("WebGLState:",Z)}}function G(){try{i.texStorage2D(...arguments)}catch(Z){lt("WebGLState:",Z)}}function D(){try{i.texStorage3D(...arguments)}catch(Z){lt("WebGLState:",Z)}}function ie(){try{i.texImage2D(...arguments)}catch(Z){lt("WebGLState:",Z)}}function xe(){try{i.texImage3D(...arguments)}catch(Z){lt("WebGLState:",Z)}}function me(Z){return h[Z]!==void 0?h[Z]:i.getParameter(Z)}function Se(Z,fe){h[Z]!==fe&&(i.pixelStorei(Z,fe),h[Z]=fe)}function ge(Z){z.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),z.copy(Z))}function te(Z){W.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),W.copy(Z))}function ue(Z,fe){let _e=c.get(fe);_e===void 0&&(_e=new WeakMap,c.set(fe,_e));let Ee=_e.get(Z);Ee===void 0&&(Ee=i.getUniformBlockIndex(fe,Z.name),i.uniformBlockBinding(fe,Ee,Ee),_e.set(Z,Ee))}function Ae(Z,fe,_e){let Ce=c.get(fe).get(Z);a[Ce]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,_e),a[Ce]=_e)}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,O={},d={},a={},f=new WeakMap,x=[],_=null,m=!1,g=null,w=null,T=null,E=null,R=null,b=null,p=null,v=new Ie(0,0,0),M=0,y=!1,S=null,C=null,A=null,L=null,N=null,z.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Y,disable:K,bindFramebuffer:pe,getBoundFramebuffer:oe,drawBuffers:ee,useProgram:he,setBlending:se,setMaterial:de,setFlipSided:le,setCullFace:Te,setLineWidth:ve,setPolygonOffset:Oe,setScissorTest:Le,activeTexture:ke,bindTexture:J,unbindTexture:xt,compressedTexImage2D:st,compressedTexImage3D:et,texImage2D:ie,texImage3D:xe,pixelStorei:Se,getParameter:me,updateUBOMapping:ue,uniformBlockBinding:Ae,texStorage2D:G,texStorage3D:D,texSubImage2D:we,texSubImage3D:St,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Ke,scissor:ge,viewport:te,reset:Ge}}function mS(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,_=new FinalizationRegistry(G=>x.delete(G)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(G,D){return m?new OffscreenCanvas(G,D):bo("canvas")}function w(G,D,ie){let xe=1,me=Ke(G);if((me.width>ie||me.height>ie)&&(xe=ie/Math.max(me.width,me.height)),xe<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Se=Math.floor(xe*me.width),ge=Math.floor(xe*me.height);d===void 0&&(d=g(Se,ge));let te=D?g(Se,ge):d;return te.width=Se,te.height=ge,te.getContext("2d").drawImage(G,0,0,Se,ge),it("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Se+"x"+ge+")."),te}else return"data"in G&&it("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),G;return G}function T(G){return G.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:G.generateMipmaps}function E(G){i.generateMipmap(G)}function R(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(G,D,ie,xe,me,Se=!1){if(G!==null){if(i[G]!==void 0)return i[G];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let ge;xe&&(ge=e.get("EXT_texture_norm16"),ge||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=D;if(D===i.RED&&(ie===i.FLOAT&&(te=i.R32F),ie===i.HALF_FLOAT&&(te=i.R16F),ie===i.UNSIGNED_BYTE&&(te=i.R8),ie===i.UNSIGNED_SHORT&&ge&&(te=ge.R16_EXT),ie===i.SHORT&&ge&&(te=ge.R16_SNORM_EXT)),D===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(te=i.R8UI),ie===i.UNSIGNED_SHORT&&(te=i.R16UI),ie===i.UNSIGNED_INT&&(te=i.R32UI),ie===i.BYTE&&(te=i.R8I),ie===i.SHORT&&(te=i.R16I),ie===i.INT&&(te=i.R32I)),D===i.RG&&(ie===i.FLOAT&&(te=i.RG32F),ie===i.HALF_FLOAT&&(te=i.RG16F),ie===i.UNSIGNED_BYTE&&(te=i.RG8),ie===i.UNSIGNED_SHORT&&ge&&(te=ge.RG16_EXT),ie===i.SHORT&&ge&&(te=ge.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(te=i.RG8UI),ie===i.UNSIGNED_SHORT&&(te=i.RG16UI),ie===i.UNSIGNED_INT&&(te=i.RG32UI),ie===i.BYTE&&(te=i.RG8I),ie===i.SHORT&&(te=i.RG16I),ie===i.INT&&(te=i.RG32I)),D===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(te=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(te=i.RGB16UI),ie===i.UNSIGNED_INT&&(te=i.RGB32UI),ie===i.BYTE&&(te=i.RGB8I),ie===i.SHORT&&(te=i.RGB16I),ie===i.INT&&(te=i.RGB32I)),D===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),ie===i.UNSIGNED_INT&&(te=i.RGBA32UI),ie===i.BYTE&&(te=i.RGBA8I),ie===i.SHORT&&(te=i.RGBA16I),ie===i.INT&&(te=i.RGBA32I)),D===i.RGB&&(ie===i.UNSIGNED_SHORT&&ge&&(te=ge.RGB16_EXT),ie===i.SHORT&&ge&&(te=ge.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),D===i.RGBA){let ue=Se?La:wt.getTransfer(me);ie===i.FLOAT&&(te=i.RGBA32F),ie===i.HALF_FLOAT&&(te=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(te=ue===Ft?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&ge&&(te=ge.RGBA16_EXT),ie===i.SHORT&&ge&&(te=ge.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function p(G,D){let ie;return G?D===null||D===es||D===Gr?ie=i.DEPTH24_STENCIL8:D===In?ie=i.DEPTH32F_STENCIL8:D===Xo&&(ie=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===es||D===Gr?ie=i.DEPTH_COMPONENT24:D===In?ie=i.DEPTH_COMPONENT32F:D===Xo&&(ie=i.DEPTH_COMPONENT16),ie}function v(G,D){return T(G)===!0||G.isFramebufferTexture&&G.minFilter!==Ot&&G.minFilter!==cn?Math.log2(Math.max(D.width,D.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?D.mipmaps.length:1}function M(G){let D=new WeakRef(G);n.get(G).__ref=D,x.add(D),_.register(G,D,D)}function y(G){let D=n.get(G).__ref;D!==void 0&&(x.delete(D),_.unregister(D))}function S(G){A(G.target)}function C(G){L(G.target)}function A(G){G.removeEventListener("dispose",S),y(G),V(G),G.isVideoTexture&&u.delete(G),G.isHTMLTexture&&h.delete(G)}function L(G){G.removeEventListener("dispose",C),y(G),U(G)}function N(){for(let G of x){let D=G.deref();D!==void 0&&(D.isRenderTarget===!0?L(D):A(D))}x.clear(),h.clear()}function V(G){let D=n.get(G);if(D.__webglInit===void 0)return;let ie=G.source,xe=f.get(ie);if(xe){let me=xe[D.__cacheKey];me.usedTimes--,me.usedTimes===0&&B(G),Object.keys(xe).length===0&&f.delete(ie)}n.remove(G)}function B(G){let D=n.get(G);i.deleteTexture(D.__webglTexture);let ie=G.source,xe=f.get(ie);delete xe[D.__cacheKey],o.memory.textures--}function U(G){let D=n.get(G);D.__depthDisposeCallback&&D.__depthDisposeCallback();let ie=G.depthTexture;if(ie&&ie.renderTarget===G&&A(ie),G.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(D.__webglFramebuffer[me]))for(let Se=0;Se<D.__webglFramebuffer[me].length;Se++)i.deleteFramebuffer(D.__webglFramebuffer[me][Se]);else i.deleteFramebuffer(D.__webglFramebuffer[me]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[me])}else{if(Array.isArray(D.__webglFramebuffer))for(let me=0;me<D.__webglFramebuffer.length;me++)i.deleteFramebuffer(D.__webglFramebuffer[me]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let me=0;me<D.__webglColorRenderbuffer.length;me++)D.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[me]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let xe=G.textures;for(let me=0,Se=xe.length;me<Se;me++){let ge=n.get(xe[me]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(xe[me])}n.remove(G)}let I=0;function k(){I=0}function O(){return I}function P(G){I=G}function H(){let G=I;return G>=s.maxTextures&&it("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,G}function z(G){let D=[];return D.push(G.wrapS),D.push(G.wrapT),D.push(G.wrapR||0),D.push(G.magFilter),D.push(G.minFilter),D.push(G.anisotropy),D.push(G.internalFormat),D.push(G.format),D.push(G.type),D.push(G.generateMipmaps),D.push(G.mipmapsAutoUpdate),D.push(G.premultiplyAlpha),D.push(G.flipY),D.push(G.unpackAlignment),D.push(G.colorSpace),D.join()}function W(G,D){let ie=n.get(G);if(G.isVideoTexture&&St(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ie.__version!==G.version){let xe=G.image;if(xe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{se(ie,G,D);return}}else G.isExternalTexture&&(ie.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+D)}function X(G,D){let ie=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ie.__version!==G.version){se(ie,G,D);return}else G.isExternalTexture&&(ie.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+D)}function $(G,D){let ie=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ie.__version!==G.version){se(ie,G,D);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+D)}function Y(G,D){let ie=n.get(G);if(G.version>0&&ie.__version!==G.version){de(ie,G,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+D)}let K={[hi]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},pe={[Ot]:i.NEAREST,[qo]:i.NEAREST_MIPMAP_NEAREST,[cl]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[au]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},oe={[b0]:i.NEVER,[nd]:i.ALWAYS,[S0]:i.LESS,[ed]:i.LEQUAL,[w0]:i.EQUAL,[td]:i.GEQUAL,[E0]:i.GREATER,[T0]:i.NOTEQUAL};function ee(G,D){let ie=D.magFilter,xe=D.minFilter;if(D.type===In&&D.format!==ps&&D.format!==bs&&e.has("OES_texture_float_linear")===!1&&((ie!==Ot||xe!==Ot&&xe!==qo)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=Ot,xe=xe!==Ot&&xe!==cn&&D.mipmaps.length>0?qo:Ot),i.texParameteri(G,i.TEXTURE_WRAP_S,K[D.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,K[D.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,K[D.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,pe[ie]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,pe[xe]),D.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,oe[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Ot||D.minFilter!==cl&&D.minFilter!==Ii||D.type===In&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(G,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function he(G,D){let ie=!1;G.__webglInit===void 0&&(G.__webglInit=!0,D.addEventListener("dispose",S),M(D));let xe=D.source,me=f.get(xe);me===void 0&&(me={},f.set(xe,me));let Se=z(D);if(Se!==G.__cacheKey){me[Se]===void 0&&(me[Se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),me[Se].usedTimes++;let ge=me[G.__cacheKey];ge!==void 0&&(me[G.__cacheKey].usedTimes--,ge.usedTimes===0&&B(D)),G.__cacheKey=Se,G.__webglTexture=me[Se].texture}return ie}function j(G,D,ie){return Math.floor(Math.floor(G/ie)/D)}function ne(G,D,ie,xe){let Se=G.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,ie,xe,D.data);else{Se.sort((Ge,Z)=>Ge.start-Z.start);let ge=0;for(let Ge=1;Ge<Se.length;Ge++){let Z=Se[ge],fe=Se[Ge],_e=Z.start+Z.count,Ee=j(fe.start,D.width,4),Ce=j(Z.start,D.width,4);fe.start<=_e+1&&Ee===Ce&&j(fe.start+fe.count-1,D.width,4)===Ee?Z.count=Math.max(Z.count,fe.start+fe.count-Z.start):(++ge,Se[ge]=fe)}Se.length=ge+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let Ge=0,Z=Se.length;Ge<Z;Ge++){let fe=Se[Ge],_e=Math.floor(fe.start/4),Ee=Math.ceil(fe.count/4),Ce=_e%D.width,Pe=Math.floor(_e/D.width),He=Ee,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Pe,He,Me,ie,xe,D.data)}G.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function se(G,D,ie){let xe=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(xe=i.TEXTURE_3D);let me=he(G,D),Se=D.source;t.bindTexture(xe,G.__webglTexture,i.TEXTURE0+ie);let ge=n.get(Se);if(Se.version!==ge.__version||me===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let Me=wt.getPrimaries(wt.workingColorSpace),vt=D.colorSpace===yn?null:wt.getPrimaries(D.colorSpace),nt=D.colorSpace===yn||Me===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let ue=w(D.image,!1,s.maxTextureSize);ue=Ye(D,ue);let Ae=r.convert(D.format,D.colorSpace),Ge=r.convert(D.type),Z=b(D.internalFormat,Ae,Ge,D.normalized,D.colorSpace,D.isVideoTexture);ee(xe,D);let fe,_e=D.mipmaps,Ee=D.isVideoTexture!==!0,Ce=ge.__version===void 0||me===!0,Pe=Se.dataReady,He=v(D,ue);if(D.isDepthTexture)Z=p(D.format===bs,D.type),Ce&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,Z,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Z,ue.width,ue.height,0,Ae,Ge,null));else if(D.isDataTexture)if(_e.length>0){Ee&&Ce&&t.texStorage2D(i.TEXTURE_2D,He,Z,_e[0].width,_e[0].height);for(let Me=0,vt=_e.length;Me<vt;Me++)fe=_e[Me],Ee?Pe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,fe.width,fe.height,Ae,Ge,fe.data):t.texImage2D(i.TEXTURE_2D,Me,Z,fe.width,fe.height,0,Ae,Ge,fe.data);D.generateMipmaps=!1}else Ee?(Ce&&t.texStorage2D(i.TEXTURE_2D,He,Z,ue.width,ue.height),Pe&&ne(D,ue,Ae,Ge)):t.texImage2D(i.TEXTURE_2D,0,Z,ue.width,ue.height,0,Ae,Ge,ue.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Ee&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,Z,_e[0].width,_e[0].height,ue.depth);for(let Me=0,vt=_e.length;Me<vt;Me++)if(fe=_e[Me],D.format!==Li)if(Ae!==null)if(Ee){if(Pe)if(D.layerUpdates.size>0){let nt=hd(fe.width,fe.height,D.format,D.type);for(let ze of D.layerUpdates){let Mt=fe.data.subarray(ze*nt/fe.data.BYTES_PER_ELEMENT,(ze+1)*nt/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,ze,fe.width,fe.height,1,Ae,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,fe.width,fe.height,ue.depth,Ae,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Z,fe.width,fe.height,ue.depth,0,fe.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,fe.width,fe.height,ue.depth,Ae,Ge,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Z,fe.width,fe.height,ue.depth,0,Ae,Ge,fe.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{Ee&&Ce&&t.texStorage2D(i.TEXTURE_2D,He,Z,_e[0].width,_e[0].height);for(let Me=0,vt=_e.length;Me<vt;Me++)fe=_e[Me],D.format!==Li?Ae!==null?Ee?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,fe.width,fe.height,Ae,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Z,fe.width,fe.height,0,fe.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Pe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,fe.width,fe.height,Ae,Ge,fe.data):t.texImage2D(i.TEXTURE_2D,Me,Z,fe.width,fe.height,0,Ae,Ge,fe.data)}else if(D.isDataArrayTexture)if(Ee){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,Z,ue.width,ue.height,ue.depth),Pe)if(D.layerUpdates.size>0){let Me=hd(ue.width,ue.height,D.format,D.type);for(let vt of D.layerUpdates){let nt=ue.data.subarray(vt*Me/ue.data.BYTES_PER_ELEMENT,(vt+1)*Me/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,ue.width,ue.height,1,Ae,Ge,nt)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ae,Ge,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,ue.width,ue.height,ue.depth,0,Ae,Ge,ue.data);else if(D.isData3DTexture)Ee?(Ce&&t.texStorage3D(i.TEXTURE_3D,He,Z,ue.width,ue.height,ue.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ae,Ge,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Z,ue.width,ue.height,ue.depth,0,Ae,Ge,ue.data);else if(D.isFramebufferTexture){if(Ce)if(Ee)t.texStorage2D(i.TEXTURE_2D,He,Z,ue.width,ue.height);else{let Me=ue.width,vt=ue.height;for(let nt=0;nt<He;nt++)t.texImage2D(i.TEXTURE_2D,nt,Z,Me,vt,0,Ae,Ge,null),Me>>=1,vt>>=1}}else if(D.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==Me){Me.appendChild(ue),h.add(D),Me.onpaint=Mt=>{let fn=Mt.changedElements;for(let qi of h)fn.includes(qi.image)&&(qi.needsUpdate=!0)},Me.requestPaint();return}let vt;try{vt=Me.getElementImageDefaultSize(ue)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;Me.requestPaint();return}let nt=Math.ceil(vt.width),ze=Math.ceil(vt.height);if(nt===0||ze===0)return;(Ce||G.__width!==nt||G.__height!==ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,nt,ze,0,i.RGBA,i.UNSIGNED_BYTE,null),G.__width=nt,G.__height=ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:nt,height:ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Ee&&Ce){let Me=Ke(_e[0]);t.texStorage2D(i.TEXTURE_2D,He,Z,Me.width,Me.height)}for(let Me=0,vt=_e.length;Me<vt;Me++)fe=_e[Me],Ee?Pe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ae,Ge,fe):t.texImage2D(i.TEXTURE_2D,Me,Z,Ae,Ge,fe);D.generateMipmaps=!1}else if(Ee){if(Ce){let Me=Ke(ue);t.texStorage2D(i.TEXTURE_2D,He,Z,Me.width,Me.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ge,ue)}else t.texImage2D(i.TEXTURE_2D,0,Z,Ae,Ge,ue);T(D)&&D.mipmapsAutoUpdate===!0&&E(xe),ge.__version=Se.version,D.onUpdate&&D.onUpdate(D)}G.__version=D.version}function de(G,D,ie){if(D.image.length!==6)return;let xe=he(G,D),me=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+ie);let Se=n.get(me);if(me.version!==Se.__version||xe===!0){t.activeTexture(i.TEXTURE0+ie);let ge=wt.getPrimaries(wt.workingColorSpace),te=D.colorSpace===yn?null:wt.getPrimaries(D.colorSpace),ue=D.colorSpace===yn||ge===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ae=D.isCompressedTexture||D.image[0].isCompressedTexture,Ge=D.image[0]&&D.image[0].isDataTexture,Z=[];for(let ze=0;ze<6;ze++)!Ae&&!Ge?Z[ze]=w(D.image[ze],!0,s.maxCubemapSize):Z[ze]=Ge?D.image[ze].image:D.image[ze],Z[ze]=Ye(D,Z[ze]);let fe=Z[0],_e=r.convert(D.format,D.colorSpace),Ee=r.convert(D.type),Ce=b(D.internalFormat,_e,Ee,D.normalized,D.colorSpace),Pe=D.isVideoTexture!==!0,He=Se.__version===void 0||xe===!0,Me=me.dataReady,vt=v(D,fe);ee(i.TEXTURE_CUBE_MAP,D);let nt;if(D.isDepthTexture){if(Ce=p(D.format===bs,D.type),He)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,fe.width,fe.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ce,fe.width,fe.height,0,_e,Ee,null)}else if(Ae){Pe&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Ce,fe.width,fe.height);for(let ze=0;ze<6;ze++){nt=Z[ze].mipmaps;for(let Mt=0;Mt<nt.length;Mt++){let fn=nt[Mt];D.format!==Li?_e!==null?Pe?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Mt,0,0,fn.width,fn.height,_e,fn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Mt,Ce,fn.width,fn.height,0,fn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Mt,0,0,fn.width,fn.height,_e,Ee,fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Mt,Ce,fn.width,fn.height,0,_e,Ee,fn.data)}}}else{if(nt=D.mipmaps,Pe&&He){nt.length>0&&vt++;let ze=Ke(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Ce,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Ge){Pe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Z[ze].width,Z[ze].height,_e,Ee,Z[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ce,Z[ze].width,Z[ze].height,0,_e,Ee,Z[ze].data);for(let Mt=0;Mt<nt.length;Mt++){let qi=nt[Mt].image[ze].image;Pe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Mt+1,0,0,qi.width,qi.height,_e,Ee,qi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Mt+1,Ce,qi.width,qi.height,0,_e,Ee,qi.data)}}else{Pe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,_e,Ee,Z[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ce,_e,Ee,Z[ze]);for(let Mt=0;Mt<nt.length;Mt++){let fn=nt[Mt];Pe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Mt+1,0,0,_e,Ee,fn.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Mt+1,Ce,_e,Ee,fn.image[ze])}}}T(D)&&D.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Se.__version=me.version,D.onUpdate&&D.onUpdate(D)}G.__version=D.version}function le(G,D,ie,xe,me,Se){let ge=r.convert(ie.format,ie.colorSpace),te=r.convert(ie.type),ue=b(ie.internalFormat,ge,te,ie.normalized,ie.colorSpace),Ae=n.get(D),Ge=n.get(ie);if(Ge.__renderTarget=D,!Ae.__hasExternalTextures){let Z=Math.max(1,D.width>>Se),fe=Math.max(1,D.height>>Se);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,Se,ue,Z,fe,D.depth,0,ge,te,null):t.texImage2D(me,Se,ue,Z,fe,0,ge,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,G),we(D)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,me,Ge.__webglTexture,0,et(D)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,me,Ge.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(G,D,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,G),D.depthBuffer){let xe=D.depthTexture,me=xe&&xe.isDepthTexture?xe.type:null,Se=p(D.stencilBuffer,me),ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(D)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(D),Se,D.width,D.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(D),Se,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Se,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,G)}else{let xe=D.textures;for(let me=0;me<xe.length;me++){let Se=xe[me],ge=r.convert(Se.format,Se.colorSpace),te=r.convert(Se.type),ue=b(Se.internalFormat,ge,te,Se.normalized,Se.colorSpace);we(D)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(D),ue,D.width,D.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(D),ue,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ue,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(G,D,ie){let xe=D.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,G),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(D.depthTexture);me.__renderTarget=D;let Se=xe?D.depthTexture.image[0]:D.depthTexture.image;(!me.__webglTexture||Se.width!==D.width||Se.height!==D.height)&&(Se.width=D.width,Se.height=D.height,D.depthTexture.needsUpdate=!0),xe?Y(D.depthTexture,0):W(D.depthTexture,0);let ge=me.__webglTexture,te=et(D),ue=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,Ae=D.depthTexture.format===bs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===ps)we(D)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ue,ge,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ue,ge,0);else if(D.depthTexture.format===bs)we(D)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ue,ge,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ue,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(G){let D=n.get(G),ie=G.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==G.depthTexture){let xe=G.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),xe){let me=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,xe.removeEventListener("dispose",me)};xe.addEventListener("dispose",me),D.__depthDisposeCallback=me}D.__boundDepthTexture=xe}if(G.depthTexture&&!D.__autoAllocateDepthBuffer)if(ie)for(let xe=0;xe<6;xe++)ve(D.__webglFramebuffer[xe],G,xe);else G.texture.mipmaps.length>0?ve(D.__webglFramebuffer[0],G,0):ve(D.__webglFramebuffer,G,0);else if(ie){D.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[xe]),D.__webglDepthbuffer[xe]===void 0)D.__webglDepthbuffer[xe]=i.createRenderbuffer(),Te(D.__webglDepthbuffer[xe],G,!1);else{let me=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=D.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Se)}}else if(G.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),Te(D.__webglDepthbuffer,G,!1);else{let me=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(G,D,ie){let xe=n.get(G);D!==void 0&&le(xe.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&Oe(G)}function ke(G){let D=G.texture,ie=n.get(G),xe=n.get(D);G.addEventListener("dispose",C),M(G);let me=G.textures,Se=G.isWebGLCubeRenderTarget===!0,ge=me.length>1;if(ge||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=D.version,o.memory.textures++),Se){ie.__webglFramebuffer=[];for(let te=0;te<6;te++)if(D.mipmaps.length>0){ie.__webglFramebuffer[te]=[];for(let ue=0;ue<D.mipmaps.length;ue++)ie.__webglFramebuffer[te][ue]=i.createFramebuffer()}else ie.__webglFramebuffer[te]=i.createFramebuffer()}else{if(D.mipmaps.length>0){ie.__webglFramebuffer=[];for(let te=0;te<D.mipmaps.length;te++)ie.__webglFramebuffer[te]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(ge)for(let te=0,ue=me.length;te<ue;te++){let Ae=n.get(me[te]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&we(G)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let te=0;te<me.length;te++){let ue=me[te];ie.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[te]);let Ae=r.convert(ue.format,ue.colorSpace),Ge=r.convert(ue.type),Z=b(ue.internalFormat,Ae,Ge,ue.normalized,ue.colorSpace,G.isXRRenderTarget===!0),fe=et(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Z,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,ie.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(ie.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),ee(i.TEXTURE_CUBE_MAP,D);for(let te=0;te<6;te++)if(D.mipmaps.length>0)for(let ue=0;ue<D.mipmaps.length;ue++)le(ie.__webglFramebuffer[te][ue],G,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ue);else le(ie.__webglFramebuffer[te],G,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);T(D)?E(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let te=0,ue=me.length;te<ue;te++){let Ae=me[te],Ge=n.get(Ae),Z=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Z=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,Ge.__webglTexture),ee(Z,Ae),le(ie.__webglFramebuffer,G,Ae,i.COLOR_ATTACHMENT0+te,Z,0),T(Ae)&&E(Z)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(te=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,xe.__webglTexture),ee(te,D),D.mipmaps.length>0)for(let ue=0;ue<D.mipmaps.length;ue++)le(ie.__webglFramebuffer[ue],G,D,i.COLOR_ATTACHMENT0,te,ue);else le(ie.__webglFramebuffer,G,D,i.COLOR_ATTACHMENT0,te,0);T(D)?E(te):D.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}G.depthBuffer&&Oe(G)}function J(G){let D=G.textures;for(let ie=0,xe=D.length;ie<xe;ie++){let me=D[ie];if(T(me)&&me.mipmapsAutoUpdate===!0){let Se=R(G),ge=n.get(me).__webglTexture;t.bindTexture(Se,ge),E(Se),t.unbindTexture()}}}let xt=[];function st(G){if(G.samples>0){if(we(G)===!1){let D=G.textures,ie=G.width,xe=G.height,me=i.COLOR_BUFFER_BIT,Se=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(G),te=D.length>1;if(te)for(let Ae=0;Ae<D.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ae=0;Ae<D.length;Ae++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ae]);let Ge=n.get(D[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,ie,xe,0,0,ie,xe,me,i.NEAREST),a===!0&&(xt.length=0,xt.push(i.COLOR_ATTACHMENT0+Ae),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&xt.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Ae=0;Ae<D.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ae]);let Ge=n.get(D[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&a){let D=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function et(G){return Math.min(s.maxSamples,G.samples)}function we(G){let D=n.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function St(G){let D=o.render.frame;u.get(G)!==D&&(u.set(G,D),G.update())}function Ye(G,D){let ie=G.colorSpace,xe=G.format,me=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ie!==$n&&ie!==yn&&(wt.getTransfer(ie)===Ft?(xe!==Li||me!==Hn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",ie)),D}function Ke(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.getTextureUnits=O,this.setTextureUnits=P,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=Y,this.rebindTextures=Le,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=we,this.dispose=N}function gS(i,e){function t(n,s=yn){let r,o=wt.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===cu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yf)return i.BYTE;if(n===$f)return i.SHORT;if(n===Xo)return i.UNSIGNED_SHORT;if(n===lu)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Jf)return i.ALPHA;if(n===Kf)return i.RGB;if(n===Li)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===hu)return i.RED;if(n===fu)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===du)return i.RG_INTEGER;if(n===pu)return i.RGBA_INTEGER;if(n===ul||n===hl||n===fl||n===dl)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ul)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mu||n===gu||n===xu||n===vu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yu||n===_u||n===Mu||n===bu||n===Su||n===pl||n===wu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yu||n===_u)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bu)return r.COMPRESSED_R11_EAC;if(n===Su)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pl)return r.COMPRESSED_RG11_EAC;if(n===wu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Eu||n===Tu||n===Au||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Nu||n===Du||n===Fu||n===Uu||n===Ou||n===zu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Au)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ru)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Iu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Du)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ou)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bu||n===ku||n===Hu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bu)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ku)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vu||n===Gu||n===ml||n===Wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vS=`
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

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:xS,fragmentShader:vS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends ms{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,h=null,d=null,f=null,x=null,_=typeof XRWebGLBinding<"u",m=new Md,g={},w=t.getContextAttributes(),T=null,E=null,R=[],b=[],p=new ye,v=null,M=null,y=new ln;y.viewport=new at;let S=new ln;S.viewport=new at;let C=[y,S],A=new ou,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let W=R[z];return W===void 0&&(W=new Eo,R[z]=W),W.getTargetRaySpace()},this.getControllerGrip=function(z){let W=R[z];return W===void 0&&(W=new Eo,R[z]=W),W.getGripSpace()},this.getHand=function(z){let W=R[z];return W===void 0&&(W=new Eo,R[z]=W),W.getHandSpace()};function V(z){let W=b.indexOf(z.inputSource);if(W===-1)return;let X=R[W];X!==void 0&&(X.update(z.inputSource,z.frame,c||o),X.dispatchEvent({type:z.type,data:z.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",U);for(let z=0;z<R.length;z++){let W=b[z];W!==null&&(b[z]=null,R[z].disconnect(W))}L=null,N=null,m.reset();for(let z in g)delete g[z];if(e.setRenderTarget(T),f=null,d=null,h=null,s=null,E=null,H.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(p.width,p.height,!1),M!==null){let z=M.camera;z.fov=M.fov,z.zoom=M.zoom,z.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){l=z,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",U),w.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,$=null,Y=null;w.depth&&(Y=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=w.stencil?bs:ps,$=w.stencil?Gr:es);let K={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(K),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Zn(d.textureWidth,d.textureHeight,{format:Li,type:Hn,depthTexture:new Ki(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let X={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Zn(f.framebufferWidth,f.framebufferHeight,{format:Li,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(z){for(let W=0;W<z.removed.length;W++){let X=z.removed[W],$=b.indexOf(X);$>=0&&(b[$]=null,R[$].disconnect(X))}for(let W=0;W<z.added.length;W++){let X=z.added[W],$=b.indexOf(X);if($===-1){for(let K=0;K<R.length;K++)if(K>=b.length){b.push(X),$=K;break}else if(b[K]===null){b[K]=X,$=K;break}if($===-1)break}let Y=R[$];Y&&Y.connect(X)}}function I(z,W){W===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(W.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let W=z.near,X=z.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(X=m.depthFar)),A.near=S.near=y.near=W,A.far=S.far=y.far=X,(L!==A.near||N!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,N=A.far),A.layers.mask=z.layers.mask|6,y.layers.mask=A.layers.mask&-5,S.layers.mask=A.layers.mask&-3;let $=z.parent,Y=A.cameras;I(A,$);for(let K=0;K<Y.length;K++)I(Y[K],$);A.projectionMatrix.copy(y.projectionMatrix),A.projectionMatrixInverse.copy(y.projectionMatrixInverse),M===null&&z.isPerspectiveCamera&&(M={camera:z,fov:z.fov,zoom:z.zoom}),k(z,A,$)};function k(z,W,X){X===null?z.matrix.copy(W.matrixWorld):(z.matrix.copy(X.matrixWorld),z.matrix.invert(),z.matrix.multiply(W.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(W.projectionMatrix),z.projectionMatrixInverse.copy(W.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Fr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(z){a=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(z){return g[z]};let O=null;function P(z,W){if(u=W.getViewerPose(c||o),x=W,u!==null){let X=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let $=!1;X.length!==A.cameras.length&&(A.cameras.length=0,$=!0);for(let oe=0;oe<X.length;oe++){let ee=X[oe],he=null;if(f!==null)he=f.getViewport(ee);else{let ne=h.getViewSubImage(d,ee);he=ne.viewport,oe===0&&(e.setRenderTargetTextures(E,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(E))}let j=C[oe];j===void 0&&(j=new ln,j.layers.enable(oe),j.viewport=new at,C[oe]=j),j.matrix.fromArray(ee.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ee.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(he.x,he.y,he.width,he.height),oe===0&&(A.matrix.copy(j.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),$===!0&&A.cameras.push(j)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let oe=h.getDepthInformation(X[0]);oe&&oe.isValid&&oe.texture&&m.init(oe,s.renderState)}if(Y&&Y.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let oe=0;oe<X.length;oe++){let ee=X[oe].camera;if(ee){let he=g[ee];he||(he=new qa,g[ee]=he);let j=h.getCameraImage(ee);he.sourceTexture=j}}}}for(let X=0;X<R.length;X++){let $=b[X],Y=R[X];$!==null&&Y!==void 0&&Y.update($,W,c||o)}O&&O(z,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),x=null}let H=new og;H.setAnimationLoop(P),this.setAnimationLoop=function(z){O=z},this.dispose=function(){}}},yS=new qe,gg=new ut;gg.set(-1,0,0,0,1,0,0,0,1);function _S(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ld(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,T,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,w,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=e.get(g),T=w.envMap,E=w.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(yS.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,w,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let w=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function MS(i,e,t,n){let s={},r={};function o(w,T){let E=T.program;n.uniformBlockBinding(w,E,s[w.id])}function l(w,T){let E=s[w.id];E===void 0&&(x(w),E=a(w),s[w.id]=E,w.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(w,R);let b=e.render.frame;r[w.id]!==b&&(c(w),r[w.id]=b)}function a(w){let T=i.createBuffer(),E=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(w){let T=s[w.id],E=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,p=E.length;b<p;b++){let v=E[b];if(Array.isArray(v))for(let M=0,y=v.length;M<y;M++)u(v[M],b,M,R);else u(v,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,T,E,R){if(d(w,T,E,R)===!0){let b=w.__offset,p=w.value;if(Array.isArray(p)){let v=0;for(let M=0;M<p.length;M++){let y=p[M],S=_(y,!0);h(y,w.__data,v),v+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function h(w,T,E){typeof w=="number"||typeof w=="boolean"?T[E]=w:w.isMatrix3?(T[E]=w.elements[0],T[E+1]=w.elements[1],T[E+2]=w.elements[2],T[E+3]=0,T[E+4]=w.elements[3],T[E+5]=w.elements[4],T[E+6]=w.elements[5],T[E+7]=0,T[E+8]=w.elements[6],T[E+9]=w.elements[7],T[E+10]=w.elements[8],T[E+11]=0):ArrayBuffer.isView(w)?T.set(w.subarray(0,T.length-E),E):w.toArray(T,E)}function d(w,T,E,R){let b=w.value,p=T+"_"+E;if(Array.isArray(b)){R[p]===void 0&&(R[p]=[]);let v=R[p],M=!1;for(let y=0;y<b.length;y++)f(b[y],v,y)===!0&&(M=!0);return M}return f(b,R,p)}function f(w,T,E){if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:ArrayBuffer.isView(w)?T[E]=w.slice():T[E]=w.clone(),!0;{let R=T[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(R.equals(w)===!1)return R.copy(w),!0}}return!1}function x(w){let T=w.uniforms,E=0,R=16;for(let p=0,v=T.length;p<v;p++){let M=Array.isArray(T[p])?T[p]:[T[p]];for(let y=0,S=M.length;y<S;y++){let C=M[y],A=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(T[p])||Array.isArray(C.value),N=E;for(let B=0,U=A.length;B<U;B++){let I=A[B],k=_(I,L),O=E%R,P=O%k.boundary,H=O+P;E+=P,H!==0&&R-H<k.storage&&(E+=R-H),B===0&&(N=E),E+=k.storage}let V=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new V((E-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let b=E%R;return b>0&&(E+=R-b),w.__size=E,w.__cache={},this}function _(w,T){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):it("WebGLRenderer: Unsupported uniform value type.",w),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(w){let T=w.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:l,dispose:g}}var bS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function SS(){return ws===null&&(ws=new xs(bS,16,16,Ss,mi),ws.name="DFG_LUT",ws.minFilter=cn,ws.magFilter=cn,ws.wrapS=ii,ws.wrapT=ii,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var Ju=class{constructor(e={}){let{canvas:t=A0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Hn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=f,m=new Set([pu,du,fu]),g=new Set([Hn,es,Xo,Gr,cu,uu]),w=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,p=[],v=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1,C=null,A=null,L=null,N=null;this._outputColorSpace=sn;let V=0,B=0,U=null,I=-1,k=null,O=new at,P=new at,H=null,z=new Ie(0),W=0,X=t.width,$=t.height,Y=1,K=null,pe=null,oe=new at(0,0,X,$),ee=new at(0,0,X,$),he=!1,j=new cr,ne=new Hc,se=!1,de=!1,le=new qe,Te=new q,ve=new at,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function ke(){return U===null?Y:1}let J=n;function xt(F,Q){return t.getContext(F,Q)}let st,et,we,St,Ye,Ke,G,D,ie,xe,me,Se,ge,te,ue,Ae,Ge,Z,fe,_e,Ee,Ce,Pe;try{let F={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",ze,!1),J===null){let Q="webgl2";if(J=xt(Q,F),J===null)throw xt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(F){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),lt("WebGLRenderer: "+F.message),F}function He(){st=new DM(J),st.init(),Ee=new gS(J,st),et=new SM(J,st,e,Ee),we=new pS(J,st),et.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),A=J.createFramebuffer(),L=J.createFramebuffer(),N=J.createFramebuffer(),St=new OM(J),Ye=new eS,Ke=new mS(J,st,we,Ye,et,Ee,St),G=new NM(y),D=new U1(J),Ce=new MM(J,D),ie=new FM(J,D,St,Ce),xe=new BM(J,ie,D,Ce,St),Z=new zM(J,et,Ke),ue=new wM(Ye),me=new Qb(y,G,st,et,Ce,ue),Se=new _S(y,Ye),ge=new nS,te=new lS(st),Ge=new _M(y,G,we,xe,x,a),Ae=new dS(y,xe,et),Pe=new MS(J,St,et,we),fe=new bM(J,st,St),_e=new UM(J,st,St),St.programs=me.programs,y.capabilities=et,y.extensions=st,y.properties=Ye,y.renderLists=ge,y.shadowMap=Ae,y.state=we,y.info=St}_!==Hn&&(M=new HM(_,t.width,t.height,l,s,r));let Me=new bd(y,J);this.xr=Me,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let F=st.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=st.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(F){F===void 0||F===Y||(Y=F,this.setSize(X,$,!1))},this.getSize=function(F){return F.set(X,$)},this.setSize=function(F,Q,ce=!0){if(Me.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}X=F,$=Q,t.width=Math.floor(F*Y),t.height=Math.floor(Q*Y),ce===!0&&(t.style.width=F+"px",t.style.height=Q+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,F,Q)},this.getDrawingBufferSize=function(F){return F.set(X*Y,$*Y).floor()},this.setDrawingBufferSize=function(F,Q,ce){X=F,$=Q,Y=ce,t.width=Math.floor(F*ce),t.height=Math.floor(Q*ce),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,F,Q)},this.setEffects=function(F){if(_===Hn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let Q=0;Q<F.length;Q++)if(F[Q].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(O)},this.getViewport=function(F){return F.copy(oe)},this.setViewport=function(F,Q,ce,re){F.isVector4?oe.set(F.x,F.y,F.z,F.w):oe.set(F,Q,ce,re),we.viewport(O.copy(oe).multiplyScalar(ke()).round())},this.getScissor=function(F){return F.copy(ee)},this.setScissor=function(F,Q,ce,re){F.isVector4?ee.set(F.x,F.y,F.z,F.w):ee.set(F,Q,ce,re),we.scissor(P.copy(ee).multiplyScalar(ke()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(F){we.setScissorTest(he=F)},this.setOpaqueSort=function(F){K=F},this.setTransparentSort=function(F){pe=F},this.getClearColor=function(F){return F.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(F=!0,Q=!0,ce=!0){let re=0;if(F){let ae=!1;if(U!==null){let Ne=U.texture.format;ae=m.has(Ne)}if(ae){let Ne=U.texture.type,je=g.has(Ne),De=Ge.getClearColor(),We=Ge.getClearAlpha(),ot=De.r,ct=De.g,Ct=De.b;je?(w[0]=ot,w[1]=ct,w[2]=Ct,w[3]=We,J.clearBufferuiv(J.COLOR,0,w)):(T[0]=ot,T[1]=ct,T[2]=Ct,T[3]=We,J.clearBufferiv(J.COLOR,0,T))}else re|=J.COLOR_BUFFER_BIT}Q&&(re|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(re|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&J.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),C=F},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),M!==null&&M.dispose(),Ge.dispose(),ge.dispose(),te.dispose(),Ke.dispose(),Ye.dispose(),G.dispose(),xe.dispose(),ie.dispose(),Ce.dispose(),Pe.dispose(),me.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",qp),Me.removeEventListener("sessionend",Xp),Er.stop()};function vt(F){F.preventDefault(),Na("WebGLRenderer: Context Lost."),S=!0}function nt(){Na("WebGLRenderer: Context Restored."),S=!1;let F=St.autoReset,Q=Ae.enabled,ce=Ae.autoUpdate,re=Ae.needsUpdate,ae=Ae.type;He(),St.autoReset=F,Ae.enabled=Q,Ae.autoUpdate=ce,Ae.needsUpdate=re,Ae.type=ae}function ze(F){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Mt(F){let Q=F.target;Q.removeEventListener("dispose",Mt),fn(Q)}function fn(F){qi(F),Ye.remove(F)}function qi(F){let Q=Ye.get(F).programs;Q!==void 0&&(Q.forEach(function(ce){me.releaseProgram(ce)}),(F.isShaderMaterial||F.isNodeMaterial)&&me.releaseShaderCache(F))}this.renderBufferDirect=function(F,Q,ce,re,ae,Ne){Q===null&&(Q=Oe);let je=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,De=ev(F,Q,ce,re,ae);we.setMaterial(re,je);let We=ce.index,ot=1;if(re.wireframe===!0){if(We=ie.getWireframeAttribute(ce),We===void 0)return;ot=2}let ct=ce.drawRange,Ct=ce.attributes.position,tt=ct.start*ot,Tt=(ct.start+ct.count)*ot;Ne!==null&&(tt=Math.max(tt,Ne.start*ot),Tt=Math.min(Tt,(Ne.start+Ne.count)*ot)),We!==null?(tt=Math.max(tt,0),Tt=Math.min(Tt,We.count)):Ct!=null&&(tt=Math.max(tt,0),Tt=Math.min(Tt,Ct.count));let nn=Tt-tt;if(nn<0||nn===1/0)return;Ce.setup(ae,re,De,ce,We);let Gt,Bt=fe;if(We!==null&&(Gt=D.get(We),Bt=_e,Bt.setIndex(Gt)),ae.isMesh)re.wireframe===!0?(we.setLineWidth(re.wireframeLinewidth*ke()),Bt.setMode(J.LINES)):Bt.setMode(J.TRIANGLES);else if(ae.isLine){let Dn=re.linewidth;Dn===void 0&&(Dn=1),we.setLineWidth(Dn*ke()),ae.isLineSegments?Bt.setMode(J.LINES):ae.isLineLoop?Bt.setMode(J.LINE_LOOP):Bt.setMode(J.LINE_STRIP)}else ae.isPoints?Bt.setMode(J.POINTS):ae.isSprite&&Bt.setMode(J.TRIANGLES);if(ae.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Bt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Dn=ae._multiDrawStarts,Je=ae._multiDrawCounts,Xn=ae._multiDrawCount,Nt=We?D.get(We).bytesPerElement:1,Tr=Ye.get(re).currentProgram.getUniforms();for(let Fn=0;Fn<Xn;Fn++)Tr.setValue(J,"_gl_DrawID",Fn),Bt.render(Dn[Fn]/Nt,Je[Fn])}else if(ae.isInstancedMesh)Bt.renderInstances(tt,nn,ae.count);else if(ce.isInstancedBufferGeometry){let Dn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Je=Math.min(ce.instanceCount,Dn);Bt.renderInstances(tt,nn,Je)}else Bt.render(tt,nn)};function Wp(F,Q,ce,re){C!==null&&F.isNodeMaterial&&C.setObject(re,F),se===!0&&ue.setState(F,ce,!1),F.transparent===!0&&F.side===At&&F.forceSinglePass===!1?(F.side=hn,F.needsUpdate=!0,ga(F,Q,re),F.side=Ci,F.needsUpdate=!0,ga(F,Q,re),F.side=At):ga(F,Q,re)}this.compile=function(F,Q,ce=null){ce===null&&(ce=F),C!==null&&C.renderStart(F,Q,ce),b=te.get(ce),b.init(Q),v.push(b),ce.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Q.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),F!==ce&&F.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Q.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),de=this.localClippingEnabled,se=ue.init(this.clippingPlanes,de),se===!0&&ue.setGlobalState(this.clippingPlanes,Q),C!==null&&Ae.render(b.state.shadowsArray,ce,Q);let re=new Set;return F.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ne=ae.material;if(Ne)if(Array.isArray(Ne))for(let je=0;je<Ne.length;je++){let De=Ne[je];Wp(De,ce,Q,ae),re.add(De)}else Wp(Ne,ce,Q,ae),re.add(Ne)}),b=v.pop(),C!==null&&C.renderEnd(),re},this.compileAsync=function(F,Q,ce=null){let re=this.compile(F,Q,ce);return new Promise(ae=>{function Ne(){if(re.forEach(function(je){let We=Ye.get(je).currentProgram;(We===void 0||We.isReady())&&re.delete(je)}),re.size===0){ae(F);return}setTimeout(Ne,10)}st.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let kh=null;function Kx(F){kh&&kh(F)}function qp(){Er.stop()}function Xp(){Er.start()}let Er=new og;Er.setAnimationLoop(Kx),typeof self<"u"&&Er.setContext(self),this.setAnimationLoop=function(F){kh=F,Me.setAnimationLoop(F),F===null?Er.stop():Er.start()},Me.addEventListener("sessionstart",qp),Me.addEventListener("sessionend",Xp),this.render=function(F,Q){if(Q!==void 0&&Q.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;C!==null&&C.renderStart(F,Q);let ce=Me.enabled===!0&&Me.isPresenting===!0,re=M!==null&&(U===null||ce)&&M.begin(y,U);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Q),Q=Me.getCamera()),F.isScene===!0&&F.onBeforeRender(y,F,Q,U),b=te.get(F,v.length),b.init(Q),b.state.textureUnits=Ke.getTextureUnits(),v.push(b),le.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?ne.setFromArrayCamera(Q):j.setFromProjectionMatrix(le,wi,Q.reversedDepth),de=this.localClippingEnabled,se=ue.init(this.clippingPlanes,de),R=ge.get(F,p.length),R.init(),p.push(R),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let je=y.xr.getDepthSensingMesh();je!==null&&Hh(je,Q,-1/0,y.sortObjects)}Hh(F,Q,0,y.sortObjects),R.finish(),C!==null&&C.updateLights(b.state.lightsArray),y.sortObjects===!0&&R.sort(K,pe),Le=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Le&&Ge.addToRenderList(R,F),this.info.autoReset===!0&&this.info.reset(),se===!0&&ue.beginShadows();let ae=b.state.shadowsArray;if(Ae.render(ae,F,Q),se===!0&&ue.endShadows(),(re&&M.hasRenderPass())===!1){let je=R.opaque,De=R.transmissive;if(b.setupLights(),Q.isArrayCamera){let We=Q.cameras;if(De.length>0)for(let ot=0,ct=We.length;ot<ct;ot++){let Ct=We[ot];$p(je,De,F,Ct)}Le&&Ge.render(F);for(let ot=0,ct=We.length;ot<ct;ot++){let Ct=We[ot];Yp(R,F,Ct,Ct.viewport)}}else De.length>0&&$p(je,De,F,Q),Le&&Ge.render(F),Yp(R,F,Q)}U!==null&&B===0&&(Ke.updateMultisampleRenderTarget(U),Ke.updateRenderTargetMipmap(U)),re&&M.end(y),F.isScene===!0&&F.onAfterRender(y,F,Q),Ce.resetDefaultState(),I=-1,k=null,v.pop(),v.length>0?(b=v[v.length-1],Ke.setTextureUnits(b.state.textureUnits),se===!0&&ue.setGlobalState(y.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,C!==null&&C.renderEnd()};function Hh(F,Q,ce,re){if(F.visible===!1)return;if(F.layers.test(Q.layers)){if(F.isGroup)ce=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Q);else if(F.isLight)b.pushLight(F),F.castShadow&&b.pushShadow(F);else if(F.isSprite){let je=Q.isArrayCamera?ne:j;if(!F.frustumCulled||F.intersectsFrustum(je)){re&&ve.setFromMatrixPosition(F.matrixWorld).applyMatrix4(le);let De=xe.update(F),We=F.material;We.visible&&R.push(F,De,We,ce,ve.z,null,Q)}}else if(F.isMesh||F.isLine||F.isPoints){let je=Q.isArrayCamera?ne:j;if(!F.frustumCulled||F.intersectsFrustum(je)){let De=xe.update(F),We=F.material;if(re&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ve.copy(F.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ve.copy(De.boundingSphere.center)),ve.applyMatrix4(F.matrixWorld).applyMatrix4(le)),Array.isArray(We)){let ot=De.groups;for(let ct=0,Ct=ot.length;ct<Ct;ct++){let tt=ot[ct],Tt=We[tt.materialIndex];Tt&&Tt.visible&&R.push(F,De,Tt,ce,ve.z,tt,Q)}}else We.visible&&R.push(F,De,We,ce,ve.z,null,Q)}}}let Ne=F.children;for(let je=0,De=Ne.length;je<De;je++)Hh(Ne[je],Q,ce,re)}function Yp(F,Q,ce,re){let{opaque:ae,transmissive:Ne,transparent:je}=F;b.setupLightsView(ce),se===!0&&ue.setGlobalState(y.clippingPlanes,ce),re&&we.viewport(O.copy(re)),ae.length>0&&Zl(ae,Q,ce),Ne.length>0&&Zl(Ne,Q,ce),je.length>0&&Zl(je,Q,ce),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function $p(F,Q,ce,re){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[re.id]===void 0){let tt=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[re.id]=new Zn(1,1,{generateMipmaps:!0,type:tt?mi:Hn,minFilter:Ii,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Ne=b.state.transmissionRenderTarget[re.id],je=re.viewport||O;Ne.setSize(je.z*y.transmissionResolutionScale,je.w*y.transmissionResolutionScale);let De=y.getRenderTarget(),We=y.getActiveCubeFace(),ot=y.getActiveMipmapLevel();y.setRenderTarget(Ne),y.getClearColor(z),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Le&&Ge.render(ce);let ct=y.toneMapping;y.toneMapping=Pi;let Ct=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),b.setupLightsView(re),se===!0&&ue.setGlobalState(y.clippingPlanes,re),Zl(F,ce,re),Ke.updateMultisampleRenderTarget(Ne),Ke.updateRenderTargetMipmap(Ne),st.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Tt=0,nn=Q.length;Tt<nn;Tt++){let Gt=Q[Tt],{object:Bt,geometry:Dn,material:Je,group:Xn}=Gt;if(Je.side===At&&Bt.layers.test(re.layers)){let Nt=Je.side;Je.side=hn,Je.needsUpdate=!0,Zp(Bt,ce,re,Dn,Je,Xn),Je.side=Nt,Je.needsUpdate=!0,tt=!0}}tt===!0&&(Ke.updateMultisampleRenderTarget(Ne),Ke.updateRenderTargetMipmap(Ne))}y.setRenderTarget(De,We,ot),y.setClearColor(z,W),Ct!==void 0&&(re.viewport=Ct),y.toneMapping=ct}function Zl(F,Q,ce){let re=Q.isScene===!0?Q.overrideMaterial:null;for(let ae=0,Ne=F.length;ae<Ne;ae++){let je=F[ae],{object:De,geometry:We,group:ot}=je,ct=je.material;ct.allowOverride===!0&&re!==null&&(ct=re),De.layers.test(ce.layers)&&Zp(De,Q,ce,We,ct,ot)}}function Zp(F,Q,ce,re,ae,Ne){C!==null&&ae.isNodeMaterial&&C.setObject(F,ae),F.onBeforeRender(y,Q,ce,re,ae,Ne),F.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ae.onBeforeRender(y,Q,ce,re,F,Ne),ae.transparent===!0&&ae.side===At&&ae.forceSinglePass===!1?(ae.side=hn,ae.needsUpdate=!0,y.renderBufferDirect(ce,Q,re,ae,F,Ne),ae.side=Ci,ae.needsUpdate=!0,y.renderBufferDirect(ce,Q,re,ae,F,Ne),ae.side=At):y.renderBufferDirect(ce,Q,re,ae,F,Ne),F.onAfterRender(y,Q,ce,re,ae,Ne)}function jp(F){let Q=0;for(let ce of F)ce.texture!==null&&Q++;return Q}function ga(F,Q,ce){Q.isScene!==!0&&(Q=Oe);let re=Ye.get(F),ae=b.state.lights,Ne=b.state.shadowsArray,je=ae.state.version,De=me.getParameters(F,ae.state,Ne,Q,ce,b.state.lightProbeGridArray),We=me.getProgramCacheKey(De),ot=re.programs;re.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?Q.environment:null,re.fog=Q.fog;let ct=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;re.envMap=G.get(F.envMap||re.environment,ct),re.envMapRotation=re.environment!==null&&F.envMap===null?Q.environmentRotation:F.envMapRotation,ot===void 0&&(F.addEventListener("dispose",Mt),ot=new Map,re.programs=ot,re.programVariants=new Map);let Ct=ot.get(We);if(Ct!==void 0){if(re.currentProgram===Ct&&re.lightsStateVersion===je)return Kp(F,De),Ct}else De.uniforms=me.getUniforms(F),C!==null&&F.isNodeMaterial&&C.build(F,ce,De),F.onBeforeCompile(De,y),Ct=me.acquireProgram(De,We),ot.set(We,Ct),re.uniforms=De.uniforms;let tt=re.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(tt.clippingPlanes=ue.uniform),Kp(F,De),re.needsLights=nv(F),re.lightsStateVersion=je,re.needsLights&&(tt.ambientLightColor.value=ae.state.ambient,tt.sunLights.value=ae.state.sun,tt.sunLightShadows.value=ae.state.sunShadow,tt.directionalLights.value=ae.state.directional,tt.directionalLightShadows.value=ae.state.directionalShadow,tt.spotLights.value=ae.state.spot,tt.spotLightShadows.value=ae.state.spotShadow,tt.rectAreaLights.value=ae.state.rectArea,tt.ltc_1.value=ae.state.rectAreaLTC1,tt.ltc_2.value=ae.state.rectAreaLTC2,tt.pointLights.value=ae.state.point,tt.pointLightShadows.value=ae.state.pointShadow,tt.hemisphereLights.value=ae.state.hemi,tt.sunShadowMatrix.value=ae.state.sunShadowMatrix,tt.sunShadowCascade.value=ae.state.sunShadowCascade,tt.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,tt.spotLightMatrix.value=ae.state.spotLightMatrix,tt.spotLightMap.value=ae.state.spotLightMap,tt.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=jp(b.state.lightProbeGridArray),re.currentProgram=Ct,re.uniformsList=null,Ct}function Qx(F,Q,ce,re,ae){let Ne=Ye.get(F),je=Ne.currentProgram.id+","+re+","+ae,De=Ne.programVariants.get(je);return De===void 0?(De=ga(F,Q,ce),Ne.programVariants.set(je,De)):(Ne.currentProgram=De,Ne.uniformsList=null,Ne.outputColorSpace=re,Ne.toneMapping=ae),De}function Jp(F){if(F.uniformsList===null){let Q=F.currentProgram.getUniforms();F.uniformsList=$o.seqWithValue(Q.seq,F.uniforms)}return F.uniformsList}function Kp(F,Q){let ce=Ye.get(F);ce.outputColorSpace=Q.outputColorSpace,ce.batching=Q.batching,ce.batchingColor=Q.batchingColor,ce.instancing=Q.instancing,ce.instancingColor=Q.instancingColor,ce.instancingMorph=Q.instancingMorph,ce.skinning=Q.skinning,ce.morphTargets=Q.morphTargets,ce.morphNormals=Q.morphNormals,ce.morphColors=Q.morphColors,ce.morphTargetsCount=Q.morphTargetsCount,ce.numClippingPlanes=Q.numClippingPlanes,ce.numIntersection=Q.numClipIntersection,ce.vertexAlphas=Q.vertexAlphas,ce.vertexTangents=Q.vertexTangents,ce.toneMapping=Q.toneMapping}function ev(F,Q,ce,re,ae){Q.isScene!==!0&&(Q=Oe),Ke.resetTextureUnits();let Ne=Q.fog,je=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?Q.environment:null,De=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:wt.workingColorSpace,We=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,ot=G.get(re.envMap||je,We),ct=re.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Ct=!!ce.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),tt=!!ce.morphAttributes.position,Tt=!!ce.morphAttributes.normal,nn=!!ce.morphAttributes.color,Gt=Pi;re.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Gt=y.toneMapping);let Bt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Dn=Bt!==void 0?Bt.length:0,Je=Ye.get(re),Xn=b.state.lights;if(se===!0&&(de===!0||F!==k)){let qt=F===k&&re.id===I;ue.setState(re,F,qt)}let Nt=!1,Tr=!1;re.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Xn.state.version||ae.isBatchedMesh&&Je.batching===!1||!ae.isBatchedMesh&&Je.batching===!0||ae.isBatchedMesh&&Je.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Je.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Je.instancing===!1||!ae.isInstancedMesh&&Je.instancing===!0||ae.isSkinnedMesh&&Je.skinning===!1||!ae.isSkinnedMesh&&Je.skinning===!0||ae.isInstancedMesh&&Je.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Je.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Je.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Je.instancingMorph===!1&&ae.morphTexture!==null||Je.envMap!==ot||re.fog===!0&&Je.fog!==Ne||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ue.numPlanes||Je.numIntersection!==ue.numIntersection)||Je.vertexAlphas!==ct||Je.vertexTangents!==Ct||Je.morphTargets!==tt||Je.morphNormals!==Tt||Je.morphColors!==nn||Je.morphTargetsCount!==Dn||Je.numLightProbeGrids!==jp(b.state.lightProbeGridArray)?Nt=!0:(Je.outputColorSpace!==De||Je.toneMapping!==Gt)&&(Tr=!0):(Nt=!0,Je.__version=re.version);let Fn=Je.currentProgram;(Nt===!0||Tr===!0)&&(Fn=Tr===!0?Qx(re,Q,ae,De,Gt):ga(re,Q,ae),C&&re.isNodeMaterial&&C.onUpdateProgram(re,Fn,Je));let jl=!1,nr=!1,Ar=!1,It=Fn.getUniforms(),wn=Je.uniforms;if(we.useProgram(Fn.program)&&(jl=!0,nr=!0,Ar=!0),re.id!==I&&(I=re.id,nr=!0),jl||k!==F){we.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),It.setValue(J,"projectionMatrix",F.projectionMatrix),It.setValue(J,"viewMatrix",F.matrixWorldInverse);let gn=It.map.cameraPosition;gn!==void 0&&gn.setValue(J,Te.setFromMatrixPosition(F.matrixWorld)),et.logarithmicDepthBuffer&&It.setValue(J,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&It.setValue(J,"isOrthographic",F.isOrthographicCamera===!0),k!==F&&(k=F,nr=!0,Ar=!0)}if(Je.needsLights&&(Xn.state.sunShadowMap.length>0&&It.setValue(J,"sunShadowMap",Xn.state.sunShadowMap,Ke),Xn.state.directionalShadowMap.length>0&&It.setValue(J,"directionalShadowMap",Xn.state.directionalShadowMap,Ke),Xn.state.spotShadowMap.length>0&&It.setValue(J,"spotShadowMap",Xn.state.spotShadowMap,Ke),Xn.state.pointShadowMap.length>0&&It.setValue(J,"pointShadowMap",Xn.state.pointShadowMap,Ke)),ae.isSkinnedMesh){It.setOptional(J,ae,"bindMatrix"),It.setOptional(J,ae,"bindMatrixInverse");let qt=ae.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),It.setValue(J,"boneTexture",qt.boneTexture,Ke))}ae.isBatchedMesh&&(It.setOptional(J,ae,"batchingTexture"),It.setValue(J,"batchingTexture",ae._matricesTexture,Ke),It.setOptional(J,ae,"batchingIdTexture"),It.setValue(J,"batchingIdTexture",ae._indirectTexture,Ke),It.setOptional(J,ae,"batchingColorTexture"),ae._colorsTexture!==null&&It.setValue(J,"batchingColorTexture",ae._colorsTexture,Ke));let Xi=ce.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&Z.update(ae,ce,Fn),(nr||Je.receiveShadow!==ae.receiveShadow)&&(Je.receiveShadow=ae.receiveShadow,It.setValue(J,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&Q.environment!==null&&(wn.envMapIntensity.value=Q.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=SS()),nr){if(It.setValue(J,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&tv(wn,Ar),Ne&&re.fog===!0&&Se.refreshFogUniforms(wn,Ne),Se.refreshMaterialUniforms(wn,re,Y,$,b.state.transmissionRenderTarget[F.id]),Je.needsLights&&Je.numLightProbeGrids>0){let qt=E,gn=0;for(let cs of b.state.lightProbeGridArray)cs.texture!==null&&(qt.textures[gn]=cs.texture,qt.min[gn]=cs.boundingBox.min,qt.max[gn]=cs.boundingBox.max,qt.resolution[gn]=cs.resolution,qt.intensity[gn]=cs.intensity,gn++);for(let cs in qt)qt[cs].length=gn;wn.probesSH.value=qt.textures,wn.probesMin.value=qt.min,wn.probesMax.value=qt.max,wn.probesResolution.value=qt.resolution,wn.probesIntensity.value=qt.intensity}$o.upload(J,Jp(Je),wn,Ke)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&($o.upload(J,Jp(Je),wn,Ke),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&It.setValue(J,"center",ae.center),It.setValue(J,"modelViewMatrix",ae.modelViewMatrix),It.setValue(J,"normalMatrix",ae.normalMatrix),It.setValue(J,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){let qt=re.uniformsGroups;for(let gn=0,cs=qt.length;gn<cs;gn++){let em=qt[gn];Pe.update(em,Fn),Pe.bind(em,Fn)}}return Fn}function tv(F,Q){F.ambientLightColor.needsUpdate=Q,F.sunLights.needsUpdate=Q,F.sunLightShadows.needsUpdate=Q,F.directionalLights.needsUpdate=Q,F.directionalLightShadows.needsUpdate=Q,F.pointLights.needsUpdate=Q,F.pointLightShadows.needsUpdate=Q,F.spotLights.needsUpdate=Q,F.spotLightShadows.needsUpdate=Q,F.rectAreaLights.needsUpdate=Q,F.hemisphereLights.needsUpdate=Q}function nv(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(F,Q,ce){let re=Ye.get(F);re.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ye.get(F.texture).__webglTexture=Q,Ye.get(F.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ce,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,Q){let ce=Ye.get(F);ce.__webglFramebuffer=Q,ce.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(F,Q=0,ce=0){U=F,V=Q,B=ce;let re=null,ae=!1,Ne=!1;if(F){let De=Ye.get(F);if(De.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(J.FRAMEBUFFER,De.__webglFramebuffer),O.copy(F.viewport),P.copy(F.scissor),H=F.scissorTest,we.viewport(O),we.scissor(P),we.setScissorTest(H),I=-1;return}else if(De.__webglFramebuffer===void 0)Ke.setupRenderTarget(F);else if(De.__hasExternalTextures)Ke.rebindTextures(F,Ye.get(F.texture).__webglTexture,Ye.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let ct=F.depthTexture;if(De.__boundDepthTexture!==ct){if(ct!==null&&Ye.has(ct)&&(F.width!==ct.image.width||F.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(F)}}let We=F.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ne=!0);let ot=Ye.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(ot[Q])?re=ot[Q][ce]:re=ot[Q],ae=!0):F.samples>0&&Ke.useMultisampledRTT(F)===!1?re=Ye.get(F).__webglMultisampledFramebuffer:Array.isArray(ot)?re=ot[ce]:re=ot,O.copy(F.viewport),P.copy(F.scissor),H=F.scissorTest}else O.copy(oe).multiplyScalar(Y).round(),P.copy(ee).multiplyScalar(Y).round(),H=he;if(ce!==0&&(re=A),we.bindFramebuffer(J.FRAMEBUFFER,re)&&we.drawBuffers(F,re),we.viewport(O),we.scissor(P),we.setScissorTest(H),ae){let De=Ye.get(F.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Q,De.__webglTexture,ce)}else if(Ne){let De=Q;for(let We=0;We<F.textures.length;We++){let ot=Ye.get(F.textures[We]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+We,ot.__webglTexture,ce,De)}}else if(F!==null&&ce!==0){let De=Ye.get(F.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,De.__webglTexture,ce)}I=-1};function Qp(F){let Q=Ye.get(F);return(Q.__readFormat!==F.format||Q.__readType!==F.type)&&(Q.__readFormat=F.format,Q.__readType=F.type,Q.__formatReadable=et.textureFormatReadable(F.format),Q.__typeReadable=et.textureTypeReadable(F.type)),Q}this.readRenderTargetPixels=function(F,Q,ce,re,ae,Ne,je,De=0){if(!(F&&F.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ye.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&je!==void 0&&(We=We[je]),Array.isArray(We)&&(We=We[0]),We){let ot=we.getBoundFramebuffer(J.READ_FRAMEBUFFER);we.bindFramebuffer(J.READ_FRAMEBUFFER,We);try{let ct=F.textures[De],Ct=ct.format,tt=ct.type;F.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+De);let Tt=Qp(ct);if(Tt.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=F.width-re&&ce>=0&&ce<=F.height-ae&&J.readPixels(Q,ce,re,ae,Ee.convert(Ct),Ee.convert(tt),Ne)}finally{we.bindFramebuffer(J.READ_FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(F,Q,ce,re,ae,Ne,je,De=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ye.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&je!==void 0&&(We=We[je]),Array.isArray(We)&&(We=We[0]),We)if(Q>=0&&Q<=F.width-re&&ce>=0&&ce<=F.height-ae){let ot=we.getBoundFramebuffer(J.READ_FRAMEBUFFER);we.bindFramebuffer(J.READ_FRAMEBUFFER,We);let ct=F.textures[De],Ct=ct.format,tt=ct.type;F.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+De);let Tt=Qp(ct);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,nn),J.bufferData(J.PIXEL_PACK_BUFFER,Ne.byteLength,J.STREAM_READ),J.readPixels(Q,ce,re,ae,Ee.convert(Ct),Ee.convert(tt),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(J.READ_FRAMEBUFFER,ot);let Gt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await C0(J,Gt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,nn),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Ne),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(nn),J.deleteSync(Gt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,Q=null,ce=0){let re=Math.pow(2,-ce),ae=Math.floor(F.image.width*re),Ne=Math.floor(F.image.height*re),je=Q!==null?Q.x:0,De=Q!==null?Q.y:0;Ke.setTexture2D(F,0),we.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,ce,0,0,je,De,ae,Ne),we.unbindTexture()},this.copyTextureToTexture=function(F,Q,ce=null,re=null,ae=0,Ne=0){let je,De,We,ot,ct,Ct,tt,Tt,nn,Gt=F.isCompressedTexture?F.mipmaps[Ne]:F.image;if(ce!==null)je=ce.max.x-ce.min.x,De=ce.max.y-ce.min.y,We=ce.isBox3?ce.max.z-ce.min.z:1,ot=ce.min.x,ct=ce.min.y,Ct=ce.isBox3?ce.min.z:0;else{let It=Math.pow(2,-ae);je=Math.floor(F.width*It),De=Math.floor(F.height*It),F.isDataArrayTexture?We=Gt.depth:F.isData3DTexture?We=Math.floor(Gt.depth*It):We=1,ot=0,ct=0,Ct=0}re!==null?(tt=re.x,Tt=re.y,nn=re.z):(tt=0,Tt=0,nn=0);let Bt=Ee.convert(Q.format),Dn=Ee.convert(Q.type),Je;Q.isData3DTexture?(Ke.setTexture3D(Q,0),Je=J.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ke.setTexture2DArray(Q,0),Je=J.TEXTURE_2D_ARRAY):(Ke.setTexture2D(Q,0),Je=J.TEXTURE_2D),we.activeTexture(J.TEXTURE0),we.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,Q.flipY),we.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),we.pixelStorei(J.UNPACK_ALIGNMENT,Q.unpackAlignment);let Xn=we.getParameter(J.UNPACK_ROW_LENGTH),Nt=we.getParameter(J.UNPACK_IMAGE_HEIGHT),Tr=we.getParameter(J.UNPACK_SKIP_PIXELS),Fn=we.getParameter(J.UNPACK_SKIP_ROWS),jl=we.getParameter(J.UNPACK_SKIP_IMAGES);we.pixelStorei(J.UNPACK_ROW_LENGTH,Gt.width),we.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Gt.height),we.pixelStorei(J.UNPACK_SKIP_PIXELS,ot),we.pixelStorei(J.UNPACK_SKIP_ROWS,ct),we.pixelStorei(J.UNPACK_SKIP_IMAGES,Ct);let nr=F.isDataArrayTexture||F.isData3DTexture,Ar=Q.isDataArrayTexture||Q.isData3DTexture;if(F.isDepthTexture){let It=Ye.get(F),wn=Ye.get(Q),Xi=Ye.get(It.__renderTarget),qt=Ye.get(wn.__renderTarget);we.bindFramebuffer(J.READ_FRAMEBUFFER,Xi.__webglFramebuffer),we.bindFramebuffer(J.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let gn=0;gn<We;gn++)nr&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ye.get(F).__webglTexture,ae,Ct+gn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ye.get(Q).__webglTexture,Ne,nn+gn)),J.blitFramebuffer(ot,ct,ot+je,ct+De,tt,Tt,tt+je,Tt+De,J.DEPTH_BUFFER_BIT,J.NEAREST);we.bindFramebuffer(J.READ_FRAMEBUFFER,null),we.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(ae!==0||F.isRenderTargetTexture||Ye.has(F)){let It=Ye.get(F),wn=Ye.get(Q);we.bindFramebuffer(J.READ_FRAMEBUFFER,L),we.bindFramebuffer(J.DRAW_FRAMEBUFFER,N);for(let Xi=0;Xi<We;Xi++)nr?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,It.__webglTexture,ae,Ct+Xi):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,It.__webglTexture,ae),Ar?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,wn.__webglTexture,Ne,nn+Xi):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,wn.__webglTexture,Ne),ae!==0?J.blitFramebuffer(ot,ct,ot+je,ct+De,tt,Tt,tt+je,Tt+De,J.COLOR_BUFFER_BIT,J.NEAREST):Ar?J.copyTexSubImage3D(Je,Ne,tt,Tt,nn+Xi,ot,ct,je,De):J.copyTexSubImage2D(Je,Ne,tt,Tt,ot,ct,je,De);we.bindFramebuffer(J.READ_FRAMEBUFFER,null),we.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ar?F.isDataTexture||F.isData3DTexture?J.texSubImage3D(Je,Ne,tt,Tt,nn,je,De,We,Bt,Dn,Gt.data):Q.isCompressedArrayTexture?J.compressedTexSubImage3D(Je,Ne,tt,Tt,nn,Gt.width,Gt.height,We,Bt,Gt.data):J.texSubImage3D(Je,Ne,tt,Tt,nn,je,De,We,Bt,Dn,Gt):F.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Ne,tt,Tt,je,De,Bt,Dn,Gt.data):F.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Ne,tt,Tt,Gt.width,Gt.height,Bt,Gt.data):J.texSubImage2D(J.TEXTURE_2D,Ne,tt,Tt,je,De,Bt,Dn,Gt);we.pixelStorei(J.UNPACK_ROW_LENGTH,Xn),we.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Nt),we.pixelStorei(J.UNPACK_SKIP_PIXELS,Tr),we.pixelStorei(J.UNPACK_SKIP_ROWS,Fn),we.pixelStorei(J.UNPACK_SKIP_IMAGES,jl),Ne===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&J.generateMipmap(Je),we.unbindTexture()},this.initRenderTarget=function(F){Ye.get(F).__webglFramebuffer===void 0&&Ke.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Ke.setTextureCube(F,0):F.isData3DTexture?Ke.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Ke.setTexture2DArray(F,0):Ke.setTexture2D(F,0),we.unbindTexture()},this.resetState=function(){V=0,B=0,U=null,we.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var wS=new Float64Array(1),AT=new Int32Array(wS.buffer);function Sd(i,e){if(e===Qf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Yo||e===gl){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Yo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function xg(i){let e=new Map,t=new Map,n=i.clone();return vg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),l=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=l.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function vg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)vg(i.children[n],e.children[n],t)}var eh=class extends _s{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new th(t,Et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new th(t,Et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Xs.extractUrlBase(e);o=Xs.resolveURL(c,this.path)}else o=Xs.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},a=new zo(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},l={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Sg){try{o[Et.KHR_BINARY_GLTF]=new qd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Et.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Et.KHR_MATERIALS_UNLIT:o[h]=new Rd;break;case Et.KHR_DRACO_MESH_COMPRESSION:o[h]=new Xd(r,this.dracoLoader);break;case Et.KHR_TEXTURE_TRANSFORM:o[h]=new Yd;break;case Et.KHR_MESH_QUANTIZATION:o[h]=new $d;break;default:d.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ES(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ad=class{constructor(e){this.parser=e,this.name=Et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ie(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],$n);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new Hr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new il(u),c.distance=h;break;case"spot":c=new nl(u),c.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),Ts(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return n._getNodeRef(t.cache,l,a)})}},Rd=class{constructor(){this.name=Et.KHR_MATERIALS_UNLIT}getMaterialType(){return gs}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],$n),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,sn))}return Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(r,r)}return Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Nd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],$n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,sn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],$n),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},zd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],$n),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,sn)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=Et.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Hd=class{constructor(e){this.parser=e,this.name=Et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Vd=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},Gd=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},th=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let a=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(l,a,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Wd=class{constructor(e){this.name=Et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Ni.TRIANGLES&&c.mode!==Ni.TRIANGLE_STRIP&&c.mode!==Ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,l=[],a={};for(let c in o)l.push(this.parser.getDependency("accessor",o[c]).then(u=>(a[c]=u,a[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let x of h){let _=new qe,m=new q,g=new Yt,w=new q(1,1,1),T=new fi(x.geometry,x.material,d);for(let R=0;R<d;R++)a.TRANSLATION&&m.fromBufferAttribute(a.TRANSLATION,R),a.ROTATION&&g.fromBufferAttribute(a.ROTATION,R),a.SCALE&&w.fromBufferAttribute(a.SCALE,R),T.setMatrixAt(R,_.compose(m,g,w));let E=null;for(let R in a)if(R==="_COLOR_0"){let b=a[R];T.instanceColor=new kn(b.array,b.itemSize,b.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(E===null){let p=T.geometry;E=new dt,E.name=p.name;for(let v in p.attributes)E.setAttribute(v,p.attributes[v]);for(let v in p.morphAttributes)E.morphAttributes[v]=p.morphAttributes[v];p.index!==null&&E.setIndex(p.index),E.morphTargetsRelative=p.morphTargetsRelative;for(let v of p.groups)E.addGroup(v.start,v.count,v.materialIndex);p.boundingBox!==null&&(E.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(E.boundingSphere=p.boundingSphere.clone()),E.drawRange.start=p.drawRange.start,E.drawRange.count=p.drawRange.count,E.userData=Object.assign({},p.userData),T.geometry=E}let b=a[R];E.setAttribute(R,new kn(b.array,b.itemSize,b.normalized))}un.prototype.copy.call(T,x),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Sg="glTF",bl=12,yg={JSON:1313821514,BIN:5130562},qd=class{constructor(e){this.name=Et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,bl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-bl,r=new DataView(e,bl),o=0;for(;o<s;){let l=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===yg.JSON){let c=new Uint8Array(e,bl+o,l);this.content=n.decode(c)}else if(a===yg.BIN){let c=bl+o;this.body=e.slice(c,c+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},c={};for(let u in o){let h=jd[u]||u.toLowerCase();l[h]=o[u]}for(let u in e.attributes){let h=jd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Ko[d.componentType];c[h]=f.name,a[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let x in f.attributes){let _=f.attributes[x],m=a[x];m!==void 0&&(_.normalized=m)}h(f)},l,c,$n,d)})})}},Yd=class{constructor(){this.name=Et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},$d=class{constructor(){this.name=Et.KHR_MESH_QUANTIZATION}},nh=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,c=l*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,x=e*c,_=x-c,m=-2*f+3*d,g=f-d,w=1-m,T=g-d+h;for(let E=0;E!==l;E++){let R=o[_+E+l],b=o[_+E+a]*u,p=o[x+E+l],v=o[x+E]*u;r[E]=w*R+T*b+m*p+g*v}return r}},TS=new Yt,Zd=class extends nh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return TS.fromArray(r).normalize().toArray(r),r}},Ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ko={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_g={9728:Ot,9729:cn,9984:qo,9985:au,9986:cl,9987:Ii},Mg={33071:ii,33648:_o,10497:hi},wd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},AS={CUBICSPLINE:void 0,LINEAR:Dr,STEP:Nr},Ed={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),i.DefaultMaterial}function Xr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ts(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function CS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],l=[],a=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;l.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;a.push(d)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function PS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function IS(i){let e,t=i.extensions&&i.extensions[Et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Td(t.attributes):e=i.indices+":"+Td(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Td(i.targets[n]);return e}function Td(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function LS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var NS=new qe,Kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ES,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);s=n&&a?parseInt(a[1],10):-1,r=l.indexOf("Firefox")>-1,o=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new qs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new sl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let l={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Xr(r,l,s),Ts(l,s),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[c,u]of o.children.entries())r(u,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Xs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=wd[s.type],l=Ko[s.componentType],a=s.normalized===!0,c=new l(s.count*o);return Promise.resolve(new Ut(c,o,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let l=o[0],a=wd[s.type],c=Ko[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*a,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,_,m;if(f&&f!==h){let g=Math.floor(d/f),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,T=t.cache.get(w);T||(_=new c(l,g*f,s.count*f/u),T=new Ro(_,f/u),t.cache.add(w,T)),m=new Co(T,a,d%f/u,x)}else l===null?_=new c(s.count*a):_=new c(l,d,s.count*a),m=new Ut(_,a,x);if(s.sparse!==void 0){let g=wd.SCALAR,w=Ko[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,R=new w(o[1],T,s.sparse.count*g),b=new c(o[2],E,s.sparse.count*a);l!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let p=0,v=R.length;p<v;p++){let M=R[p];if(m.setX(M,b[p*a]),a>=2&&m.setY(M,b[p*a+1]),a>=3&&m.setZ(M,b[p*a+2]),a>=4&&m.setW(M,b[p*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],l=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],l=r.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=_g[d.magFilter]||cn,u.minFilter=_g[d.minFilter]||Ii,u.wrapS=Mg[d.wrapS]||hi,u.wrapT=Mg[d.wrapT]||hi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ot&&u.minFilter!==cn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],l=self.URL||self.webkitURL,a=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,x){t.parse(d,f,x)})});else{if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return a=l.createObjectURL(f),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(a).then(function(d){return new Promise(function(f,x){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){let g=new xn(m);g.needsUpdate=!0,f(g)}),t.load(Xs.resolveURL(d,r.path),_,void 0,x)})})}let h=u.then(function(d){return c===!0&&l.revokeObjectURL(a),Ts(d,o),d.userData.mimeType=o.mimeType||LS(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Et.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[Et.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=r.associations.get(o);o=r.extensions[Et.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),r.associations.set(o,a)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new Lo,si.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(l,a)),n=a}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new Io,si.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(l,a)),n=a}if(s||r||o){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return Qi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,l={},a=r.extensions||{},c=[];if(a[Et.KHR_MATERIALS_UNLIT]){let h=s[Et.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(l,r,t))}else{let h=r.pbrMetallicRoughness||{};if(l.color=new Ie(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],$n),l.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,sn)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=At);let u=r.alphaMode||Ed.OPAQUE;if(u===Ed.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===Ed.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==gs&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new ye(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;l.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==gs&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==gs){let h=r.emissiveFactor;l.emissive=new Ie().setRGB(h[0],h[1],h[2],$n)}return r.emissiveTexture!==void 0&&o!==gs&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,sn)),Promise.all(c).then(function(){let h=new o(l);return r.name&&(h.name=r.name),Ts(h,r),t.associations.set(h,{materials:e}),r.extensions&&Xr(s,h,r),h})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[Et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return bg(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let c=e[l],u=IS(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=bg(new dt,c,t),c.mode===Ni.TRIANGLE_STRIP?d=d.then(f=>Sd(f,gl)):c.mode===Ni.TRIANGLE_FAN&&(d=d.then(f=>Sd(f,Yo))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,l=[];for(let a=0,c=o.length;a<c;a++){let u=o[a].material===void 0?RS(this.cache):this.getDependency("material",o[a].material);l.push(u)}return l.push(t.loadGeometries(o)),Promise.all(l).then(async function(a){let c=a.slice(0,a.length-1),u=a[a.length-1],h=[];for(let f=0,x=u.length;f<x;f++){let _=u[f],m=o[f],g,w=c[f];if(m.mode===Ni.TRIANGLES||m.mode===Ni.TRIANGLE_STRIP||m.mode===Ni.TRIANGLE_FAN||m.mode===void 0){let T=r.isSkinnedMesh===!0,E=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&E?new Oa(_,w):new mt(_,w),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Ni.LINES)g=new Ba(_,w);else if(m.mode===Ni.LINE_STRIP)g=new Or(_,w);else if(m.mode===Ni.LINE_LOOP)g=new ka(_,w);else if(m.mode===Ni.POINTS)g=new Ha(_,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&PS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ts(g,r),m.extensions&&Xr(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,x=h.length;f<x;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Xr(s,h[0],r),h[0];let d=new Lt;r.extensions&&Xr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=h.length;f<x;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(_n.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new kr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ts(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,l=[],a=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){l.push(h);let d=new qe;r!==null&&d.fromArray(r.array,c*16),a.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new za(l,a)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],l=[],a=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],x=s.samplers[f.sampler],_=f.target,m=_.node,g=s.parameters!==void 0?s.parameters[x.input]:x.input,w=s.parameters!==void 0?s.parameters[x.output]:x.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",g)),a.push(this.getDependency("accessor",w)),c.push(x),u.push(_))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],x=h[2],_=h[3],m=h[4],g=[];for(let T=0,E=d.length;T<E;T++){let R=d[T],b=f[T],p=x[T],v=_[T],M=m[T];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let y=n._createAnimationTracks(R,b,p,v,M);if(y)for(let S=0;S<y.length;S++)g.push(y[S])}let w=new Oo(r,void 0,g);return Ts(w,s),w})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,c=s.weights.length;a<c;a++)l.morphTargetInfluences[a]=s.weights[a]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],l=s.children||[];for(let c=0,u=l.length;c<u;c++)o.push(n.getDependency("node",l[c]));let a=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),a]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,NS)});for(let f=0,x=h.length;f<x;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,x=h[0];u.pivot=new q().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",l=[],a=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&l.push(a),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(r.isBone===!0?u=new Po:c.length>1?u=new Lt:c.length===1?u=c[0]:u=new un,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ts(u,r),r.extensions&&Xr(n,u,r),r.matrix!==void 0){let h=new qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Lt;n.name&&(r.name=s.createUniqueName(n.name)),Ts(r,n),n.extensions&&Xr(t,r,n);let o=n.nodes||[],l=[];for(let a=0,c=o.length;a<c;a++)l.push(s.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let u=0,h=a.length;u<h;u++){let d=a[u];d.parent!==null?r.add(xg(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof si||d instanceof xn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],l=e.name?e.name:e.uuid,a=[];function c(f){f.morphTargetInfluences&&a.push(f.name?f.name:f.uuid)}mr[r.path]===mr.weights?(c(e),e.isGroup&&e.children.forEach(c)):a.push(l);let u;switch(mr[r.path]){case mr.weights:u=Vs;break;case mr.rotation:u=ys;break;case mr.translation:case mr.scale:u=Ws;break;default:switch(n.itemSize){case 1:u=Vs;break;case 2:case 3:default:u=Ws;break}break}let h=s.interpolation!==void 0?AS[s.interpolation]:Dr,d=this._getArrayFromAccessor(n);for(let f=0,x=a.length;f<x;f++){let _=new u(a[f]+"."+mr[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ys?Zd:nh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function DS(i,e,t){let n=e.attributes,s=new Pn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],a=l.min,c=l.max;if(a!==void 0&&c!==void 0){if(s.set(new q(a[0],a[1],a[2]),new q(c[0],c[1],c[2])),l.normalized){let u=Jd(Ko[l.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new q,a=new q;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let _=Jd(Ko[d.componentType]);a.multiplyScalar(_)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let o=new Bn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function bg(i,e,t){let n=e.attributes,s=[];function r(o,l){return t.getDependency("accessor",o).then(function(a){i.setAttribute(l,a)})}for(let o in n){let l=jd[o]||o.toLowerCase();l in i.attributes||s.push(r(n[o],l))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(o)}return wt.workingColorSpace!==$n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Ts(i,e),DS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?CS(i,e.targets,t):i})}var be={driveSpeed:20,topSpeed:30,push:18,boostPush:12,brake:36,coast:4,reverse:11,turnSlow:.23,turnFast:.056,turnQuick:15,driftTurn:1.55,grip:25,driftGrip:4.5,keepSpeed:.6,gravity:11,jump:4.7,jumpHold:22,jumpHoldTime:.18,secondJumpWindow:1.4,rollSpeed:9.5,rollPush:7.5,rollTime:.62,airTurn:5.2,airQuick:6.5,level:5,wallHold:8,wallLift:.55,spring:420,damping:27,bodyBounce:.3,tank:3,lineRefill:1.2,idleRefill:.25,ballGravity:10.5,ballBounce:.66,ballTop:55,ballMass:.18,hitBounce:.35,hitPush:.55,hitFlat:.4,hitAim:.21,powerTime:10,punchSpeed:72,punchHit:32,ropeSpeed:62,ropeLength:8,ropeTime:6.5,magnetTime:4,windTime:3.6,slingTime:.36,slingSpeed:44,jellyTime:3.5};var Qo=Math.hypot,oi=Math.max,ns=Math.min,As=Math.abs;function tn(i,e,t){let n=As(i),s=As(t),r=n-46+16,o=s-30+16,a=Qo(oi(r,0),oi(o,0))+ns(oi(r,o),0)-16+6,c=As(e-16/2)-16/2+6,u=6-(Qo(oi(a,0),oi(c,0))+ns(oi(a,c),0));if(n>28&&s<14){let h=ns(7.5-s,7.2-e,52.5-n,n-34),d=.8,f=oi(d-As(u-h),0)/d;u=ns(e,oi(u,h)+f*f*d*.25);let x=2.2,_=7.5+1.3*.9,m=7.2+1.3*.9,g=s-(_-x),w=e-(m-x),T=Qo(n-46,Qo(oi(g,0),oi(w,0))+ns(oi(g,w),0)-x)-1.3;u=ns(u,T)}return u}function Di(i,e,t,n){let r=tn(i+.004,e,t)-tn(i-.004,e,t),o=tn(i,e+.004,t)-tn(i,e-.004,t),l=tn(i,e,t+.004)-tn(i,e,t-.004),a=Math.sqrt(r*r+o*o+l*l)||1;return n[0]=r/a,n[1]=o/a,n[2]=l/a,n}var wg=.8,Qd=6.8,Sl=29,wl=13;function Eg(i,e){let t=As(i),n=As(e),s=6+.9,r=t-46+16,o=n-30+16,l=As(Qo(oi(r,0),oi(o,0))+ns(oi(r,o),0)-16+s),a=ns(l,As(Qo(i,e)-Qd));return n<30-s&&(a=ns(a,t)),n<wl&&(a=ns(a,As(t-Sl))),t>Sl&&t<46-s&&(a=ns(a,As(n-wl))),a}var ep=0,ih=1,sh=2,rh=3,tp=4,FS=5,js=[{name:"Long Punch",does:"Hits the ball from far away",reach:36},{name:"Sticky Rope",does:"Tows the ball. Swing it, then let go",reach:32,again:"Let go"},{name:"Magnet",does:"Pulls the ball to your nose",reach:32,again:"Shoot"},{name:"Twister",does:"Carries the ball where you point it"},{name:"Slingshot",does:"Fires your car at the ball"},{name:"Jelly",does:"Stops the ball. Your next hit is huge"}],is=1.7,Zt=Math.hypot,El=Math.exp,Fi=(i,e,t)=>i<e?e:i>t?t:i,ea=i=>Math.atan2(Math.sin(i),Math.cos(i)),Tg=()=>({arm:{on:0,t:0,p:[0,0,0]},rope:{on:0,t:0,len:0,p:[0,0,0],at:[1,0,0]},mag:0,wind:{on:0,t:0,x:0,z:0,dx:1,dz:0,a:0,has:!1,lost:0,shoved:0},sling:0,fork:{on:0,p:[0,0,0],q:[0,0,0,1]},aimV:[1,0,0],slung:0,fast:0});function Ag(i,e,t){let n=i.ball,s=[0,0,0],r=[0,0,0],o=[0,0,0],l=p=>Zt(n.p[0]-p.p[0],n.p[1]-p.p[1],n.p[2]-p.p[2]);function a(p,v,M,y,S){let C=p.i?-1:1,[A,L,N]=n.p,V=Math.atan2(M,v),B=Fi(N,-7.5+3,7.5-3),U=C*47-A,I=ea(Math.atan2(B-N,U)-V),k=Fi(I,-S,S),O=!1;Math.abs(I)<.9&&(V+=k,O=Math.abs(I-k)<.12);let P=-C*47-A,H=Math.atan2(-7.5-3-N,P),z=Math.atan2(7.5+3-N,P),W=H+ea(z-H)/2,X=Math.abs(ea(z-H))/2,$=ea(V-W);Math.abs($)<X&&(V=W+($<0?-X:X));let Y;if(O){let K=Zt(U,B-N)/y;Y=Fi((2.8-L+be.ballGravity*K*K/2)/K,-15,13)}else Y=Fi(6-L*.6,-4,6);n.v[0]=Math.cos(V)*y,n.v[1]=Y,n.v[2]=Math.sin(V)*y,n.w[0]=n.v[2]/is*.5,n.w[1]=0,n.w[2]=-n.v[0]/is*.5,n.by=p.i,n.jelly=0;for(let K of i.cars)c(K)}function c(p,v=1){p.rope.on===2&&(p.rope.on=0,e(p,"ropeOff",...p.rope.p,v)),p.mag>0&&(p.mag=0,e(p,"magOff",...n.p,v)),p.wind.has&&(p.wind.has=!1,p.wind.lost=.9)}function u(){for(let p of i.cars)p.arm.on=p.rope.on=p.mag=p.wind.on=p.sling=p.slung=0,p.wind.has=!1;n.jelly=0}let h=p=>p.rope.on===2||p.mag>0,d=p=>p.arm.on||p.rope.on||p.mag>0||p.wind.on||p.sling>0;function f(p){let v=p.p,M=p.f,y=1/(Zt(M[0],M[2])||1),S=M[0]*y,C=M[2]*y,A=n.p[0]-v[0],L=n.p[2]-v[2],N=Zt(A,L),V=be.slingSpeed,B=p.aimV;if(!i.scored&&N<62&&(A*S+L*C)/(N||1)>.35){for(let K=0;K<3;K++)r[K]=n.p[K],o[K]=n.v[K];let U=1/40,I=0;for(;I<1.5&&!(Zt(r[0]-v[0],r[1]-v[1],r[2]-v[2])-3<=V*I);I+=U){if(n.jelly>0)continue;o[1]-=be.ballGravity*U;for(let pe=0;pe<3;pe++)r[pe]+=o[pe]*U;let K=tn(r[0],r[1],r[2])-is;if(K<0){Di(r[0],r[1],r[2],s);let pe=o[0]*s[0]+o[1]*s[1]+o[2]*s[2];for(let oe=0;oe<3;oe++)r[oe]-=s[oe]*K,pe<0&&(o[oe]-=s[oe]*pe*(pe<-.9?1+be.ballBounce:1))}}let k=(p.i?-1:1)*47-r[0],O=-r[2],P=Zt(k,O)||1,H=(k*(r[0]-v[0])+O*(r[2]-v[2]))/P/(Zt(r[0]-v[0],r[2]-v[2])||1),z=H>.1?1.1:0,W=r[0]-k/P*z-v[0],X=Math.max(r[1]-.8,1)-v[1],$=r[2]-O/P*z-v[2],Y=Zt(W,X,$)||1;I=Math.max(.05,Y/V),B[0]=W/Y*V,B[1]=Fi(X/I+be.gravity*I/2,-20,26),B[2]=$/Y*V,p.slung=I+.4;return}B[0]=S*V,B[1]=p.ground>1?1:3,B[2]=C*V,p.slung=1}function x(p,v){let M=Math.atan2(-v[2],v[0])/2,y=Math.atan2(v[1],Zt(v[0],v[2]))/2,S=Math.sin(M),C=Math.cos(M),A=Math.sin(y),L=Math.cos(y);p[0]=S*A,p[1]=S*L,p[2]=C*A,p[3]=C*L}function _(p){let v=p.power;if(p.rope.on===2){m(p);return}if(p.mag>0){g(p);return}let M=v.kind,y=js[M].reach;if(v.charge<1||d(p)||i.scored||y&&l(p)>y||M===FS&&n.jelly>0){e(p,"wait",0,0,0,v.charge<1?0:1);return}let S=p.p;if(v.last=M,M===ep){Object.assign(p.arm,{on:1,t:0});for(let C=0;C<3;C++)p.arm.p[C]=S[C]+p.u[C]*1.1;e(p,"punch",...p.arm.p,1)}else if(M===ih){Object.assign(p.rope,{on:1,t:0});for(let C=0;C<3;C++)p.rope.p[C]=S[C]+p.u[C]*.9;e(p,"rope",...S,1)}else if(M===sh)c(i.cars[1-p.i]),p.mag=be.magnetTime,n.jelly=0,e(p,"magnet",...S,1);else if(M===rh){let C=1/(Zt(p.f[0],p.f[2])||1),A=p.f[0]*C,L=p.f[2]*C;Object.assign(p.wind,{on:1,t:be.windTime,x:S[0]+A*5,z:S[2]+L*5,dx:A,dz:L,a:0,has:!1,lost:0,shoved:0}),e(p,"twister",p.wind.x,0,p.wind.z,1)}else if(M===tp)p.sling=t,p.hold=p.roll=0,f(p),e(p,"stretch",...S,1);else{n.jelly=be.jellyTime,n.jellyBy=p.i,n.v.fill(0),n.w.fill(0);for(let C of i.cars)c(C);e(p,"jelly",...n.p,1)}i.nextPower(p)}function m(p,v=!0){let M=p.rope;M.on=0;let y=n.v,S=Zt(y[0],y[2]);v&&S>7&&a(p,y[0]/S,y[2]/S,Fi(S*1.4,20,46),.25),n.by=p.i,e(p,"ropeOff",...M.p,0)}function g(p){p.mag=0;let v=1/(Zt(p.f[0],p.f[2])||1),M=p.v[0]*p.f[0]+p.v[2]*p.f[2];l(p)<9&&a(p,p.f[0]*v,p.f[2]*v,Fi(M+20,26,46),.22),e(p,"magKick",...n.p,1)}function w(p){let v=p.v,M=p.f,y=p.sling/be.slingTime;p.sling+=t,Math.floor(p.sling*24)!==Math.floor((p.sling-t)*24)&&f(p);let S=1/(Zt(p.aimV[0],p.aimV[2])||1),C=p.aimV[0]*S,A=p.aimV[2]*S,L=1-El(-14*t),N=-9*Math.sin(Math.min(1,y*1.25)*Math.PI);v[0]+=(C*N-v[0])*L,v[2]+=(A*N-v[2])*L,p.ground<2&&(v[1]+=(0-v[1])*L+be.gravity*t);let V=(M[2]*C-M[0]*A)*16;if(p.w[1]+=(V-p.w[1])*L,p.sling<.05)for(let B=0;B<3;B++)p.fork.p[B]=p.p[B]+[C,0,A][B]*1.6;if(x(p.fork.q,p.aimV),p.fork.on=1,!(p.sling<be.slingTime)){f(p),p.sling=0;for(let B=0;B<3;B++)v[B]=p.aimV[B];p.fast=Math.max(.5,p.slung),p.jumps=1,e(p,"fling",...p.p,Zt(...v))}}function T(p){let v=p.arm;if(!v.on)return;v.t+=t;let M=v.p;if(v.on===1){let y=n.p[0]-M[0],S=n.p[1]-M[1],C=n.p[2]-M[2],A=Zt(y,S,C)||1,L=be.punchSpeed*t,N=i.cars[1-p.i];if(i.n>1&&Zt(N.p[0]-M[0],N.p[1]-M[1],N.p[2]-M[2])<2.3){for(let[V,B]of[[0,y],[2,C]])N.v[V]+=B/A*15;N.v[1]+=5,N.w[1]+=3,c(N),N.sling=0,v.on=2,e(p,"punchCar",...M,1)}else if(A-L<is+.7){let V=Zt(n.p[0]-p.p[0],n.p[2]-p.p[2])||1;v.on=2;let B=y/A,U=S/A,I=C/A;a(p,(n.p[0]-p.p[0])/V,(n.p[2]-p.p[2])/V,be.punchHit,.16),e(p,"punchHit",n.p[0]-B*is,n.p[1]-U*is,n.p[2]-I*is,be.punchHit,[B,U,I])}else{for(let V=0;V<3;V++)M[V]+=[y,S,C][V]/A*L;(v.t>.9||i.scored)&&(v.on=2)}}else{let y=p.p[0]-M[0],S=p.p[1]+1-M[1],C=p.p[2]-M[2],A=Zt(y,S,C),L=(62+Zt(...p.v))*t;if(A<L+1.6)v.on=0;else for(let N=0;N<3;N++)M[N]+=[y,S,C][N]/A*L}}function E(p){let v=p.rope;if(!v.on)return;let M=v.p,y=[0,1,2].map($=>p.p[$]-p.f[$]*2.1+p.u[$]*.25);if(v.t+=t,v.on===1){let $=[0,1,2].map(ve=>n.p[ve]-M[ve]),Y=Zt(...$)||1,K=be.ropeSpeed*t;if(Y-K>is){for(let ve=0;ve<3;ve++)M[ve]+=$[ve]/Y*K;(v.t>1.2||i.scored)&&(v.on=0);return}c(i.cars[1-p.i]),n.jelly=0,Object.assign(v,{on:2,t:0,len:Math.max(6,l(p))});let[pe,oe,ee,he]=n.q,j=-$[0]/Y,ne=-$[1]/Y,se=-$[2]/Y,de=2*(ee*ne-oe*se),le=2*(pe*se-ee*j),Te=2*(oe*j-pe*ne);v.at[0]=j+he*de+ee*le-oe*Te,v.at[1]=ne+he*le+pe*Te-ee*de,v.at[2]=se+he*Te+oe*de-pe*le,e(p,"ropeStick",...M,1)}v.len=Math.max(be.ropeLength,v.len-26*t);let S=y[0]-n.p[0],C=y[1]-n.p[1],A=y[2]-n.p[2],L=Zt(S,C,A)||1;if(S/=L,C/=L,A/=L,L>v.len){let $=(n.v[0]-p.v[0])*S+(n.v[1]-p.v[1])*C+(n.v[2]-p.v[2])*A,Y=Math.min(8,Math.max(0,Math.min(24,(L-v.len)*9)-$));n.v[0]+=S*Y*.9,n.v[1]+=C*Y*.9,n.v[2]+=A*Y*.9;let K=Y*.09;p.v[0]-=S*K,p.v[1]-=C*K,p.v[2]-=A*K}let[N,V,B,U]=n.q,I=v.at,k=2*(V*I[2]-B*I[1]),O=2*(B*I[0]-N*I[2]),P=2*(N*I[1]-V*I[0]),H=I[0]+U*k+V*P-B*O,z=I[1]+U*O+B*k-N*P,W=I[2]+U*P+N*O-V*k,X=1-El(-12*t);n.w[0]+=((z*A-W*C)*13-n.w[0])*X,n.w[1]+=((W*S-H*A)*13-n.w[1])*X,n.w[2]+=((H*C-z*S)*13-n.w[2])*X,M[0]=n.p[0]+H*is,M[1]=n.p[1]+z*is,M[2]=n.p[2]+W*is,(v.t>be.ropeTime||i.scored)&&m(p,!1)}function R(p){if(!(p.mag>0))return;if(p.mag-=t,p.mag<=0||i.scored||l(p)>40){p.mag=0,e(p,"magOff",...n.p,0);return}let v=p.f,M=p.u,y=p.s,S=n.p[0]-p.p[0],C=n.p[1]-p.p[1],A=n.p[2]-p.p[2],L=S*v[0]+C*v[1]+A*v[2],N=S*y[0]+C*y[1]+A*y[2],V=L<2.6&&Math.abs(N)<3.4,B=V?3.4:4.15,U=V?3.7:.75,I=1-El(-(be.magnetTime-p.mag)*5),k=1-El(-9*I*t),O=[0,1,2].map(z=>p.p[z]+v[z]*B+M[z]*U-n.p[z]),P=Zt(...O)||1,H=Math.min(34,P*9);for(let z=0;z<3;z++)n.v[z]+=(p.v[z]+O[z]/P*H-n.v[z])*k;n.v[1]+=be.ballGravity*t*I,P<6&&(n.by=p.i)}function b(p){let v=p.wind;if(!v.on)return;v.t-=t,v.lost-=t,v.shoved-=t;let M=i.cars[1-p.i],y=n.p[0]-v.x,S=n.p[2]-v.z,C=Zt(y,S)||1;if(!v.has&&C<24&&v.lost<=0&&(y*v.dx+S*v.dz)/C>.2){let B=Fi(ea(Math.atan2(S,y)-Math.atan2(v.dz,v.dx)),-2.2*t,2.2*t),U=Math.cos(B),I=Math.sin(B),k=v.dx*U-v.dz*I;v.dz=v.dx*I+v.dz*U,v.dx=k}let A=v.has?15:20,L=v.x+v.dx*A*t,N=v.z+v.dz*A*t,V=Math.abs(N)<7.5-3;if(tn(L,3.5,N)>(V&&Math.abs(L)>40?-9:3.4)&&Math.abs(L)<49?(v.x=L,v.z=N):v.t=Math.min(v.t,.12),!v.has&&v.lost<=0&&!i.scored&&C<5.4&&n.p[1]<12){v.has=!0,v.a=Math.atan2(S,y);let B=Math.atan2(-v.z*.6,(p.i?-1:1)*47-v.x),U=Math.atan2(p.f[2],p.f[0]),I=ea(B-U),k=U+(Math.abs(I)<.7?Fi(I,-.3,.3):0);v.dx=Math.cos(k),v.dz=Math.sin(k),c(M),n.jelly=0,n.by=p.i,e(p,"windGot",...n.p,1)}if(v.has){v.a+=5.6*t;let B=1-El(-8*t),U=v.x+Math.cos(v.a)*2-n.p[0],I=3.5+Math.sin(v.a*.5)*.7-n.p[1],k=v.z+Math.sin(v.a)*2-n.p[2];n.v[0]+=(Fi(U*7,-22,22)+v.dx*A-n.v[0])*B,n.v[1]+=(Fi(I*6,-16,16)-n.v[1])*B+be.ballGravity*t,n.v[2]+=(Fi(k*7,-22,22)+v.dz*A-n.v[2])*B}if(i.n>1&&v.shoved<=0){let B=M.p[0]-v.x,U=M.p[2]-v.z,I=Zt(B,U)||1;I<4.2&&M.p[1]<7&&(v.shoved=1.1,M.v[0]=-U/I*9+v.dx*8,M.v[2]=B/I*9+v.dz*8,M.v[1]+=7.5,M.w[1]+=5,M.sling=0,c(M),e(p,"windCar",...M.p,1))}(v.t<=0||i.scored)&&(v.on=0,v.has&&!i.scored&&(v.has=!1,a(p,v.dx,v.dz,27,.25)),e(p,"windEnd",v.x,0,v.z,1))}return{use:_,shoot:a,loosen:c,calm:u,holds:h,stepSling:w,foresee:f,step(p){T(p),E(p),R(p),b(p),p.fork.on&&!p.sling&&(p.fork.on+=t,p.fork.on>1.7&&(p.fork.on=0))}}}function Rg(i){return i.rope.on===2?[ih,1-i.rope.t/be.ropeTime]:i.mag>0?[sh,i.mag/be.magnetTime]:i.wind.on?[rh,i.wind.t/be.windTime]:null}var ft=1/120,Pt=1.7;var Tl=2.15,Rl=.72,Al=1.1,Qn=1.02,ah=.7,Cl=[[1.15,.79],[1.15,-.79],[-1.07,.79],[-1.07,-.79]],oh=[];for(let i of[-1,1])for(let e of[-1,1])oh.push([i*Tl,-Rl*.55,e*Al],[i*Tl*.8,Rl,e*Al*.8],[i*Tl,0,0],[0,0,e*Al]);oh.push([0,Rl,0]);var US=.62,OS=2,zS=1.75,ss=(i,e,t)=>i<e?e:i>t?t:i,Js=Math.exp,jt=Math.hypot,ht=[0,0,0],Kn=[0,0,0];function Cg(i=1){let e=i>>>0,t=()=>(e=e*1664525+1013904223>>>0)/4294967296,n=M=>({i:M,input:{drive:0,steer:0,jump:!1,boost:!1,drift:!1,power:!1,pitch:0},p:[0,0,0],v:[0,0,0],w:[0,0,0],q:[0,0,0,1],f:[1,0,0],u:[0,1,0],s:[0,0,1],ground:0,n:[0,1,0],tank:be.tank,boosting:!1,onLine:!1,air:0,jumps:0,hold:0,roll:0,rollA:[0,0,0],slip:0,stuck:0,rolled:!1,wheel:[Qn,Qn,Qn,Qn],steer:0,oldJump:!1,oldPower:!1,last:-9,touch:-9,...Tg(),power:{kind:0,charge:0,bag:[]}}),s=[n(0),n(1)],[r]=s,o={time:0,n:1,cars:s,car:r,input:r.input,power:r.power,events:[],scored:0,frozen:!1,ball:{p:[0,Pt,0],v:[0,0,0],w:[0,0,0],q:[0,0,0,1],jelly:0,jellyBy:0,by:-1}},l=o.ball,a=r,c=-9,u=(M,y,S,C,A,L)=>{o.events.length<64&&o.events.push({kind:M,x:y,y:S,z:C,power:A,extra:L,who:a.i})},h=Ag(o,(M,...y)=>{let S=a;a=M,u(...y),a=S},ft),{shoot:d,loosen:f}=h;function x(M=a){let y=M.power;if(!y.bag.length){y.bag=[0,1,2,3,4,5];for(let S=5;S>0;S--){let C=Math.floor(t()*(S+1));[y.bag[S],y.bag[C]]=[y.bag[C],y.bag[S]]}}y.kind=y.bag.pop(),y.charge=0}o.nextPower=x;function _(){let[M,y,S,C]=a.q;a.f[0]=1-2*(y*y+S*S),a.f[1]=2*(M*y+S*C),a.f[2]=2*(M*S-y*C),a.u[0]=2*(M*y-S*C),a.u[1]=1-2*(M*M+S*S),a.u[2]=2*(y*S+M*C),a.s[0]=2*(M*S+y*C),a.s[1]=2*(y*S-M*C),a.s[2]=1-2*(M*M+y*y)}function m(M,y){let S=ft/2,[C,A,L,N]=M,V=y[0]*S,B=y[1]*S,U=y[2]*S;M[0]=C+V*N+B*L-U*A,M[1]=A+B*N+U*C-V*L,M[2]=L+U*N+V*A-B*C,M[3]=N-V*C-B*A-U*L;let I=1/jt(M[0],M[1],M[2],M[3]);M[0]*=I,M[1]*=I,M[2]*=I,M[3]*=I}function g(M,y,S){let C=a.f,A=a.u,L=a.s,N=(M*C[0]+y*C[1]+S*C[2])/US,V=(M*A[0]+y*A[1]+S*A[2])/OS,B=(M*L[0]+y*L[1]+S*L[2])/zS;a.w[0]+=C[0]*N+A[0]*V+L[0]*B,a.w[1]+=C[1]*N+A[1]*V+L[1]*B,a.w[2]+=C[2]*N+A[2]*V+L[2]*B}let w=(M,y)=>M[0]*y[0]+M[1]*y[1]+M[2]*y[2];o.place=(M,y,S,C=Qn,A=0)=>{a=s[A],a.p[0]=M,a.p[1]=C,a.p[2]=y,a.v.fill(0),a.w.fill(0),a.q[0]=a.q[2]=0,a.q[1]=Math.sin(S/2),a.q[3]=Math.cos(S/2),a.jumps=a.roll=a.hold=a.air=a.stuck=a.sling=a.slung=a.fast=0,_()},o.kickoff=()=>{let M=[0,-9,9][Math.floor(t()*3)];o.place(-30,M,Math.atan2(M,30)),o.place(30,-M,Math.atan2(-M,-30),Qn,1);for(let y of s)y.tank=be.tank,y.fork.on=0;if(h.calm(),l.p[0]=0,l.p[1]=6+t()*5,l.p[2]=0,l.v.fill(0),l.w.fill(0),l.v[1]=t()*5,o.n<2&&o.time>1){l.p[0]=-14+t()*42,l.p[2]=(t()*2-1)*19;let y=t()*6.283;l.v[0]=Math.cos(y)*6,l.v[2]=Math.sin(y)*6;let S=l.p[0]-20-t()*6,C=ss(l.p[2]*.4+(t()*2-1)*12,-18,18);o.place(Math.max(-36,S),C,Math.atan2(C-l.p[2],l.p[0]-Math.max(-36,S)))}l.by=-1,o.scored=0},o.dropBall=()=>{a=r,h.calm(),l.p[0]=ss(a.p[0]+a.f[0]*12,-34,34),l.p[1]=5,l.p[2]=ss(a.p[2]+a.f[2]*12,-20,20),l.v.fill(0),l.w.fill(0),o.scored=0},o.reset=()=>{o.time=0;for(a of s)a.power.bag.length=0,a.last=a.touch=-9,x();c=-9,o.kickoff()};function T(M){_();let y=a.f,S=a.u,C=a.s,A=a.v,L=a.w,N=a.p;a.fast>0&&(a.fast-=ft),a.sling>0?h.stepSling(a):a.slung>0&&(a.slung-=ft);let V=0,B=0,U=0,I=0,k=!1,O=be.spring/4,P=be.damping/4,H=Qn+.22;for(let ee=0;ee<4;ee++){let[he,j]=Cl[ee],ne=y[0]*he+C[0]*j,se=y[1]*he+C[1]*j,de=y[2]*he+C[2]*j,le=N[0]+ne,Te=N[1]+se,ve=N[2]+de,Oe=0,Le=0;for(let D=0;D<7&&(Le=tn(le-S[0]*Oe,Te-S[1]*Oe,ve-S[2]*Oe),!(Le<.003||Oe>H));D++)Oe+=Le;if(a.wheel[ee]=Math.min(Oe,Qn+.14),Oe>H||(Di(le-S[0]*Oe,Te-S[1]*Oe,ve-S[2]*Oe,ht),w(ht,S)<.3))continue;V++,B+=ht[0],U+=ht[1],I+=ht[2];let J=A[0]+L[1]*de-L[2]*se,xt=A[1]+L[2]*ne-L[0]*de,st=A[2]+L[0]*se-L[1]*ne,et=J*ht[0]+xt*ht[1]+st*ht[2],we=Qn+be.gravity/be.spring-Oe;if(we<=0&&et>0)continue;let St=Math.max(0,O*Math.max(0,we)-P*et)*ft,Ye=ht[0]*St,Ke=ht[1]*St,G=ht[2]*St;A[0]+=Ye,A[1]+=Ke,A[2]+=G,g(se*G-de*Ke,de*Ye-ne*G,ne*Ke-se*Ye),Te<2&&Math.abs(ht[1])>.9&&Eg(le,ve)<wg&&(k=!0)}let z=a.ground;a.ground=V,a.onLine=k;let W=V>=2;if(W){let ee=1/(jt(B,U,I)||1);a.n[0]=B*ee,a.n[1]=U*ee,a.n[2]=I*ee,z<2&&a.air>.25&&u("land",N[0],N[1],N[2],a.air),a.air=0,a.hold||(a.jumps=0),a.roll=0}else a.air+=ft;let X=a.n,$=be.gravity;if(A[1]-=$*ft,W){let ee=1-Math.abs(X[1]),he=$*be.wallLift*Math.min(1,ee*1.5)*ft;A[0]+=-X[1]*X[0]*he,A[1]+=(1-X[1]*X[1])*he,A[2]+=-X[1]*X[2]*he,a.hold||(A[0]-=X[0]*be.wallHold*ee*ft,A[1]-=X[1]*be.wallHold*ee*ft,A[2]-=X[2]*be.wallHold*ee*ft)}if(a.boosting=M.boost&&a.tank>0&&!o.frozen&&!a.sling,a.boosting){if(a.tank=Math.max(0,a.tank-ft),w(A,y)<be.topSpeed){let he=be.boostPush*ft;A[0]+=y[0]*he,A[1]+=y[1]*he,A[2]+=y[2]*he}}else(!M.boost||k)&&(a.tank=Math.min(be.tank,a.tank+(k?be.lineRefill:be.idleRefill)*ft));if(w(A,A)>be.topSpeed*be.topSpeed*1.02&&a.fast<=0){let ee=1-ft*1.5;A[0]*=ee,A[1]*=ee,A[2]*=ee}if(a.steer+=(M.steer-a.steer)*(1-Js(-ft*18)),W){let ee=w(y,X),he=y[0]-X[0]*ee,j=y[1]-X[1]*ee,ne=y[2]-X[2]*ee,se=1/(jt(he,j,ne)||1);he*=se,j*=se,ne*=se;let de=j*X[2]-ne*X[1],le=ne*X[0]-he*X[2],Te=he*X[1]-j*X[0],ve=A[0]*he+A[1]*j+A[2]*ne,Oe=A[0]*de+A[1]*le+A[2]*Te,Le=a.sling?0:a.boosting?1:M.drive,ke=0;Le>0?ke=ve<-.5?be.brake:Le*be.push*Math.max(0,1-ve/be.driveSpeed):Le<0&&(ke=ve>.5?-be.brake*-Le:Le*be.reverse*Math.max(0,1+ve/(be.driveSpeed*.6))),(!Le||ve>be.driveSpeed&&!a.boosting)&&(ke-=Math.sign(ve)*Math.min(be.coast,Math.abs(ve)/ft)),M.drift&&!M.boost&&(ke-=Math.sign(ve)*3);let J=M.drift?be.driftGrip:be.grip,xt=Oe*(1-Js(-J*ft)),st=jt(ve,Oe);A[0]+=he*ke*ft-de*xt,A[1]+=j*ke*ft-le*xt,A[2]+=ne*ke*ft-Te*xt;let et=(st-jt(ve,Oe-xt))*be.keepSpeed*Math.sign(ve||1);A[0]+=he*et,A[1]+=j*et,A[2]+=ne*et,a.slip=Math.abs(Oe);let we=ss(Math.abs(ve)/be.topSpeed,0,1),St=be.turnFast+(be.turnSlow-be.turnFast)*(1-we)*(1-we),Ke=((a.sling?w(L,X):-a.steer*St*ve*(M.drift?be.driftTurn:1))-w(L,X))*(1-Js(-be.turnQuick*ft));L[0]+=X[0]*Ke,L[1]+=X[1]*Ke,L[2]+=X[2]*Ke}else if(a.slip=0,a.roll>0){a.roll-=ft;let ee=a.roll>0?1:.25;L[0]=a.rollA[0]*ee,L[1]=a.rollA[1]*ee,L[2]=a.rollA[2]*ee}else if(a.fast>0&&!M.steer&&!M.pitch){let ee=1-Js(-10*ft),he=14/(jt(A[0],A[1],A[2])||1);L[0]+=((y[1]*A[2]-y[2]*A[1])*he-L[0])*ee,L[1]+=((y[2]*A[0]-y[0]*A[2])*he-L[1])*ee,L[2]+=((y[0]*A[1]-y[1]*A[0])*he-L[2])*ee}else{let ee=M.drift?M.steer:0,he=M.drift?0:-M.steer,j=a.rolled?0:-M.pitch,ne=1-Js(-be.airQuick*ft),se=(y[0]*ee+S[0]*he+C[0]*j)*be.airTurn,de=(y[1]*ee+S[1]*he+C[1]*j)*be.airTurn,le=(y[2]*ee+S[2]*he+C[2]*j)*be.airTurn;if(!ee&&!j){let Te=tn(N[0],N[1],N[2]);Kn[0]=0,Kn[1]=1,Kn[2]=0,Te<4&&(Di(N[0],N[1],N[2],Kn),Kn[1]<-.3&&(Kn[0]=0,Kn[1]=1,Kn[2]=0));let ve=S[1]*Kn[2]-S[2]*Kn[1],Oe=S[2]*Kn[0]-S[0]*Kn[2],Le=S[0]*Kn[1]-S[1]*Kn[0];w(S,Kn)<-.95&&(ve=y[0],Oe=y[1],Le=y[2]),se+=ve*be.level,de+=Oe*be.level,le+=Le*be.level}L[0]+=(se-L[0])*ne,L[1]+=(de-L[1])*ne,L[2]+=(le-L[2])*ne}(Math.abs(M.pitch)<.3||W)&&(a.rolled=!1);let K=M.jump&&!a.oldJump;if(a.oldJump=M.jump,K&&!o.frozen&&!a.sling){if(a.jumps===0&&(W||a.air<.12)){a.jumps=1,a.hold=be.jumpHoldTime;for(let ee=0;ee<3;ee++)A[ee]+=S[ee]*be.jump;u("jump",N[0],N[1],N[2],1)}else if(a.jumps<2&&a.air<be.secondJumpWindow){a.jumps=2,a.hold=0;let ee=M.aim??(M.pitch||M.drive),he=M.steer;if(Math.abs(ee)+Math.abs(he)>.3){let j=1/jt(ee,he),ne=1/(jt(y[0],y[2])||1),se=y[0]*ne,de=y[2]*ne,le=ee*j,Te=he*j;A[0]+=(se*le-de*Te)*be.rollPush,A[2]+=(de*le+se*Te)*be.rollPush,A[1]=Math.max(A[1]*.4,1.5),a.roll=be.rollTime,a.rolled=!0;let ve=be.rollSpeed;for(let Oe=0;Oe<3;Oe++)a.rollA[Oe]=(-C[Oe]*le+y[Oe]*Te)*ve;u("roll",N[0],N[1],N[2],1)}else A[1]=Math.max(A[1],0)+be.jump*1.1,u("jump",N[0],N[1],N[2],1.2)}}if(a.hold>0)if(M.jump){let ee=be.jumpHold*ft;A[0]+=S[0]*ee,A[1]+=S[1]*ee,A[2]+=S[2]*ee,a.hold=Math.max(0,a.hold-ft)}else a.hold=0;for(let ee=0;ee<3;ee++)N[ee]+=A[ee]*ft;let pe=jt(L[0],L[1],L[2]);pe>12&&(L[0]*=12/pe,L[1]*=12/pe,L[2]*=12/pe),m(a.q,L),_();let oe=!1;for(let ee=0;ee<oh.length;ee++){let he=oh[ee],j=y[0]*he[0]+S[0]*he[1]+C[0]*he[2],ne=y[1]*he[0]+S[1]*he[1]+C[1]*he[2],se=y[2]*he[0]+S[2]*he[1]+C[2]*he[2],de=tn(N[0]+j,N[1]+ne,N[2]+se);if(de>=0)continue;oe=!0,Di(N[0]+j,N[1]+ne,N[2]+se,ht);let le=Math.min(-de,.6);N[0]+=ht[0]*le,N[1]+=ht[1]*le,N[2]+=ht[2]*le;let Te=(A[0]+L[1]*se-L[2]*ne)*ht[0]+(A[1]+L[2]*j-L[0]*se)*ht[1]+(A[2]+L[0]*ne-L[1]*j)*ht[2];if(Te>=0)continue;let ve=ne*ht[2]-se*ht[1],Oe=se*ht[0]-j*ht[2],Le=j*ht[1]-ne*ht[0],ke=-(1+(Te<-2?be.bodyBounce:0))*Te/(1+(ve*ve+Oe*Oe+Le*Le)/1.4);A[0]+=ht[0]*ke,A[1]+=ht[1]*ke,A[2]+=ht[2]*ke,g(ve*ke*.6,Oe*ke*.6,Le*ke*.6),Te<-5&&u("bump",N[0]+j,N[1]+ne,N[2]+se,-Te)}if(a.stuck=oe&&!W?a.stuck+ft:0,a.stuck>.5){a.stuck=0,A[1]+=4.5;let ee=S[1]<0?6:3;L[0]+=y[0]*ee,L[1]+=y[1]*ee,L[2]+=y[2]*ee}(!(tn(N[0],N[1],N[2])>-3)||!isFinite(N[0]+A[0]+L[0]))&&o.place(a.i?20:-20,0,a.i?Math.PI:0,Qn,a.i)}function E(){let M=l.p,y=l.v,S=l.w;if(l.jelly>0){l.jelly-=ft,y[0]=y[1]=y[2]=0;let N=1-Js(-3*ft);S[0]-=S[0]*N,S[1]-=S[1]*N,S[2]-=S[2]*N,M[1]<2.5&&(M[1]+=(2.5-M[1])*(1-Js(-7*ft))),m(l.q,S),l.jelly<=0&&(l.jelly=0,u("jellyEnd",M[0],M[1],M[2],1));return}y[1]-=be.ballGravity*ft;let C=Js(-.035*ft);y[0]*=C,y[1]*=C,y[2]*=C;let A=jt(y[0],y[1],y[2]);if(A>be.ballTop){let N=be.ballTop/A;y[0]*=N,y[1]*=N,y[2]*=N}M[0]+=y[0]*ft,M[1]+=y[1]*ft,M[2]+=y[2]*ft;for(let N=0;N<2;N++){let V=tn(M[0],M[1],M[2])-Pt;if(V>=.001)break;Di(M[0],M[1],M[2],ht),M[0]-=ht[0]*V,M[1]-=ht[1]*V,M[2]-=ht[2]*V;let B=w(y,ht);if(B>=0)continue;let U=-(1+(B<-.9?be.ballBounce:0))*B;y[0]+=ht[0]*U,y[1]+=ht[1]*U,y[2]+=ht[2]*U;let I=-ht[0]*Pt,k=-ht[1]*Pt,O=-ht[2]*Pt,P=y[0]+S[1]*O-S[2]*k,H=y[1]+S[2]*I-S[0]*O,z=y[2]+S[0]*k-S[1]*I,W=P*ht[0]+H*ht[1]+z*ht[2];P-=W*ht[0],H-=W*ht[1],z-=W*ht[2];let X=jt(P,H,z);if(X>1e-4){let Y=-Math.min(.35*U+.02,X*2/7)/X;P*=Y,H*=Y,z*=Y,y[0]+=P,y[1]+=H,y[2]+=z;let K=2.5/(Pt*Pt);S[0]+=(k*z-O*H)*K,S[1]+=(O*P-I*z)*K,S[2]+=(I*H-k*P)*K}let $=Js(-.22*ft);y[0]*=$,y[2]*=$,B<-1.5&&u("bounce",M[0]+I,M[1]+k,M[2]+O,-B,[ht[0],ht[1],ht[2]])}let L=jt(S[0],S[1],S[2]);L>25&&(S[0]*=25/L,S[1]*=25/L,S[2]*=25/L),m(l.q,S),!o.scored&&Math.abs(M[0])>46+Pt*.9&&Math.abs(M[2])<7.5+1&&(o.scored=Math.sign(M[0]),h.calm(),u("goal",M[0],M[1],M[2],jt(y[0],y[1],y[2]),o.scored)),(!(tn(M[0],M[1],M[2])>-3)||!isFinite(M[0]+y[0]+S[0]))&&(M[0]=M[2]=0,M[1]=6,y.fill(0),S.fill(0))}function R(){let M=a.f,y=a.u,S=a.s,C=l.p[0]-a.p[0],A=l.p[1]-a.p[1],L=l.p[2]-a.p[2],N=C*M[0]+A*M[1]+L*M[2],V=C*y[0]+A*y[1]+L*y[2],B=C*S[0]+A*S[1]+L*S[2],U=ss(N,-Tl,Tl),I=ss(V,-Rl,Rl),k=ss(B,-Al,Al),O=N-U,P=V-I,H=B-k,z=jt(O,P,H);if(z>Pt)return;z<1e-4&&(O=N,P=V+.1,H=B,z=jt(O,P,H));let W=Pt-Math.min(z,Pt);O/=z,P/=z,H/=z;let X=M[0]*O+y[0]*P+S[0]*H,$=M[1]*O+y[1]*P+S[1]*H,Y=M[2]*O+y[2]*P+S[2]*H;{let Le=l.jelly>0?a.p:l.p,ke=l.jelly>0?-W:W;Le[0]+=X*ke,Le[1]+=$*ke,Le[2]+=Y*ke}let K=M[0]*U+y[0]*I+S[0]*k,pe=M[1]*U+y[1]*I+S[1]*k,oe=M[2]*U+y[2]*I+S[2]*k,ee=a.w,he=l.v[0]-a.v[0]-(ee[1]*oe-ee[2]*pe),j=l.v[1]-a.v[1]-(ee[2]*K-ee[0]*oe),ne=l.v[2]-a.v[2]-(ee[0]*pe-ee[1]*K),se=he*X+j*$+ne*Y,de=-se,le=s[1-a.i],Te=a.v[0],ve=a.v[2];if(l.jelly>0&&l.jellyBy!==a.i&&de>3){l.jelly=0,u("jellyEnd",l.p[0],l.p[1],l.p[2],1);for(let Le=0;Le<3;Le++)a.v[Le]*=.45;l.v[0]=X*de*.45,l.v[1]=3,l.v[2]=Y*de*.45,l.by=a.i,a.last=o.time;return}if(l.jelly>0?de>3:a.fast>0&&de>12&&!h.holds(a)){let Le=l.jelly>0,ke=1/(jt(C,L)||1),J=1/(jt(Te,ve)||1),xt=C*ke+Te*J*1.2,st=L*ke+ve*J*1.2,et=1/(jt(xt,st)||1),we=Le?ss(24+de*.8,30,50):ss(de*1.05,34,50);d(a,xt*et,st*et,we,Le?.45:.3);for(let St=0;St<3;St++)a.v[St]*=.62;a.fast=a.slung=0,a.last=o.time,b(),u(Le?"jellyHit":"slingHit",l.p[0]-X*Pt,l.p[1]-$*Pt,l.p[2]-Y*Pt,we,[X,$,Y]);return}if(l.jelly>0){if(se>0)return;a.v[0]+=X*se,a.v[1]+=$*se,a.v[2]+=Y*se;return}if(se<0){(de>6&&h.holds(le)||de>8&&le.wind.has)&&f(le);let Le=be.ballMass,ke=-(1+be.hitBounce)*se/(1/Le+1);if(l.v[0]+=X*ke/Le,l.v[1]+=$*ke/Le,l.v[2]+=Y*ke/Le,a.v[0]-=X*ke,a.v[1]-=$*ke,a.v[2]-=Y*ke,l.by=a.i,o.time-a.last>.1&&de>1&&!h.holds(a)){let J=1/(jt(C,L)||1),xt=C*J,st=L*J,et=1/(jt(M[0],M[2])||1),we=M[0]*et,St=M[2]*et;if(xt*we+st*St>.3){let D=xt*St-st*we,ie=ss(Math.asin(ss(D,-1,1)),-be.hitAim,be.hitAim),xe=Math.cos(ie),me=Math.sin(ie),Se=xt*xe-st*me;st=xt*me+st*xe,xt=Se}let Ye=jt(C,L),Ke=A*be.hitFlat;J=1/jt(Ye,Ke);let G=de*be.hitPush;l.v[0]+=xt*Ye*J*G,l.v[1]+=Ke*J*G,l.v[2]+=st*Ye*J*G,a.last=o.time,u("hit",l.p[0]-X*Pt,l.p[1]-$*Pt,l.p[2]-Y*Pt,de,[X,$,Y]),b()}}}function b(){o.time-a.touch>1&&(a.touch=o.time,a.power.charge=Math.min(1,a.power.charge+1/be.powerTime))}function p(){let M=a.power;M.charge<1&&(M.charge=Math.min(1,M.charge+ft/be.powerTime),M.charge>=1&&u("ready",0,0,0,1)),h.step(a)}function v(){let[M,y]=s,S=1.28,C=1.28,A=0,L=0,N=0,V=0,B=0,U=0;if(jt(M.p[0]-y.p[0],M.p[1]-y.p[1],M.p[2]-y.p[2])>8)return;for(let z of[1.05,-1.05])for(let W of[1.05,-1.05]){let X=y.p[0]+y.f[0]*W-M.p[0]-M.f[0]*z,$=y.p[1]+y.f[1]*W-M.p[1]-M.f[1]*z,Y=y.p[2]+y.f[2]*W-M.p[2]-M.f[2]*z,K=jt(X,$,Y),pe=S+C-K;if(pe>A){let oe=1/(K||1);A=pe,L=K?X*oe:1,N=$*oe,V=Y*oe,B=z,U=W}}if(!A)return;let I=Math.min(A,.5)/2;M.p[0]-=L*I,M.p[1]-=N*I,M.p[2]-=V*I,y.p[0]+=L*I,y.p[1]+=N*I,y.p[2]+=V*I;let k=M.v[0]*L+M.v[1]*N+M.v[2]*V,O=y.v[0]*L+y.v[1]*N+y.v[2]*V,P=k-O;if(P<=0)return;let H=P*.7;if(M.v[0]-=L*H,M.v[1]-=N*H,M.v[2]-=V*H,y.v[0]+=L*H,y.v[1]+=N*H,y.v[2]+=V*H,P>6&&o.time-c>.25){c=o.time;let z=M.p[0]+M.f[0]*B+L*S,W=M.p[1]+N*S,X=M.p[2]+M.f[2]*B+V*S,$=k>-O,Y=$?y:M,K=$?1:-1,pe=$?U:B;a=Y;{let oe=P*.22*K;Y.v[0]+=L*oe,Y.v[2]+=V*oe,Y.v[1]+=Math.min(4.5,P*.17),g(0,(Y.f[2]*L-Y.f[0]*V)*pe*oe*.7,0)}f(Y),M.sling=y.sling=0,a=Y,u("crash",z,W,X,P)}}o.step=()=>{o.time+=ft,o.events.length=0;for(let M=0;M<o.n;M++){a=s[M];let y=a.input,S=y.power&&!a.oldPower;a.oldPower=y.power,S&&!o.frozen&&h.use(a),T(y)}o.n>1&&v(),a=r,E();for(let M=0;M<o.n;M++)a=s[M],R();for(let M=0;M<o.n;M++)a=s[M],p()};for(a of s)_();return o.reset(),o}var ta={easy:{name:"Easy",speed:.55,boost:0,react:.5,miss:11,jump:.05,wait:8,rest:1.8,care:.3,wit:.12},normal:{name:"Normal",speed:.76,boost:.12,react:.25,miss:6,jump:.35,wait:4,rest:.8,care:.6,wit:.35},hard:{name:"Hard",speed:1,boost:.5,react:.05,miss:2,jump:.8,wait:1.5,rest:0,care:.85,wit:1}},Ui=(i,e,t)=>i<e?e:i>t?t:i,Oi=Math.hypot,np=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2];function ip(i,e,t="normal",n=9){let s=ta[t],r=n,o=()=>(r=r*48271%2147483647)/2147483647,l=e?-1:1,a=i.cars[e],c=i.cars[1-e],u=[0,0,0],h=[0,0,0],d=0,f=!1,x=0,_=0,m=0,g=0,w=0,T=0,E=!1,R=0,b=0,p=!1,v=!1,M=[0,0,0],y=[0,0,0],S=[0,0,0],C=[0,0,0],A=0;function L(){let k=i.ball,O=1/40,P=Math.max(11,Oi(...a.v)*.5+9*s.speed+2);for(let z=0;z<3;z++)M[z]=k.p[z],y[z]=k.v[z];let H=k.float;A=0;for(let z=0;z<3;z+=O){H>0?(H-=O,y[1]+=(4-y[1])*.05):y[1]-=be.ballGravity*O;for(let j=0;j<3;j++)M[j]+=y[j]*O;let W=tn(M[0],M[1],M[2])-Pt;if(W<0){Di(M[0],M[1],M[2],S);let j=np(y,S);for(let ne=0;ne<3;ne++)M[ne]-=S[ne]*W,j<0&&(y[ne]-=S[ne]*j*(j<-.9?1+be.ballBounce:1));y[0]*=.994,y[2]*=.994}Math.abs(z-.35)<O/2&&(C[0]=M[0],C[1]=M[1],C[2]=M[2]);let X=M[0]-a.p[0],$=M[2]-a.p[2],Y=Oi(X,$)||1,K=l*49-M[0],pe=-M[2],oe=Oi(K,pe)||1,ee=(X*K+$*pe)/Y/oe,he=(X*a.f[0]+$*a.f[2])/Y;if(A=z,M[1]<3&&Y-3.5+s.care*((1-ee)*13+(1-he)*5)<P*z)break}}let N=k=>i.ball.p[k]-a.p[k];function V(){let k=i.ball,O=l*46-k.p[0],P=a.mag>0?a.f:k.v,H=P[0]*l;return U()&&a.f[0]*l>.3?a.mag>0:O*l<(a.mag>0?32:24)&&H>(a.mag>0?.5:10)&&Math.abs(k.p[2]+P[2]/H*O*l)<7.5-2}function B(){if(Math.abs(a.p[0])>46-.5){u[0]=Math.sign(a.p[0])*32,u[1]=1,u[2]=a.p[2]*.4,f=p=E=!1;return}let k=a.p;L();let O=Ui(M[0],-45,45),P=Ui(M[2],-28,28);if(E=a.rope.on===2||a.mag>0&&Oi(N(0),N(2))<8,E){let he=l*48-k[0];u[0]=l*48,u[1]=1,u[2]=Ui(k[2]*.3,-4,4),f=s.boost>0&&Math.abs(he)>24,p=!0;return}i.time>b&&(b=i.time+1.2+o(),R=(o()*2-1)*s.miss);let H=l*49-O,z=Ui(R,-7.5-7,7.5+7)-P,W=Oi(H,z)||1,X=H/W,$=z/W,Y=O-k[0],K=P-k[2],pe=Oi(Y,K)||1,oe=(Y*X+K*$)/pe,ee=Y*l>(p?.5:3);if(p=ee,u[1]=1,ee){v=oe>.965||v&&oe>.9;let he=v?0:Ui(pe*.62,5,15),j=Math.sign(Y*$-K*X)||1,ne=v||oe>.7?0:Ui((.7-oe)*9,0,6);u[0]=O-X*he-$*j*ne,u[2]=Ui(P-$*he+X*j*ne,-30+4.5,30-4.5),Math.abs(u[2])>7.5-1&&(u[0]=Ui(u[0],-46+4.5,46-4.5)),f=oe>.8||pe>18}else{v=!1;let he=Math.sign(k[2]-P)||1;u[0]=Ui(O-l*9,-41,41),u[2]=Ui(Y*l>-10?P+he*(Math.abs(P+he*8)>25?-8:8):P*.6,-24,24),f=!0}}let U=()=>{let k=i.ball;return k.v[0]*-l>5&&k.p[0]*-l>4&&Math.abs(k.p[2]+k.v[2]*(46-k.p[0]*-l)/Math.max(5,k.v[0]*-l))<7.5+4};function I(k,O,P){let H=i.ball,z=U(),W=H.p[0]-a.p[0],X=H.p[2]-a.p[2],$=g>s.wait+12,Y=l*47-H.p[0],K=Oi(Y,H.p[2])||1,pe=(W*Y-X*H.p[2])/K/(O||1),oe=(a.f[0]*(l*47-a.p[0])-a.f[2]*a.p[2])/(Oi(l*47-a.p[0],a.p[2])||1),ee=W*l>2;return k===ep?O<33&&(z?ee:pe>($?.8:.93)&&K<60):k===ih?O<26&&H.p[1]<7&&W*l<3&&(z||a.f[0]*l>.4&&K>20):k===sh?O<24&&(z||a.f[0]*l>.3&&K>14):k===rh?p&&O<18&&oe>.955&&K<62:k===tp?O>7&&O<40&&Math.abs(P)<1&&(z?ee:pe>.88):z?H.p[0]*-l>26:$&&p&&O<14&&O>5&&pe>.8}return{set(k){s=ta[k]},reset(){d=x=_=m=g=w=0},think(k){let O=a.input,P=a.p,H=i.ball;d-=k,d<=0&&(d=s.react*(.7+o()*.6),B());for(let ee=0;ee<3;ee++)h[ee]=u[ee]-P[ee];let z=Math.atan2(np(h,a.s),np(h,a.f)),W=Oi(h[0],h[2]),X=Oi(...a.v),$=Oi(H.p[0]-P[0],H.p[2]-P[2]);O.steer=Ui(z*2.3,-1,1),O.pitch=0,O.aim=0,O.drift=Math.abs(z)>1.2&&X>7,O.drive=s.speed;let Y=1-Ui(X/be.topSpeed,0,1),K=be.turnFast+(be.turnSlow-be.turnFast)*Y*Y,pe=Math.abs(z)>1.57?2/Math.max(W,2):2*Math.abs(Math.sin(z))/Math.max(W,2),oe=Math.abs(z)>1.57&&X>11||pe>K*1.1;if(oe&&a.ground>1&&Math.abs(z)>.12&&(O.drive=X>9?-.7:.35),O.boost=f&&!oe&&Math.abs(z)<.3&&a.ground>1&&a.tank>be.tank*(1-s.boost),p&&!E&&!oe&&A>.3&&O.drive>0){let ee=(W+1)/Math.max(.2,A);X>ee+4&&(O.drive=0),X>ee&&(O.boost=!1)}i.time-a.last<s.rest&&!E&&(O.drive*=.3,O.boost=!1),Math.abs(P[0])>46-1.5&&Math.abs(z)>1.7&&a.ground>1&&(O.drive=-1,O.steer=-O.steer,O.drift=O.boost=!1),x=X<1.6&&!a.sling?x+k:0,x>.7&&(_=.8,x=0),_>0&&(_-=k,O.drive=-1,O.steer=-O.steer,O.boost=!1),m-=k,m<-.9&&a.ground>1&&a.u[1]>.9&&p&&C[1]>3.2&&C[1]<5.6&&Oi(C[0]-P[0]-a.v[0]*.35,C[2]-P[2]-a.v[2]*.35)<3&&(m=o()<s.jump?.2:-.3),Math.abs(P[0])>46-.5&&a.u[1]<.5&&a.ground>1&&m<-.5&&(m=.06),O.jump=m>0,a.power.charge>=1?g+=k:g=0,w-=k,T-=k,w<-.1&&T<=0&&(T=.12,(E?V():g>s.wait*(U()?.4:1)&&!i.scored&&I(a.power.kind,$,z)&&o()<s.wit)&&(w=.08)),O.power=w>0}}}var sp=()=>({p:[0,0,0],q:[0,0,0,1],v:[0,0,0],f:[1,0,0],u:[0,1,0],s:[0,0,1],steer:0,boosting:!1,ground:4,sling:0,slip:0,wheel:[1,1,1,1],jelly:0,arm:{on:0,p:[0,0,0]},rope:{on:0,t:1,p:[0,0,0]},mag:0,wind:{on:0,x:0,z:0},fork:{on:0,p:[0,0,0],q:[0,0,0,1]}});function Pg(i){let e=new Float32Array(36120),t=[sp(),sp()],n=sp(),s=0,r=0,o=!1,l=0,a=(h,d,f,x,_,m)=>{for(let g=0;g<m;g++)_[g]=e[d+h+g]+(e[f+h+g]-e[d+h+g])*x},c=(h,d,f,x,_)=>{let m=0,g=0;for(let w=0;w<4;w++)m+=e[d+h+w]*e[f+h+w];for(let w=0;w<4;w++)_[w]=e[d+h+w]*(1-x)+e[f+h+w]*x*(m<0?-1:1),g+=_[w]**2;g=1/(Math.sqrt(g)||1);for(let w=0;w<4;w++)_[w]*=g},u=(h,d,f,x,_,m)=>a(h,d,m?f:d,x,_,3);return{cars:t,ball:n,get now(){return s},get first(){return Math.max(r,s-420+2)},clear(){r=s},record(h){if(l=Math.max(l,h),o=!o,o)return;let f=s%420*86;for(let _ of i.cars)e.set(_.p,f),e.set(_.q,f+3),e.set(_.v,f+7),e[f+10]=_.steer,e[f+11]=_.boosting?1:0,e[f+12]=_.ground,e[f+13]=_.sling,e.set(_.wheel,f+14),e[f+18]=_.arm.on,e.set(_.arm.p,f+19),e[f+22]=_.rope.on,e.set(_.rope.p,f+23),e[f+26]=_.mag,e[f+27]=_.wind.on,e[f+28]=_.wind.x,e[f+29]=_.wind.z,e[f+30]=_.fork.on,_.fork.on&&(e.set(_.fork.p,f+31),e[f+34]=_.fork.q[1],e[f+35]=_.fork.q[2],e[f+36]=_.fork.q[3]),f+=37;let x=i.ball;e.set(x.p,f),e.set(x.q,f+3),e.set(x.v,f+7),e[f+10]=x.jelly,e[f+11]=l,l=0,s++},hitAt:h=>e[h%420*86+86-1],show(h){let d=Math.floor(h),f=h-d,x=d%420*86,_=(d+1)%420*86;t.forEach((g,w)=>{let T=w*37;if(a(T,x,_,f,g.p,3),c(T+3,x,_,f,g.q),a(T+7,x,_,f,g.v,3),g.steer=e[x+T+10],g.boosting=e[x+T+11]>0,g.ground=e[x+T+12],g.sling=e[x+T+13],a(T+14,x,_,f,g.wheel,4),g.arm.on=e[x+T+18],u(T+19,x,_,f,g.arm.p,g.arm.on&&e[_+T+18]),g.rope.on=e[x+T+22],u(T+23,x,_,f,g.rope.p,g.rope.on&&e[_+T+22]),g.mag=e[x+T+26],g.wind.on=e[x+T+27],g.wind.x=e[x+T+28],g.wind.z=e[x+T+29],g.fork.on=e[x+T+30],g.fork.on){let[,v,M,y]=g.fork.q=[0,e[x+T+34],e[x+T+35],e[x+T+36]];g.fork.q[0]=y?v*M/y:0;for(let S=0;S<3;S++)g.fork.p[S]=e[x+T+31+S]}let[E,R,b,p]=g.q;g.f[0]=1-2*(R*R+b*b),g.f[1]=2*(E*R+b*p),g.f[2]=2*(E*b-R*p),g.u[0]=2*(E*R-b*p),g.u[1]=1-2*(E*E+b*b),g.u[2]=2*(R*b+E*p),g.s[0]=2*(E*b+R*p),g.s[1]=2*(R*b-E*p),g.s[2]=1-2*(E*E+R*R)});let m=74;a(m,x,_,f,n.p,3),c(m+3,x,_,f,n.q),a(m+7,x,_,f,n.v,3),n.jelly=e[x+m+10]}}}function Ig(i){let e=f=>document.getElementById(f),t={on:!1,x:0,y:0,jump:!1,boost:!1,power:!1,taps:{}},n=e("stick"),s=n.firstElementChild,r=null,o=0,l=0,a=()=>{t.on||(t.on=!0,document.body.classList.add("touch"))};matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches&&a(),addEventListener("touchstart",a,{passive:!0});let c=e("view"),u=58,h=f=>{let x=f.clientX-o,_=f.clientY-l,m=Math.hypot(x,_);m>u&&(o+=x*(1-u/m),l+=_*(1-u/m),x*=u/m,_*=u/m,n.style.transform=`translate(${o}px,${l}px)`),s.style.transform=`translate(${x}px,${_}px)`;let g=w=>Math.abs(w)<.14?0:(w-Math.sign(w)*.14)/.86;t.x=g(x/u),t.y=-g(_/u)};c.addEventListener("pointerdown",f=>{f.pointerType==="mouse"||r!==null||f.clientX>innerWidth*.6||(r=f.pointerId,c.setPointerCapture(r),o=f.clientX,l=f.clientY,n.style.transform=`translate(${o}px,${l}px)`,n.classList.add("held"),h(f))}),c.addEventListener("pointermove",f=>{f.pointerId===r&&h(f)});let d=f=>{f.pointerId===r&&(r=null,t.x=t.y=0,s.style.transform="",n.classList.remove("held"))};c.addEventListener("pointerup",d),c.addEventListener("pointercancel",d);for(let[f,x]of[["jump","jump"],["tank","boost"],["pow","power"]]){let _=e(f),m=g=>w=>{w.pointerType==="mouse"&&!t.on||(w.preventDefault(),t[x]=g,g&&(t.taps[x]=1,_.setPointerCapture(w.pointerId)),_.classList.toggle("down",g))};_.addEventListener("pointerdown",m(!0)),_.addEventListener("pointerup",m(!1)),_.addEventListener("pointercancel",m(!1))}return e("look").addEventListener("pointerdown",f=>{f.preventDefault(),i()}),addEventListener("contextmenu",f=>{t.on&&f.preventDefault()}),t.clear=()=>{t.x=t.y=0,t.jump=t.boost=t.power=!1,t.taps={}},t}var Pl=new q;function zi(i,e,t,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;Pl.copy(e),Pl[n]=0,Pl.normalize();let c=.5*o/(o+l),u=1-Pl.angleTo(i)/a;return Math.sign(Pl[t])===1?u*c:l/(o+l)+c+c*(1-u)}var Bi=class i extends Ti{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new q,c=new q,u=new q(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=h.length/6,_=new q,m=.5/o;for(let g=0,w=0;g<h.length;g+=3,w+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(a.x)+c.x*r,h[g+1]=u.y*Math.sign(a.y)+c.y*r,h[g+2]=u.z*Math.sign(a.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/x)){case 0:_.set(1,0,0),f[w+0]=zi(_,c,"z","y",r,n),f[w+1]=1-zi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[w+0]=1-zi(_,c,"z","y",r,n),f[w+1]=1-zi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[w+0]=1-zi(_,c,"x","z",r,e),f[w+1]=zi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[w+0]=1-zi(_,c,"x","z",r,e),f[w+1]=1-zi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[w+0]=1-zi(_,c,"x","y",r,e),f[w+1]=1-zi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[w+0]=zi(_,c,"x","y",r,e),f[w+1]=1-zi(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var En={uTime:{value:0},uDt:{value:0},uParty:{value:0},uRip:{value:[0,1,2,3,4,5].map(()=>new at(0,-99,0,9))},uAmp:{value:[0,0,0,0,0,0]}},lh=0;function uh(i,e,t,n){En.uRip.value[lh].set(i,e,t,0),En.uAmp.value[lh]=n,lh=(lh+1)%6}function Lg(i,e){En.uDt.value=i,En.uTime.value=e;for(let t of En.uRip.value)t.w+=i;En.uParty.value=Math.max(0,En.uParty.value-i/3)}var Jt={uVP:{value:new qe},uPVP:{value:new qe},uFrame:{value:0},uProbe:{value:new q(0,3.2,0)},uBoxed:{value:1},uBounce:{value:.25},uMe:{value:new at},uMark:{value:new at(0,0,1,0)},uNet:{value:new at},uSolid:{value:0},uGone:{value:new at},uNear:{value:new at},uSunDir:{value:new q(0,1,0)},uSunCol:{value:new Ie},uWet:{value:0},uPane:{value:0},uGlow:{value:1}},BS={vinyl:{map:"grain",det:[.55,.16,.7,0],mean:157,thin:.22},gloss:{map:"grain",det:[1.1,.05,.5,0],mean:157,thin:0},leather:{map:"grain",det:[.6,.42,.9,0],mean:157,thin:0},felt:{map:"wool",det:[.3,.75,.3,0],mean:208,thin:0},ply:{map:"ply",det:[.22,.4,1,.75],mean:191,colour:"ply-c",cm:[117,90,59],thin:0},toy:{map:"ply",det:[.2,.32,.7,.16],mean:191,colour:"ply-c",cm:[117,90,59],thin:0},rubber:{map:"rubber",det:[1.2,.8,.4,0],mean:237,thin:0},sand:{map:"sand",det:[.16,.9,.5,.7],mean:203,colour:"sand-c",cm:[55,49,37],thin:0},grass:{map:"grass",det:[.22,.9,.5,.9],mean:175,colour:"grass-c",cm:[128,112,74],thin:0},cast:{map:"sand",det:[.42,.45,.4,.22],mean:203,colour:"sand-c",cm:[55,49,37],thin:0},stone:{map:"stone",det:[.16,.9,.5,.6],mean:237,colour:"stone-c",cm:[69,59,49],thin:0}},kS={},rp=new xs(new Uint8Array([255,255,255,255]),1,1);rp.needsUpdate=!0;var op=["grain","wool","rubber"],ap=new Set,HS=new qs;function ch(i){return i?kS[i]||=(()=>{let e={value:rp},t=i.endsWith("-c"),n=HS.loadAsync(`assets/tex/${i}.${op.includes(i)?"jpg":"avif"}`).then(s=>{s.wrapS=s.wrapT=hi,s.anisotropy=8,s.colorSpace=t?sn:yn,e.value=s}).catch(()=>console.warn("texture",i)).finally(()=>ap.delete(n));return ap.add(n),e})():{value:rp}}var VS={castle:["grass"],toybox:[],pool:["sand","stone"]},hh=i=>{for(let e of[...op,"ply",...VS[i]])ch(e),op.includes(e)||ch(e+"-c")},Ng=()=>Promise.all([...ap]),GS=i=>(i/=255,i<.04045?i/12.92:((i+.055)/1.055)**2.4),na=gt;na.lights_physical_fragment=na.lights_physical_fragment.replace("material.clearcoatF0 = vec3( 0.04 );","material.clearcoatF0 = vec3( 0.075 );");na.shadowmap_pars_fragment=na.shadowmap_pars_fragment.replace(/#else\s+float getShadow\( sampler2D shadowMap[\s\S]*?\n\t#endif/,`#else
  #ifdef HERO
  #define FIND 20
  #define NEAR 14
  #define WIDE 30
  #else
  #define FIND 8
  #define NEAR 5
  #define WIDE 10
  #endif
  uniform float uFrame, uPane;
  float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
  float panes(vec2 u){ vec2 p=(u-.5)*vec2(124.,104.); p.x=abs(p.x+3.)-21.5; vec2 e=vec2(17.5,17.)-abs(p); float w=2.2, a=smoothstep(-w,w,min(e.x,e.y)); vec2 b=vec2(abs(p.x),abs(p.y)); a*=mix(1.,smoothstep(.3,1.7,b.x)*smoothstep(.3,1.7,b.y),.55); return mix(1.,mix(.36,1.22,a),uPane); }
  float sunSeen( sampler2D shadowMap, vec2 size, float intensity, float bias, float radius, vec4 c );
  float getShadow( sampler2D shadowMap, vec2 size, float intensity, float bias, float radius, vec4 c ) { float s=sunSeen(shadowMap,size,intensity,bias,radius,c); return uPane>0.?s*panes(c.xy/c.w):s; }
  float sunSeen( sampler2D shadowMap, vec2 size, float intensity, float bias, float radius, vec4 c ) {
    c.xyz/=c.w; c.z+=bias; vec3 gx=dFdx(c.xyz), gy=dFdy(c.xyz); float dt=gx.x*gy.y-gx.y*gy.x; vec2 lean=abs(dt)<1e-14?vec2(0.):vec2(gy.y*gx.z-gx.y*gy.z,gx.x*gy.z-gy.x*gx.z)/dt; 
    float tip=length(lean); lean*=min(1.,3./max(tip,1e-4)); c.z-=min(.0016,tip/size.x*1.6);
   // how the surface itself slopes away from the sun, so it never shades itself
    if(any(lessThan(c.xy,vec2(0.)))||any(greaterThan(c.xy,vec2(1.)))||c.z>1.) return 1.;
    float a=ign(gl_FragCoord.xy+mod(uFrame,64.)*5.588238)*6.2831853, s=0., n=0., z=0.; vec2 px=1./size;
    #ifdef HERO
    c.z-=.0009; const float WIDEST=5.; const float SEEK=4.;
    #else
    const float WIDEST=8.; const float SEEK=9.;
    #endif

    for(int i=0;i<FIND;i++){ float r=pow((float(i)+.5)/float(FIND),1.7), t=float(i)*2.3999632+a; vec2 o=vec2(cos(t),sin(t))*r*radius*SEEK*px; float d=textureLod(shadowMap,c.xy+o,0.).r; if(d<c.z+min(0.,dot(lean,o))-.0004){ z+=d; n+=1.; } }
    if(n<.5) return 1.; if(n>float(FIND)-.5) return 1.-intensity; z/=n; c.z-=.00012; float w=clamp((c.z-z)*145.*.026/124.*size.x,1.3,radius*WIDEST); c.z-=w*.00011;
    if(w<5.){      // near the thing that casts it: blend between texels so the edge is a line, not steps
      for(int i=0;i<NEAR;i++){ float r=sqrt((float(i)+.5)/float(NEAR)), t=float(i)*2.3999632+a; vec2 o=vec2(cos(t),sin(t))*r*w*px, q=(c.xy+o)*size-.5, b=floor(q), f=q-b; b=(b+.5)*px; vec4 d=vec4(textureLod(shadowMap,b,0.).r,textureLod(shadowMap,b+vec2(px.x,0.),0.).r,textureLod(shadowMap,b+vec2(0.,px.y),0.).r,textureLod(shadowMap,b+px,0.).r); d=step(vec4(c.z+min(0.,dot(lean,o))),d); s+=mix(mix(d.x,d.y,f.x),mix(d.z,d.w,f.x),f.y); }
      return mix(1.,s/float(NEAR),intensity); }
    for(int i=0;i<WIDE;i++){ float r=sqrt((float(i)+.5)/float(WIDE)), t=float(i)*2.3999632+a; vec2 o=vec2(cos(t),sin(t))*r*w*px; s+=step(c.z+min(0.,dot(lean,o)),textureLod(shadowMap,c.xy+o,0.).r); }
    return mix(1.,s/float(WIDE),intensity);
  }
	#endif`);na.envmap_physical_pars_fragment=na.envmap_physical_pars_fragment.replace("vec3 getIBLIrradiance(",`uniform vec3 uProbe; uniform float uBoxed, uBounce;
  vec3 inRoom(vec3 d, vec3 p){                      // where a reflected ray meets the arena, seen from where the picture of it was taken
    vec3 h=vec3(46.,16.,30.); if(uBoxed<.5||abs(p.x)>45.9||abs(p.z)>29.9||p.y<-.5) return d; vec3 a=(vec3(h.x,h.y,h.z)-p)/d, b=(vec3(-h.x,-.2,-h.z)-p)/d, m=max(a,b); float t=min(m.x,min(m.y,m.z)); vec3 q=p+d*t;
    return normalize(mix(d,normalize(q-uProbe),1.-smoothstep(5.5,8.5,q.y))); }
  vec3 getIBLIrradiance(`).replace("return PI * envMapColor.rgb * envMapIntensity;","vec3 e=envMapColor.rgb; e=mix(vec3(dot(e,vec3(.3,.59,.11)))*vec3(.98,1.,1.05),e,uBounce)*1.15; return PI * e * envMapIntensity;").replace("envMapRotation * reflectVec, roughnessToMip","inRoom(reflectVec, vWP), roughnessToMip").replace("#ifdef USE_ENVMAP",`#ifdef USE_ENVMAP
varying vec3 vWP;`);var lp="vec2 octE(vec3 n){ n/=abs(n.x)+abs(n.y)+abs(n.z); vec2 s=vec2(n.x>=0.?1.:-1.,n.y>=0.?1.:-1.); return n.z>=0.?n.xy:(1.-abs(n.yx))*s; } vec3 octD(vec2 e){ vec3 n=vec3(e,1.-abs(e.x)-abs(e.y)); float t=max(-n.z,0.); n.x+=n.x>=0.?-t:t; n.y+=n.y>=0.?-t:t; return normalize(n); }",WS="layout(location=1) out highp vec4 gN; layout(location=2) out highp vec4 gV; layout(location=3) out highp vec4 gS;",qS=i=>`${i.push?"attribute vec3 push;":""} uniform float uTime, uParty; uniform vec4 uRip[6]; uniform float uAmp[6]; float pMove; vec3 pTilt;
      void puff(vec3 p, vec3 n){ pMove=0.; pTilt=vec3(0.);
        for(int i=0;i<6;i++){ float a=uAmp[i], t=uRip[i].w; if(a==0.||t>1.2) continue; vec3 o=p-uRip[i].xyz; float d=length(o)+.001; float h,g;
          if(a>0.){ float w=1.5+a*1.1, e=exp(-d*d/(w*w)), k=-a*exp(-t*7.)*cos(t*20.); if(k>0.) k*=.35; h=k*e; g=k*e*(-2.*d/(w*w)); }
          else { float c=24.*t, w=1.35, e=exp(-(d-c)*(d-c)/(w*w)), k=-a*max(0.,1.-c/15.); h=k*e; g=k*e*(-2.*(d-c)/(w*w)); }
          pMove+=h; pTilt+=g*o/d; }
        // where floor and wall meet, and along the goal's edges, nothing moves, so no surface is ever pushed through another
        float hold=${i.floor?`smoothstep(.2,4.5,${10 .toFixed(1)}-length(max(abs(p.xz)-vec2(${30 .toFixed(1)},${14 .toFixed(1)}),0.))-min(max(abs(p.x)-${30 .toFixed(1)},abs(p.z)-${14 .toFixed(1)}),0.))`:"smoothstep(.1,3.6,p.y)"};
        #ifdef USE_INSTANCING
        pMove=0.; pTilt=vec3(0.); hold=1.;
        #endif
        pMove*=hold; pTilt*=hold;
        float b=uParty*${(i.breathe??1).toFixed(1)}; pMove+=hold*b*.22*sin(uTime*11.+p.x*.22+p.y*.35);
        pTilt-=dot(pTilt,n)*n; }`;function XS(i){if(i.userData.wired||i.isShaderMaterial)return i;i.userData.wired=!0;let e=i.userData.look||{},t=BS[e.kind||"gloss"],n=[...t.det];e.scale&&(n[0]=e.scale),e.bump!==void 0&&(n[1]=e.bump);let s=!!i.isMeshStandardMaterial,r=e.kind||"gloss",o={tDet:ch(t.map),tCol:ch(t.colour),uDet:{value:new at(...n)},uMean:{value:new at(...(t.cm||[255,255,255]).map(c=>1/GS(c)),255/t.mean)},uSeam:{value:new at(...e.seam||[1,1,0,0])},uThin:{value:e.thin??t.thin},uWas:{value:i.userData.was||new qe},uMoves:{value:i.userData.was?1:0},tDec:{value:e.decal||null}};e.spinU&&(o.uSpin=e.spinU);let l=e.extra;i.onBeforeCompile=c=>{Object.assign(c.uniforms,En,Jt,o),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
      varying vec3 vLP, vLN, vWP; varying vec4 vNow, vWas; varying vec2 vST; varying float vSeed; uniform mat4 uVP, uPVP, uWas; float pre=0.; uniform float uMoves; ${e.drift?"attribute vec3 drift;":""}
      ${e.soft?qS(e.soft):l?"uniform float uTime,uParty,uDt;":""}`).replace("#include <project_vertex>",`#include <project_vertex>
      { vec4 lp=vec4(position,1.), tp=vec4(transformed,1.), tq=vec4(transformed-vec3(0.,pre,0.),1.); vec3 ln=normal;
      #ifdef USE_INSTANCING
        lp=instanceMatrix*lp; tp=instanceMatrix*tp; tq=instanceMatrix*tq; mat3 im=mat3(instanceMatrix); ln=im*(ln/vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])));
      #endif
      vSeed=0.;
      #ifdef USE_INSTANCING
        vSeed=fract(dot(instanceMatrix[3].xyz,vec3(.713,.357,.911)));
      #endif
      vLP=lp.xyz; vLN=normalize(ln); vST=uv; vec4 wp=modelMatrix*tp; vWP=wp.xyz; vNow=uVP*wp; ${e.drift?"tq.xyz-=drift;":""} vWas=uPVP*((uMoves>.5?uWas:modelMatrix)*tq); }`),e.soft&&(c.vertexShader=c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      puff(position, ${e.soft.push?"push":"normalize(objectNormal)"}); objectNormal=normalize(objectNormal-pTilt);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed+=${e.soft.push?"push":"normalize(normal)"}*pMove;`)),l&&(c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+l));let u=c.fragmentShader.replace("#include <common>",`#include <common>
      ${WS} ${lp}
      varying vec3 vLP, vLN; varying vec4 vNow, vWas; varying vec2 vST; varying float vSeed; ${e.decal?"uniform sampler2D tDec;":""} uniform float uTime, uParty; uniform sampler2D tDet, tCol; uniform vec4 uDet, uMean, uSeam; ${e.soft?.floor?"uniform vec4 uRip[6]; uniform float uAmp[6];":""} uniform vec4 uMe, uMark; uniform vec4 uGone; uniform float uThin, uWet; uniform vec3 uSunDir, uSunCol; ${s?"uniform mat4 modelViewMatrix;":"varying vec3 vWP;"}
      ${e.head||""}
      vec3 dG; float dR=1., dC=1., mt=-1.; vec2 dH;
      float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      vec3 bend(vec3 n, vec3 p, vec2 st, vec2 g){ vec3 x=dFdx(p), y=dFdy(p), a=cross(y,n), b=cross(n,x); float d=dot(x,a); return normalize(abs(d)*n-sign(d)*(dot(g,dFdx(st))*a+dot(g,dFdy(st))*b)); }`);s?u=u.replace("#include <color_fragment>",`#include <color_fragment>
      ${e.clear===!0?`{ vec2 gs=vWP.x>0.?uGone.zw:uGone.xy; if((abs(vWP.z)<${(7.5-.6).toFixed(1)}?min(gs.x,gs.y):vWP.z<0.?gs.x:gs.y)>.5) discard; }`:""}
      { vec3 p=vLP*uDet.x; vec3 n=normalize(vLN);
      ${e.flat?"vec3 Y=texture(tDet,p.xz).rgb; vec2 b=Y.xy*2.-1.; dG=vec3(b.x,0.,-b.y); dR=Y.b;":"vec3 w=pow(abs(n),vec3(5.)); w/=w.x+w.y+w.z; vec3 X=texture(tDet,p.zy).rgb, Y=texture(tDet,p.xz).rgb, Z=texture(tDet,p.xy).rgb; vec2 a=X.xy*2.-1., b=Y.xy*2.-1., c=Z.xy*2.-1.; dG=vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c.x,c.y,0.)*w.z; dR=X.b*w.x+Y.b*w.y+Z.b*w.z;"}
      ${r==="felt"&&e.flat?"{ float fz=1./(1.+pow(length(fwidth(p.xz))*95.,2.)); if(fz>.02){ vec3 F=texture(tDet,p.xz*4.7+.31).rgb, F2=texture(tDet,p.zx*9.3).rgb; dG+=vec3(F.x*2.-1.,0.,1.-F.y*2.)*1.1*fz; diffuseColor.rgb*=mix(1.,(.52+.62*F.b)*(.72+.38*F2.b),fz*.85); } }":""}
      float mac=texture(tDet,p.xz*.071+p.y*.053).b*uMean.w; dR=mix(1.,dR*uMean.w*mix(1.,mac,.8),uDet.z);
      ${t.colour?`vec3 t=${e.flat?"texture(tCol,p.xz).rgb":"texture(tCol,p.zy).rgb*w.x+texture(tCol,p.xz).rgb*w.y+texture(tCol,p.xy).rgb*w.z"}*uMean.rgb; ${e.flat?"t=mix(t,texture(tCol,p.xz*.173+.3).rgb*uMean.rgb,.4);":""} diffuseColor.rgb*=mix(vec3(1.),t,uDet.w);`:"diffuseColor.rgb*=mix(1.,mac,.18);"} }
      ${e.seam?e.tile?`{ vec2 st=${e.flat?"vLP.xz":"vST"}, q=st/uSeam.xy, id=floor(q), f=fract(q)-.5, e=(.5-abs(f))*uSeam.xy; float fw=max(fwidth(q.x)*uSeam.x,fwidth(q.y)*uSeam.y), m=min(e.x,e.y), r=h21(id), r2=h21(id+7.3), g=uSeam.z;
        float k=smoothstep(g-fw*.5-.002,g+fw*.5+.012,m), far=1./(1.+pow(fw/.05,2.)); vec3 tile=diffuseColor.rgb*(.84+.3*r)*mix(vec3(1.),vec3(.9,1.03,1.05),r2); vec3 grout=vec3(.40,.55,.57);
        float av=clamp((uSeam.x-2.*g)*(uSeam.y-2.*g)/(uSeam.x*uSeam.y),0.,1.); diffuseColor.rgb=mix(grout*.8,tile,mix(av,k,clamp(1.6-fw/.12,0.,1.)));
        vec2 s=sign(f); dH=(vec2(r,r2)-.5)*.06*far*k; float bw=.03; if(e.x<g+bw) dH.x+=s.x*-.55*(1.-(e.x-g)/bw)*k*far; if(e.y<g+bw) dH.y+=s.y*-.55*(1.-(e.y-g)/bw)*k*far;
        dR*=mix(3.6,1.,mix(av,k,far)); dG*=mix(1.,.15,k); }`:`{ vec2 st=${e.flat?"vLP.xz":"vST"}, q=st/uSeam.xy; q.x+=${e.brick===!1?"0.":".5*mod(floor(q.y),2.)"}; vec2 id=floor(q), f=fract(q)-.5, e=(.5-abs(f))*uSeam.xy, s=sign(f); float fw=length(fwidth(st)), far=1./(1.+pow(fw/.06,2.));
        float W=.055+fw, gx=exp(-pow(e.x/W,2.)), gy=exp(-pow(e.y/W,2.)); dH=vec2(-s.x*gx*.9,-s.y*gy*.9*${e.brick===!1?"1.":".6"})*far;   // the weld itself
        float jx=vn(vec2(st.y*2.1,id.x*3.7+s.x))*9., jy=vn(vec2(st.x*2.1,id.y*3.7+s.y))*9., ax=exp(-e.x/.42)*(.35+.65*vn(vec2(st.y*1.3,id.x+5.))), ay=exp(-e.y/.42)*(.35+.65*vn(vec2(st.x*1.3,id.y+5.)));   // little folds running out from it
        dH.y+=uSeam.w*ax*cos(st.y*15.+jx)*far; dH.x+=uSeam.w*ay*cos(st.x*15.+jy)*far; dH+=uSeam.w*.35*(vec2(vn(st*.9+3.),vn(st*.9+11.))-.5)*far;
        float band=smoothstep(.17+fw,.17,min(e.x,${e.brick===!1?"9.":"e.y"})); dR*=1.-.22*band*far; diffuseColor.rgb*=1.-.34*max(gx,gy)*mix(.35,1.,far); diffuseColor.rgb*=1.+.05*band*far; dC=1.-.4*max(gx,gy)*far; }`:""}
      ${e.after||""}
      ${e.soft?"if(uMark.w>.01){ vec2 e=vLP.xz-uMark.xy; float r=length(e)/uMark.z, up=normalize(vLN).y; if(r<1.35&&up>.12){ float w=fwidth(r)*.8+.004, an=atan(e.y,e.x)-uTime*.9, ring=smoothstep(.055+w,.055-w,abs(r-1.)), tick=smoothstep(.028+w,.028-w,abs(r-.82))*smoothstep(-.1,.1,sin(an*8.)), ink=max(smoothstep(.150+w,.130-w,abs(r-1.)),smoothstep(.085+w,.065-w,abs(r-.82))*smoothstep(-.35,-.15,sin(an*8.))); float k=uMark.w*smoothstep(.35,.5,up); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.02,.12),ink*k*.92); float m=max(ring,tick*.9)*k; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.98,.92),m); totalEmissiveRadiance+=vec3(1.,.95,.82)*m*.9; } }":""}
      ${e.soft?.floor?"for(int i=0;i<6;i++){ float t=uRip[i].w, c=24.*t, k=1.-c/17.; if(uAmp[i]<-1.&&k>0.){ vec2 e=vLP.xz-uRip[i].xz; float r=length(e), an=atan(e.y,e.x), w=.22+.75*k, d=r-c-.20-.10*k*(sin(an*9.)*.6+sin(an*17.+2.)*.4), fw=fwidth(r)+.02; float ring=smoothstep(fw,-fw,d)*smoothstep(-w,-w*.1,d)*smoothstep(0.,.35,k); float crest=exp(-pow((r-c+.5)/1.1,2.))*k; diffuseColor.rgb*=1.+.55*crest; diffuseColor.rgb*=1.-.35*k*exp(-pow((r-c+2.6)/1.0,2.)); } }   // a shock line rides on the wave itself":""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      ${e.seam?`normal=bend(normal,-vViewPosition,${e.flat?"vLP.xz":"vST"},dH);`:""}
      normal=normalize(normal+mat3(modelViewMatrix)*dG*uDet.y*${e.flat?"1.":"float(faceDirection)"}); roughnessFactor=clamp(roughnessFactor*dR,.045,1.);
      ${e.metal?"if(mt>=0.) metalnessFactor=mt;":""} ${e.normal||""}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse*=dC*mix(.70,1.14,smoothstep(-1.,.75,normalize(vLN).y)); reflectedLight.indirectSpecular*=dC; ${e.light||""}
      { vec3 sv=normalize((viewMatrix*vec4(uSunDir,0.)).xyz); float back=max(0.,-dot(normal,sv)); reflectedLight.directDiffuse+=diffuseColor.rgb*uSunCol*(uThin*(.16+.5*back)*RECIPROCAL_PI); }`).replace("#include <dithering_fragment>",`
      { vec3 amb=reflectedLight.indirectDiffuse+reflectedLight.indirectSpecular; float rr=roughnessFactor, f0=.04; vec3 es=reflectedLight.indirectSpecular;
      f0=mix(.04,dot(diffuseColor.rgb,vec3(.33)),metalnessFactor);
      #ifdef USE_CLEARCOAT
        amb+=clearcoatSpecularIndirect*material.clearcoat; if(material.clearcoat>.3){ es=clearcoatSpecularIndirect*material.clearcoat; rr=material.clearcoatRoughness; f0=.075*material.clearcoat; }
      #endif
      amb+=totalEmissiveRadiance; gN=vec4(octE(normalize(normal)),rr,clamp(dot(amb,vec3(.3,.6,.1))/max(1e-4,dot(gl_FragColor.rgb,vec3(.3,.6,.1))),0.,1.));
      gV=vec4((vNow.xy/vNow.w-vWas.xy/vWas.w)*.5,f0,${e.hero?e.plain?".25":".75":e.plain?"0.":e.drift?".5":"1."}); gS=vec4(es,1.); }`):u=u.replace("#include <dithering_fragment>","gN=vec4(0.,0.,1.,0.); gV=vec4((vNow.xy/vNow.w-vWas.xy/vWas.w)*.5,0.,1.); gS=vec4(0.);"),c.fragmentShader=(e.hero?`#define HERO
`:"")+u};let a="w"+JSON.stringify([r,e.soft,e.flat,!!e.seam,e.tile,e.brick,l,e.after,!!e.head,e.clear,e.normal,e.light,!!e.decal,s,e.plain,e.drift,e.hero]);return i.customProgramCacheKey=()=>a,i.needsUpdate=!0,i}var fh=i=>i.traverse(e=>{if(e.isMesh)for(let t of[].concat(e.material))XS(t)}),Dg=[];function rs(i){return i.traverse(e=>{if(!e.isMesh||e.userData.mover)return;e.userData.mover=!0;let t=n=>{if(n.isShaderMaterial)return n;let s=n.clone();return s.color=n.color,n.emissive&&(s.emissive=n.emissive),s.userData={look:n.userData.look,was:new qe},s.name=n.name,Dg.push([e,s.userData.was]),s};e.material=Array.isArray(e.material)?e.material.map(t):t(e.material)}),i}function cp(){for(let[i,e]of Dg)e.copy(i.matrixWorld)}function Yr(i,e=1,t=!1,n=!1){return i.userData.look={kind:"vinyl",...i.userData.look,soft:{breathe:e,push:t,floor:n}},i}var Xe=(i={},e={})=>{let t=new Qi({roughness:.3,metalness:0,...i});return t.userData.look=e,t},Tn=(i={},e={})=>Xe({roughness:.27,...i},{kind:"vinyl",...e});function Il(){let i=30,e=14,t=[],n=0,s=(o,l,a,c,u,h,d)=>{for(let f=0;f<d;f++){let x=f/d;t.push({x:o+(a-o)*x,z:l+(c-l)*x,dx:u,dz:h,run:n+Math.hypot(a-o,c-l)*x})}n+=Math.hypot(a-o,c-l)},r=(o,l,a)=>{for(let c=0;c<28;c++){let u=a+c/28*Math.PI/2;t.push({x:o,z:l,dx:Math.cos(u),dz:Math.sin(u),run:n+16*c/28*Math.PI/2})}n+=16*Math.PI/2};return s(i,-e,i,e,1,0,56),r(i,e,0),s(i,e,.05,e,0,1,15),s(.05,e,-.05,e,0,1,1),s(-.05,e,-i,e,0,1,15),r(-i,e,Math.PI/2),s(-i,e,-i,-e,-1,0,56),r(-i,-e,Math.PI),s(-i,-e,-.05,-e,0,-1,15),s(-.05,-e,.05,-e,0,-1,1),s(.05,-e,i,-e,0,-1,15),r(i,-e,Math.PI*1.5),t.total=n,t}function dh(i,e,t){let n=Il(),s=n.length,r=[],o=[],l=[],a=[],c=[],u=new Ie,h=0;i.forEach((f,x)=>{x&&(h+=Math.hypot(f.o-i[x-1].o,f.y-i[x-1].y));for(let _=0;_<=s;_++){let m=n[_%s],g=m.x+m.dx*(16+f.o),w=m.z+m.dz*(16+f.o);r.push(g,f.y,w),f.n&&c.push(m.dx*f.n[0],f.n[1],m.dz*f.n[0]),u.set(e(f,g,w)),o.push(u.r,u.g,u.b),l.push((_===s?n.total:m.run)+0,h)}});for(let f=0;f<i.length-1;f++)for(let x=0;x<s;x++){let _=f*(s+1)+x,m=_+1,g=_+s+1,w=g+1,T=(r[_*3]+r[w*3])/2,E=(r[_*3+1]+r[w*3+1])/2,R=(r[_*3+2]+r[w*3+2])/2;t&&t(T,E,R)||a.push(_,m,g,m,w,g)}let d=new dt;return d.setAttribute("position",new Ve(r,3)),d.setAttribute("color",new Ve(o,3)),d.setAttribute("uv",new Ve(l,2)),c.length&&d.setAttribute("push",new Ve(c,3)),d.setIndex(a),d.computeVertexNormals(),d}function Ll(i){let e=[];for(let t=0;t<=i;t++){let n=t/i*Math.PI/2;e.push({o:-6*(1-Math.sin(n)),y:6*(1-Math.cos(n))})}return e}function gr(i,e,t,n,s){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let o=new Ga(r);return o.wrapS=o.wrapT=hi,o.colorSpace=sn,o.anisotropy=8,n&&o.repeat.set(n,s),o}var ia=[],$r=[],Fg=(i,e,t=1,n=.05,s=0)=>{let r=new $t({transparent:!0,depthWrite:!1,side:At,uniforms:{...Jt,n:{value:new ye(i,e)},k:{value:t},t:{value:n},part:{value:0}},vertexShader:`varying vec2 q; varying vec3 N, wp; uniform vec2 n; uniform vec4 uNet; void main(){ q=uv*n; N=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); ${s?"vec3 d=w.xyz-uNet.xyz; float a=dot(d,N), t=dot(d,d)-a*a; vec2 e=min(uv,1.-uv); w.xyz+=N*sign(a)*uNet.w*exp(-t/13.)*smoothstep(7.,2.,abs(a))*min(1.,min(e.x,e.y)*9.);":""} wp=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:"varying vec2 q; varying vec3 N, wp; uniform vec4 uGone; uniform vec4 uNear; uniform vec3 uSunDir, uSunCol; uniform float k, t, uSolid, part; uniform vec2 n; void main(){ vec2 w=max(fwidth(q),vec2(1e-4)), d=.5-abs(fract(q)-.5), h=max(vec2(t),w*.75), a=smoothstep(h+w*.75,h-w*.75,d)*clamp(t/h,0.,1.); a=mix(a,vec2(t*2.),smoothstep(.4,1.2,w)); float A=(a.x+a.y-a.x*a.y)*k; if(k>.99){ vec2 b=min(q,n-q); float bw=max(w.x,w.y); A=max(A,max(smoothstep(.13+w.x,.13-w.x,b.x),smoothstep(.13+w.y,.13-w.y,b.y))*clamp(.2/bw,0.,1.)); } if(k<.99) A*=smoothstep(11.,3.,distance(wp,uNear.xyz)); else { vec2 gs=wp.x>0.?uGone.zw:uGone.xy; A*=1.-(abs(wp.z)<6.9?min(gs.x,gs.y):wp.z<0.?gs.x:gs.y); } float r=clamp(1.-min(d.x,d.y)/t,0.,1.); if(uSolid>.5){ bool thin=A<.30||max(w.x,w.y)>.45; if(thin==(part<.5)) discard; } gl_FragColor=vec4((uSunCol*(.09+.10*abs(dot(N,uSunDir)))+vec3(.75,.85,1.))*(.62+.38*r),A); }"});return t===1&&ia.push(r),r};function Rs(i,e,t){let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*e,n.getY(s)*t);return i}function An(i){let e=[],t=[],n=[],s=[],r=[],o=0,l=new Ie,a=new ut,c=new q;for(let{g:h,at:d,color:f}of i){let x=h.attributes.position,_=h.attributes.normal;a.getNormalMatrix(d),l.set(f);for(let m=0;m<x.count;m++){c.fromBufferAttribute(x,m).applyMatrix4(d),e.push(c.x,c.y,c.z),c.fromBufferAttribute(_,m).applyMatrix3(a).normalize(),t.push(c.x,c.y,c.z),n.push(l.r,l.g,l.b);let g=h.attributes.uv;r.push(g?g.getX(m):0,g?g.getY(m):0)}if(h.index)for(let m of h.index.array)s.push(m+o);else for(let m=0;m<x.count;m++)s.push(m+o);o+=x.count}let u=new dt;return u.setAttribute("position",new Ve(e,3)),u.setAttribute("normal",new Ve(t,3)),u.setAttribute("color",new Ve(n,3)),u.setAttribute("uv",new Ve(r,2)),u.setIndex(s),u}var i3=new qe,s3=new Yt,r3=new zn,Ue=(i,e,t,n=1,s=n,r=n,o=0,l=0,a=0)=>new qe().compose(new q(i,e,t),new Yt().setFromEuler(new zn(o,l,a)),new q(n,s,r));function Kt(i,e,t,n){let s=new fi(i,e,t.length),r=new Ie;return t.forEach((o,l)=>{s.setMatrixAt(l,o),s.setColorAt(l,r.set(n[l%n.length]))}),s.frustumCulled=!1,s}function Zr(i,e,t,n,s,r={},o=8){let l=Array.from({length:o},()=>[[],[]]);n.forEach((a,c)=>{let u=Math.min(o-1,Math.floor((Math.atan2(a.elements[14],a.elements[12])/6.2832+.5)*o));l[u][0].push(a),l[u][1].push(s[c%s.length])});for(let[a,c]of l)if(a.length){let u=Kt(e,t,a,c);u.frustumCulled=!0,i.add(Object.assign(u,r))}}var YS=mi,ei=Ot,mh=cn,Sn=(i={})=>new Zn(4,4,{type:YS,minFilter:mh,magFilter:mh,depthBuffer:!1,generateMipmaps:!1,...i}),$S="out vec2 v; void main(){ v=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(v*2.-1.,0.,1.); }",ZS=`precision highp float; in vec2 v; layout(location=0) out highp vec4 o; ${lp}
  float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
  float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }`,ph=`uniform mat4 uInvP, uP; uniform vec2 uNF, uRes; uniform float uFrame;
  float lz(float d){ return uNF.x*uNF.y/(uNF.y-(uNF.y-uNF.x)*d); }
  vec3 vp(vec2 uv, float d){ vec4 p=uInvP*vec4(vec3(uv,d)*2.-1.,1.); return p.xyz/p.w; }`,Nl={high:{scale:.77,shadow:4096,ssr:1,vol:1,blur:1,dof:1,max:35e5},medium:{scale:.67,shadow:2048,ssr:1,vol:1,blur:1,dof:1,max:24e5},low:{scale:.8,shadow:2048,ssr:0,vol:0,blur:0,dof:0,max:16e5}};function Ug(i,e){i.toneMapping=Pi,i.shadowMap.type=Df,i.shadowMap.autoUpdate=!1,i.info.autoReset=!1;let t=i.getContext(),n=new dt;n.setAttribute("position",new Ut(new Float32Array(9),3)),n.setDrawRange(0,3);let s=new mt(n);s.frustumCulled=!1;let r=new lr;r.add(s),r.matrixWorldAutoUpdate=!1;let o=new Br,l={uInvP:new qe,uP:new qe,uInvV:new qe,uV:new qe,uPVPn:Jt.uPVP.value,uSM:new qe,uNF:new ye,uRes:new ye,uOut:new ye,uJit:new ye,uFrame:0,uSunV:new q,uSunW:Jt.uSunDir.value,uSunC:Jt.uSunCol.value,uCam:new q,tC:null,tN:null,tVel:null,tS:null,tD:null,tShade:null,tRef:null,tHist:null,tCur:null,tFog:null,tSun:null,tIn:null,tMax:null,tBloom:null,tCoc:null,tPlane:null,uPlane:0,uBall:new at,uCars:[new at,new at],uTyre:Array.from({length:8},()=>new at),uCarF:[new q,new q],uCarU:[new q,new q],uCarC:[new Ie,new Ie],uFlame:[new at,new at],uTyreN:Array.from({length:8},()=>new q),uHaze:new at(.0016,.05,1,0),uAir:new Ie,uReset:1,uExp:1,uBlur:1,uFocus:10,uFar:10,uAper:0,uStep:new ye,uTime:0,uGrade:new at(1,1,1,0),uTint:new q(1,1,1),uSSR:1,uShow:0,uFirst:0,uK:1,uFlash:0},a={};for(let ge in l)a[ge]={value:l[ge]};let c=(ge,te)=>{a[ge].value=te},u=[],h=(ge,te)=>{let ue=new $t({glslVersion:xl,vertexShader:$S,fragmentShader:ZS+ge,uniforms:a,depthTest:!1,depthWrite:!1,transparent:!!te,blending:te||Ys});return u.push(ue),ue},d=h(ph+`uniform sampler2D tD, tN; uniform vec3 uSunV;
  void main(){ float d=textureLod(tD,v,0.).r; if(d>=1.){ o=vec4(1.,1.,900.,1.); return; } vec3 P=vp(v,d), N=octD(textureLod(tN,v,0.).xy), V=normalize(-P); P+=N*.012*(1.+P.z*-.02);
    float a=ign(gl_FragCoord.xy+mod(uFrame,64.)*5.588238), b=fract(a*7.77+uFrame*.618034), R=1.7, rad=min(R*uP[1][1]*.5*uRes.y/-P.z,uRes.y*.16), vis=0.;
    for(int s=0;s<2;s++){ float ph=(float(s)+a)*1.5707963; vec2 dir=vec2(cos(ph),sin(ph)); vec3 D=vec3(dir,0.), OD=D-dot(D,V)*V, ax=normalize(cross(D,V)), pN=N-ax*dot(N,ax); float pl=length(pN)+1e-5, cn=clamp(dot(pN,V)/pl,0.,1.), n=sign(dot(OD,pN))*acos(cn); vec2 h;
      for(int k=0;k<2;k++){ float sg=k==0?1.:-1., low=cos(n+sg*1.5707963), hc=low; for(int i=0;i<4;i++){ float t=(float(i)+b)/4.; t*=t; vec2 u=v+sg*dir*(t*rad+1.2)/uRes; float q=textureLod(tD,u,0.).r; vec3 dl=vp(u,q)-P; float l=length(dl); hc=max(hc,mix(low,dot(dl/l,V),clamp(1.6-1.6*l/R,0.,1.))); } h[k]=acos(clamp(hc,-1.,1.)); }
      float h0=-h.y, h1=h.x; h0=n+max(h0-n,-1.5707963); h1=n+min(h1-n,1.5707963);
      vis+=pl*.25*((cn+2.*h0*sin(n)-cos(2.*h0-n))+(cn+2.*h1*sin(n)-cos(2.*h1-n))); }
    vis=clamp(vis*.5,0.,1.);
    // short walk toward the sun through what is on screen: the thin dark line where things touch
    float hit=0., len=min(.75,.2+.02*-P.z), nl=dot(N,uSunV); if(nl>.1) for(int i=0;i<9;i++){ vec3 Q=P+uSunV*len*(float(i)+b)/9.; vec4 c=uP*vec4(Q,1.); vec2 u=c.xy/c.w*.5+.5; if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))) break; float z=lz(textureLod(tD,u,0.).r), g=-Q.z-z; if(g>.012+.002*-P.z+.05*(1.-nl)*(1.-nl)&&g<.35){ hit=pow(1.-(float(i)+b)/9.,.7); break; } }
    o=vec4(vis,1.-hit*smoothstep(.1,.4,nl)*smoothstep(1.5,4.5,-P.z),-P.z,1.); }`),f=h(`uniform sampler2D tIn; uniform vec2 uStep; float near0(float a, float b){ return abs(a)<abs(b)?a:b; } void main(){ vec4 c=textureLod(tIn,v,0.); vec2 s=c.xy; float w=1.;
    // follow the slope of the surface, so shade on a steep panel is smoothed along it too
    vec2 g=vec2(near0(textureLod(tIn,v+vec2(uStep.x,0.),0.).z-c.z,c.z-textureLod(tIn,v-vec2(uStep.x,0.),0.).z),near0(textureLod(tIn,v+vec2(0.,uStep.y),0.).z-c.z,c.z-textureLod(tIn,v-vec2(0.,uStep.y),0.).z)); g=clamp(g,-.05*c.z,.05*c.z); for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ if(x==0&&y==0||abs(x)+abs(y)>2) continue; vec4 q=textureLod(tIn,v+vec2(x,y)*uStep,0.); float k=exp(-float(x*x+y*y)*.13-abs(q.z-c.z-dot(g,vec2(x,y)))/(.012*c.z+.03)*3.); s+=q.xy*k; w+=k; } o=vec4(s/w,c.z,1.); }`),x=h(ph+`uniform sampler2D tD, tN, tHist, tVel; uniform float uPlane; uniform vec3 uCam; uniform mat4 uInvV, uPVPn; uniform vec4 uBall, uCars[2]; uniform vec3 uCarF[2], uCarU[2], uCarC[2];
  float ball(vec3 p, vec3 r, vec4 b){ vec3 q=p-b.xyz; float h=dot(q,r), d=h*h-dot(q,q)+b.w*b.w; return b.w<=0.||d<0.||-h-sqrt(d)<.02?1e3:-h-sqrt(d); }
  float egg(vec3 p, vec3 r, int i){ if(uCars[i].w<=0.) return 1e3; vec3 s=cross(uCarF[i],uCarU[i]), q=p-uCars[i].xyz-uCarU[i]*.12, k=vec3(2.15,.78,1.08); vec3 a=vec3(dot(q,uCarF[i]),dot(q,uCarU[i]),dot(q,s))/k, b=vec3(dot(r,uCarF[i]),dot(r,uCarU[i]),dot(r,s))/k; float A=dot(b,b), B=dot(a,b), C=dot(a,a)-1., d=B*B-A*C; return d<0.||(-B-sqrt(d))/A<.02?1e3:(-B-sqrt(d))/A; }
  void main(){ o=vec4(0.); float d=textureLod(tD,v,0.).r; if(d>=1.) return; vec4 g=textureLod(tN,v,0.); if(g.z>.40||textureLod(tVel,v,0.).w<.5) return; vec3 P=vp(v,d), N=octD(g.xy), I=normalize(P); if(uPlane>.5&&abs(uCam.y+(uInvV*vec4(P,0.)).y)<.5&&dot(N,(transpose(uInvV)*vec4(0.,1.,0.,0.)).xyz)>.8) return; float facing=-dot(N,I), seen=(1.-smoothstep(.62,.86,facing)*step(.12,g.z))*(1.-smoothstep(60.,85.,-P.z)); if(seen<.02) return; float a=ign(gl_FragCoord.xy+mod(uFrame,64.)*5.588238), b=fract(a*13.37+uFrame*.618034);
    float al=g.z*g.z; vec2 xi=vec2(a,b*.85); float ph=6.2831853*xi.x, ct=sqrt((1.-xi.y)/(1.+(al*al-1.)*xi.y)), st=sqrt(max(0.,1.-ct*ct)); vec3 up=abs(N.z)<.99?vec3(0,0,1):vec3(1,0,0), T=normalize(cross(up,N)), B=cross(N,T), H=normalize(T*cos(ph)*st+B*sin(ph)*st+N*ct); vec3 R=reflect(I,H); if(dot(R,N)<.02) R=reflect(I,N); if(R.z>.6) return;
    float far=min(38.,R.z>0.?(-P.z-uNF.x*2.)/R.z:38.), t0=.05-.01*P.z*.3, t=t0; vec3 hit=vec3(0.); float ok=0.; vec2 hu; float last=0., ht=1e3;
    for(int i=1;i<=16;i++){ float k=(float(i)-.6*b)/16.; t=t0+far*k*k; vec3 Q=P+R*t; vec4 c=uP*vec4(Q,1.); vec2 u=c.xy/c.w*.5+.5; if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))) break; float z=lz(textureLod(tD,u,0.).r), gap=-Q.z-z;
      if(gap>0.){ float lo=last, hi=t; for(int j=0;j<4;j++){ float m=(lo+hi)*.5; Q=P+R*m; c=uP*vec4(Q,1.); u=c.xy/c.w*.5+.5; z=lz(textureLod(tD,u,0.).r); if(-Q.z>z) hi=m; else lo=m; } if(abs(-Q.z-z)<.25+.03*z+hi*.02){ hit=Q; hu=u; ht=hi; ok=1.-smoothstep(3.5,10.,hi); break; } if(gap<2.) {} }
      last=t; }
    // the football and the cars are solid even where the screen cannot see their undersides: meet their true shapes, and fill in what is hidden
    { float b=ball(P,R,uBall), c0=egg(P,R,0), c1=egg(P,R,1), n=min(b,min(c0,c1)); if(n<14.&&(ok<.01||n<ht-.7)){ vec3 Q=P+R*n; vec4 c=uP*vec4(Q,1.); vec2 u=c.xy/c.w*.5+.5; float z=lz(textureLod(tD,clamp(u,0.,1.),0.).r); if(n==b&&abs(-Q.z-z)<.12&&all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.)))){ hu=u; hit=Q; ok=1.; } else { vec3 k=n==b?vec3(1.35,1.75,1.85):uCarC[n==c0?0:1]*2.6+vec3(.02,.06,.07); if(n!=b){ vec3 U=n==c0?uCarU[0]:uCarU[1], O=n==c0?uCars[0].xyz:uCars[1].xyz; k=mix(vec3(.05,.06,.07),k,smoothstep(-.42,-.22,dot(Q-O,U))); } o=vec4(k,seen*(1.-smoothstep(8.,14.,n))*(1.-smoothstep(.27,.40,g.z))); return; } } }
    if(ok<.01) return; vec4 q=uPVPn*(uInvV*vec4(hit,1.)); vec2 h=hu-textureLod(tVel,hu,0.).xy; if(any(lessThan(h,vec2(0.)))||any(greaterThan(h,vec2(1.)))) return;
    vec2 e=smoothstep(vec2(0.),vec2(.12),hu)*smoothstep(vec2(0.),vec2(.12),1.-hu); vec3 c=textureLod(tHist,h,0.).rgb; c/=1.+lum(c)*.12; o=vec4(c,seen*ok*e.x*e.y*(1.-smoothstep(.27,.40,g.z))*(1.-smoothstep(.3,.6,R.z))); }`),_=h(`uniform sampler2D tIn, tN, tShade; uniform vec2 uStep; void main(){ vec4 g=textureLod(tN,v,0.), s=vec4(0.); float z=textureLod(tShade,v,0.).z, w=0.; vec3 N=octD(g.xy); if(g.z>.405){ o=vec4(0.); return; } float R=mix(.8,3.2,smoothstep(.05,.4,g.z)); if(textureLod(tIn,v,0.).a<1e-3&&textureLod(tIn,v+uStep*R*2.,0.).a+textureLod(tIn,v-uStep*R*2.,0.).a+textureLod(tIn,v+vec2(uStep.x,-uStep.y)*R*2.,0.).a+textureLod(tIn,v+vec2(-uStep.x,uStep.y)*R*2.,0.).a<1e-3){ o=vec4(0.); return; }
    for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ if(abs(x)+abs(y)>2) continue; vec2 u=v+vec2(x,y)*uStep*R; vec4 q=textureLod(tIn,u,0.); float k=exp(-float(x*x+y*y)*.22)*exp(-abs(textureLod(tShade,u,0.).z-z)/(.03*z+.05)*3.)*pow(max(0.,dot(N,octD(textureLod(tN,u,0.).xy))),24.)+1e-5; s+=vec4(q.rgb*q.a,q.a)*k/(1.+lum(q.rgb)*.5); w+=k/(1.+lum(q.rgb)*.5); } s/=w; o=vec4(s.a>1e-3?s.rgb/s.a:vec3(0.),s.a); }`),m=h(ph+`uniform sampler2D tD, tSun; uniform mat4 uInvV, uSM; uniform vec3 uSunW, uCam;
  void main(){ float d=textureLod(tD,v,0.).r; vec3 P=vp(v,min(d,.99999)), D=(uInvV*vec4(P,0.)).xyz; float len=min(length(P),95.); D=normalize(D); float a=ign(gl_FragCoord.xy+mod(uFrame,64.)*5.588238), s=0., n=0.; for(int i=0;i<14;i++){ float t=(float(i)+a)/14.*len; vec3 q=uCam+D*t; vec4 c=uSM*vec4(q,1.); float w=exp(-max(q.y,0.)*.05); float l=c.x<0.||c.y<0.||c.x>1.||c.y>1.?1.:step(c.z-.001,textureLod(tSun,c.xy,0.).r); s+=l*w; n+=w; } float g=.62, m=dot(D,uSunW), ph=(1.-g*g)/pow(1.+g*g-2.*g*m,1.5)*.25; o=vec4(s/14.*len*ph,0.,0.,1.); }`),g=h(ph+`uniform sampler2D tC, tN, tVel, tS, tD, tShade, tRef, tFog, tPlane; uniform float uPlane; uniform mat4 uInvV; uniform vec4 uHaze; uniform vec3 uAir, uSunC, uSunW, uCam; uniform float uSSR, uShow; uniform vec4 uBall, uCars[2], uTyre[8]; uniform vec3 uTyreN[8], uCarF[2], uCarU[2]; uniform vec4 uFlame[2]; uniform vec3 uSunV;
  void main(){ vec4 c=textureLod(tC,v,0.); float d=textureLod(tD,v,0.).r; vec3 P=vp(v,min(d,.99999)); float shaft=0.; vec2 q=2./uRes; for(int i=0;i<4;i++) shaft+=textureLod(tFog,v+(vec2(i&1,i>>1)-.5)*q*3.,0.).r*.25;
    if(d<1.){ vec4 g=textureLod(tN,v,0.); vec3 N=octD(g.xy); float z=-P.z; vec2 h=uRes*.5, f=v*h-.5, b=floor(f); f-=b; vec4 s=vec4(0.), r=vec4(0.); float w=0.; for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1), u=(b+k+.5)/h; vec3 t=textureLod(tShade,u,0.).xyz; float m=mix(1.-f.x,f.x,k.x)*mix(1.-f.y,f.y,k.y)*exp(-abs(t.z-z)/(.03*z+.03)*3.)+1e-4; s.xy+=t.xy*m; r+=textureLod(tRef,u,0.)*m; w+=m; } s/=w; r/=w;
      if(uPlane>.5&&g.z<.40){ vec3 up=(transpose(uInvV)*vec4(0.,1.,0.,0.)).xyz; float hy=uCam.y+(uInvV*vec4(P,0.)).y; if(abs(hy)<.5&&dot(N,up)>.8){ vec2 m=vec2(1.-v.x,v.y), e=(N-up*dot(N,up)).xy*vec2(-1.,1.)*.10, k=vec2(uRes.y/uRes.x,1.)*(.0012+.020*g.z)*(1.+6./max(z,3.)); m+=e*smoothstep(60.,8.,z); vec3 p=vec3(0.); float n=0., a=ign(gl_FragCoord.xy+mod(uFrame,64.)*5.588238)*6.283; for(int i=0;i<8;i++){ float t=a+float(i)*2.39996, q=sqrt((float(i)+.5)/8.); vec3 j=textureLod(tPlane,clamp(m+vec2(cos(t),sin(t)*1.8)*q*k,.002,.998),0.).rgb; float b=1./(1.+lum(j)*.25); p+=j*b; n+=b; } r=vec4(p/n,1.-smoothstep(.27,.40,g.z)); } }
      float own=textureLod(tVel,v,0.).w; if(own<.4) s.y=mix(1.,s.y,.45);
      vec3 bc=uBall.xyz-P; float bl=length(bc), br=uBall.w; if(br>0.&&bl<br*22.&&!(bl<br*1.06&&dot(N,bc)<0.)){ float near=smoothstep(br*2.6,br*1.5,bl), oc=max(0.,dot(N,bc/bl))*br*br/(bl*bl), t=dot(bc,uSunV), q=sqrt(max(0.,bl*bl-t*t)), soft=.015+.03*max(t,0.); s.xy=mix(s.xy,vec2(1.),near); s.x*=1.-.94*oc; if(t>0.) s.y*=smoothstep(br-soft,br+soft,q); }   // the football's own shade, worked out exactly
      float ao=mix(1.,mix(1.,s.x,mix(.55,1.,own)),.95), press=1., under=1.; vec3 fire=vec3(0.);
      for(int i=0;i<2;i++){ vec3 e=P-uCars[i].xyz; float e2=dot(e,e); if(uCars[i].w>0.&&e2<16.){ float hi=dot(e,uCarU[i]), a=dot(e,uCarF[i])/2.15, b=length(e-uCarU[i]*hi-uCarF[i]*dot(e,uCarF[i]))/1.2, low=smoothstep(-.75,-.95,hi)*smoothstep(-2.6,-1.0,hi)*smoothstep(.5,.85,dot(N,uCarU[i])); under*=1.-mix(.90,.72,s.y)*low*exp(-pow(a*a+b*b,1.4)*.9); } vec3 fl=P-uFlame[i].xyz; float f2=dot(fl,fl); if(uFlame[i].w>0.&&f2<30.) fire+=vec3(1.,.42,.10)*uFlame[i].w*(1.6*exp(-f2*.75)+.5*exp(-f2*.18))*(.35+.65*max(0.,-dot(N,fl)/sqrt(f2+.01)));
        if(uCars[i].w>0.&&e2<9.) for(int j=i*4;j<i*4+4;j++){ vec3 e=P-uTyre[j].xyz, n=uTyreN[j]; float up=dot(e,n), q=dot(e,e)-up*up; if(uTyre[j].w>0.&&abs(up)<.10&&dot(N,n)>.8) press*=1.-uTyre[j].w*min(.96,.90*exp(-q*q*70.)+.62*exp(-q*3.0)); } }   /* the dark patch where each tyre presses down */ vec3 al=c.rgb/(lum(c.rgb)+.05); vec3 amb=pow(vec3(ao),max(vec3(1.),1.55-min(al,2.5)*.2)); vec3 spec=textureLod(tS,v,0.).rgb;
      c.rgb*=(g.w*amb*under+(1.-g.w)*s.y*mix(1.,under,.35))*press*(1.+fire); float f0=textureLod(tVel,v,0.).z, nv=max(0.,dot(N,normalize(-P))); vec4 rr=g.z*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a4=min(rr.x*rr.x,exp2(-9.28*nv))*rr.x+rr.y; vec2 ab=vec2(-1.04,1.04)*a4+rr.zw; float F=f0*ab.x+ab.y*min(1.,f0*25.);
      c.rgb=max(vec3(0.),c.rgb+uSSR*r.a*(r.rgb*min(1.,F*1.6+.02)*mix(1.,ao,.5)-spec*amb)*press);
      if(uShow>.5) c.rgb=uShow<1.5?vec3(ao):uShow<2.5?vec3(s.y):uShow<3.5?r.rgb*r.a:uShow<4.5?N*.5+.5:uShow<5.5?vec3(g.z):uShow<6.5?vec3(abs(textureLod(tVel,v,0.).xy)*20.,0.):spec;
      float l=length(P), y=uCam.y+(uInvV*vec4(P,0.)).y*.5, k=1.-exp(-(l*uHaze.x+max(0.,l-75.)*uHaze.z)*exp(-max(0.,y)*.03)); vec3 D=normalize((uInvV*vec4(P,0.)).xyz); float m=max(0.,dot(D,uSunW)); c.rgb=mix(c.rgb,uAir*(1.+.8*pow(m,6.)),k); }
    c.rgb+=uSunC*shaft*uHaze.y*.02; o=vec4(min(c.rgb,vec3(900.)),1.); }`),w=h(`uniform sampler2D tCur, tVel, tD, tHist; uniform vec2 uRes, uOut, uJit, uNF; uniform float uReset, uFocus, uFar, uAper; float soft0(float d){ float z=uNF.x*uNF.y/(uNF.y-(uNF.y-uNF.x)*d), at=clamp(z,uFocus,max(uFocus,uFar)), c=clamp(uAper*(z-at)/z*(z>at?1.25:1.),-1.,1.); if(c<0.) c=max(c*.5,-.34); return sign(c)*max(0.,abs(c)-.06); }
  vec3 enc(vec3 c){ return c/(1.+lum(c)); } vec3 dec(vec3 c){ return c/max(1e-4,1.-lum(c)); }
  vec3 yc(vec3 c){ return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25))); } vec3 cy(vec3 c){ float t=c.x-c.z; return vec3(t+c.y,c.x+c.z,t-c.y); }
  vec3 hist(vec2 u){ vec2 p=u*uOut, c=floor(p-.5)+.5, f=p-c, w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f), w=w1+w2, a=(c-1.)/uOut, b=(c+w2/w)/uOut, e=(c+2.)/uOut; vec4 s=vec4(textureLod(tHist,vec2(b.x,a.y),0.).rgb,1.)*w.x*w0.y+vec4(textureLod(tHist,vec2(a.x,b.y),0.).rgb,1.)*w0.x*w.y+vec4(textureLod(tHist,b,0.).rgb,1.)*w.x*w.y+vec4(textureLod(tHist,vec2(e.x,b.y),0.).rgb,1.)*w3.x*w.y+vec4(textureLod(tHist,vec2(b.x,e.y),0.).rgb,1.)*w.x*w3.y; return max(vec3(0.),s.rgb/s.a); }
  void main(){ vec2 px=1./uRes, at=v*uRes+uJit, c=floor(at)+.5; vec3 sum=vec3(0.), m1=vec3(0.), m2=vec3(0.), lo=vec3(1e3), hi=vec3(-1e3); float w=0., near=2., best=0., ca=0., cl=9., ch=-9.; vec2 nu=c*px; float up=min(1.6,uOut.x/uRes.x), soft=mix(2.,.95,clamp(length(textureLod(tVel,v,0.).xy*uOut)/10.,0.,1.));
    for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 q=c+vec2(x,y), u=q*px; vec3 s=yc(enc(textureLod(tCur,u,0.).rgb)); float d=textureLod(tD,u,0.).r; if(d<near){ near=d; nu=u; } vec2 e=(q-at)*up; float k=exp(-soft*dot(e,e)); sum+=s*k; w+=k; if(uAper>0.){ float q1=soft0(d); ca+=q1*k; cl=min(cl,q1); ch=max(ch,q1); } best=max(best,k); m1+=s; m2+=s*s; lo=min(lo,s); hi=max(hi,s); }
    vec3 cur=sum/w; ca/=w; float dc=textureLod(tD,c*px,0.).r, za=uNF.x*uNF.y/(uNF.y-(uNF.y-uNF.x)*near), zb=uNF.x*uNF.y/(uNF.y-(uNF.y-uNF.x)*dc), gap=smoothstep(.04,.10,zb/za-1.); vec2 mine=textureLod(tVel,c*px,0.).xy, vel=gap>0.?textureLod(tVel,nu,0.).xy:mine, u=v-vel; if(uReset>.5||any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))){ o=vec4(dec(cy(cur)),ca); return; }
    m1/=9.; vec3 sd=sqrt(max(vec3(0.),m2/9.-m1*m1)); float sp=length(vel*uOut), g=mix(1.35,.85,clamp(sp/12.,0.,1.)); vec3 a=max(lo,m1-sd*g), b=min(hi,m1+sd*g), h=yc(enc(hist(u))); vec3 mid=(a+b)*.5, ext=(b-a)*.5+1e-4, r=(h-mid)/ext; float k=max(abs(r.x),max(abs(r.y),abs(r.z))); if(k>1.){ h=mid+(h-mid)/k; cur=mix(cur,m1,.6*clamp((k-1.)*.35,0.,1.)); }
    float t=mix(.055,.16,clamp(sp/30.,0.,1.))*mix(.35,1.,best);
    // ground just uncovered by something moving in front of it has no past of its own: take what is there now, softly
    { float part=length((vel-mine)*uOut), bare=smoothstep(.8,4.,part); if(bare>0.) bare*=step(textureLod(tD,c*px+vel-mine,0.).r,mix(near,dc,.5))*gap; cur=mix(cur,mix(cur,m1,.45),bare); t=mix(t,.65,bare); } o=vec4(dec(cy(mix(h,cur,t))),uAper>0.?mix(clamp(textureLod(tHist,u,0.).a,cl,ch),ca,t):0.); }`),T=h("uniform sampler2D tVel; uniform vec2 uOut; uniform float uBlur; void main(){ vec2 m=vec2(0.); float b=0.; for(int y=0;y<6;y++) for(int x=0;x<6;x++){ vec2 q=textureLod(tVel,v+((vec2(x,y)+.5)/6.-.5)*32./uOut,0.).xy*uBlur; float l=dot(q*uOut,q*uOut); if(l>b){ b=l; m=q; } } float l=sqrt(b); m*=min(1.,30./max(l,1e-3)); o=vec4(m,0.,1.); }"),E=h("uniform sampler2D tIn; uniform vec2 uStep; void main(){ vec2 m=vec2(0.); float b=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 q=textureLod(tIn,v+vec2(x,y)*uStep,0.).xy; float l=dot(q,q); if(l>b){ b=l; m=q; } } o=vec4(m,0.,1.); }"),R=h("uniform sampler2D tVel, tD; uniform vec2 uOut, uNF; uniform float uBlur; float lz(float d){ return uNF.x*uNF.y/(uNF.y-(uNF.y-uNF.x)*d); } float run(vec2 u){ vec4 q=textureLod(tVel,u,0.); float l=min(30.,length(q.xy*uBlur*uOut)); return (q.w>.6&&q.w<.9||q.w>.2&&q.w<.3?.22:q.w>.45&&q.w<.6?.55:1.)*l*smoothstep(1.5,6.,l); } void main(){ o=vec4(lz(textureLod(tD,v,0.).r),run(v),0.,1.); }"),b=h(`uniform sampler2D tCur, tIn, tMax; uniform vec2 uOut, uNF, uRes; uniform float uBlur, uFrame; 
  void main(){ vec4 c4=textureLod(tCur,v,0.); vec3 c=c4.rgb; float jn=ign(gl_FragCoord.yx+31.7+mod(uFrame,8.)*3.1), jm=ign(gl_FragCoord.xy+71.3+mod(uFrame,8.)*2.3); vec2 m=textureLod(tMax,v+(vec2(jn,jm)-.5)*24./uOut,0.).xy; float M=length(m*uOut); if(M<1.){ o=c4; return; } vec2 zl=textureLod(tIn,v,0.).xy; float z=zl.x, a=ign(gl_FragCoord.xy+mod(uFrame,8.)*5.588238)-.5; float L=zl.y;
    // at the rim of something still, blur only what is behind it, then lay the crisp rim back on top by how much of the pixel it covers
    vec2 at=v*uRes-.5, b0=floor(at), f=at-b0; float zn=1e9, zf=-1e9, Ln=0., Lf=0.; for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1), u=(b0+k+.5)/uRes; vec2 ql=textureLod(tIn,u,0.).xy; float q=ql.x, l=ql.y; if(q<zn){ zn=q; Ln=l; } if(q>zf){ zf=q; Lf=l; } }
    float cover=0.; if(zf-zn>.05*zn&&Lf>Ln+2.){ vec2 c1=floor(v*uRes)+.5, f1=v*uRes-c1; vec3 wx=vec3(.5*(.5-f1.x)*(.5-f1.x),.75-f1.x*f1.x,.5*(.5+f1.x)*(.5+f1.x)), wy=vec3(.5*(.5-f1.y)*(.5-f1.y),.75-f1.y*f1.y,.5*(.5+f1.y)*(.5+f1.y)); for(int y=0;y<3;y++) for(int x=0;x<3;x++) cover+=wx[x]*wy[y]*step(textureLod(tIn,(c1+vec2(x-1,y-1))/uRes,0.).x,(zn+zf)*.5); cover*=1.-clamp((Ln-3.)/8.,0.,1.); if(cover>0.){ z=zf; L=Lf; } }
    float w=0., hid=0.; vec3 s=vec3(0.);
    for(int i=0;i<14;i++){ float t=(float(i)+.5+a)/14.-.5; vec2 u=v+m*t; vec2 ql=textureLod(tIn,u,0.).xy; float dist=abs(t)*M, q=ql.x, l=ql.y; float fg=clamp(1.-(q-z)/(.04*z),0.,1.), bg=clamp(1.-(z-q)/(.04*z),0.,1.); float k=fg*clamp(1.+l*.5-dist,0.,1.)+bg*clamp(1.+L*.5-dist,0.,1.); k=min(k,1.); hid+=(1.-bg)*(1.-k); s+=textureLod(tCur,u,0.).rgb*k; w+=k; } { float all=max(1.,14.-hid*smoothstep(2.,8.,L)); s=(s+c*max(0.,all-w))/max(all,w); } o=vec4(mix(s,c,smoothstep(0.,1.,cover)),c4.a); }`),p=h("uniform sampler2D tCur; void main(){ vec4 k=textureLod(tCur,v,0.); o=vec4(min(k.rgb,vec3(30.)),k.a); }"),v=h("uniform sampler2D tIn; uniform vec2 uStep; uniform float uFrame; void main(){ vec4 c=textureLod(tIn,v,0.); float R=13.; vec3 s=c.rgb; float w=1., n=max(0.,-c.a); for(int i=0;i<56;i++){ float r=sqrt((float(i)+.5)/56.)*R, t=float(i)*2.3999632; vec4 q=textureLod(tIn,v+vec2(cos(t),sin(t))*r*uStep,0.); float k=q.a<0.||q.a<c.a+.02?abs(q.a):min(abs(q.a),abs(c.a)*1.5); k=smoothstep(r-1.5,r+.5,k*R); s+=q.rgb*k; w+=k; if(q.a<0.) n=max(n,k*abs(q.a)); } o=vec4(s/w,n); }"),M=h("uniform sampler2D tIn; uniform vec2 uStep; void main(){ vec4 c=textureLod(tIn,v,0.), s=c*.25; float k=1.5; for(int i=0;i<8;i++){ float t=float(i)*.7853982; s+=textureLod(tIn,v+vec2(cos(t),sin(t))*uStep*k*(i%2==0?1.:1.5),0.)*.09375; } o=s; }"),y=h("uniform sampler2D tCur, tCoc; void main(){ vec2 h=1./vec2(textureSize(tCoc,0)); vec4 b=textureLod(tCoc,v,0.)*.25; for(int i=0;i<4;i++){ vec2 e=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); b+=textureLod(tCoc,v+e*h*.75,0.)*.1875; } vec4 c=textureLod(tCur,v,0.); o=vec4(mix(c.rgb,b.rgb,max(smoothstep(.03,.2,c.a),smoothstep(.03,.2,b.a))),1.); }"),S=h("uniform sampler2D tIn; uniform vec2 uStep; uniform float uFirst; vec3 g(vec2 a){ return min(textureLod(tIn,v+a*uStep,0.).rgb,vec3(60.)); } void main(){ vec3 a=(g(vec2(-1,1))+g(vec2(1,1))+g(vec2(-1,-1))+g(vec2(1,-1)))*.25, b=(g(vec2(-2,2))+g(vec2(0,2))+g(vec2(-2,0))+g(vec2(0)))*.25, c=(g(vec2(0,2))+g(vec2(2,2))+g(vec2(0))+g(vec2(2,0)))*.25, d=(g(vec2(-2,0))+g(vec2(0))+g(vec2(-2,-2))+g(vec2(0,-2)))*.25, e=(g(vec2(0))+g(vec2(2,0))+g(vec2(0,-2))+g(vec2(2,-2)))*.25; if(uFirst>.5){ float A=1./(1.+lum(a)), B=1./(1.+lum(b)), C=1./(1.+lum(c)), D=1./(1.+lum(d)), E=1./(1.+lum(e)); o=vec4((a*A*4.+b*B+c*C+d*D+e*E)/(A*4.+B+C+D+E),1.); } else o=vec4(a*.5+(b+c+d+e)*.125,1.); }"),C=h("uniform sampler2D tIn; uniform vec2 uStep; uniform float uK; void main(){ vec3 s=vec3(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) s+=textureLod(tIn,v+vec2(x,y)*uStep,0.).rgb*float((2-abs(x))*(2-abs(y))); o=vec4(s/16.*uK,1.); }",ol),A=h(`uniform sampler2D tCur, tBloom; uniform float uExp; uniform vec4 uGrade; uniform vec3 uTint;
  vec3 curve(vec3 x){ const float P=1., a=1.06, m=.22, l=.4, c=1.28; float l0=(P-m)*l/a, S0=m+l0, S1=m+a*l0, C2=a*P/(P-S1), CP=-C2/P; vec3 w0=1.-smoothstep(0.,m,x), w2=step(m+l0,x), w1=1.-w0-w2; return m*pow(max(x,0.)/m,vec3(c))*w0+(m+a*(x-m))*w1+(P-(P-S1)*exp(CP*(x-S0)))*w2; }
  void main(){ vec3 c=textureLod(tCur,v,0.).rgb, b=textureLod(tBloom,v,0.).rgb; c=mix(c,b,.034*uGrade.z)*uExp*uTint; vec2 q=v-.5; c*=1.-.42*dot(q,q);
    float l=lum(c); c=max(vec3(0.),mix(vec3(l),c,uGrade.x)); float h=max(c.r,max(c.g,c.b)); c=mix(c,vec3(h),smoothstep(1.2,9.,h)*.75); vec3 k=curve(c); float p=curve(vec3(h)).x; k=mix(k,c*(p/max(h,1e-4)),.35); k=pow(k,vec3(uGrade.y)); k=mix(k,k*k*(3.-2.*k),.16); k=mix(k*12.92,1.055*pow(max(k,1e-6),vec3(1./2.4))-.055,step(.0031308,k)); o=vec4(k,1.); }`),L=h(`uniform sampler2D tIn, tVel; uniform vec2 uStep, uOut; uniform float uTime, uK; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } vec3 T(vec2 u){ return textureLod(tIn,u,0.).rgb; } float V(vec2 u){ vec2 q=textureLod(tVel,u,0.).xy*uOut; return dot(q,q); }
  void main(){ vec3 e=T(v), a=T(v+vec2(0,uStep.y)), b=T(v-vec2(0,uStep.y)), c=T(v+vec2(uStep.x,0)), d=T(v-vec2(uStep.x,0)); float lo=min(e.g,min(min(a.g,b.g),min(c.g,d.g))), hi=max(e.g,max(max(a.g,b.g),max(c.g,d.g))), k=sqrt(clamp(min(lo,1.-hi)/max(hi,1e-3),0.,1.))*-.165; vec3 s=(e+(a+b+c+d)*k)/(1.+4.*k);
    float le=lum(e), la=lum(a), lb=lum(b), lc=lum(c), ld=lum(d), mn=min(le,min(min(la,lb),min(lc,ld))), mx=max(le,max(max(la,lb),max(lc,ld))); if(mx-mn>max(.045,mx*.11)){ vec2 r=uStep*3.; float sp=sqrt(max(V(v),max(max(V(v+r),V(v-r)),max(V(v+vec2(r.x,-r.y)),V(v+vec2(-r.x,r.y))))));
      float go=max(uK,smoothstep(1.5,7.,sp)); if(go>0.){ float nw=lum(T(v+uStep*vec2(-1,1))), ne=lum(T(v+uStep)), sw=lum(T(v-uStep)), se=lum(T(v+uStep*vec2(1,-1))); vec2 g=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se)); g=vec2(-(sw+se)+(nw+ne),(nw+sw)-(ne+se)); g/=min(abs(g.x),abs(g.y))+max((nw+ne+sw+se)*.03,.008); g=clamp(g,-6.,6.)*uStep; vec3 A=.5*(T(v-g*.1667)+T(v+g*.1667)), B=A*.5+.25*(T(v-g*.5)+T(v+g*.5)); float lB=lum(B); s=mix(s,lB<min(mn,min(min(nw,ne),min(sw,se)))||lB>max(mx,max(max(nw,ne),max(sw,se)))?A:B,go); } }
    float n=h(gl_FragCoord.xy+fract(uTime*7.13)*311.)-.5; s+=n*(.016*(1.-.6*lum(s))+.004); o=vec4(clamp(s,0.,1.),1.); }`),N=new Ki(4,4,In);N.minFilter=N.magFilter=ei;let V=Sn({count:4,depthBuffer:!0,depthTexture:N,minFilter:ei,magFilter:ei}),B=Sn({depthBuffer:!0,depthTexture:N,minFilter:mh}),U=Sn({format:Ss,minFilter:ei,magFilter:ei}),I=[Sn({minFilter:ei,magFilter:ei}),Sn({minFilter:ei,magFilter:ei})],k=Sn({minFilter:ei,magFilter:ei}),O=Sn(),P=Sn({depthBuffer:!0}),H=new ln,z=Sn(),W=[Sn(),Sn()],X=[Sn(),Sn()],$=[Sn({minFilter:ei,magFilter:ei}),Sn({minFilter:ei,magFilter:ei})],Y=[Sn(),Sn()],K=Array.from({length:6},()=>Sn()),pe=Sn({type:Hn});V.textures[0].minFilter=V.textures[0].magFilter=mh;let oe=new xs(new Uint8Array(4),1,1);oe.needsUpdate=!0;let ee=0,he=0,j=0,ne=0,se=0,de=0,le=Nl.high,Te=1,ve=!0,Oe=new q,Le=new q,ke=new qe,J=new qe,xt=new q,st=(ge,te)=>{let ue=1,Ae=0;for(;ge>0;)ue/=te,Ae+=ue*(ge%te),ge=Math.floor(ge/te);return Ae},et=(ge,te,ue)=>{s.material=ge,i.setRenderTarget(te),i.render(r,o)},we=new qe().makeScale(1,-1,1),St=0,Ye=ge=>{i.setRenderTarget(B),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ge?i.properties.get(N).__webglTexture:null,0)},Ke=t.getExtension("EXT_disjoint_timer_query_webgl2"),G={},D=[],ie=!1,xe=(ge,te)=>{if(!ie||!Ke)return te();let ue=t.createQuery();t.beginQuery(Ke.TIME_ELAPSED_EXT,ue),te(),t.endQuery(Ke.TIME_ELAPSED_EXT),D.push([ge,ue])},me=()=>{D=D.filter(([ge,te])=>t.getQueryParameter(te,t.QUERY_RESULT_AVAILABLE)?((G[ge]||=[]).push(t.getQueryParameter(te,t.QUERY_RESULT)/1e6),t.deleteQuery(te),!1):!0)},Se={set timing(ge){ie=ge},times:G,collect:me,uni:l,uniforms:a,set:c,get tier(){return le},get inner(){return[j,ne]},get outer(){return[ee,he]},exposure:1,dof:null,shutter:.5,U:Jt,use(ge){le=Nl[ge],e.shadow.mapSize.x!==le.shadow&&(e.shadow.mapSize.set(le.shadow,le.shadow),e.shadow.map?.dispose(),e.shadow.map=null)},size(ge,te,ue,Ae=1){let Ge=Math.min(ue,Math.sqrt(le.max*Math.min(1,Ae*Ae*1.12)/(ge*te))),Z=Math.max(2,Math.round(ge*Ge)),fe=Math.max(2,Math.round(te*Ge));Te=Math.max(.5,Math.min(1,le.scale*Math.sqrt(Ae)));let _e=Math.max(2,Math.round(Z*Te/2)*2),Ee=Math.max(2,Math.round(fe*Te/2)*2);if(Z!==ee||fe!==he){ee=Z,he=fe,i.setPixelRatio(1),i.setSize(ee,he,!1);for(let He of[...W,...X,pe])He.setSize(ee,he);for(let He of $)He.setSize(Math.ceil(ee/32),Math.ceil(he/32));for(let He of Y)He.setSize(ee>>1,he>>1);let Ce=ee,Pe=he;for(let He of K)Ce=Math.max(2,Ce>>1),Pe=Math.max(2,Pe>>1),He.setSize(Ce,Pe);ve=!0}if(_e!==j||Ee!==ne){j=_e,ne=Ee,V.setSize(j,ne),B.setSize(j,ne),U.setSize(j,ne);for(let Ce of I)Ce.setSize(j>>1,ne>>1);k.setSize(j>>1,ne>>1),O.setSize(j>>1,ne>>1),z.setSize(j>>2,ne>>2)}},cut(){ve=!0},render(ge,te,ue,Ae){de++,me(),i.info.reset(),ge.updateMatrixWorld(),te.updateMatrixWorld(),te.position.distanceTo(Oe)>5&&(ve=!0),Oe.copy(te.position),ke.copy(te.projectionMatrix),J.multiplyMatrices(ke,te.matrixWorldInverse),ve&&(Jt.uPVP.value.copy(J),cp()),Jt.uVP.value.copy(J),Jt.uFrame.value=de;let Ge=Math.ceil(8/(Te*Te)),Z=st(de%Ge+1,2)-.5,fe=st(de%Ge+1,3)-.5;te.projectionMatrix.elements[8]+=2*Z/j,te.projectionMatrix.elements[9]+=2*fe/ne,te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),l.uP.copy(te.projectionMatrix),l.uInvP.copy(te.projectionMatrixInverse),l.uInvV.copy(te.matrixWorld),l.uV.copy(te.matrixWorldInverse),l.uNF.set(te.near,te.far),l.uRes.set(j,ne),l.uOut.set(ee,he),l.uJit.set(-Z,-fe),c("uFrame",de),c("uTime",Ae),l.uCam.copy(te.position),Se.ball&&(Le.copy(Se.ball).applyMatrix4(te.matrixWorldInverse),l.uBall.set(Le.x,Le.y,Le.z,Se.ball.r)),l.uSunV.copy(Jt.uSunDir.value).transformDirection(te.matrixWorldInverse),c("uReset",ve?1:0),c("uExp",Se.exposure),c("uSSR",le.ssr),c("uBlur",Se.shutter*Math.min(2,1/60/Math.max(ue,1/240))),xe("shadow+surfaces",()=>{i.shadowMap.needsUpdate=!0,te.layers.set(0),i.setRenderTarget(V),i.autoClear=!0,i.render(ge,te)}),l.uSM.copy(e.shadow.matrix),c("tSun",e.shadow.map.depthTexture||e.shadow.map.texture),c("tC",V.textures[0]),c("tN",V.textures[1]),c("tVel",V.textures[2]),c("tS",V.textures[3]),c("tD",N),c("tHist",W[se].texture),xe("contact",()=>{et(d,I[0]),c("tIn",I[0].texture),l.uStep.set(2/j,2/ne),et(f,I[1]),c("tIn",I[1].texture),l.uStep.set(5/j,5/ne),et(f,I[0])}),c("tShade",I[0].texture);let _e=le.ssr&&Se.plane?Se.plane:null;c("uPlane",_e?1:0),_e&&xe("mirror image",()=>{H.matrixAutoUpdate=H.matrixWorldAutoUpdate=!1,H.matrixWorldInverse.makeScale(-1,1,1).multiply(te.matrixWorldInverse).multiply(we),H.matrixWorld.copy(H.matrixWorldInverse).invert(),H.projectionMatrix.copy(te.projectionMatrix),H.projectionMatrix.elements[8]*=-1,H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.near=te.near,H.far=te.far,H.layers.set(0);let Pe=Math.ceil(j*.5),He=Math.ceil(ne*.5);(P.width!==Pe||P.height!==He)&&P.setSize(Pe,He);for(let Me of _e)Me.visible=!1;i.setRenderTarget(P),i.autoClear=!0,i.render(ge,H);for(let Me of _e)Me.visible=!0}),c("tPlane",_e?P.texture:oe),le.ssr&&!ve?(xe("reflections",()=>{et(x,k),c("tIn",k.texture),l.uStep.set(2/j,2/ne),et(_,O)}),c("tRef",O.texture)):c("tRef",oe),le.vol?(xe("shafts",()=>et(m,z)),c("tFog",z.texture)):c("tFog",oe),xe("join",()=>{Ye(!1),et(g,B),Ye(!0)}),xe("see-through",()=>{let Pe=le.dof&&Se.dof?1:0;Jt.uSolid.value=Pe;for(let He of ia)He.depthWrite=!!Pe;for(let He of $r)He.visible=!!Pe;i.autoClear=!1,te.layers.set(1),i.setRenderTarget(B),i.render(ge,te),Ye(!1),te.layers.set(2),i.setRenderTarget(B),i.render(ge,te),Ye(!0),te.layers.set(0)}),te.projectionMatrix.copy(ke),te.projectionMatrixInverse.copy(ke).invert(),le.dof&&Se.dof?(c("uFocus",Se.dof.at),c("uFar",Se.dof.far??Se.dof.at),c("uAper",Se.dof.amount)):c("uAper",0),c("tCur",B.texture);let Ee=W[1-se];xe("steady",()=>et(w,Ee)),se=1-se;let Ce=Ee;le.blur&&Se.shutter>0&&!ve&&xe("motion blur",()=>{c("tCur",Ce.texture),et(T,$[0]),c("tIn",$[0].texture),l.uStep.set(1/$[0].width,1/$[0].height),et(E,$[1]),c("tMax",$[1].texture),et(R,U),c("tIn",U.texture),et(b,X[0]),Ce=X[0]}),le.dof&&Se.dof&&xe("focus",()=>{c("tCur",Ce.texture),et(p,Y[0]),c("tIn",Y[0].texture),l.uStep.set(2/ee*(he/1080),2/he*(he/1080)),et(v,Y[1]),c("tIn",Y[1].texture),l.uStep.set(2/ee,2/he),et(M,Y[0]),c("tCoc",Y[0].texture),et(y,X[1]),Ce=X[1]}),xe("glow",()=>{let Pe=Ce;K.forEach((He,Me)=>{c("tIn",Pe.texture),l.uStep.set(1/Pe.width,1/Pe.height),c("uFirst",Me?0:1),et(S,He),Pe=He});for(let He=5;He>0;He--)c("tIn",K[He].texture),l.uStep.set(1/K[He].width,1/K[He].height),c("uK",.85),et(C,K[He-1])}),xe("film",()=>{c("tCur",Ce.texture),c("tBloom",K[0].texture),et(A,pe),c("tIn",pe.texture),l.uStep.set(1/ee,1/he),St=ve?10:Math.max(0,St-1),c("uK",le.blur?Math.max(Se.tidy||0,Math.min(1,St/5)):.8),et(L,null)}),i.autoClear=!0,Jt.uPVP.value.copy(J),cp(),ve=!1,c("uReset",0)},wire(ge){fh(ge)},async warm(ge,te){let ue=[],Ae=Z=>{Z.visible||(ue.push(Z),Z.visible=!0)};ge.traverse(Ae),i.setRenderTarget(V);let Ge=[i.compileAsync(ge,te)];ue.forEach(Z=>{Z.visible=!1});for(let Z of u)s.material=Z,i.setRenderTarget(Z===L?null:pe),Ge.push(i.compileAsync(r,o));i.setRenderTarget(null),await Promise.all(Ge)}};return Se}var jS=`precision highp float; varying vec3 vD; uniform sampler2D tSky; uniform float uLow, uYaw, uGain; uniform vec3 uFloor, uSunDir, uSunCol, uSkyTint; uniform float uGlow; varying vec4 vNow, vWas; HEAD_
  void main(){ vec3 d=normalize(vD); float el=asin(clamp(d.y,-1.,1.))*57.29578, az=atan(d.z,d.x)+uYaw; vec2 u=vec2(az/6.2831853,(el-uLow)/(90.-uLow)); vec2 gx=vec2(dFdx(d.x),dFdx(d.z)); vec2 dx=dFdx(u), dy=dFdy(u); dx.x-=floor(dx.x+.5); dy.x-=floor(dy.x+.5); vec3 t=textureGrad(tSky,vec2(u.x,max(u.y,.002)),dx,dy).rgb; t=min(t*t,vec3(.997)); vec3 c=t/(1.-t)/.6; c*=uSkyTint; c=mix(c*vec3(1.),c+vec3(.35,.55,.7),exp(-max(0.,el)*.10)*.8); { float away=.5-.5*dot(d,uSunDir), l=dot(c,vec3(.25,.6,.15)), hi=max(c.r,max(c.g,c.b)), cl=smoothstep(.55,.92,min(c.r,min(c.g,c.b))/max(hi,1e-3)); c*=1.+.55*smoothstep(.25,.8,away); c=mix(c,vec3(l)*vec3(1.02,1.03,1.06)*1.35+.25,cl*.6); c=mix(c,c*vec3(.86,1.02,1.16),(1.-cl)*.7); } c=mix(uFloor,c,smoothstep(-.02,.05,u.y)); float sm=max(0.,dot(d,uSunDir)); c+=uGlow*uSunCol*(18.*smoothstep(.99955,.99985,sm)+.55*pow(sm,420.)+.16*pow(sm,60.)+.06*pow(sm,9.)); gl_FragColor=vec4(c*uGain,1.); OUT_ }`;function Og(i,e,t,n,s=[1,1,1]){i.colorSpace=yn,i.wrapS=hi,i.wrapT=ii,i.anisotropy=4,i.needsUpdate=!0;let r=new $t({side:hn,depthWrite:!1,uniforms:{...Jt,tSky:{value:i},uLow:{value:e},uYaw:{value:t},uGain:{value:1},uSkyTint:{value:new Ie(...s)},uFloor:{value:new Ie(...n)}},vertexShader:"varying vec3 vD; varying vec4 vNow, vWas; uniform mat4 uVP, uPVP; void main(){ vD=position; vec4 w=modelMatrix*vec4(position,1.); vNow=uVP*w; vWas=uPVP*w; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z=gl_Position.w*.9999999; }",fragmentShader:jS.replace("HEAD_","layout(location=1) out highp vec4 gN; layout(location=2) out highp vec4 gV; layout(location=3) out highp vec4 gS;").replace("OUT_","gN=vec4(0.,0.,1.,0.); gV=vec4((vNow.xy/vNow.w-vWas.xy/vWas.w)*.5,0.,1.); gS=vec4(0.);")}),o=new mt(new rn(420,48,32),r);return o.frustumCulled=!1,o.renderOrder=9,o}var vh=i=>()=>(i=i*48271%2147483647)/2147483647,gh=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},up=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),(gh(t,n)*(1-s)+gh(t+1,n)*s)*(1-r)+(gh(t,n+1)*(1-s)+gh(t+1,n+1)*s)*r},Ps=(i,e)=>up(i,e)*.55+up(i*2.1+7,e*2.1+3)*.3+up(i*4.3+1,e*4.3+9)*.15,Cs=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},ai=-.6,hp=(i,e=0)=>`{ float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17; transformed.xz+=vec2(sin(uTime*1.1+ph+position.y*1.5),cos(uTime*.9+ph*1.3+position.y*1.2))*${i.toFixed(3)}*max(0.,position.y-${e.toFixed(1)}); }`;function zg(i,e,t,n,s,r){let o=[],l=[],a=[],c=[],u=new Ie,h=n+1;for(let f=0;f<=t;f++){let x=i*Math.pow(e/i,f/t);for(let _=0;_<=n;_++){let m=_/n*Math.PI*2,g=Math.cos(m)*x,w=Math.sin(m)*x,T=s(g,w,x);o.push(g,T,w),a.push(g,w),r(u,g,T,w,x),l.push(u.r,u.g,u.b)}}for(let f=0;f<t;f++)for(let x=0;x<n;x++){let _=f*h+x,m=_+h;c.push(_,_+1,m,_+1,m+1,m)}let d=new dt;return d.setAttribute("position",new Ve(o,3)),d.setAttribute("color",new Ve(l,3)),d.setAttribute("uv",new Ve(a,2)),d.setIndex(c),d.computeVertexNormals(),d}var xr=i=>new hr(Il().map(e=>new ye(e.x+e.dx*(16+i),e.z+e.dz*(16+i))));function Bg(i,e){let t=new jn;return t.absarc(0,0,i,0,Math.PI*2),t.holes.push(xr(e)),xh(t,48)}var xh=(i,e=12)=>new Uo(i,e).rotateX(-Math.PI/2),fp=(i,e,t=24,n=10)=>new Ri(new pi(i.map(s=>new q(...s))),t,e,n),Gn=(i,e,t,n=.08,s=3)=>new Bi(i,e,t,s,Math.min(n,i/2.01,e/2.01,t/2.01)),kg="{ float t=vn(vLP.xz*1.7+vLP.y*1.3)*.5+vn(vLP.xy*5.1+vLP.z*3.)*.5; diffuseColor.rgb*=.80+.42*t; diffuseColor.rgb*=.78+.30*smoothstep(-.6,.8,vLN.y); dC*=.72+.28*smoothstep(-.7,.5,vLN.y); }";function Hg(i,e,t){let n=new el(1,e),s=n.attributes.position,r=(m,g,w)=>1+.36*(Ps(m*2.3+i*3+9,g*2.3+w*2+9)-.5),o=[],l=[],a=new q,c=new q,u=new q,h=new q,d=vh(i*77+5),f=.05,x=m=>{let g=r(m.x,m.y,m.z);u.set(0,1,0).cross(m),u.lengthSq()<1e-4&&u.set(1,0,0),u.normalize(),h.crossVectors(m,u);let w=R=>{let b=m.x+R.x*f,p=m.y+R.y*f,v=m.z+R.z*f,M=Math.hypot(b,p,v);return(r(b/M,p/M,v/M)-g)/f},T=w(u),E=w(h);return c.copy(m).addScaledVector(u,-T).addScaledVector(h,-E).normalize()};for(let m=0;m<s.count;m++){a.fromBufferAttribute(s,m).normalize(),x(a);let g=r(a.x,a.y,a.z);o.push(a.x*g,a.y*g,a.z*g),l.push(c.x,c.y,c.z)}for(let m=0;m<t;m++){let g=1-2*(m+.5)/t,w=m*2.39996,T=Math.sqrt(1-g*g);a.set(Math.cos(w)*T,g,Math.sin(w)*T),x(a);let E=r(a.x,a.y,a.z)*(.98+d()*.05),R=.06+d()*.035,b=d()*6.28,p=u.clone().multiplyScalar(Math.cos(b)).addScaledVector(h,Math.sin(b)),v=u.clone().multiplyScalar(-Math.sin(b)).addScaledVector(h,Math.cos(b));p.addScaledVector(a,.12+d()*.38).normalize();let M=a.clone().multiplyScalar(E),y=[M.clone().addScaledVector(p,-R*.5),M.clone().addScaledVector(p,R*.5).addScaledVector(v,R*.55),M.clone().addScaledVector(p,R*.5).addScaledVector(v,-R*.55),M.clone().addScaledVector(p,R*1.7)];for(let S of[0,1,2,2,1,3])o.push(y[S].x,y[S].y,y[S].z),l.push(c.x,c.y,c.z)}let _=new dt;return _.setAttribute("position",new Ve(o,3)),_.setAttribute("normal",new Ve(l,3)),_}function Vg(i,e,t){let n=vh(11),s=(v,M,y)=>ai+Cs(98,250,y)*(6+44*Math.pow(Ps(v*.011+5,M*.011+2),1.5)*1.5)-Cs(330,420,y)*26,r=new Ie("#6fae3f"),o=new Ie("#8cc257"),l=new Ie("#a9c765"),a=()=>Xe({vertexColors:!0,roughness:.95},{kind:"grass",flat:!0,thin:.12,after:"float mow=smoothstep(-.12,.12,sin(atan(vLP.z,vLP.x)*44.)); float rr=length(vLP.xz); diffuseColor.rgb*=mix(1.,mix(.86,1.08,mow),smoothstep(60.,66.,rr)*(1.-smoothstep(96.,112.,rr)));"}),c=(v,M,y,S,C)=>{v.copy(r).lerp(o,Ps(M*.03,S*.03)).lerp(l,Cs(110,300,C)*Ps(M*.016+4,S*.016)*.9)};e(zg(92,420,44,120,s,c),a(),{receiveShadow:!0});let u=Bg(92.4,-1);{let v=u.attributes.position,M=new Float32Array(v.count*3),y=new Ie;for(let S=0;S<v.count;S++)c(y,v.getX(S),0,v.getZ(S),80),y.toArray(M,S*3);u.setAttribute("color",new Ut(M,3))}e(u,a(),{receiveShadow:!0}).position.y=ai;let h=[[[0,5.6,0,3.1],[2.1,4.5,.6,2.2],[-1.9,4.7,.9,2.3],[.4,4.4,-2,2.2],[-.8,7.4,-.3,2],[1.3,6.9,.7,1.8]],[[0,4.6,0,2.7],[.2,6.9,.1,2.25],[0,8.9,0,1.6],[1.5,4.2,.9,1.7],[-1.5,4.4,-.7,1.75]],[[0,5,0,3.4],[2.7,5.2,-.4,2.3],[-2.7,5,.3,2.4],[.3,5.1,2.5,2.2],[-.2,5.3,-2.5,2.2],[.8,6.8,.4,2.3]]],d=()=>Xe({roughness:.9,side:At},{kind:"felt",scale:.34,bump:.3,thin:.5,extra:hp(.012,2),after:kg,normal:"normal=normalize(vNormal);"}),f=[[],[],[]];for(let v=0;v<230;v++){let M=n()*Math.PI*2,y=99+Math.pow(n(),1.4)*190,S=Math.cos(M)*y*1.05,C=Math.sin(M)*y,A=Math.floor(n()*3),L=1.75+n()*1.35;Ps(S*.02+9,C*.02)<.44||f.some(N=>N.some(V=>Math.hypot(V[0]-S,V[1]-C)<7.5))||f[A].push([S,C,L])}h.forEach((v,M)=>{let y=An(v.map(([C,A,L,N],V)=>({g:Hg(V+M*7,2,300),at:Ue(C,A,L,N,N,N,0,V*1.7,0),color:"#ffffff"}))),S=f[M].map(([C,A,L])=>Ue(C,s(C,A,Math.hypot(C,A))-.3,A,L,L*(.92+n()*.22),L,0,n()*6.3,0));S.length&&(Zr(i,y,d(),S,["#5f9e35","#7ab542","#4c8a34","#93c04a","#6aa93c"]),i.add(Kt(new Ht(.5,.8,4.4,10).translate(0,2,0),Xe({roughness:.85},{kind:"toy"}),S,["#8a5b3a","#7a4d31"])))});let x=[];for(let v=0;v<=22;v++){let M=v/22,y=M*Math.PI*.86;x.push(new ye(Math.max(.01,Math.sin(y)*(1-.1*M*M)),Math.cos(y)*1.08))}let _=new Jn(x.reverse(),48),m=_.attributes.uv;for(let v=0;v<m.count;v++)m.setXY(v,m.getX(v)*6.28*9,m.getY(v)*24);[[-150,62,-170,13,"#ff5a5f"],[185,84,-120,15,"#ffc21a"],[120,66,190,12,"#8447ff"],[-210,95,90,16,"#2fb8ff"],[235,58,60,11,"#ff8fb8"]].forEach(([v,M,y,S,C],A)=>{let L=new Lt,N=new mt(_,Tn({color:C,roughness:.5},{seam:[6.28*9/16,26,0,.2],brick:!1,thin:.5,after:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.93,.88),step(.5,fract(vST.x/7.0686))*.96);"}));N.scale.setScalar(S),L.add(N);let V=new mt(An([{g:Gn(3,2.2,3,.4),at:Ue(0,-S*1.62,0),color:"#b98345"},...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([B,U])=>({g:fp([[B*1.3,-S*1.55,U*1.3],[B*S*.38,-S*.86,U*S*.38]],.09,2,5),at:Ue(0,0,0),color:"#6d4a2c"}))]),Xe({vertexColors:!0,roughness:.8},{kind:"toy"}));L.add(V),L.position.set(v,M,y),i.add(L),t.push(B=>{L.position.set(v+Math.sin(B*.05+A)*6,M+Math.sin(B*.21+A*2)*1.6,y+Math.cos(B*.04+A)*5)})});let g=["#ffc21a","#ff5a5f","#2fb8ff","#8447ff","#ffffff","#35c46a"],w=new dt;{let v=[],M=[],y=[];for(let S=0;S<=4;S++)for(let C=0;C<=4;C++){let A=S/4;v.push((C/4-.5)*1.5*(1-A),-A*1.9,Math.sin(C/4*Math.PI)*.12*A),M.push(C/4,A)}for(let S=0;S<4;S++)for(let C=0;C<4;C++){let A=S*5+C;y.push(A,A+5,A+1,A+1,A+5,A+6)}w.setAttribute("position",new Ve(v,3)),w.setAttribute("uv",new Ve(M,2)),w.setIndex(y),w.computeVertexNormals()}let T=[],E=[],R=30+(16+5.8)*.7071,b=14+(16+5.8)*.7071;for(let[v,M]of[[[-R,-b],[R,-b]],[[R,-b],[R,b]],[[R,b],[-R,b]],[[-R,b],[-R,-b]]]){let y=Math.hypot(M[0]-v[0],M[1]-v[1]),S=Math.round(y/2.1),C=-Math.atan2(M[1]-v[1],M[0]-v[0]),A=N=>21-5.2*4*N*(1-N),L=[];for(let N=0;N<=20;N++){let V=N/20;L.push([v[0]+(M[0]-v[0])*V,A(V),v[1]+(M[1]-v[1])*V])}E.push({g:fp(L,.06,40,5),at:Ue(0,0,0),color:"#ffffff"});for(let N=1;N<S;N++){let V=N/S;T.push(Ue(v[0]+(M[0]-v[0])*V,A(V),v[1]+(M[1]-v[1])*V,1,1,1,0,C,0))}}let p=Kt(w,Xe({roughness:.75,side:At},{kind:"felt",thin:.8,bump:.3,extra:"{ float ph=instanceMatrix[3].x*.9+instanceMatrix[3].z*1.1; transformed.z+=position.y*(.25*sin(uTime*3.1+ph)+.18*sin(uTime*5.3+ph*1.7)); }"}),T,g);i.add(p),e(An(E),Xe({vertexColors:!0,roughness:.7}),{castShadow:!0})}function Gg(i,e){let n=new dt,s=[],r=[],o=[];for(let u=0;u<=8;u++)for(let h=0;h<=34;h++){let d=(h/34-.5)*21,f=u/8,x=Math.abs(h%4/4-.5);s.push(d,11.6+f*3+Math.sin(f*Math.PI)*.7-x*.16,-5.4+f*12.4),r.push(h/4,f)}for(let u=0;u<=34;u++){let h=(u/34-.5)*21,d=Math.abs(u%4/4-.5);s.push(h,11.6-.75-(.5-d)*.7,-5.5),r.push(u/4,0)}let l=35;for(let u=0;u<8;u++)for(let h=0;h<34;h++){let d=u*l+h;o.push(d,d+l,d+1,d+1,d+l,d+l+1)}for(let u=0;u<34;u++){let h=u,d=9*l+u;o.push(h,h+1,d,h+1,d+1,d)}n.setAttribute("position",new Ve(s,3)),n.setAttribute("uv",new Ve(r,2)),n.setIndex(o),n.computeVertexNormals();let a=Kt(n,Xe({roughness:.8,side:At},{kind:"felt",thin:.7,bump:.35,after:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.93,.88),step(.5,fract(vST.x*.5)));"}),e,["#ff5a5f","#2fb8ff","#ffc21a","#8447ff"]);i.add(a);let c=An([-10,0,10].flatMap(u=>[{g:new Ht(.16,.16,13,10),at:Ue(u,5.2,-5.3),color:"#fff6e6"},{g:new rn(.34,12,8),at:Ue(u,11.9,-5.3),color:"#ffc21a"}]));i.add(Kt(c,Xe({vertexColors:!0,roughness:.35}),e,["#ffffff"]))}var JS={x:118,z:92,y:96,win:[28,30,82,74]};function Wg(i,e,t,n){let s=vh(23),{x:r,z:o,y:l,win:[a,c,u,h]}=JS,d=n,f=P=>P.toFixed(3),x=`{ vec3 sd=vec3(${d.map(f)}); float t=(-${f(r)}-vWP.x)/sd.x; vec2 h=vWP.zy+sd.zy*t, a=vec2(${f(a)},${f(c)}), b=vec2(${f(u)},${f(h)}), m=(h-a)/(b-a); vec2 e=min(h-a,b-h); float w=.35+t*.012, lit=smoothstep(-w,w,min(e.x,e.y)); vec2 q=abs(fract(m*vec2(3.,2.)+.5)-.5)*(b-a)/vec2(3.,2.); vec2 bar=smoothstep(.55,.55+w*1.4,q); lit*=min(1.,mix(1.,bar.x,step(.1,m.x)*step(m.x,.9))*mix(1.,bar.y,step(.2,m.y)*step(m.y,.8))+.0); float inside=1.-smoothstep(.0,3.,max(abs(vWP.x)-${f(80)},abs(vWP.z)-${f(64)})); LIT_ }`,_=P=>x.replace("LIT_",`lit=max(lit,${P?"inside":"0."}); reflectedLight.directDiffuse*=lit; reflectedLight.directSpecular*=lit; float g=length(vWP-vec3(-${f(r)},52.,55.)); reflectedLight.indirectDiffuse*=mix(2.35,1.3,smoothstep(20.,215.,g));`),m=Xe({color:"#d9a66f",roughness:.42},{kind:"ply",flat:!0,scale:.55,bump:.35,light:_(!0),after:"{ vec2 p=vLP.zx/vec2(7.2,58.); p.y+=h21(vec2(floor(p.x),3.))*1.; vec2 id=floor(p), e=(.5-abs(fract(p)-.5))*vec2(7.2,58.); float r=h21(id), fw=fwidth(vLP.z)+fwidth(vLP.x)*.2, g=1.-smoothstep(.05,.09+fw,min(e.x,e.y)); g*=min(1.,.14/max(fw,.02)); diffuseColor.rgb*=mix(.84,1.1,r)*mix(vec3(1.),vec3(1.04,1.,.93),h21(id+5.)); diffuseColor.rgb*=1.-.62*g; dR*=mix(.9,1.15,r)+g; }"});{let P=new jn;P.moveTo(-r,-o),P.lineTo(r,-o),P.lineTo(r,o),P.lineTo(-r,o),P.holes.push(xr(-1)),e(xh(P),m,{receiveShadow:!0}).position.y=ai}{let P=new jn(xr(19).getPoints());P.holes.push(xr(-1));let H=new fr(P,{depth:.5,bevelEnabled:!0,bevelSize:.35,bevelThickness:.25,bevelSegments:3,curveSegments:4}).rotateX(-Math.PI/2);e(H,Xe({color:"#e9dcc3",roughness:1},{kind:"felt",scale:.5,bump:1.3,light:_(!0),after:`{ vec2 q=max(abs(vLP.xz)-vec2(${f(30)},${f(14)}),0.); float d=length(q)-${f(16)}; vec3 a=vec3(.17,.42,.52), b=vec3(.80,.27,.17); float w=fwidth(d)*.7+.05; diffuseColor.rgb=mix(diffuseColor.rgb,a,smoothstep(w,-w,abs(d-15.2)-1.5)); diffuseColor.rgb=mix(diffuseColor.rgb,b,smoothstep(w,-w,abs(d-11.6)-.55)); }`}),{receiveShadow:!0}).position.y=ai-.36}let g=gr(1024,1024,(P,H)=>{P.fillStyle="#000",P.fillRect(0,0,H,H);let z=(X,$,Y,K)=>{P.beginPath();for(let pe=0;pe<10;pe++){let oe=pe%2?Y*.5:Y,ee=K+pe*Math.PI/5;P.lineTo(X+Math.cos(ee)*oe,$+Math.sin(ee)*oe)}P.closePath(),P.lineJoin="round",P.lineWidth=Y*.35,P.fillStyle=P.strokeStyle="#f00",P.fill(),P.stroke()},W=(X,$,Y)=>{P.fillStyle="#0f0";for(let[K,pe,oe]of[[-.9,.1,.5],[-.35,-.25,.62],[.35,-.15,.55],[.9,.12,.42],[0,.2,.5]])P.beginPath(),P.arc(X+K*Y,$+pe*Y,oe*Y,0,7),P.fill();P.fillRect(X-.95*Y,$+.2*Y,1.9*Y,.38*Y)};W(250,250,120),W(760,700,120),z(740,220,40,.3),z(240,760,40,.9),z(500,480,22,.1),z(960,470,22,.5),z(500,960,22,.8),z(20,520,14,0)});g.colorSpace=yn;let w="{ float u=abs(vLN.x)>.5?vLP.z:vLP.x, y=vLP.y; vec3 k=texture(tDec,vec2(u,y)/40.).rgb; vec3 base=mix(vec3(.42,.68,.71),vec3(.46,.72,.745),smoothstep(-.1,.1,sin(u*.7854))); base=mix(base,vec3(.80,.86,.84),k.g*.8); base=mix(base,vec3(.93,.72,.30),k.r); float fw=fwidth(y)+fwidth(u); if(y<27.){ base=vec3(.90,.87,.79); vec2 c=vec2(mod(u+7.,14.)-7.,y-14.5), b=vec2(5.2,8.2); vec2 q=abs(c)-b; float d=length(max(q,0.))+min(max(q.x,q.y),0.); float l=exp(-pow(d/(.35+fw),2.)); dH=sign(c)*(q.x>q.y?vec2(1.,0.):vec2(0.,1.))*l*1.1*sign(d+1e-4); base*=1.-.25*exp(-pow((d+.25)/(.22+fw),2.)); dR*=.7; } diffuseColor.rgb=base; }",T=()=>Xe({roughness:.85},{kind:"rubber",bump:.12,decal:g,after:w,normal:"normal=bend(normal,-vViewPosition,vec2(abs(vLN.x)>.5?vLP.z:vLP.x,vLP.y),dH);",light:_(!1)}),E=(P,H,z,W,X,$)=>new vn(P,H).applyMatrix4(Ue(z,W,X,1,1,1,0,$,0));e(E(o*2,l,r,l/2+ai,0,-Math.PI/2),T()),e(E(r*2,l,0,l/2+ai,-o,0),T()),e(E(r*2,l,0,l/2+ai,o,Math.PI),T());{let P=new jn;P.moveTo(-o,ai),P.lineTo(o,ai),P.lineTo(o,l),P.lineTo(-o,l);let H=new hr;H.moveTo(-u,c),H.lineTo(-a,c),H.lineTo(-a,h),H.lineTo(-u,h),P.holes.push(H),e(new Uo(P).applyMatrix4(Ue(-r,0,0,1,1,1,0,Math.PI/2,0)),T())}e(new vn(r*2,o*2).rotateX(Math.PI/2),Xe({color:"#f2ead9",roughness:.95},{kind:"gloss",bump:0,light:_(!1)})).position.y=l;let R=[],b=(P,H,z,W,X,$,Y="#f4ecdc")=>R.push({g:Gn(P,H,z,.35),at:Ue(W,X,$),color:Y});b(r*2,5,1.6,0,1.9,-o+.6),b(r*2,5,1.6,0,1.9,o-.6),b(1.6,5,o*2,r-.6,1.9,0),b(1.6,5,o*2,-r+.6,1.9,0),b(r*2,1.5,1.9,0,27,-o+.7),b(r*2,1.5,1.9,0,27,o-.7),b(1.9,1.5,o*2,r-.7,27,0),b(1.9,1.5,a+o-2,-r+.7,27,(a-2-o)/2);let p=(a+u)/2,v=(c+h)/2;b(3,2.6,u-a+5,-r+.6,h+1.2,p),b(5.5,1.8,u-a+8,-r+1.6,c-.8,p),b(3,h-c+4,2.6,-r+.6,v,a-1.2),b(3,h-c+4,2.6,-r+.6,v,u+1.2);for(let P of[1,2])b(1,h-c,1,-r,v,a+(u-a)*P/3);b(1,1,u-a,-r,v,p),e(An(R),Xe({vertexColors:!0,roughness:.4},{kind:"toy",bump:.2,light:_(!1)})),e(E(u-a,h-c,-r-1.5,v,p,Math.PI/2),Xe({color:"#000000",emissive:"#dfeeff",emissiveIntensity:1,roughness:1},{after:"{ vec2 p=vLP.zy, q=p*.05; float w=fwidth(p.y)+.08, c=vn(q+3.)*.6+vn(q*2.3)*.28+vn(q*5.1)*.12; vec3 g=mix(vec3(2.6,3.9,5.2),vec3(1.05,2.35,4.9),smoothstep(38.,76.,p.y)); g=mix(g,vec3(5.6,5.7,5.9),smoothstep(.50,.62,c)); g=mix(vec3(1.35,2.5,1.5),g,smoothstep(-w,w,p.y-46.-3.*sin(p.x*.11)-1.5*sin(p.x*.23+1.))); float t=length((p-vec2(68.,54.))/vec2(1.,1.12))-8.5-1.1*sin(atan(p.y-54.,p.x-68.)*7.); g=mix(vec3(.50,.32,.18),g,smoothstep(-w,w,max(abs(p.x-68.)-.9,p.y-50.))); g=mix(mix(vec3(.45,1.25,.35),vec3(1.2,2.5,.6),smoothstep(-6.,7.,(p.y-54.)-(p.x-68.)*.4)),g,smoothstep(-w,w,t)); float b=39.5+2.6*abs(sin(p.x*.21))+1.2*abs(sin(p.x*.37+1.)); g=mix(mix(vec3(.35,1.05,.30),vec3(.95,2.2,.5),smoothstep(30.,43.,p.y)),g,smoothstep(-w,w,p.y-b)); totalEmissiveRadiance=g*1.15; }"}));{let P=[],H=[],z=[],X=new q(-d[0],-d[1],-d[2]).multiplyScalar(112);for(let K=0;K<7;K++){let pe=K/6,oe=P.length/3,ee=c+(h-c)*(.06+.88*pe);for(let[he,j,ne]of[[a+1,0,0],[u-1,1,0],[a+1,0,1],[u-1,1,1]]){let se=.15+.85*ne;P.push(-r+1+X.x*se,ee+X.y*se,he+X.z*se),H.push(j,ne)}z.push(oe,oe+1,oe+2,oe+1,oe+3,oe+2)}let $=new dt;$.setAttribute("position",new Ve(P,3)),$.setAttribute("uv",new Ve(H,2)),$.setIndex(z);let Y=e($,new $t({transparent:!0,depthWrite:!1,side:At,blending:$s,blendSrc:Ms,blendDst:Ms,vertexShader:"varying vec2 q; varying float z; void main(){ q=uv; vec4 v=modelViewMatrix*vec4(position,1.); z=-v.z; gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 q; varying float z; void main(){ float s=6./(1.+q.y*1.5), a=smoothstep(0.,.10+q.y*.2,min(q.x,1.-q.x)), b=smoothstep(.0,.05+q.y*.12,abs(fract(q.x*3.+.5)-.5)*.33); float k=a*mix(.55,1.,b)*pow(1.-q.y,1.35)*smoothstep(0.,.22,q.y)*1.25*smoothstep(2.,22.,z); gl_FragColor=vec4(vec3(1.5,1.18,.74)*k*.34,0.); }"}));Y.frustumCulled=!1}for(let[P,H]of[[a-13,a+3],[u-3,u+13]]){let z=new vn(H-P,h+1.4,90,12),W=z.attributes.position;for(let X=0;X<W.count;X++){let $=W.getX(X),Y=W.getY(X)/(h+1.4);W.setZ(X,(Math.sin($*2.1+Math.sin(Y*3)*.5)+.35*Math.sin($*4.7+Y*2))*(1.45-Y*.8)+6.4)}z.computeVertexNormals(),e(z.applyMatrix4(Ue(-r,h/2+3.6,(P+H)/2,1,1,1,0,Math.PI/2,0)),Xe({color:"#e8674f",roughness:.95,side:At},{kind:"felt",scale:.4,thin:1.6,bump:.8,light:"reflectedLight.directDiffuse*=.22; reflectedLight.directSpecular*=0.; reflectedLight.indirectDiffuse*=mix(1.5,2.1,smoothstep(-.6,.6,vLN.z));"}))}e(Rs(new Ht(.7,.7,u-a+34,16).applyMatrix4(Ue(-r+6.4,h+4.5,p,1,1,1,Math.PI/2)),1,1),Xe({color:"#c98f4e",roughness:.4},{kind:"toy",light:_(!1)}));{let P=[];for(let[H,z]of[[a-13,a+3],[u-3,u+13]])for(let W=0;W<=8;W++)P.push({g:new Ai(1.15,.2,10,28),at:Ue(-r+6.4,h+4.35,H+(z-H)*W/8),color:"#e9b04a"});e(An(P),Xe({vertexColors:!0,roughness:.3,metalness:.4},{light:_(!1)}),{castShadow:!1})}let M=(P,H={},z={})=>e(An(P),Xe({vertexColors:!0,roughness:.38,...H},{kind:"toy",light:_(!0),...z}),{castShadow:!0,receiveShadow:!0}),y=[],S=[],C=(P,H,z,W,X,$,Y,K=.25,pe=0,oe=y)=>oe.push({g:Gn(z,H,P,K,2),at:Ue(W,X,$,1,1,1,pe),color:Y}),A=["#ef4f3a","#2d7dd2","#f6c431","#3bb273","#f08cae","#fbeccf","#5b4b9a","#f28f3b","#2a9d8f"],L=-46,N=62;for(let P of[0,17,33,49,65])C(N,1.6,15,r-8,P,L,"#f1e6d0");for(let P of[-1,0,1])C(1.6,66,15,r-8,32,L+P*(N/2-.8),"#f1e6d0");C(N,65,1,r-1,32,L,"#cfe0da");for(let P=0;P<4;P++)for(let H of[-1,1]){let z=L+(H<0?-N/2+2:1.6),W=z+N/2-4,X=[.8,17.8,33.8,49.8][P];if((P+(H>0?1:0))%4===2){C(18,10,11,r-8.5,X+5,z+13,"#e9b872",.9),C(13,1,1,r-14,X+6,z+13,"#8a5b3a",.3);continue}for(;z<W-3;){let $=1.6+s()*2.4,Y=9+s()*4.5;if(s()<.06){z+=4+s()*3;continue}C($,Y,9.5+s()*2,r-8.5,X+Y/2,z+$/2,A[Math.floor(s()*A.length)],.3,0,S),z+=$+.12}}M(y),M(S,{roughness:.55},{after:"{ if(vLN.x<-.5){ float y=vST.y, x=vST.x, w=fwidth(y)+.004, h=h21(floor(diffuseColor.rg*40.)+floor(vLP.zz*.21)); vec3 gold=mix(vec3(.95,.90,.78),vec3(.90,.62,.18),step(.5,h)); float b=0.; for(int i=0;i<4;i++){ float c=i==0?.08:i==1?.125:i==2?.875:.92; b=max(b,smoothstep(.009+w,.009,abs(y-c))); } float t=smoothstep(.25,.35,y)*smoothstep(.78,.70,y), l=step(.34,x)*step(x,.66)*step(.42,vn(vec2(y*34.+h*50.,floor(x*3.)+h*9.))); b=max(b,t*l*.9/(1.+w*w*4000.)+t*.3*step(.30,x)*step(x,.70)*min(1.,w*w*4000.)); diffuseColor.rgb=mix(diffuseColor.rgb,gold,b*.9); } }"});let V=(P,H,z)=>{let W=[{g:new Ht(8,8.6,2.6,40),at:Ue(0,1.3,0),color:"#fbeccf"},{g:new Ht(1.1,1.4,26,20),at:Ue(0,14,0),color:"#fbeccf"}];["#ef4f3a","#f28f3b","#f6c431","#3bb273","#2d7dd2","#8b5fbf"].forEach(($,Y)=>{let K=6.6-Y*.72;W.push({g:new Ai(K-1.9,2,20,44).rotateX(Math.PI/2),at:Ue(0,4.4+Y*3.5,0),color:$})}),W.push({g:new rn(2.2,28,18),at:Ue(0,27,0),color:"#ef4f3a"});let X=M(W,{roughness:.3},{kind:"gloss"});return X.position.set(P,ai,H),X.scale.setScalar(z),X};V(91,40,1.45),V(-70,-72,1.25);let B=(P,H,z,W,X,$,Y)=>{let K=[{g:new Ht(1.7,1.7,X,6),at:Ue(0,X/2,0),color:W},{g:new Ht(.42,1.7,4.4,6),at:Ue(0,X+2.2,0),color:"#efcf9b"},{g:new No(.43,1.3,6),at:Ue(0,X+5,0),color:W}],pe=new qe().multiplyMatrices(Ue(P,H,z),Ue(0,0,0,1,1,1,$,0,Y));return K.map(oe=>({...oe,at:pe.clone().multiply(oe.at)}))};{let P=[{g:new Jn([[.01,.4],[8.2,.4],[8.6,0],[9,.6],[9.6,19.4],[9.2,20],[8.7,19.4],[8.2,1.2]].map(z=>new ye(...z)),48),at:Ue(0,0,0),color:"#4fb0c6"}];[[0,"#ef4f3a",30,.13,.1],[1,"#f6c431",33,-.16,.05],[2,"#3bb273",28,.05,-.2],[3,"#8b5fbf",34,-.08,.18],[4,"#2d7dd2",31,.19,-.1],[5,"#f28f3b",29,-.12,-.13]].forEach(([z,W,X,$,Y])=>P.push(...B(-Y*24,.8,$*24,W,X,$,Y)));let H=M(P,{},{kind:"gloss"});H.position.set(20,ai,-77),H.scale.setScalar(1.15)}let U={kind:"felt",scale:.8,bump:1.7,thin:.35,light:_(!0)+"reflectedLight.indirectDiffuse+=(diffuseColor.rgb*.9+.08)*pow(1.-saturate(dot(geometryNormal,geometryViewDir)),2.5)*1.7;",after:"float fz=vn(vLP.xy*5.+vLP.z*4.)*.5+vn(vLP.zy*11.+vLP.x*7.)*.5; diffuseColor.rgb*=mix(.90,1.07,fz); if(vLN.z>.1){ float sx=abs(vLP.x), w=fwidth(vLP.x)+.05, on=smoothstep(.1,.4,vLN.z); diffuseColor.rgb*=1.-.5*on*smoothstep(w+.07,.05,sx); float cr=smoothstep(w+.09,.06,abs(fract(vLP.y*.8)-.5)*1.25)*smoothstep(.55,.45,sx); diffuseColor.rgb*=1.-.38*on*cr; }"},I=(P,H,z,W,X,$)=>{let Y=new rn(1,40,28),K=(he,j,ne,se,de,le,Te,ve=0,Oe=0)=>({g:Y,at:Ue(he,j,ne,se,de,le,ve,0,Oe),color:Te}),pe=[K(0,9,0,8.4,9.6,7.4,X),K(0,8.4,2.1,6.4,7.4,6.1,$),K(0,22.5,.6,7.4,6.6,6.6,X),K(0,21,6,3.5,2.7,2.7,$),K(-5.8,28,0,2.7,2.8,1.5,X),K(5.8,28,0,2.7,2.8,1.5,X),K(-5.8,27.8,.9,1.7,1.8,1,$),K(5.8,27.8,.9,1.7,1.8,1,$),K(-9.2,12.6,2.6,2.9,6.6,3,X,-.5,-.5),K(9.2,12.6,2.6,2.9,6.6,3,X,-.5,.5),K(-6.4,3.4,9,3.6,3.6,7.4,X),K(6.4,3.4,9,3.6,3.6,7.4,X),K(-6.4,3.9,16,3.3,3.5,1.1,$),K(6.4,3.9,16,3.3,3.5,1.1,$)],oe=M(pe,{roughness:.95},U),ee=M([K(-2.7,23.9,6.5,.75,.85,.6,"#15100d"),K(2.7,23.9,6.5,.75,.85,.6,"#15100d"),K(0,22,8.6,1.25,.9,.7,"#2a1a14"),K(-2.45,24.25,7,.2,.22,.12,"#ffffff"),K(2.95,24.25,7,.2,.22,.12,"#ffffff"),K(.3,22.35,9.22,.3,.14,.08,"#ffffff"),...[-1,1].flatMap(he=>[{g:new Ri(new pi(Array.from({length:9},(j,ne)=>{let se=ne/8*1.9;return new q(he*Math.sin(se)*1.2,19.95+(1-Math.cos(se))*.46,8.66-ne*.045)})),24,.17,8),at:Ue(0,0,0),color:"#2a1a14"}])],{roughness:.12},{kind:"gloss"});for(let he of[oe,ee])he.position.set(P,ai,H),he.rotation.y=z,he.scale.setScalar(W)};I(94,4,-Math.PI/2,1.5,"#b9793f","#ecca9a"),I(-93,-22,Math.PI/2,1.35,"#e9d7bf","#fff4e2");{let P=[],H=($,Y,K,pe,oe,...ee)=>P.push({g:$,at:Ue(Y,K,pe,...ee),color:oe}),z=$=>5.7*Math.pow(Math.max(0,Math.sin(Math.PI*(.115+.885*Math.pow(($-2.5)/33,.86)))),.72),W=($,Y,K)=>new Jn([[.01,$],...Array.from({length:25},(pe,oe)=>{let ee=$+(Y-$)*oe/24;return[Math.max(.01,z(ee)+K),ee]}),[.01,Y]].map(pe=>new ye(...pe)),48);H(W(2.5,26,0),0,0,0,"#fbeccf"),H(W(25.7,35.5,.14),0,0,0,"#ef4f3a"),H(W(7.2,9.6,.1),0,0,0,"#2d7dd2"),H(W(23.2,24.2,.1),0,0,0,"#f6c431"),H(new Ht(2.6,3.6,2.6,32),0,1.6,0,"#8d96a3"),H(new rn(.55,16,12),0,35.7,0,"#f6c431");for(let $=0;$<12;$++){let Y=$/12*6.283;H(new rn(.24,8,6),Math.sin(Y)*2.35,18+Math.cos(Y)*2.35,6.1,"#fbeccf")}for(let $=0;$<3;$++){let Y=$/3*6.283;H(Gn(6,9.5,1.3,.6),Math.cos(Y)*6.6,5,Math.sin(Y)*6.6,"#ef4f3a",1,1,1,0,-Y,.25)}H(new Ai(2.3,.6,14,32),0,18,5.45,"#2d7dd2"),H(new rn(2.2,24,16),0,18,4.2,"#9fd8f0");let X=M(P,{roughness:.3},{kind:"gloss",after:"if(vLP.y>4.&&vLP.y<25.6&&length(vLP.xz)<6.3){ float a=atan(vLP.z,vLP.x)*1.27324, u=abs(fract(a)-.5), w=fwidth(vLP.y)+.03, l=max(smoothstep(.02+w*.2,.01,u),smoothstep(w+.05,.03,abs(vLP.y-13.2))); vec2 rv=vec2(abs(fract(a*3.)-.5)*1.45,abs(abs(vLP.y-13.2)-.75)); diffuseColor.rgb*=1.-.4*l-.28*smoothstep(.15+w,.12,length(rv)); }"});X.position.set(-28,ai,76),X.rotation.y=Math.PI,X.scale.setScalar(1.35)}{let P=[];[["#ef4f3a",0],["#2d7dd2",17],["#f6c431",34]].forEach(([z,W],X)=>{if(P.push({g:Gn(14,X?6:5,9,.9),at:Ue(W,5.6,0),color:z}),!X)P.push({g:new Ht(3.4,3.4,9,32).rotateZ(Math.PI/2),at:Ue(-2,10,0),color:"#3bb273"},{g:Gn(5.4,9,9,.8),at:Ue(4.4,11,0),color:z},{g:Gn(7,1.4,10.4,.6),at:Ue(4.4,16,0),color:"#fbeccf"},{g:new Ht(1.7,1.1,5,24),at:Ue(-4,14.5,0),color:"#fbeccf"});else for(let $=0;$<3;$++)P.push({g:Gn(3.6,3.6,3.6,.4),at:Ue(W-4+$*4,10,($%2-.5)*2,1,1,1,0,$,0),color:A[($*2+X*3)%9]});for(let $ of[-1,1])for(let Y of[-4,4])P.push({g:new Ht(2.7,2.7,1.5,28).rotateX(Math.PI/2),at:Ue(W+Y,2.7,$*4.9),color:"#fbeccf"},{g:new Ht(.9,.9,1.9,16).rotateX(Math.PI/2),at:Ue(W+Y,2.7,$*4.9),color:"#ef4f3a"});X&&P.push({g:Gn(4,.9,1.4,.3),at:Ue(W-8.5,4,0),color:"#8a5b3a"})});let H=M(P);H.position.set(28,ai,74),H.rotation.y=-.12,H.scale.setScalar(1.25)}{let P=e(new rn(13,48,32),Tn({color:"#ffffff"},{seam:[1,9,0,.02],brick:!1,light:_(!0),after:"float sg=floor(vST.x*6.); vec3 bc=sg<1.?vec3(.86,.10,.06):sg<2.?vec3(.93,.91,.86):sg<3.?vec3(.02,.20,.62):sg<4.?vec3(.95,.52,.02):sg<5.?vec3(.93,.91,.86):vec3(.03,.40,.16); diffuseColor.rgb=bc;"}),{castShadow:!0,receiveShadow:!0});P.position.set(-82,12.4,66),P.rotation.set(.5,.4,.3)}let k=gr(2048,512,(P,H)=>{let z=(W,X)=>{P.save(),P.translate(W,0),P.fillStyle=X,P.fillRect(0,0,512,512),P.lineCap=P.lineJoin="round"};z(0,"#fdf6e4"),P.strokeStyle="#2d7dd2",P.lineWidth=14,P.beginPath(),P.moveTo(80,330),P.lineTo(100,260),P.lineTo(190,250),P.lineTo(235,190),P.lineTo(330,190),P.lineTo(375,255),P.lineTo(430,270),P.lineTo(436,332),P.closePath(),P.fillStyle="#ef4f3a",P.fill(),P.stroke(),P.fillStyle="#26262b";for(let W of[165,350])P.beginPath(),P.arc(W,335,38,0,7),P.fill();P.fillStyle="#3bb273",P.fillRect(30,380,452,22),P.fillStyle="#f6c431",P.beginPath(),P.arc(420,90,48,0,7),P.fill(),P.restore(),z(512,"#dff0f2"),P.font='170px "Titan One", sans-serif',P.textAlign="center",["#ef4f3a","#f6c431","#2d7dd2"].forEach((W,X)=>{P.fillStyle=W,P.beginPath(),P.ellipse(130+X*126,170+X%2*40,58,72,0,0,7),P.fill(),P.strokeStyle="#666",P.lineWidth=5,P.beginPath(),P.moveTo(130+X*126,242+X%2*40),P.quadraticCurveTo(150+X*90,330,256,440),P.stroke()}),P.restore(),z(1024,"#fbe9d2"),P.lineWidth=12,P.strokeStyle="#5b4b9a",P.fillStyle="#7fc4e8",P.fillRect(120,230,260,190),P.strokeRect(120,230,260,190),P.fillStyle="#ef4f3a",P.beginPath(),P.moveTo(84,236),P.lineTo(250,96),P.lineTo(416,236),P.closePath(),P.fill(),P.stroke(),P.fillStyle="#f6c431",P.fillRect(214,310,72,110),P.strokeRect(214,310,72,110),P.fillStyle="#3bb273",P.fillRect(24,422,464,24),P.beginPath(),P.arc(446,92,40,0,7),P.fillStyle="#f28f3b",P.fill(),P.restore(),z(1536,"#26345f"),P.fillStyle="#f6c431";for(let[W,X,$]of[[90,100,16],[410,80,22],[440,330,14],[80,380,20],[300,60,10]]){P.beginPath();for(let Y=0;Y<10;Y++){let K=Y%2?$*.45:$,pe=Y*Math.PI/5;P.lineTo(W+Math.sin(pe)*K,X-Math.cos(pe)*K)}P.fill()}P.translate(256,262),P.rotate(.5),P.fillStyle="#fbeccf",P.beginPath(),P.ellipse(0,0,58,136,0,0,7),P.fill(),P.fillStyle="#ef4f3a",P.beginPath(),P.moveTo(-56,40),P.lineTo(-108,130),P.lineTo(-40,104),P.moveTo(56,40),P.lineTo(108,130),P.lineTo(40,104),P.fill(),P.fillStyle="#2d7dd2",P.beginPath(),P.arc(0,-36,28,0,7),P.fill(),P.fillStyle="#f28f3b",P.beginPath(),P.moveTo(-26,136),P.lineTo(0,216),P.lineTo(26,136),P.fill(),P.restore()}),O=(P,H,z,W,X,$,Y)=>{let K=new vn($,Y),pe=K.attributes.uv;for(let j=0;j<4;j++)pe.setX(j,pe.getX(j)*.25+X*.25);let oe=Ue(P,H,z,1,1,1,0,W,0),ee=e(K.applyMatrix4(oe.clone().multiply(Ue(0,0,.75))),Xe({map:k,roughness:.6},{light:_(!1)})),he=[[$+3,1.6,0,Y/2+.7],[$+3,1.6,0,-Y/2-.7],[1.6,Y,$/2+.7,0],[1.6,Y,-$/2-.7,0]].map(([j,ne,se,de])=>({g:Gn(j,ne,1.8,.3),at:oe.clone().multiply(Ue(se,de,.6)),color:"#c98f4e"}));return e(An(he),Xe({vertexColors:!0,roughness:.45},{kind:"toy",light:_(!1)})),ee};O(r,46,26,-Math.PI/2,0,26,22),O(r,43,58,-Math.PI/2,1,20,20),O(-46,48,-o,0,2,26,26),O(66,46,-o,0,3,24,24),O(6,48,o,Math.PI,3,26,26),O(66,50,o,Math.PI,2,26,26),O(-r,46,-66,Math.PI/2,1,26,26)}function qg(i,e,t,n){let s=vh(31),r=n+.1,o=I=>96+12*Math.sin(I*.011+1)+5*Math.sin(I*.037),l=r-1.6,a=(I,k,O)=>{let P=o(I)-k,H=Cs(0,170,-k-70);return r-.05-Cs(16,-14,P)*3.6+Cs(86,110,O)*(P>0?1:0)*Cs(6,40,P)*(Ps(I*.035,k*.035)*2.6-.6)+H*(6+26*Math.pow(Ps(I*.012+3,k*.012+8),1.4))},c=new Ie("#ecd3a4"),u=new Ie("#b78e5e"),h=new Ie("#8fa65a"),d=()=>Xe({vertexColors:!0,roughness:.96},{kind:"sand",flat:!0,bump:1.4,normal:"{ vec2 q=vLP.xz; float w=vn(q*.35)*5.+vn(q*.9)*2., k=1./(1.+pow(length(fwidth(q))/.35,2.)); normal=bend(normal,-vViewPosition,q,vec2(cos(q.x*1.6+q.y*3.4+w),cos(q.x*1.6+q.y*3.4+w)*1.7)*.10*k); }"});e(zg(86,420,60,150,a,(I,k,O,P,H)=>{let z=o(k)-P;I.copy(c).lerp(u,Cs(12,3,z)).lerp(h,Cs(118,190,-P+.2*H)*Cs(.4,.62,Ps(k*.03+2,P*.03))*.85)}),d(),{receiveShadow:!0});{let I=new jn(xr(9).getPoints());I.holes.push(xr(1.1)),e(xh(I),Xe({color:"#f1e3cb",roughness:.7},{kind:"stone",flat:!0,seam:[2.4,2.4,.03,0],after:"{ vec2 q=vLP.xz/2.4, e=(.5-abs(fract(q)-.5))*2.4; float fw=length(fwidth(vLP.xz)), g=(1.-smoothstep(.03,.06+fw,min(e.x,e.y)))*min(1.,.08/max(fw,.01)); diffuseColor.rgb*=(.92+.14*h21(floor(q)))*(1.-.42*g); }"}),{receiveShadow:!0}).position.y=r}{let I=new jn(xr(18).getPoints());I.holes.push(xr(8.9)),e(xh(I),Xe({color:"#d7a877",roughness:.75},{kind:"toy",flat:!0,bump:.8,after:"{ float p=vLP.x/1.3; float e=(.5-abs(fract(p)-.5))*1.3, fw=fwidth(vLP.x), g=(1.-smoothstep(.04,.07+fw,e))*min(1.,.1/max(fw,.01)); diffuseColor.rgb*=mix(.82,1.1,h21(vec2(floor(p),2.)))*(1.-.6*g); }"}),{receiveShadow:!0}).position.y=r+.02}{let I=Bg(88,17.8),k=I.attributes.position,O=new Float32Array(k.count*3),P=new Ie;for(let H=0;H<k.count;H++)c.toArray(O,H*3);I.setAttribute("color",new Ut(O,3)),e(I,d(),{receiveShadow:!0}).position.y=r-.06}{let I=new vn(1600,720,1,1).rotateX(-Math.PI/2).translate(0,0,430);e(I,Xe({color:"#ffffff",roughness:.16},{flat:!0,kind:"gloss",bump:0,after:"{ float d=vLP.z-(96.+12.*sin(vLP.x*.011+1.)+5.*sin(vLP.x*.037)); vec3 c=mix(vec3(.30,.74,.70),vec3(.03,.42,.55),smoothstep(-4.,46.,d)); c=mix(c,vec3(.012,.16,.36),smoothstep(40.,190.,d)); float k=vn(vLP.xz*vec2(.05,.13)+vec2(0.,uTime*.12)); c*=mix(.82,1.12,k); float s=d+3.*vn(vec2(vLP.x*.11,uTime*.25))+2.2*sin(uTime*.55+vLP.x*.02), f=smoothstep(2.6,.4,abs(s-5.))+.7*smoothstep(1.4,.2,abs(s-15.))*vn(vLP.xz*.4)+smoothstep(4.,-3.,s); f*=.45+.55*vn(vLP.xz*1.7+uTime*.3); diffuseColor.rgb=mix(c,vec3(.95),clamp(f,0.,1.)); dR*=mix(1.,4.,clamp(f,0.,1.)); }",normal:"{ vec2 q=vLP.xz; float fw=length(fwidth(q)), k=1./(1.+pow(fw/1.4,2.)), k2=1./(1.+pow(fw/.35,2.)); vec2 g=vec2(vn(q*.45+uTime*.5)-.5,vn(q*.45+9.-uTime*.4)-.5)*.42*k+vec2(vn(q*1.9-uTime*.9)-.5,vn(q*1.9+5.+uTime*.8)-.5)*.34*k2; normal=bend(normal,-vViewPosition,q,g); roughnessFactor=mix(.34,roughnessFactor,k); }"})).position.y=l}let x=[],_=[],m=[];for(let[I,k,O,P,H,z]of[[-190,330,90,34,34,"#7e9a63"],[60,400,130,36,46,"#8aa06d"],[260,300,60,26,25,"#7e9a63"]]){let W=(Y,K)=>{let pe=.6+.8*Ps(Y*2.6+I,K*2.6+k),oe=Math.sqrt(Math.max(0,1-Y*Y-K*K));return[I+Y*O*(.85+.3*pe),l+oe*pe*H,k+K*P]};for(let Y=0;Y<46;Y++){let K=s(),pe=Math.floor(s()*3)-1,oe=pe*.42+(s()-.5)*.34,ee=-.35-K*.5;if(oe*oe+ee*ee>.9)continue;let[he,j,ne]=W(oe,ee),se=.8+s()*.6,de=(s()-.5)*.8;x.push(Ue(he,j+1.6*se,ne,5.2*se,5.4*se,4.4*se,0,de,0)),_.push(Ue(he,j+5.2*se,ne,3.6*se,1.9*se,3.1*se,0,de+Math.PI/4,0))}for(let Y=0;Y<90;Y++){let K=(s()-.5)*1.8,pe=-s()*.85;if(K*K+pe*pe>.86)continue;let[oe,ee,he]=W(K,pe),j=1.8+s()*2.4;m.push(Ue(oe,ee+j*.7,he,j,j*(.9+s()*.9),j))}let X=new rn(1,64,28,0,6.2832,0,1.6),$=X.attributes.position;for(let Y=0;Y<$.count;Y++){let K=$.getX(Y),pe=$.getY(Y),oe=$.getZ(Y),ee=.6+.8*Ps(K*2.6+I,oe*2.6+k);$.setXYZ(Y,K*O*(.85+.3*ee),Math.max(-.06,pe*ee)*H,oe*P)}X.computeVertexNormals(),e(X,Xe({color:z,roughness:.95},{kind:"felt",scale:.05,bump:.4,after:"{ float a=vn(vLP.xz*.09)*.5+vn(vLP.xz*.31)*.3+vn(vLP.xz*1.1)*.2; diffuseColor.rgb*=mix(.72,1.25,a); }"})).position.set(I,l,k)}i.add(Kt(new Ti(1,1,1),Xe({roughness:.8},{after:"if(abs(vLN.y)<.5){ vec2 g=vST*vec2(2.,2.), c=fract(g)-.5; vec2 id=floor(g); float w=length(fwidth(g))*.7, door=step(.5,id.x)*step(id.y,.5); float pane=smoothstep(w,-w,max(abs(c.x)-.15,abs(c.y+door*.12)-mix(.2,.38,door))), shut=smoothstep(w,-w,max(abs(abs(c.x)-.235)-.07,abs(c.y)-.22))*(1.-door); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.36,.44),shut*.9); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.08,.12),vec3(.38,.17,.09),door),pane*.9); }"}),x,["#fbf6ec","#f6e7cf","#ffffff","#f3d9c4"]),Kt(new No(1.35,1,4),Xe({roughness:.8}),_,["#d9694a","#c95a44","#e08a5a","#3f86b8"]),Kt(Hg(3,2,70),Xe({roughness:.95,side:At},{kind:"felt",bump:.2,after:kg}),m,["#5c7f45","#4d7040","#6d8f4e"]));let g=[],w=1.5;for(let I=0;I<=8;I++){let k=I/8;g.push([w*k*k,k*9,0])}let T=fp(g,.34,40,12);{let I=T.attributes.position;for(let k=0;k<I.count;k++){let O=I.getY(k),P=Math.max(0,Math.min(1,O/9)),H=w*P*P,z=(1.35-.6*P)*(1+.1*(1-O*2.1%1));I.setX(k,H+(I.getX(k)-H)*z),I.setZ(k,I.getZ(k)*z)}T.computeVertexNormals()}let E=()=>{let I=[],k=[],O=[];for(let z=0;z<=16;z++){let W=z/16,X=5.2*W,$=1.5*Math.sin(W*2)-3.3*W*W,Y=.95*Math.sin(Math.PI*Math.pow(Math.min(1,W*.97+.03),.6))*(z%2?1.08:.78);if(I.push(X,$-Y*.45,-Y,X,$,0,X,$-Y*.45,Y),k.push(W,0,W,.5,W,1),z<16){let K=z*3;O.push(K,K+1,K+3,K+1,K+4,K+3,K+1,K+2,K+4,K+2,K+5,K+4)}}let H=new dt;return H.setAttribute("position",new Ve(I,3)),H.setAttribute("uv",new Ve(k,2)),H.setIndex(O),H.computeVertexNormals(),H},R=E(),b=An(Array.from({length:13},(I,k)=>({g:R,at:Ue(w,8.9+k%3*.12,0,.9+k%4*.08,1,1,0,k/13*6.283+k%2*.2,(k%3-1)*.28),color:k%3?"#ffffff":"#d9e8b8"}))),p=[];for(let I=0;I<90&&p.length<34;I++){let k=s()*6.283,O=80+s()*70,P=Math.cos(k)*O*1.15,H=Math.sin(k)*O;H>o(P)-20||Math.abs(P)<30&&H>0||p.some(z=>Math.hypot(z[0]-P,z[1]-H)<9)||p.push([P,H])}let v=p.map(([I,k])=>{let O=1.6+s()*1.1;return Ue(I,a(I,k,Math.max(86,Math.hypot(I,k)))-.4,k,O,O,O,0,s()*6.283,0)});v.length&&(i.add(Kt(T,Xe({roughness:.9},{kind:"toy",bump:1.2,extra:hp(.01,1)}),v,["#a88660","#94734f"])),i.add(Kt(b,Xe({vertexColors:!0,roughness:.6,side:At},{kind:"gloss",thin:.9,extra:hp(.016,1),after:"{ float l=abs(vST.y-.5)*2., s=abs(fract(vST.x*17.+l*1.4)-.5)*2.; if(l>.12&&s>.80-l*.35) discard; diffuseColor.rgb*=mix(.72,1.12,s); }"}),v,["#5f9a3c","#76ab45","#4f8a3a"])));let M=["#ff6b57","#2fb8ff","#ffc21a","#ff8fb8","#35c46a"],y=[],S=Gn(6,7,6,.15),C=new jn;C.moveTo(-3.7,0),C.lineTo(0,3.4),C.lineTo(3.7,0),C.closePath();let A=new fr(C,{depth:7,bevelEnabled:!0,bevelSize:.15,bevelThickness:.15,bevelSegments:2}),L=[];for(let I=-5;I<=5;I++)L.push(Ue(I*11+s()*1.5,a(I*11,-84,90)+.6,-84-Math.abs(I)*.9,1.15,1.15,1.15,0,-I*.02,0));let N=Kt(S.clone().translate(0,3.5,0),Xe({roughness:.6},{kind:"toy",after:"float hs=abs(vLN.x)>.5?vLP.z:vLP.x; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.93,.88),smoothstep(-.06,.06,sin(hs*4.2))*.96);"}),L,M),V=Kt(A.translate(0,7,-3.5),Xe({roughness:.6},{kind:"toy",after:"if(vLN.y>.3){ float y=vLP.y*1.5, w=fwidth(y)*.8+.02, f=fract(y); diffuseColor.rgb*=(.86+.16*f)*(1.-.38*smoothstep(.10+w,.02,f)); float x=vLP.z*1.3+floor(y)*.5, v=fwidth(x)*.8+.02; diffuseColor.rgb*=1.-.22*smoothstep(.05+v,.01,abs(fract(x)-.5)); diffuseColor.rgb*=mix(vec3(.93,.80,.66),vec3(1.),h21(vec2(floor(x+.5),floor(y)))); }"}),L,["#fff6e6"]),B=Kt(An([{g:Gn(2.4,4.6,.3,.1),at:Ue(0,2.5,3.05),color:"#fff6e6"},{g:new rn(.16,10,8),at:Ue(.8,2.5,3.3),color:"#6d4a2c"}]),Xe({vertexColors:!0,roughness:.4},{kind:"toy",after:"{ float x=vLP.x*2.2, w=fwidth(x)*.8+.02; diffuseColor.rgb*=1.-.30*smoothstep(.06+w,.02,abs(fract(x)-.5)); }"}),L,["#ffffff"]);N.castShadow=V.castShadow=!0,i.add(N,V,B);let U=new dt;{let I=[],k=[],O=[];for(let P=0;P<=8;P++)for(let H=0;H<=6;H++){let z=P/8,W=(1-z)*6.5;I.push(H/6*W,2+z*12,Math.sin(H/6*Math.PI)*1.2*(1-z)),k.push(H/6,z)}for(let P=0;P<8;P++)for(let H=0;H<6;H++){let z=P*7+H;O.push(z,z+1,z+7,z+1,z+8,z+7)}U.setAttribute("position",new Ve(I,3)),U.setAttribute("uv",new Ve(k,2)),U.setIndex(O),U.computeVertexNormals()}[[-70,170,"#ff6b57"],[40,215,"#ffffff"],[120,180,"#2fb8ff"],[-150,235,"#ffc21a"]].forEach(([I,k,O],P)=>{let H=new mt(An([{g:new rn(1,28,14,0,6.2832,1.4,1.75),at:Ue(0,1.6,0,7,2.6,2),color:"#fff6e6"},{g:Gn(12.6,.4,3.3,.18),at:Ue(0,1.7,0),color:"#b98345"},{g:new Ht(.14,.2,14,8),at:Ue(-.4,8.6,0),color:"#b98345"},{g:U,at:Ue(0,.8,0),color:O},{g:U,at:Ue(-.9,.8,0,-.65,.85,1),color:"#fff6e6"}]),Xe({vertexColors:!0,roughness:.6,side:At},{kind:"felt",bump:.2,thin:.6}));i.add(H),t.push(z=>{H.position.set(I+z*.25%60,l-.2+Math.sin(z*.9+P)*.25,k),H.rotation.set(Math.sin(z*.7+P)*.05,P,Math.sin(z*.8+P*2)*.03)})})}function Xg(i,e){let t=[],n=(l,a,c,u,h,d,f,x=0)=>t.push({g:Gn(l,a,c,.06,2),at:Ue(u,h,d,1,1,1,0,0,x),color:f});for(let l of[-1,1]){n(3.4,.16,.16,.3,.8,l*.85,"#f7efe0"),n(2.1,.16,.16,-2.2,1.35,l*.85,"#f7efe0",-.62);for(let a of[-1.2,1.7])n(.16,.85,.16,a,.42,l*.8,"#f7efe0")}for(let l=0;l<9;l++)n(.26,.07,1.8,-1.1+l*.37,.9,0,"#e8d3ae");for(let l=0;l<5;l++)n(.26,.07,1.8,-1.55-l*.32,1.02+l*.23,0,"#e8d3ae",-.62);let s=Kt(An(t),Xe({vertexColors:!0,roughness:.55},{kind:"toy"}),e,["#ffffff"]);s.castShadow=s.receiveShadow=!0;let r=An([{g:Gn(3.2,.12,1.5,.05),at:Ue(.35,.99,0),color:"#ffffff"},{g:Gn(1.8,.12,1.5,.05),at:Ue(-2.05,1.52,0,1,1,1,0,0,-.62),color:"#ffffff"}]),o=Kt(r,Xe({roughness:1},{kind:"felt",bump:1.2,after:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.93,.88),step(.5,fract(vST.x*.0+(vLP.x+vLP.z)*.0+vST.y*3.)));"}),e,["#ff6b57","#2fb8ff","#ffc21a","#ff8fb8"]);o.receiveShadow=!0,i.add(s,o)}var Is="#ffc21a",gp="#8447ff",ra="#ff5a5f",dp="#fff6e6",$g="#e6e3dc",ti={castle:{name:"Castle",teams:[Is,gp],env:"sky",low:-3,photo:-145.7,sky:[1.25,1.55,1.42],sun:[[11.8,10.9,9.2],48,38],floor:[.42,.55,.22],line:"#ffffff",exp:.3,haze:[.0014,.04,.0062],air:[.75,1,1.35],tint:[1,1,1],grade:[1.12,1.13]},toybox:{name:"Toy box",teams:["#ef4f3a","#2d7dd2"],env:"room",pane:1,low:-40,photo:-131,sun:[[9.4,7.6,5.6],44,139],floor:[.6,.42,.22],line:"#fff6e0",exp:.34,haze:[5e-4,.03,.0012],air:[1,.86,.68],tint:[1,.985,.96],grade:[1.13,1.17]},pool:{name:"Pool",teams:["#f5412c",Is],env:"sky",low:-3,photo:-145.7,sky:[1.2,1.6,1.5],sun:[[12.2,11.2,9.4],48,-41],floor:[1.4,1.15,.85],line:"#ffffff",exp:.29,bounce:.32,haze:[6e-4,.03,.0026],air:[.7,.98,1.3],tint:[1,1,1],grade:[1.12,1.13]}},Zg=(i,e,t)=>Math.abs(i)>40-.05&&Math.abs(t)<7.5&&e<7.2,sa=i=>{let e=new Ie(i);return`vec3(${e.r.toFixed(3)},${e.g.toFixed(3)},${e.b.toFixed(3)})`},Jg=i=>()=>(i=i*48271%2147483647)/2147483647,Dl="{ vec3 dc=diffuseColor.rgb, id=reflectedLight.indirectDiffuse; float pl=smoothstep(.70,.90,min(dc.r,min(dc.g,dc.b))/max(max(dc.r,max(dc.g,dc.b)),1e-3)); reflectedLight.indirectDiffuse=mix(id,dot(id,vec3(.3,.59,.11))*vec3(.97,1.,1.12)*1.1,pl*.8); } reflectedLight.indirectDiffuse+=pow(max(diffuseColor.rgb,vec3(0.)),vec3(1.08))*(.24+.30*vLN.y)+diffuseColor.rgb*(vec3(.30,.44,.66)*max(0.,vLN.y)*1.1+vec3(.18,.36,.20)*max(0.,-vLN.y)*.9+vec3(.15,.19,.27)*(1.-abs(vLN.y))); { vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz), rf=reflect(-geometryViewDir,normal); float s=smoothstep(.30,.80,dot(rf,up)); reflectedLight.indirectSpecular=reflectedLight.indirectSpecular*1.5+vec3(.40,.54,.76)*s*.95; }";function jg(i,e,t,n){let s=[],r=[],o=[],l=[],a=10+.9,c=30+a,u=(d,f,x,_,m,g)=>{let w=s.length/3;for(let T=0;T<=_;T++)for(let E=0;E<=m;E++){let R=d+(f-d)*T/_,b=-x+2*x*E/m;if(g){let y=Math.abs(R)-46+16,S=Math.abs(b)-30+16,C=Math.hypot(y,S);y>0&&S>0&&C>a&&(R=Math.sign(R)*(30+y*a/C),b=Math.sign(b)*(14+S*a/C))}let p=Math.abs(R)-46+16,v=Math.abs(b)-30+16,M=a-(Math.hypot(Math.max(p,0),Math.max(v,0))+Math.min(Math.max(p,v),0));if(s.push(R,t(R)*(g?Math.min(1,Math.max(0,M-1)/2.5):0),b),r.push(R/2.4,b/2.4),n){let y=n(R);o.push(y.r,y.g,y.b)}}for(let T=0;T<_;T++)for(let E=0;E<m;E++){let R=w+T*(m+1)+E,b=R+m+1;l.push(R,R+1,b,R+1,b+1,b)}};u(-c,c,14+a,i,e,!0);for(let d of[-1,1])u(d<0?-(46+6.5):c,d<0?-c:46+6.5,7.5,24,24);let h=new dt;return h.setAttribute("position",new Ve(s,3)),h.setAttribute("uv",new Ve(r,2)),n&&h.setAttribute("color",new Ve(o,3)),h.setIndex(l),h.computeVertexNormals(),h}var pp=i=>`{ vec2 a=abs(vLP.xz), q=a-vec2(${30 .toFixed(1)},${14 .toFixed(1)}); float i=${(6+.9).toFixed(2)}, l=0., s, w;
  #define LINE(D,ON) s=D; w=max(fwidth(s),.004); if(ON) l=max(l,clamp((min(s+w*.5,.4)-max(s-w*.5,-.4))/w,0.,1.));   /* how much of the pixel the line really covers, so far lines thin out instead of breaking up */
  bool on=a.x<${43 .toFixed(1)};
  LINE(length(max(q,0.))+min(max(q.x,q.y),0.)-${16 .toFixed(1)}+i,on) LINE(length(vLP.xz)-${Qd.toFixed(2)},on) LINE(vLP.x,on&&a.y<${30 .toFixed(1)}-i) LINE(a.x-${Sl.toFixed(1)},on&&a.y<${wl.toFixed(1)}+.4) LINE(a.y-${wl.toFixed(1)},on&&a.x>${Sl.toFixed(1)}-.4&&a.x<${46 .toFixed(1)}-i)
  l*=1.-.10*vn(vLP.xz*3.1)*vn(vLP.xz*11.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${i}),l); dR=mix(dR,dR*1.5,l); totalEmissiveRadiance+=l*(.05+uParty*1.6); }`;function Kg(i,e){let t=ti[i],n=new Lt,s=[],r=[],o=(b,p,v={})=>{let M=new mt(b,p);return Object.assign(M,v),n.add(M),M},[l,a]=t.teams,c=b=>b<0?l:a,u=Og(e.sky[t.env],t.low,(t.photo-t.sun[2])*Math.PI/180,t.floor,t.sky);n.add(u);let[,h,d]=t.sun.map(b=>b*Math.PI/180);({castle:()=>Vg(n,o,r),toybox:()=>Wg(n,o,r,[Math.cos(h)*Math.cos(d),Math.sin(h),Math.cos(h)*Math.sin(d)]),pool:()=>qg(n,o,r,6)})[i]();let f={kind:"gloss",tile:!0,seam:[.6,.6,.013,0],light:"{ vec2 q=(vWP.xz+vWP.y*vec2(.6,.8))*.55; float a=0.; vec2 w=q; for(int i=0;i<4;i++){ float t=uTime*(.55+.12*float(i)); w=q+vec2(cos(t-w.x)+sin(t+w.y),sin(t-w.y)+cos(t+w.x)); a+=1./length(vec2(q.x/(sin(w.x+t)*160.),q.y/(cos(w.y+t)*160.))+1e-4)*0.+.5+.5*sin(w.x*1.7+w.y*1.3); } a=pow(clamp(1.-abs(a*.5-1.)*1.7,0.,1.),5.); reflectedLight.directDiffuse*=1.+a*.55*smoothstep(-.5,2.5,vWP.y); reflectedLight.directSpecular/=1.+dot(reflectedLight.directSpecular,vec3(.33))/6.; }"},x={color:"#38a9c0",roughness:.13},_;if(i==="castle"){let b=t.teams.map((B,U)=>"#"+new Ie(B).lerp(new Ie(U?"#ffffff":"#ffb000"),U?.13:.3).getHexString()),p=B=>b[B<0?0:1],v=3.4,M=new Ie("#2ba45f"),y=new Ie("#62c977");o(jg(210,72,B=>-.085*(1-Math.min(1,Math.pow(Math.abs(Math.sin(Math.PI*B/v)),.55)*1.1)),null),Yr(Tn({roughness:.4},{flat:!0,seam:[v,9.6,0,.16],after:`diffuseColor.rgb=mod(floor(vLP.x/${v.toFixed(5)}),2.)>.5?vec3(${M.r.toFixed(4)},${M.g.toFixed(4)},${M.b.toFixed(4)}):vec3(${y.r.toFixed(4)},${y.g.toFixed(4)},${y.b.toFixed(4)});`+pp(".93,.93,.92")}),.4,!1,!0),{receiveShadow:!0});let S=[],C=B=>{let U=6*Math.PI/2;if(B<U){let I=B/6;return[-6*(1-Math.sin(I)),6*(1-Math.cos(I)),-Math.sin(I),Math.cos(I)]}return[0,6+B-U,-1,0]},A=7,L=(6*Math.PI/2+3.6)/A;for(let B=0;B<A;B++)for(let U=0;U<=8;U++){let I=U/8,k=C((B+I)*L),O=.55*(1-Math.sqrt(1-Math.pow(2*I-1,2)*.97));S.push({o:k[0]-k[2]*O,y:k[1]-k[3]*O,tag:B,n:[k[2],k[3]]})}let N=6+3.6;for(let B=0;B<=10;B++){let U=B/10*Math.PI;S.push({o:1.1-1.1*Math.cos(U),y:N+1.1*Math.sin(U),tag:7,n:[-1,0]})}S.push({o:2.2,y:-.5,tag:7,n:[-1,0]});let V=0;for(let B=1;B<=8;B++)V+=Math.hypot(S[B].o-S[B-1].o,S[B].y-S[B-1].y);_=Yr(Tn({vertexColors:!0,side:At},{seam:[4.4,V,0,.42],light:Dl,after:`{ float row=floor(vST.y/${V.toFixed(4)}); if(row>4.5&&row<5.5&&!(abs(vLP.x)>${(46-1.5).toFixed(1)}&&abs(vLP.z)<${(7.5+9).toFixed(1)})){ float qx=vST.x/4.4+.5, id=floor(qx); if(mod(id,3.)<.5){ vec2 p=(vec2(fract(qx),fract(vST.y/${V.toFixed(4)}))-.5)*vec2(4.4,${V.toFixed(4)}); float a=abs(mod(atan(p.x,p.y)+.6283,1.2566)-.6283), r=length(p), d=r*cos(a)*.62+r*sin(a)*.85-.50, w=fwidth(d)*.8+.004; vec3 ink=vLP.x<0.?${sa(l)}:${sa(a)}; diffuseColor.rgb=mix(diffuseColor.rgb,ink,smoothstep(w,-w,d)); } }
      if(row>2.5&&row<3.5){ float qx=vST.x/2.2, id=floor(qx); vec2 p=(vec2(fract(qx),fract(vST.y/${V.toFixed(4)}))-.5)*vec2(2.2,${V.toFixed(4)}); float d=length(p)-.42, w=fwidth(d)*.8+.004; vec3 ink=mod(id,3.)<.5?${sa(ra)}:mod(id,3.)<1.5?${sa("#2fb8ff")}:(vLP.x<0.?${sa(l)}:${sa(a)}); diffuseColor.rgb=mix(diffuseColor.rgb,ink,smoothstep(w,-w,d)); }
      if(row>3.5&&row<4.5){ float qx=vST.x/8.8, f=(fract(qx)-.5)*8.8; vec2 p=vec2(f,(fract(vST.y/${V.toFixed(4)})-.5)*${V.toFixed(4)}); float r=length(p), w=fwidth(r)+.003; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.85,.82),smoothstep(w,-w,r-.26)); diffuseColor.rgb*=1.-.45*smoothstep(w,-w,abs(r-.26)-.02)-.5*smoothstep(w,-w,abs(r-.12)-.02); } }`}),1,!0),o(dh(S,(B,U)=>B.tag%2?$g:p(U),Zg),_,{receiveShadow:!0,castShadow:!0})}else{let b=i==="toybox",p="float pud=vn(vLP.xz*.11+3.)*.65+vn(vLP.xz*.37)*.27+vn(vLP.xz*1.7)*.08, wet=smoothstep(.50,.56,pud); diffuseColor.rgb*=mix(1.,.82,wet); dR*=mix(.62,.42,wet); dG*=1.-wet; dH*=mix(.35,.12,wet); float shore=smoothstep(.485,.515,pud)*smoothstep(.555,.525,pud); diffuseColor.rgb*=1.-.16*shore; dH+=wet*.002*vec2(sin(vLP.x*5.+uTime*1.7+vn(vLP.xz)*6.),cos(vLP.z*5.3+uTime*1.4+vn(vLP.xz+9.)*6.));";o(jg(200,112,()=>0),Yr(b?Xe({color:"#2fa06c",roughness:.95},{kind:"felt",flat:!0,bump:1.25,scale:.42,after:"{ vec2 fp=vLP.xz; float fw=length(fwidth(fp)), fk=1./(1.+pow(fw/.03,2.)), fk2=1./(1.+pow(fw/.010,2.)); mat2 fr=mat2(.8,-.6,.6,.8); vec2 fq=fr*fp; float fb=vn(fq*17.)*.45+vn(fp*41.+7.)*.55, fc=vn(vec2(fq.x*150.,fq.y*46.))*.5+vn(vec2(fp.x*52.,fp.y*170.)+3.)*.5; diffuseColor.rgb*=(1.+(fb-.5)*.42*fk)*(1.+(fc-.5)*.95*fk2); dG+=vec3(vn(fq*60.)-.5,0.,vn(fp*66.+9.)-.5)*1.3*fk2; } diffuseColor.rgb*=mod(floor(vLP.x/2.4),2.)<.5?.88:1.05;"+pp(".93,.88,.78")}):Xe(x,{...f,flat:!0,after:p+pp(".93,.93,.93"),light:"reflectedLight.directSpecular/=1.+dot(reflectedLight.directSpecular,vec3(.33))/6.;"}),.2,!1,!0),{receiveShadow:!0}).userData.mirror=!b;let v=[...Ll(26),{o:0,y:6+.9},{o:0,y:6+.92},{o:0,y:6+3.2}];b||v.splice(27,3,{o:0,y:6+.1});let M=dh(v,(A,L)=>b?A.y>6+.91?c(L):"#f3dcb4":"#ffffff",Zg);o(M,Yr(b?Xe({vertexColors:!0,roughness:.42,side:At},{kind:"ply",seam:[7.2,30,0,0],brick:!1,light:"reflectedLight.indirectDiffuse+=diffuseColor.rgb*(vec3(.58,.50,.42)*smoothstep(-.7,.7,vLN.y)*.95+vec3(.10,.34,.16)*smoothstep(4.5,.0,vLP.y)+vec3(.50,.40,.28)*smoothstep(2.,9.5,vLP.y)*.8);"}):Xe({...x,side:At},{...f,after:"{ float ry=floor(vST.y/.6); if(ry>11.5&&ry<13.5){ vec2 e=(.5-abs(fract(vST/.6)-.5))*.6; float gm=smoothstep(.0,.03,min(e.x,e.y)); diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.7,.8,1.),diffuseColor.rgb*vec3(.42,.36,.74),gm); } }"}),.5),{receiveShadow:!0,castShadow:!0});let y=b?6+3.2:6+.1,S=b?.55:.6,C=[{o:.6,y:y-.7},{o:.05,y:y-.04},{o:.01,y:y-.01}];for(let A=0;A<=10;A++){let L=A/10*Math.PI;C.push({o:S-S*Math.cos(L),y:y+S*Math.sin(L)})}b&&C.push({o:S*2,y:-.5}),o(dh(C,A=>b?"#fbeccf":"#e2d5bf",(A,L,N)=>Math.abs(N)<7.5+.2&&Math.abs(A)>45&&L<7.2),Xe({vertexColors:!0,roughness:b?.4:.8},b?{kind:"ply"}:{kind:"cast",brick:!1,seam:[2.4,9,0,0],after:"diffuseColor.rgb*=.93+.12*h21(vec2(floor(vST.x/2.4),3.));"}),{receiveShadow:!0,castShadow:b})}let m=Il();ia.length=$r.length=0;let g=(b,p)=>Fg(b,p,1,.05,1);for(let b of[-1,1]){{let y=7.5+1.3*.9,S=7.2+1.3*.9,C=2.2,A=[[40-1.25,.33,7.5+.9],[40-.7,.33,7.5+.9]];for(let W of Ll(24))W.y>.05&&W.y<5&&A.push([46+W.o-.12,W.y+.35,7.5+.9+.27*Math.pow(W.y/5,2)]);for(let W=0;W<=10;W++){let X=W/10*Math.PI/2;A.push([46,S-C+C*Math.sin(X),y-C+C*Math.cos(X)])}A.push([46,S,3.2]);let L=new pi([...A,[46,S,0],...A.slice().reverse().map(W=>[W[0],W[1],-W[2]])].map(W=>new q(b*W[0],W[1],W[2])),!1,"centripetal");L.arcLengthDivisions=1200;let N=L.getLength(),V=380,B=28,U=new Ri(L,V,1,B),I=U.attributes.position,k=U.attributes.normal;for(let W=0;W<=V;W++){let X=L.getPointAt(W/V),$=Math.min(W,V-W)/V*N,Y=(1+.3*_n.smoothstep($,1,9))*Math.sqrt(1-Math.pow(1-Math.min(1,$/1.05),2))+.001;for(let K=0;K<=B;K++){let pe=W*(B+1)+K;I.setXYZ(pe,X.x+k.getX(pe)*Y,X.y+k.getY(pe)*Y,X.z+k.getZ(pe)*Y)}}U.computeVertexNormals();for(let W=0;W<=V;W++){let X=W*(B+1),$=X+B;vr.set(k.getX(X)+k.getX($),k.getY(X)+k.getY($),k.getZ(X)+k.getZ($)).normalize(),k.setXYZ(X,vr.x,vr.y,vr.z),k.setXYZ($,vr.x,vr.y,vr.z)}let O=Math.round(N/2.6),P=Yr(Tn({color:c(b)},{seam:[N/O,8.17,0,.24],brick:!1,clear:!0}),.25);Rs(U,N,8.17);let H=U.index.array,z=[[],[],[]];for(let W=0;W<H.length;W+=6){let X=I.getZ(H[W]);z[X<-(7.5-.6)?0:X>7.5-.6?2:1].push(...H.subarray(W,W+6))}for(let W of z){let X=new dt;for(let Y in U.attributes)X.setAttribute(Y,U.attributes[Y]);X.setIndex(W);let $=X.boundingBox=new Pn;for(let Y of W)$.expandByPoint(vr.fromBufferAttribute(I,Y));X.boundingSphere=$.getBoundingSphere(new Bn),o(X,P,{castShadow:!0,receiveShadow:!0}).userData.goal=!0}for(let W of[-1,1])o(new Ht(.95,.95,5.6,24,1,!0).translate(b*46,2.2,W*y),Tn({color:c(b)},{clear:!0}),{castShadow:!0,receiveShadow:!0}).userData.goal=!0}{let y=7.5-.2,S=7.2-.2,C=.83,A=[[-y,0],[-y,S/2]];for(let N=0;N<=10;N++){let V=N/10*Math.PI/2;A.push([-y+C-C*Math.cos(V),S-C+C*Math.sin(V)])}let L=[...A,[-y/2,S],[0,S],[y/2,S],...A.slice().reverse().map(N=>[-N[0],N[1]])];o(new Ri(new pi(L.map(N=>new q(b*(46-.5),N[1],N[0])),!1,"centripetal"),220,.15,12),Xe({color:"#fff6e6",emissive:"#fff1d6",emissiveIntensity:1.5,roughness:.3},{kind:"gloss",clear:!0})).userData.goal=!0}o(new vn(7.5*2,7.2,36,18),g(18,9),{}).position.set(b*(46+6.5),7.2/2,0),n.children.at(-1).rotation.y=Math.PI/2;let p=.5,v=6.5-p,M=o(new vn(v,7.5*2,14,30),g(7,18));M.rotation.x=-Math.PI/2,M.position.set(b*(46+p+v/2),7.2,0);for(let y of[-1,1]){o(new vn(v,7.2,14,16),g(7,9)).position.set(b*(46+p+v/2),7.2/2,y*7.5);let S=new jn;S.moveTo(40,0);for(let A of Ll(14))S.lineTo(46+A.o,A.y);S.lineTo(46,0);let C=o(new fr(S,{depth:.5,bevelSize:.1,bevelThickness:.1,bevelOffset:-.1,bevelSegments:4}).translate(0,0,.1).applyMatrix4(Ue(0,0,y*7.5,b,1,y)),Tn({color:c(b),side:At,roughness:.46},{seam:[3.4,14,0,.3],brick:!1,light:Dl+"reflectedLight.indirectDiffuse*=1.9;",clear:!0}),{castShadow:!0,receiveShadow:!0});C.userData.goal=!0;{let A=[new q(b*(40-.5),.02,y*(7.5+.06)),...Ll(14).map(N=>new q(b*(46+N.o-.02),N.y+.03,y*(7.5+.06)))];o(Rs(new Ri(new pi(A),48,.15,12),10,.94),Tn({color:c(b)},{seam:[2.5,.94,0,.08],brick:!1,clear:!0}),{castShadow:!0,receiveShadow:!0}).userData.goal=!0,o(new rn(.15,20,14),Tn({color:c(b)},{clear:!0}),{receiveShadow:!0}).position.copy(A[0])}}}if(i==="pool")for(let b of[-1,1]){let p=7.5+.35,v=6.5+.35,M=6+.1,y=(C,A,L,N,V,B)=>o(Rs(new vn(C,A),C,A).applyMatrix4(Ue(L,N,V,1,1,1,0,B,0)),Xe({...x},{...f,light:""}),{receiveShadow:!0});y(p*2,M+.6,b*(46+v),M/2-.3,0,-b*Math.PI/2);for(let C of[-1,1])y(v,M+.6,b*(46+v/2),M/2-.3,C*p,C>0?Math.PI:0);let S=(C,A,L,N)=>o(new Bi(C,.75,A,4,.3),Xe({color:"#e2d5bf",roughness:.8},{kind:"cast"}),{receiveShadow:!0,castShadow:!0}).position.set(L,M+.12,N);S(1.2,p*2+2.4,b*(46+v+.55),0);for(let C of[-1,1])S(v+.4,1.2,b*(46+v/2+.1),C*(p+.55))}let w=Rs(new rn(1,40,28),10.7,5.35),T={seam:[10.7/8,5.36,0,.2],brick:!1},E=Jg(7),R=[];if(i==="castle"){let b=[],p=[],v=-9;for(let y of m){if(y.run-v<5.4)continue;let S=y.x+y.dx*(16+1.1),C=y.z+y.dz*(16+1.1);v=y.run,!(Math.abs(S)>42&&Math.abs(C)<7.5+4||Math.abs(C)>30&&[-19,0,19].some(A=>Math.abs(S-A)<3.3))&&(b.push(Ue(S,6+5.7,C,1.75,1.7,1.75)),p.push(b.length%2?$g:c(S)))}let M=Kt(w,Yr(Tn({},{...T,light:Dl})),b,p);M.castShadow=M.receiveShadow=!0,n.add(M);for(let y of[-1,1])for(let S of[-1,1]){let C=y*(30+(16+5.8)*.7071),A=S*(14+(16+5.8)*.7071),L=[];for(let B=0;B<7;B++)L.push({g:w,at:Ue(0,1+B*2.3,0,3.5,1.5,3.5),color:B%2?dp:c(y)});let N=[];for(let B=0;B<=12;B++){let U=B/12;N.push(new ye(Math.max(.01,4.3*Math.pow(1-U,.8)*(B?1:.88)),15.8+U*7.6-(B?0:.4)))}L.push({g:Rs(new Jn(N,56),21.4,9),at:Ue(0,0,0),color:ra},{g:w,at:Ue(0,23.7,0,.8),color:dp});let V=o(An(L),Tn({vertexColors:!0},{...T,light:Dl}),{castShadow:!0,receiveShadow:!0});V.position.set(C,0,A),R.push([V,E()*6])}for(let[y,S]of[[-19,Is],[0,dp],[19,gp]]){let C=Array.from({length:21},(A,L)=>{let N=L/20*Math.PI;return new q(y,5+19*Math.sin(N),-(30+3.6)*Math.cos(N))});o(Rs(new Ri(new pi(C),120,1.2,28),84,7.54),Tn({color:S},{seam:[3.5,7.54,0,.26],brick:!1,light:Dl}),{castShadow:!0,receiveShadow:!0})}{let y=gr(2048,192,(S,C,A)=>{["#ff5a5f","#fff6e6","#2fb8ff","#ffc21a"].forEach((L,N)=>{let V=N*C/4;if(S.fillStyle=L,S.fillRect(V,0,C/4,A),S.textAlign="center",S.textBaseline="middle",S.fillStyle=N===1?"#8447ff":N===3?"#241a45":"#fff6e6",S.font="118px Titan, sans-serif",N%2===0)S.fillText("BOING",V+C/8,A/2+8);else for(let B=0;B<3;B++){S.beginPath();for(let U=0;U<10;U++){let I=U%2?27:56,k=-Math.PI/2+U*Math.PI/5;S.lineTo(V+C/8+(B-1)*140+Math.cos(k)*I,A/2+4+Math.sin(k)*I)}S.closePath(),S.fill()}})});for(let S of[-1,1]){let C=new mt(new Bi(46,3.6,1.1,4,.5),Tn({color:"#ffffff",roughness:.4},{decal:y,after:"if(abs(vLN.z)>.5){ vec2 u=vec2(vLP.x*sign(vLN.z)/38.4+.5,(vLP.y+1.8)/3.6); diffuseColor.rgb=texture(tDec,u).rgb; }"}));C.position.set(S*(46+6.5+2.6),1.35,0),C.rotation.y=S*Math.PI/2,C.castShadow=C.receiveShadow=!0,n.add(C)}}QS(n,e.seats,["#ff7a70","#fff1dd"],[Is,gp,"#ffffff",ra,"#2fb8ff","#35c46a"],r)}if(i==="toybox"){let b=gr(1024,1024,(L,N)=>{L.fillStyle="#000",L.fillRect(0,0,N,N);let V=N/4;L.textAlign="center",L.textBaseline="middle",[..."BOING3A7KRSM25XE"].forEach((B,U)=>{let I=(U%4+.5)*V,k=((U>>2)+.5)*V;L.strokeStyle="#f00",L.lineWidth=V*.05,L.beginPath(),L.roundRect(I-V*.38,k-V*.38,V*.76,V*.76,V*.09),L.stroke(),L.fillStyle="#f00",L.font=`${V*.56}px "Titan One", sans-serif`,L.fillText(B,I,k+V*.03)})});b.colorSpace=yn,b.generateMipmaps=!0;let p=`{ vec3 fa=abs(vLN); float pick=floor(fract(vSeed*7.+(fa.x>.7?(vLN.x>0.?.13:.41):fa.z>.7?(vLN.z>0.?.67:.29):.83))*16.); vec2 u=clamp(vST,.02,.98), at=(u+vec2(mod(pick,4.),3.-floor(pick/4.)))/4.; vec2 px=vec2(1./512.,0.); float k=texture(tDec,at).r, kx=texture(tDec,at+px.xy).r-texture(tDec,at-px.xy).r, ky=texture(tDec,at+px.yx).r-texture(tDec,at-px.yx).r;
      vec3 pale=vec3(.94,.86,.70); float light=dot(vColor.rgb,vec3(.3,.6,.1)); vec3 mark=light>.55?vec3(.80,.10,.07):pale; diffuseColor.rgb=mix(diffuseColor.rgb,mark,k*.92); dH-=vec2(kx,ky)*.9*4.4; float ed=min(min(vST.x,1.-vST.x),min(vST.y,1.-vST.y)), worn=smoothstep(.045,.02,ed+.05*vn(vLP.xy*5.3+vLP.z*4.1))*smoothstep(.42,.55,vn(vLP.xy*1.7+vLP.z*1.3)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.58,.36),worn*.75); dR*=1.+worn*.8; }`,v=KS(new Bi(1,1,1,4,.06)),M=[],y=["#ef4f3a","#2d7dd2","#f6c431","#3bb273","#f08cae","#fbeccf"],S=[],C=[];for(let[L,N,V]of[[7.5,5.6,2],[16,7.6,3],[27,13,4]]){let B=-9;for(let U of m){let I=(16+L)/16;if(U.run-B<N/(Math.abs(U.dx*U.dz)>.01?I:1))continue;let k=4.4+E()*1.4+L*.05,O=Math.abs(U.x)>29&&Math.abs(U.z)<7.5+k?Math.max(L,6.5+.9+k*.72):L,P=U.x+U.dx*(16+O),H=U.z+U.dz*(16+O);if(C.some(W=>Math.hypot(W[0]-P,W[1]-H)<(W[2]+k)*.66))continue;C.push([P,H,k]),B=U.run;let z=1+Math.floor(E()*V)+(O>20?1:0);for(let W=0;W<z;W++)M.push(Ue(U.x+U.dx*(16+O),-.6+k*(W+.5),U.z+U.dz*(16+O),k,k,k,0,E()*1.5,0)),S.push(y[Math.floor(E()*6)])}}let A=Kt(v,Xe({roughness:.36},{kind:"toy",decal:b,after:p,normal:"normal=bend(normal,-vViewPosition,vST*5.,dH);"}),M,S);A.castShadow=A.receiveShadow=!0,n.add(A),yh(A,M,r,1.6)}if(i==="pool"){let b=new dt,p={p:[],c:[],i:[]},v=8,M=6,y=10,S=v*M;{let O=(P,H,z)=>{for(let W=0;W<=S;W++){let X=W/S*Math.PI*2,$=W%M/M,Y=Math.sin($*Math.PI);p.p.push(Math.cos(X)*P*(1-.045*Y*z),H-.2*Y*z,Math.sin(X)*P*(1-.045*Y*z)),p.c.push(Math.cos(X)*P,Math.sin(X)*P)}};for(let P=0;P<=y;P++){let H=P/y;O(Math.max(.05,4.3*H),1.75*(1-Math.pow(H,1.7))-.55,H*H)}O(4.32,-.98,1.6);for(let P=0;P<=y;P++)for(let H=0;H<S;H++){let z=P*(S+1)+H,W=z+S+1;p.i.push(z,z+1,W,z+1,W+1,W)}b.setAttribute("position",new Ve(p.p,3)),b.setAttribute("uv",new Ve(p.c,2)),b.setIndex(p.i),b.computeVertexNormals()}let C=["#ff6b57",Is,"#ff8fb8","#ffffff","#2fb8ff"],A=[],L=[],N=[],V=[],B=[],U=0;for(let O of[8,17]){let P=-9;for(let H of m){if(H.run-P<(O>10?5.5:7))continue;P=H.run;let z=H.x+H.dx*(16+O+E()*3),W=H.z+H.dz*(16+O+E()*3);if(B.some($=>Math.hypot($[0]-z,$[1]-W)<8.7))continue;if(U++%3!==2&&B.push([z,W]),U%3===0){N.push(Ue(z,6+2.2,W,1,1,1,.9+E()*.5,E()*6,0));continue}let X=6+E()*2.5;A.push(Ue(z,6+(X+1.75)/2,W,1,X+1.75,1)),E()<.8&&V.push(Ue(z+2.2,6+.1,W+1.4,1.25,1.25,1.25,0,Math.atan2(H.dz,-H.dx)+E()*.5-.25,0)),L.push(Ue(z,6+X+.6,W,1,1,1,0,E()*3,.08))}}let I=Kt(b,Xe({roughness:.85,side:At},{kind:"felt",scale:.9,thin:.75,bump:.25,after:"{ float s=sin(atan(vST.y,vST.x)*4.), w=fwidth(s)*.7+.001; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.91,.86),smoothstep(w,-w,s)); }"}),L,C);I.castShadow=!0,n.add(I),yh(I,L,r,1.2),n.add(Kt(new Ht(.14,.14,1,12),Xe({roughness:.35}),A,["#ffffff"])),Xg(n,V);{let O=[],P=[],H=[],z=[],W=($,Y,K,pe,oe)=>{let ee=Ue($,K,Y,.62*oe,.98*oe,.62*oe,0,pe,0);O.push(ee),E()<.45&&(H.push(ee),z.push(P.length)),P.push(C[Math.floor(E()*5)])},X=-9;for(let $ of m){if($.run-X<3.2+E()*5||(X=$.run,Math.abs($.x)>29&&Math.abs($.z)<7.5+3))continue;let Y=1+Math.floor(E()*3);for(let K=0;K<Y;K++){let pe=16+3.1+E()*1.5,oe=(K-(Y-1)/2)*1.5;W($.x+$.dx*pe-$.dz*oe,$.z+$.dz*pe+$.dx*oe,6+.78,Math.atan2(-$.dx,-$.dz)+(E()-.5)*.7,.85+E()*.35)}}Qg(n,O,P,H,z)}{let O=[{g:new rn(.24,14,10),at:Ue(0,1.36,0),color:"#fff6e6"},{g:new Ht(.26,.26,.4,14),at:Ue(0,.3,0),color:"#fff6e6"}];for(let H=0;H<8;H++){let z=H/8*Math.PI*2,W=[];for(let X=0;X<=8;X++){let $=X/8;W.push(new q(Math.cos(z)*4.3*$,1.75*(1-Math.pow($,1.7))-.72,Math.sin(z)*4.3*$))}O.push({g:new Ri(new pi(W),10,.045,5),at:Ue(0,0,0),color:"#e8dcc6"},{g:new Ht(.035,.035,2.1,5).rotateZ(Math.PI/2).translate(1.15,0,0).rotateZ(.32),at:Ue(0,-.3,0,1,1,1,0,-z,0),color:"#e8dcc6"})}let P=Kt(An(O),Xe({vertexColors:!0,roughness:.4}),L,["#ffffff"]);n.add(P),yh(P,L,r,1.2)}let k=Kt(Rs(new Ai(2,.8,24,56),12.6,5),Tn({},{seam:[12.6/6,5.02,0,.24],brick:!1}),N,C);k.castShadow=k.receiveShadow=!0,n.add(k),yh(k,N,r,2)}return r.push(b=>{let p=En.uParty.value;for(let[v,M]of R){let y=Math.sin(b*9+M)*p,S=Math.sin(b*1.1+M)*.012;v.scale.set(1-y*.07,1+y*.12+S,1-y*.07)}}),n.traverse(b=>{b.isMesh&&ia.includes(b.material)&&$r.push(b)}),$r.forEach((b,p)=>{let v=b.clone(),M=v.material=b.material.clone();for(let y in b.material.uniforms)y!=="part"&&(M.uniforms[y]=b.material.uniforms[y]);M.uniforms.part={value:1},v.visible=!1,n.add(v),$r[p]=v}),n.traverse(b=>{b.isMesh&&b.material.transparent&&b.layers.set(1)}),{group:n,theme:t,sky:u,tick:b=>r.forEach(p=>p(b)),dispose(){n.traverse(b=>{if(b.isMesh){b.geometry.userData.keep||b.geometry.dispose(),b.isInstancedMesh&&b.dispose();for(let p of[].concat(b.material)){for(let v in p)p[v]?.isTexture&&v!=="envMap"&&p[v].dispose();p.userData.look?.decal?.dispose(),p.dispose()}}})}}}var KS=i=>{let e=i.attributes.position,t=i.attributes.uv,n=e.count/6;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),l=e.getZ(s),a=Math.floor(s/n),[c,u]=[[-l,o],[l,o],[r,-l],[r,l],[r,o],[-r,o]][a];t.setXY(s,c+.5,u+.5)}return i},vr=new q,mp=new qe;function yh(i,e,t,n){let s=!1;t.push(r=>{let o=En.uParty.value;if(!(o<=0&&!s)){s=o>0;for(let l=0;l<e.length;l++)mp.copy(e[l]),mp.elements[13]+=Math.abs(Math.sin(r*7+l*1.7))*n*o,i.setMatrixAt(l,mp);i.instanceMatrix.needsUpdate=!0}})}function Qg(i,e,t,n,s){let r="float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3; float pt=uTime-uDt, hq=abs(sin(uTime*8.+ph+instanceMatrix[3].x*.1))*uParty*1.7+max(0.,sin(uTime*2.2+ph))*.12; pre=hq-(abs(sin(pt*8.+ph+instanceMatrix[3].x*.1))*uParty*1.7+max(0.,sin(pt*2.2+ph))*.12); transformed.y+=hq;",o=[[.8,-1],[.95,-.5],[.78,.16],[.4,.56]].map(d=>new ye(...d)),l=e.length<200,a=l?new ur(o).getPoints(12):o,c=()=>Xe({roughness:.4},{kind:"toy",extra:r}),u=An([-1,1].map(d=>({g:new Xa(.15,1.15,3,l?12:5).scale(1,.72,1),at:Ue(d*.95,.75,.1,1,1,1,0,0,-d*.55),color:"#ffffff"})));Zr(i,u,c(),n,s.map(d=>t[d]));let h="{ vec2 q=vec2((vST.x-.25)*6.2832,(vST.y-.5)*3.1416); float w=length(fwidth(q))*.6+.01, k=1./(1.+w*w*30.); vec2 e=vec2(abs(q.x)-.36,q.y-.10)/vec2(.10,.15); float eye=smoothstep(1.+w*5.,1.-w*5.,length(e)), m=length(q-vec2(0.,-.02)), smile=smoothstep(.05+w,.05-w,abs(m-.36))*smoothstep(-.12,-.2,q.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.02,.02),max(eye,smile*.85)*k); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.25,.2),.35*k*smoothstep(.16,.05,length(vec2(abs(q.x)-.62,q.y+.16)))); }";if(Zr(i,new Jn(a,l?32:14),c(),e,t,{castShadow:e.length<200,receiveShadow:!0}),Zr(i,new rn(.72,l?32:10,l?22:6).scale(1,.7,1).translate(0,.98,0),Xe({roughness:.4},{kind:"toy",extra:r,after:h}),e,["#f3cba6","#c98d5e","#8a5534","#e5b088","#5c3722","#d9a074","#f7d9bd"]),Zr(i,new rn(.78,l?30:7,l?10:2,0,6.2832,0,1.35).scale(1,.72,1).translate(0,1.04,0),c(),e,["#1b1411","#2a1a12","#5a3218","#0f0e10","#c98a2c","#ff5a5f","#3a2418","#2fb8ff","#17120f"]),l){let d=new Jn(new ur([[.01,.52],[.42,.5],[.62,.3],[.7,.06],[1.02,-.02],[1.3,-.1],[1.28,-.15],[.9,-.08],[.6,-.02]].map(x=>new ye(...x))).getPoints(26),32).scale(1,.72,1).translate(0,1.18,0),f=e.filter((x,_)=>_%4===1);i.add(Kt(d,Xe({roughness:.8,side:At},{kind:"felt",scale:.9,bump:.4,extra:r}),f,["#f3dfb0","#ffffff","#ff8fb8","#f3dfb0","#ffc21a"]))}}function QS(i,e,[t,n],s,r){let o=Jg(3),l=[],a=[],c=[],u=[],h=[],d=10,f=[];for(let _ of[-33,-11,11,33])for(let m of[-1,1])f.push([_,m*(30+d),0,m]);for(let _ of[-11,11])for(let m of[-1,1])f.push([m*(46+d),_,m,0]);for(let _ of[-1,1])for(let m of[-1,1]){let g=Math.hypot(1,1);f.push([_*(30+(16+d)*.72),m*(14+(16+d)*.72),_/g,m/g])}for(let _ of[0,1])for(let[m,g,w,T]of f){let E=6+_*10.5,R=m+w*E,b=g+T*E,p=1.5+_*6.2,v=Math.atan2(w,T);l.push(Ue(R,p,b,1,1,1,0,v,0));for(let M=0;M<7;M++)for(let y=0;y<17;y++)if(o()<.78){let S=-4.2+M*1.35,C=(y-8)*1.12;{let A=Ue(R+w*S+T*C,p+2.15+M*.78+o()*.2,b+T*S-w*C,.42,.66,.42,0,Math.atan2(-w,-T)+(o()-.5)*.5,0);a.push(A),o()<.42&&(u.push(A),h.push(c.length))}c.push(s[Math.floor(o()*s.length)])}}Gg(i,l.slice(f.length));let x=e.materials.map(_=>Xe({color:_?t:n,roughness:.42}));e.parts.forEach((_,m)=>{let g=new fi(_,x[m],l.length);l.forEach((w,T)=>g.setMatrixAt(T,w)),g.frustumCulled=!1,g.receiveShadow=!0,i.add(g)}),Qg(i,a,c,u,h)}var ew=`{ vec3 q=vLP-vec3(0.,1.02,0.); vec3 m=abs(normalize(vLN)); float e=9., on=1.; vec2 g=vec2(0.);
  if(abs(q.z)>.6&&m.z>.3){ vec2 c=q.xy-vec2(-.05,.07), b=vec2(.60,.47); c.x+=.12*c.y; vec2 k=abs(c)-b+.09; float d=length(max(k,0.))+min(max(k.x,k.y),0.)-.09; vec2 dg=(k.x>0.&&k.y>0.?normalize(k):k.x>k.y?vec2(1.,0.):vec2(0.,1.))*sign(c); vec3 gn=normalize(vLN), gd=vec3(dg,0.); e=abs(d)/max(.3,length(gd-gn*dot(gd,gn))); on=smoothstep(.34,.52,m.z); }
  else if(m.y>.3&&q.x>.9){ vec2 c=vec2(q.x-1.50,q.z), b=vec2(.42,.60); vec2 k=abs(c)-b+.1; float d=length(max(k,0.))+min(max(k.x,k.y),0.)-.1; e=abs(d); }
  else if(q.x<-1.36&&q.y>-.4){ float run=q.x<-1.98||m.x>.6?1.:0.; vec2 k; if(run>.5) k=vec2(abs(q.z)-.74,-(q.y+.155))+.08; else { vec2 c=vec2(q.x+1.4,q.z); k=vec2(abs(q.z)-.74,c.x)+.08; } float d=length(max(k,0.))+min(max(k.x,k.y),0.)-.08; e=abs(d); }
  vec3 fp=fwidth(q); float fw=min(length(fp)*.6,fwidth(e)+.001), w=.0085, l=(1.-smoothstep(w,w+max(fw,.003),e))*min(1.,w/max(fw*.6,1e-4))*on, lip=smoothstep(w*3.4,w*1.6,e)*(1.-l)*on/(1.+pow(fw/.008,2.)); diffuseColor.rgb*=1.-.82*l; diffuseColor.rgb*=1.+.18*lip; dC=1.-.65*l; }`,oa="reflectedLight.indirectSpecular=mix(vec3(dot(reflectedLight.indirectSpecular,vec3(.3,.6,.1))),reflectedLight.indirectSpecular,.3);",tw="{ float r=length(vLP.xy), a=atan(vLP.y,vLP.x); if(r<.335){ float w=fwidth(r)*.8+.002, ring=step(.175,r)*step(r,.315), b=floor((r-.175)/.047), u=fract(a*3.8197+b*.5)-.5, v=fract((r-.175)/.047)-.5, d=length(vec2(u*r*.2618,v*.047))-.0105; diffuseColor.rgb*=.62-.50*ring*smoothstep(w,-w,d)-.25*smoothstep(w,-w,abs(r-.165)-.008); dR*=1.+.35*sin(r*900.)*clamp(1.-fwidth(r)*300.,0.,1.); } else { diffuseColor.rgb*=.16; } }",nw=`{ float r=length(vLP.xy), s=sign(vLP.z), cov=clamp(5.*2.*mix(.074,.060,smoothstep(.08,.24,r))/(6.2832*r),0.,1.); cov=max(mix(cov,1.,smoothstep(.405,.425,r)),smoothstep(.15,.11,r));
  mat3 mr=mat3(modelViewMatrix); vec3 ro=-transpose(mr)*modelViewMatrix[3].xyz, rd=normalize(vLP-ro); float t=clamp((.045*s-vLP.z)/(abs(rd.z)<.05?.05*sign(rd.z):rd.z),0.,.6); vec3 q=vLP+rd*t; float q2=length(q.xy), w=fwidth(q2)+.003;   // what shows through: the disc, its clamp and the dark barrel, seen in depth
  float disc=smoothstep(.332+w,.332-w,q2)*smoothstep(.10-w,.10+w,q2), an0=atan(q.y,q.x), sheen=pow(abs(cos(an0-.6)),6.); vec3 back=mix(vec3(.018,.019,.022),vec3(.20,.205,.22)*(.75+.9*sheen),disc); vec2 c=vec2(q.x*s+.0,q.y); float an=atan(q.y,q.x), clampy=smoothstep(.36+w,.33-w,q2)*smoothstep(.19-w,.23+w,q2)*smoothstep(.52,.26,abs(an-2.55)); back=mix(back,vec3(.46,.03,.03),clampy);
  float streak=.5+.5*cos(atan(vLP.y,vLP.x)*5.); cov*=mix(1.,.16+1.5*pow(streak,2.4),smoothstep(.14,.22,r)*smoothstep(.42,.38,r)); cov=min(cov,1.); diffuseColor.rgb=mix(back,diffuseColor.rgb*(.80+.2*streak),cov); mt=mix(.2,.85,cov); dC*=mix(.55,1.,cov); }`,iw="{ float az=abs(vLP.z); vec2 q=vec2(az-(az>.6625?.725:.60),vLP.y-1.048); float r=length(q)/.054, a=atan(q.y,q.x), w=fwidth(r)+.02, core=smoothstep(.46+w,.46-w,r), ring=smoothstep(.70-w,.70+w,r)*smoothstep(.96+w,.96-w,r); totalEmissiveRadiance*=.045+1.15*core+.42*ring; diffuseColor.rgb*=mix(.35+.25*cos(a*18.),1.,max(core,ring)); }",sw="{ float z=abs(vLP.z), w=fwidth(vLP.z)*.7+.004, s=smoothstep(.10-w,.10+w,z)*(1.-smoothstep(.34-w,.34+w,z))*smoothstep(.12,.34,max(normalize(vLN).y,abs(normalize(vLN).x)*.7)); s*=smoothstep(.70-w,.70+w,vLP.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.91,.86),s); }",ex="{ float far=smoothstep(12.,34.,length(vViewPosition)), nv=1.-saturate(dot(geometryNormal,geometryViewDir)); reflectedLight.indirectDiffuse+=(diffuseColor.rgb*.85+.10)*pow(nv,3.)*1.5+(diffuseColor.rgb*1.6+vec3(.55,.58,.62))*pow(nv,mix(3.,2.2,far))*far*2.4+diffuseColor.rgb*far*.42; }",rw=`{ mat3 mr=mat3(modelViewMatrix); vec3 ro=-transpose(mr)*modelViewMatrix[3].xyz, rd=normalize(vLP-ro), p=vLP+rd*.02; float t=.02, m=0.; vec2 h=vec2(1.); for(int i=0;i<22;i++){ p=vLP+rd*t; h=cabin(p); if(h.x<.006||t>2.8) break; t+=h.x; }
  vec3 c=vec3(.010,.013,.018); if(h.x<.02){ const vec2 e=vec2(.012,-.012); vec3 n=normalize(e.xyy*cabin(p+e.xyy).x+e.yyx*cabin(p+e.yyx).x+e.yxy*cabin(p+e.yxy).x+e.xxx*cabin(p+e.xxx).x); vec3 k=vec3(.055,.058,.07); float z=abs(abs(p.z)-.40); if(h.y<1.5) k=mix(k,vec3(.62,.56,.46),smoothstep(.075,.06,z)); else if(h.y>2.5) k=vec3(.03); k*=.30+.70*max(0.,n.y*.6+n.x*.25+.25); c=k*smoothstep(1.02,1.42,p.y); } diffuseColor.rgb=c; }`,ow=`float bx(vec3 p, vec3 b, float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
  vec2 cabin(vec3 p){ vec3 q=vec3(p.x,p.y,abs(p.z)-.40); vec3 a=q-vec3(-.40,1.36,0.); a.x+=a.y*.24; float s=min(bx(a,vec3(.085,.29,.23),.075),bx(q-vec3(-.51,1.72,0.),vec3(.05,.075,.13),.045)); s=min(s,bx(q-vec3(-.16,1.10,0.),vec3(.26,.09,.23),.07)); vec2 h=vec2(s,1.);
    float d=bx(p-vec3(.70,1.20,0.),vec3(.24,.14,.78),.08); if(d<h.x) h=vec2(d,2.); vec3 w=p-vec3(.36,1.36,-.40); w.xy=mat2(.88,-.47,.47,.88)*w.xy; float r=length(vec2(length(w.yz)-.155,w.x))-.020; r=min(r,max(length(w.xy)-.022,abs(w.z)-.15)); if(r<h.x) h=vec2(r,3.); return h; }`,nx=(i,e,t)=>{let n=gr(i,e,t);return n.colorSpace=yn,n},aw=nx(2048,128,(i,e,t)=>{i.fillStyle="#000",i.fillRect(0,0,e,t),i.fillStyle="#f00",i.textBaseline="middle",i.textAlign="center",i.font='92px "Titan One", sans-serif';for(let n=0;n<2;n++)i.fillText("BOING",e*(.25+n*.5),t/2+6),i.font='52px "Titan One", sans-serif',i.fillText("SOFT 88",e*(.5+n*.5)%e||1,t/2+4),i.font='92px "Titan One", sans-serif'}),lw=nx(512,160,(i,e,t)=>{i.fillStyle="#000",i.fillRect(0,0,e,t),i.strokeStyle=i.fillStyle="#f00",i.lineWidth=9,i.beginPath(),i.roundRect(12,12,e-24,t-24,22),i.stroke(),i.font='104px "Titan One", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("BOING",e/2,t/2+8)}),tx={plate:[{color:"#f4efe2",roughness:.35},{decal:lw,after:"{ float k=texture(tDec,vec2((vLP.z+.22)/.44,(vLP.y-.676)/.163)).r; if(normalize(vLN).x<-.5) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.05,.16),k); }"}],paint:[{roughness:.38,clearcoat:1,clearcoatRoughness:.1},{after:sw+ew,light:ex+"if(vLP.x<-1.6&&vLP.y>1.7&&vLN.y>.5) clearcoatSpecularIndirect=mix(vec3(dot(clearcoatSpecularIndirect,vec3(.33))),vec3(.55,.75,1.1),.5)*.5;",plain:!0,bump:0}],trim:[{color:"#17181c",roughness:.55},{kind:"rubber",bump:.5}],inner:[{color:"#08090b",roughness:.7}],glass:[{color:"#0a1016",roughness:.04,clearcoat:1,clearcoatRoughness:.02},{plain:!0,light:ex,after:rw,head:ow}],lamp:[{color:"#e8eaf0",emissive:"#fff0c4",emissiveIntensity:13,roughness:.2},{after:iw}],slate:[{color:"#5a5f68",roughness:.32,metalness:.75},{light:oa}],tail:[{color:"#7a0808",emissive:"#ff0d04",emissiveIntensity:5},{after:"{ vec2 q=vLP.zy; float rib=.5+.5*cos(q.x*150.)*exp(-fwidth(q.x)*90.); totalEmissiveRadiance*=.35+1.5*rib*smoothstep(.0,.05,abs(q.x)-.02); }"}],amber:[{color:"#c25a08",emissive:"#ff7a10",emissiveIntensity:.6,roughness:.2}],rim:[{color:"#d4d7dd",roughness:.33,metalness:.85},{plain:!0,light:oa}],chrome:[{color:"#d9dce0",roughness:.16,metalness:1},{light:oa}],spoke:[{color:"#d4d7dd",roughness:.33,metalness:.85},{plain:!0,light:oa}],whirl:[{color:"#d4d7dd",roughness:.36,metalness:.85,side:At},{plain:!0,light:oa,after:nw,metal:!0}],disc:[{color:"#a4a7ad",roughness:.36,metalness:1},{after:tw,light:oa}],caliper:[{color:"#d3232a",roughness:.35,clearcoat:.6,clearcoatRoughness:.1}],tyre:[{color:"#17171a",roughness:.82},{kind:"rubber",decal:aw,after:"{ float r=length(vLP.xy), a=atan(vLP.y,vLP.x)*57./6.2831853, z=vLP.z; if(r>.66){ float b=fract(a+z*3.2*sign(z)), w=fwidth(a)*.7+.02, l=1.-smoothstep(.10,.10+w,abs(b-.5)); l*=clamp(.3/max(fwidth(a),.001)-.5,0.,1.); diffuseColor.rgb*=1.-.75*l; dC=1.-.6*l; } else if(r>.53&&r<.645){ float t=smoothstep(.006,.0,abs(r-.62))+smoothstep(.006,.0,abs(r-.545)); diffuseColor.rgb*=1.+.9*t; } if(r>.555&&r<.612){ float k=textureLod(tDec,vec2(-atan(vLP.y,vLP.x)/6.2831853*sign(vLP.z),(r-.547)/.073),max(0.,log2(fwidth(r)/.073*128.))).r; k=mix(k,.30,uSpin); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.60,.55),k*.85); } }",head:"uniform float uSpin;",spin:!0}]};function cw(i){if(i.userData.sleek)return;i.userData.sleek=!0;let e=i.attributes.position,t=i.attributes.normal,n=.2,s=new Map,r=(o,l,a)=>(Math.floor(o/n)+64)*16384+(Math.floor(l/n)+64)*128+Math.floor(a/n)+64;for(let o=0;o<e.count;o++){let l=r(e.getX(o),e.getY(o),e.getZ(o));s.has(l)?s.get(l).push(o):s.set(l,[o])}for(let o=0;o<5;o++){let l=Float32Array.from({length:e.count*3},(c,u)=>t.getComponent(u/3|0,u%3)),a=new Float32Array(e.count*3);for(let c=0;c<e.count;c++){let u=e.getX(c),h=e.getY(c),d=e.getZ(c),f=l[c*3],x=l[c*3+1],_=l[c*3+2],m=0,g=0,w=0;for(let E=-1;E<=1;E++)for(let R=-1;R<=1;R++)for(let b=-1;b<=1;b++)for(let p of s.get(r(u+E*n,h+R*n,d+b*n))||[]){let v=l[p*3],M=l[p*3+1],y=l[p*3+2],S=v*f+M*x+y*_;if(S<.72)continue;let C=(e.getX(p)-u)**2+(e.getY(p)-h)**2+(e.getZ(p)-d)**2;if(C>n*n)continue;let A=(1-C/(n*n))*(S-.72);m+=v*A,g+=M*A,w+=y*A}let T=Math.hypot(m,g,w)||1;a[c*3]=m/T,a[c*3+1]=g/T,a[c*3+2]=w/T}for(let c=0;c<e.count;c++)t.setXYZ(c,a[c*3],a[c*3+1],a[c*3+2])}t.needsUpdate=!0}function xp(i,e,t={}){let n=new Lt,s=new Lt,r=[],o={value:0};n.add(s);let l=i.clone(!0),a=new Map,c=E=>{let R=E.name.split(".")[0];if(!a.has(R)){let[b,p]=tx[R]||tx.trim,v="clearcoat"in b?new pn(b):new Qi(b);R==="paint"&&v.color.set(e),v.userData.look={kind:"gloss",hero:!0,...p},p?.spin&&(v.userData.look.spinU=o),v.name=R,a.set(R,v)}return a.get(R)},u=[];l.traverse(E=>{E.isMesh&&(E.material=c(E.material),E.castShadow=E.receiveShadow=!0)}),l.updateMatrixWorld(!0),l.traverse(E=>{E.isMesh&&E.material.name==="paint"&&cw(E.geometry)});for(let E of[...l.children])u.push(E);for(let E of u)if(/wheel/.test(E.name)){let R=E.position.clone(),b=Cl.reduce((C,A,L)=>Math.hypot(A[0]-R.x,A[1]-R.z)<Math.hypot(Cl[C][0]-R.x,Cl[C][1]-R.z)?L:C,0),p=new Lt,v=new Lt;E.position.set(0,0,0),v.add(E),p.add(v),p.position.set(R.x,ah-Qn,R.z);let M=Math.sign(R.z),y=new mt(new Jn([[.075,.186],[.2,.196],[.33,.191],[.425,.206]].map(C=>new ye(...C)),56).rotateX(M*Math.PI/2),c({name:"whirl"})),S=[];y.visible=!1,y.receiveShadow=!0,p.add(y),E.traverse(C=>{C.isMesh&&/spoke|chrome/.test(C.material.name)&&S.push(C)}),r[b]={hub:p,turn:v,face:y,spokes:S},n.add(p)}else E.position.y-=Qn,s.add(E);let h=46,d=new Ho;d.index=new Ut(new Uint16Array([0,1,2,2,1,3]),1),d.setAttribute("position",new Ut(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),d.setAttribute("jet",new kn(new Float32Array(Array.from({length:h*2},(E,R)=>[1-(R>>1)/h,R&1?.42:-.42]).flat()),2)),d.instanceCount=h*2;let f=new $t({transparent:!0,depthWrite:!1,blending:$s,blendSrc:Ms,blendDst:dr,depthTest:!1,uniforms:{...t,t:{value:0},k:{value:0}},vertexShader:"attribute vec2 jet; uniform float t, k; varying vec2 q; varying float b, s, z; void main(){ q=position.xy; s=jet.y*7.; b=fract(jet.x+t*2.6); float len=(3.7+.4*sin(t*43.+s))*k; vec3 c=vec3(-2.34-b*len,-.46+sin(t*31.+b*6.+s)*.07*b,jet.y+cos(t*37.+b*5.+s)*.07*b); c.yz+=vec2(sin(b*17.-t*39.+s),cos(b*15.-t*33.+s*2.))*.11*b*b; vec4 v=modelViewMatrix*vec4(c,1.); v.xy+=q*(.165+.31*pow(b,.6)*(1.-b*.86))*(1.+.22*sin(b*23.-t*61.+s)*b); z=-v.z; gl_Position=projectionMatrix*v; }",fragmentShader:"uniform sampler2D tD; uniform vec2 uRes, uNF; uniform float t, k; varying vec2 q; varying float b, s, z; float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ float r=length(q); if(r>1.) discard; float w=n(q*2.1+vec2(s*3.,t*7.+floor(b*3.)*5.))*.6+n(q*4.7-vec2(t*9.,s))*.4; float d=(1.-r)*(1.-r)*(1.+.6*(1.-b)); d*=smoothstep(b*.95-.10,b*.95+.16,w+.35*(1.-r)); d*=smoothstep(0.,.05,b)*smoothstep(1.,.72,b)*k; { float D=textureLod(tD,gl_FragCoord.xy/uRes,0.).r, l=uNF.x*uNF.y/(uNF.y-(uNF.y-uNF.x)*D); d*=smoothstep(-.12,.30,l-z); } float core=smoothstep(.55,.0,r), dia=.5+.5*cos(b*21.-1.); vec3 c=mix(vec3(12.,3.6,.35),vec3(26.,19.,9.),core*(1.-smoothstep(.25,.75,b))); c=mix(c,vec3(9.,1.3,.10),smoothstep(.30,.9,b+r*.3)); c=mix(c,vec3(9.,1.0,.16),smoothstep(.45,.95,r)*.6); c+=vec3(16.,12.,8.)*dia*core*smoothstep(.30,.05,b); c=mix(vec3(5.,9.,20.),c,smoothstep(0.,.17,b)); gl_FragColor=vec4(c*d*.31,d*.28); }"}),x=[new mt(d,f)];x[0].layers.set(2),x[0].renderOrder=3,x[0].frustumCulled=!1,x[0].visible=!1,n.add(x[0]);let _=0,m=0,g=0,w=0,T=0;return{group:n,paint:a,get burn(){return _},hubs:r.map(E=>E.hub),update(E,R,b,p){let v=R[0]*E.f[0]+R[1]*E.f[1]+R[2]*E.f[2];m+=v/ah*b;let M=(v-T)/Math.max(b,.001);T=v,o.value=_n.clamp((Math.abs(v)-7)/6,0,1);let y=1-Math.exp(-9*b),S=E.ground>1?1:0;g+=((S?E.steer*Math.min(1,Math.abs(v)/16)*.075:0)-g)*y,w+=((S?_n.clamp(M*.0022,-.05,.05):0)-w)*y*.6,s.rotation.set(-g,0,w),r.forEach((C,A)=>{C.hub.position.y+=(ah-E.wheel[A]-C.hub.position.y)*(1-Math.exp(-30*b)),C.turn.rotation.z=0,C.hub.rotation.y=A<2?-E.steer*.42:0,C.turn.rotation.z=-m;let L=Math.abs(v)>(C.face.visible?8:9.5);C.face.visible=L;for(let N of C.spokes)N.visible=!L}),_+=((E.boosting?1:0)-_)*(1-Math.exp(-(E.boosting?22:12)*b)),f.uniforms.t.value=p,f.uniforms.k.value=_;for(let C of x)C.visible=_>.03}}}function uw(i){let e=[];i.traverse(n=>{if(!n.isMesh||!/black/.test(n.material.name))return;let s=n.geometry.attributes.position,r=n.geometry.index,o=new Map,l=new Map,a=d=>{let f=[s.getX(d),s.getY(d),s.getZ(d)].map(x=>Math.round(x*2e3)).join();return l.set(f,d),f},c=d=>{for(;o.has(d)&&o.get(d)!==d;)d=o.get(d);return d},u=r?r.count:s.count;for(let d=0;d<u;d+=3){let[f,x,_]=[0,1,2].map(g=>a(r?r.getX(d+g):d+g)),m=c(f);o.set(c(x),m),o.set(c(_),m),o.set(m,m)}let h=new Map;for(let[d,f]of l){let x=c(d);h.has(x)||h.set(x,new q),h.get(x).add(new q().fromBufferAttribute(s,f).normalize())}e.push(...h.values())}),e.forEach(n=>n.normalize());let t=[];for(let n=0;n<e.length;n++)for(let s=n+1;s<e.length;s++)for(let r=s+1;r<e.length;r++)e[n].dot(e[s])>.3&&e[s].dot(e[r])>.3&&e[n].dot(e[r])>.3&&t.push(e[n].clone().add(e[s]).add(e[r]).normalize());return e.length!==12||t.length!==20?(console.warn("ball panels",e.length,t.length),null):[...e.map(n=>n.multiplyScalar(2.267/2.327)),...t]}function ix(i){let e=uw(i),t=e?`{ const vec3 N[32]=vec3[32](${e.map(d=>`vec3(${d.toArray().map(f=>f.toFixed(4))})`)}); vec3 u=normalize(vLP), A=N[0], B=N[1]; float a=-2., b=-2.; for(int i=0;i<32;i++){ float d=dot(u,N[i]); if(d>a){ b=a; B=A; a=d; A=N[i]; } else if(d>b){ b=d; B=N[i]; } } vec3 across=normalize(A-B), along=cross(across,u); float e=(a-b)/length(A-B), s=dot(u,along)*0.+atan(dot(u,normalize(cross(A,B))),dot(u,normalize(A+B))), w=fwidth(e)+.0012;
    float ph, dl, dw, dash; float row=smoothstep(.0030+w,.0030-w*.2,abs(e-.030)); ph=abs(fract(s*17.)-.5); dl=max(0.,ph-.30)/17.; dw=length(vec2(abs(e-.030),dl)); dash=smoothstep(.44,.36,ph); float far=1./(1.+pow(w/.012,2.)); float dip=e-.030, bump=(dash*.9-.35)*dip/(.004+w*.5)*exp(-dip*dip/(.00003+w*w)); dG+=across*bump*.9*far; diffuseColor.rgb*=1.-(.20*row*(1.-dash)+.16*smoothstep(.012,.0,abs(dip)))*far; diffuseColor.rgb+=.03*row*dash*far; dC*=1.-.35*smoothstep(.035,.0,e)*far; float sc=vn(u.xy*15.+u.z*9.)*vn(u.zy*46.+u.x*31.); diffuseColor.rgb*=1.-.05*smoothstep(.30,.75,sc); dR*=1.+.5*smoothstep(.22,.7,sc)+.25*row; }`:"",n=new Lt,s=new Lt,r=i.clone(!0);r.traverse(d=>{if(d.isMesh){d.castShadow=!0,d.receiveShadow=!0;let f=/black/.test(d.material.name);d.material=new pn({color:f?"#17181d":"#e6e4e0",roughness:.42,clearcoat:f?.85:.6,clearcoatRoughness:f?.15:.2}),d.material.userData.look={kind:"leather",scale:1.5,bump:.85,after:t+"totalEmissiveRadiance+=diffuseColor.rgb*uParty*1.1;"}}}),r.scale.multiplyScalar(Pt),s.add(r);let o=new Lt;o.add(s),n.add(o);let l=0,a=0,c=new q(0,1,0),u=new Yt,h=new q(0,1,0);return{group:n,hit(d,f,x,_){c.set(f,x,_),a-=Math.min(.34,d*.0125)*22},update(d,f,x,_){s.quaternion.copy(f),a+=(-l*620-a*15)*x,l=_n.clamp(l+a*x,-.3,.22),u.setFromUnitVectors(h,c),o.quaternion.copy(u),o.scale.set(1-l*.5,1+l,1-l*.5),s.quaternion.premultiply(u.clone().invert())}}}var hw=i=>{let e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t);e.setZ(t,1.9*n*n+.35*n*e.getY(t))}return i.computeVertexNormals(),i};function sx(i,e){let t=e.U.uMark.value,n=460,s=new Float32Array(n*4),r=new Float32Array(n*4),o=new Ho;o.setAttribute("position",new Ve([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("at",new kn(s,4)),o.setAttribute("tint",new kn(r,4)),o.instanceCount=n;let l=new $t({transparent:!0,depthWrite:!1,depthTest:!1,blending:$s,blendSrc:Ms,blendDst:dr,uniforms:{...e.uniforms,uPane:e.U.uPane,uAmb:{value:new Ie(1.1,1.15,1.25)}},vertexShader:"attribute vec4 at, tint; varying vec2 q; varying vec4 c; varying float z, s, seed; void main(){ q=position.xy; c=tint; seed=fract(at.w*37.7)+float(gl_InstanceID)*.37; vec4 v=viewMatrix*vec4(at.xyz,1.); s=at.w; v.xy+=position.xy*at.w; z=-v.z; gl_Position=projectionMatrix*v; if(at.w<=0.||tint.a<=0.) gl_Position=vec4(2.,2.,2.,1.); }",fragmentShader:"uniform sampler2D tD; uniform vec2 uRes, uNF; uniform vec3 uSunV, uSunC, uAmb; uniform float uPane; varying vec2 q; varying vec4 c; varying float z, s, seed; float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ float r=length(q); if(r>1.) discard; float a=seed*9.; mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a)); vec2 p=m*q, lp=m*normalize(uSunV.xy+vec2(1e-4))*.22; float f=n(p*1.7+seed*17.)*.58+n(p*3.9+seed*5.)*.28+n(p*8.3+seed*3.)*.14, d=smoothstep(0.,.62,(1.-r)*1.45-(1.-f)*mix(.62,1.25,1.-c.a)); bool hot=max(c.r,max(c.g,c.b))>1.001; if(hot) d=pow(1.-r,1.3)*1.6; float D=textureLod(tD,gl_FragCoord.xy/uRes,0.).r, L=uNF.x*uNF.y/(uNF.y-(uNF.y-uNF.x)*D); d*=clamp((L-z)/(s*.8)+.1,0.,1.)*clamp((z-3.5)/5.,0.,1.)*pow(c.a,.7)*.86; vec3 N=normalize(vec3(q*.55+(f-.5)*.9,sqrt(max(0.,1.-r*r))+.25)); float sh=clamp(.86+.42*dot(N,uSunV)-.25*(1.-f),.62,1.2); vec3 l=uSunC*(.46*max(0.,dot(N,uSunV)*.5+.5)*sh)+uAmb*(.66+.34*N.y)*mix(.85,1.,sh); vec3 e=max(vec3(0.),c.rgb-1.)*6.; l*=mix(1.,.62,uPane); gl_FragColor=vec4((min(c.rgb,vec3(1.))*l+e)*d,d); }"}),a=new mt(o,l),c=Array.from({length:n},()=>({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:0})),u=new Ie,h=0;a.frustumCulled=!1,a.layers.set(2),i.add(a);let d=520,f=new fi(hw(new vn(.36,.19,5,1)),Xe({roughness:.26,side:At},{kind:"gloss",thin:.5,drift:!0}),d),x=Array.from({length:d},()=>({life:0})),_=new qe,m=new Yt,g=new zn,w=new q,T=new q(1,1,1);f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!0;for(let y=0;y<d;y++)f.setMatrixAt(y,_.makeScale(0,0,0)),f.setColorAt(y,u.set("#fff"));f.visible=!1,i.add(f);let E=0,R=new kn(new Float32Array(d*3),3);f.geometry.setAttribute("drift",R);let b=new mt(new vn(2,2).rotateY(Math.PI/2),new $t({transparent:!0,depthWrite:!1,side:At,blending:$s,blendSrc:Ms,blendDst:dr,uniforms:{k:{value:1},tone:{value:new Ie},uNear:e.U.uNear},vertexShader:"varying vec2 q; varying vec3 W; varying float up, off; void main(){ q=position.zy; vec4 w=modelMatrix*vec4(position,1.); W=w.xyz; up=w.y; off=distance(w.xyz,cameraPosition); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform float k; uniform vec3 tone; uniform vec4 uNear; varying vec2 q; varying vec3 W; varying float up, off; void main(){ float r=length(q), a=atan(q.y,q.x), fw=fwidth(r)+.004, e=1.-pow(1.-k,3.), R=.18+.74*e, w=.075*(1.-k)+.006; float ring=smoothstep(R+fw,R-fw,r)*smoothstep(R-w-fw,R-w*.4,r); float ray=pow(.5+.5*cos(a*7.+.4),14.)+.7*pow(.5+.5*cos(a*11.+2.),22.); ray*=smoothstep(R*1.02,R*.35,r)*smoothstep(R*.12*k*8.,R*.12*k*8.+.12,r); float flash=exp(-r*r*(5.+60.*k))*pow(1.-k,3.); float glow=exp(-abs(r-R+w*.5)*(16.+30.*k))*.55*(1.-k); float f=(1.-smoothstep(.5,1.,k))*smoothstep(0.,2.6,up)*smoothstep(1.,.93,r)*smoothstep(22.,34.,off); { vec3 d=normalize(W-cameraPosition), b=uNear.xyz-cameraPosition; float t=dot(b,d); f*=mix(.12,1.,smoothstep(1.7,2.6,length(b-d*t))); } vec3 c=mix(vec3(6.),tone*5.5,smoothstep(R-w*.35,R-w*.6,r)*.85+.1)*ring+tone*3.4*glow+tone*3.2*ray*(1.-k)*.8+vec3(5.,4.7,4.)*flash; float A=clamp(ring*.9+glow*.35+ray*(1.-k)*.6+flash,0.,1.)*f; gl_FragColor=vec4(c*f,A); }"}));b.layers.set(1),b.visible=!1,b.renderOrder=4,i.add(b);let p=1,v=new mt(new Ti(2,.6,2),new $t({transparent:!0,depthWrite:!1,depthTest:!1,side:hn,blending:$s,blendSrc:Ms,blendDst:dr,uniforms:{...e.uniforms,k:{value:1},at:{value:new at},tone:{value:new Ie}},vertexShader:"void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tD, tVel, tN; uniform vec4 uBall; uniform vec2 uRes; uniform mat4 uInvP, uInvV; uniform vec3 tone; uniform vec4 at; uniform float k; float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vec2 u=gl_FragCoord.xy/uRes; if(textureLod(tVel,u,0.).w<.9) discard; vec4 w=uInvP*vec4(u*2.-1.,textureLod(tD,u,0.).r*2.-1.,1.); w.xyz/=w.w; if(distance(w.xyz,uBall.xyz)<uBall.w*1.06) discard; vec4 g=textureLod(tN,u,0.); vec3 nn=vec3(g.xy,1.-abs(g.x)-abs(g.y)); if(nn.z<0.) nn.xy=(1.-abs(nn.yx))*vec2(nn.x<0.?-1.:1.,nn.y<0.?-1.:1.); float up=dot(normalize(nn),(transpose(uInvV)*vec4(0.,1.,0.,0.)).xyz); up=smoothstep(.55,.80,up); if(up<.01) discard; w=uInvV*vec4(w.xyz,1.); { vec2 e=abs(w.xz)-vec2(30.4,14.4); if(length(max(e,0.))+min(max(e.x,e.y),0.)>10.2) discard; } vec2 q=(w.xz-at.xy)/at.z; float r=length(q); if(r>1.||w.y>3.2) discard; vec2 d=q/max(r,1e-3); float e=1.-pow(1.-k,2.4), R=.14+.80*e, W=.13*(1.-k)+.02, fw=length(fwidth(w.xz))/at.z+.003, rag=n(d*5.+3.)*.6+n(d*13.)*.4, x=(R-r)/(W*(.7+.6*rag));
      float ring=smoothstep(R+fw,R-fw,r)*smoothstep(1.,1.-fw/W-.12,x), lead=smoothstep(.34,.22,x), dust=smoothstep(R,R-.08,r)*smoothstep(R-.5,R-.05,r)*(.25+.75*n(q*9.-d*k*3.))*(1.-k)*.38, f=(1.-smoothstep(.55,1.,k))*up, A=(ring*.96+dust*(1.-ring))*f; vec3 c=mix(tone*3.4*(1.-.45*smoothstep(.5,1.,x)),vec3(5.2,5.1,4.9),lead); gl_FragColor=vec4((c*ring*.96+vec3(2.7,2.7,2.8)*dust*(1.-ring))*f,A); }`}));v.layers.set(2),v.visible=!1,v.renderOrder=-1,i.add(v);let M=1;return{all:[a,f,b,v],puff(y,S,C,A,L,N,V,B=1,U=1,I=0){for(let k=0;k<A;k++){let O=c[h],P=Math.random()*6.283,H=Math.random();Object.assign(O,{x:y,y:S,z:C,vx:Math.cos(P)*L*H,vz:Math.sin(P)*L*H,vy:B*(.4+Math.random()),s:N*(.6+Math.random()*.7),life:1,fall:0,max:(.6+Math.random()*.45)*U}),u.set(V),r[h*4]=u.r*(I?1+I:1),r[h*4+1]=u.g*(I?1+I*.6:1),r[h*4+2]=u.b*(I?1+I*.2:1),h=(h+1)%n}},ring(y,S,C,A,L,N){for(let V=0;V<A;V++){let B=V/A*6.283;this.puff(y+Math.cos(B)*2.2,S,C+Math.sin(B)*2.2,1,0,N,"#ffffff",.4,.55);let U=c[(h+n-1)%n];U.vx=Math.cos(B)*L,U.vz=Math.sin(B)*L}},confetti(y,S,C,A,L,N=1){E=d,f.visible=!0,x.forEach((V,B)=>{if(B>=d*N){V.life=0,f.setMatrixAt(B,_.makeScale(0,0,0));return}let U=Math.random()*6.283,I=Math.random();Object.assign(V,{life:1,max:3.4+Math.random()*1.8,x:y+A*Math.random()*-2,y:.6+Math.random()*6,z:C+(Math.random()-.5)*13,vx:-A*(4+Math.random()*17),vy:6+Math.random()*11,vz:Math.sin(U)*7*I,a:U,b:Math.random()*6,w:4+Math.random()*9}),f.setColorAt(B,u.set(L[B%L.length]))}),f.instanceColor.needsUpdate=!0},burst(y,S,C,A){p=0,b.position.set(y,S,C),b.material.uniforms.tone.value.set(A)},slam(y,S,C){M=0,v.position.set(y,1.2,S),v.material.uniforms.at.value.set(y,S,13,0),v.material.uniforms.tone.value.set(C)},bits(y,S,C,A,L){for(let N=0;N<A;N++){let V=N/A*6.283+Math.random()*.2,B=9+Math.random()*13;this.puff(y+Math.cos(V)*2,S,C+Math.sin(V)*2,1,0,.045,N%3?L:"#ffffff",1,.8,.02);let U=c[(h+n-1)%n];U.vx=Math.cos(V)*B,U.vz=Math.sin(V)*B,U.vy=5+Math.random()*6,U.fall=16}},clear(){E=0,p=M=1,f.visible=!1;for(let y of c)y.life=0;r.fill(0)},update(y,S,C,A,L){for(let B=0;B<n;B++){let U=c[B];if(!(U.life<=0)){if(U.life-=y/U.max,U.life<=0){r[B*4+3]=0;continue}U.x+=U.vx*y,U.y+=U.vy*y,U.z+=U.vz*y,U.vx*=1-3*y,U.vz*=1-3*y,U.vy*=1-2*y,U.vy-=U.fall*y,s[B*4]=U.x,s[B*4+1]=Math.max(U.y,U.s*.7),s[B*4+2]=U.z,s[B*4+3]=U.s*(1.5+3.2*Math.sqrt(1-U.life)),r[B*4+3]=U.life}}if(o.attributes.at.needsUpdate=o.attributes.tint.needsUpdate=!0,E){let B=0;for(let U=0;U<d;U++){let I=x[U];if(I.life<=0)continue;if(B++,I.life-=y/I.max,I.life<=0){f.setMatrixAt(U,_.makeScale(0,0,0));continue}let k=Math.exp(-1.6*y);I.vx*=k,I.vz*=k,I.vy=I.vy*k-7*y,I.y<.05?(I.y=.05,I.vx=I.vz=I.vy=0):(I.a+=I.w*y,I.x+=(I.vx+Math.sin(I.a*.7)*1.1)*y,I.z+=(I.vz+Math.cos(I.a*.6)*1.1)*y,I.y+=I.vy*y),m.setFromEuler(g.set(I.y<=.05?1.57:I.a,I.b,I.y<=.05?I.b:I.a*.4));let O=Math.min(1,I.life*5);f.setMatrixAt(U,_.compose(w.set(I.x,I.y,I.z),m,T.setScalar(O))),R.setXYZ(U,I.vx*y,I.vy*y,I.vz*y)}f.instanceMatrix.needsUpdate=R.needsUpdate=!0,E=B,f.visible=B>0}let N=C-Pt,V=tn(S,6,A)>6;t.set(S,A,1.45*(1+Math.min(N,14)*.07),t.w+((V&&N>.8?.95:0)-t.w)*Math.min(1,y*12)),M<1&&(M=Math.min(1,M+y/.6)),v.visible=M<1,v.visible&&(v.scale.set(13,4,13),v.material.uniforms.k.value=M),p<1&&(p=Math.min(1,p+y/.8)),b.visible=p<1,b.visible&&(b.scale.setScalar(9.5*_n.clamp(L.distanceTo(b.position)/30,1,2.1)),b.material.uniforms.k.value=p)}}}var Rn=(i=0,e=0,t=0)=>new q(i,e,t),rx=Rn(1),k3=Rn(0,1),_h=(i,e)=>1-Math.exp(-i*e),fw=_n.clamp,vp=_n.smoothstep,Fl=i=>(i.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),i);function yp(i,e,t){let n=(i+1)*e,s=new dt,r=new Float32Array(n*3),o=new Float32Array(n*3),l=new Float32Array(n*3),a=new Float32Array(n*2),c=[];for(let g=0;g<=i;g++)for(let w=0;w<e;w++){let T=g*e+w,E=g*e+(w+1)%e;a[T*2]=g/i,a[T*2+1]=w/e,g<i&&c.push(T,T+e,E,E,T+e,E+e)}s.setAttribute("position",new Ut(r,3)),s.setAttribute("normal",new Ut(o,3)),s.setAttribute("uv",new Ut(a,2)),s.setAttribute("drift",new Ut(l,3)),s.setIndex(c);let u=new mt(s,t),h=Array.from({length:i+1},()=>Rn()),d=Rn(),f=Rn(),x=Rn(),_=Rn();u.frustumCulled=!1,u.castShadow=u.receiveShadow=!0,u.visible=!1;let m=!0;return{mesh:u,line:h,hide(){u.visible=!1,m=!0},draw(g,w=1){u.visible=!0,f.set(.31,.9,.29);for(let T=0;T<=i;T++){let E=h[T];d.copy(h[Math.min(i,T+1)]).sub(h[Math.max(0,T-1)]),d.lengthSq()<1e-9&&d.set(1,0,0),d.normalize(),f.addScaledVector(d,-f.dot(d)),f.lengthSq()<1e-4&&f.set(d.y,d.z,d.x).addScaledVector(d,-(d.y*d.x+d.z*d.y+d.x*d.z)),f.normalize(),x.crossVectors(d,f);let R=typeof g=="function"?g(T/i):g;for(let b=0;b<e;b++){let p=b/e*6.2832,v=(T*e+b)*3;_.copy(f).multiplyScalar(Math.cos(p)).addScaledVector(x,Math.sin(p)*w);let M=E.x+_.x*R,y=E.y+_.y*R,S=E.z+_.z*R;m?l[v]=l[v+1]=l[v+2]=0:(l[v]=M-r[v],l[v+1]=y-r[v+1],l[v+2]=S-r[v+2]),r[v]=M,r[v+1]=y,r[v+2]=S,o[v]=_.x,o[v+1]=_.y,o[v+2]=_.z}}m=!1;for(let T of["position","normal","drift"])s.attributes[T].needsUpdate=!0}}}var _p=(i,e,t)=>new $t({transparent:!0,depthWrite:!1,side:At,...i,vertexShader:e,fragmentShader:t}),ax="float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }";function ox(i){let e=[],t=(R,b)=>{let p=Tn(R,b);return e.push(p),p},n=[],s=new Lt,r=i.Glove.clone(!0);r.position.set(0,0,0);{let R=t({roughness:.3},{bump:.25}),b=Xe({color:"#f3ecdc",roughness:.55},{kind:"leather",bump:.6});r.traverse(p=>{p.isMesh&&(p.material=/trim/.test(p.material.name)?b:R)})}r.scale.setScalar(1.18),r.position.x=.5,s.add(r),Fl(s),rs(s);let o=yp(230,7,Xe({color:"#dfe3ea",metalness:1,roughness:.26},{kind:"gloss",drift:!0})),l=yp(44,9,Xe({color:"#f2e6cc",roughness:.8},{kind:"leather",drift:!0,bump:.5,after:"{ float s=sin(vST.x*330.+vST.y*6.2832); diffuseColor.rgb*=.80+.20*smoothstep(-.5,.6,s); }"})),a=new Lt,c=t({roughness:.35},{kind:"rubber",bump:.3});a.add(new mt(new Jn([[.92,0],[.98,.06],[.9,.16],[.62,.36],[.36,.52],[.24,.62],[.24,.8],[.32,.88],[.32,1.02],[.2,1.1],[.001,1.1]].map(R=>new ye(...R)),40).rotateZ(-Math.PI/2),c)),c.side=At,Fl(a),rs(a);let u=new Lt,h=Xe({color:"#e2322c",roughness:.3},{kind:"vinyl",bump:.15}),d=Xe({color:"#dfe3ea",metalness:1,roughness:.2},{kind:"gloss"}),f=new mt(new Ai(.66,.27,16,32,Math.PI).rotateX(Math.PI/2).rotateY(Math.PI/2),h);u.add(f);for(let R of[-.66,.66]){let b=new mt(new Ht(.27,.27,.62,28).rotateZ(Math.PI/2),h),p=new mt(new Ht(.29,.29,.36,28).rotateZ(Math.PI/2),d);b.position.set(.31,0,R),p.position.set(.76,0,R),u.add(b,p)}Fl(u),rs(u);let x=Array.from({length:6},()=>{let R=new mt(new Ai(1,.075,8,48).rotateY(Math.PI/2),_p({uniforms:{c:{value:new Ie},k:{value:0}}},"void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }","uniform vec3 c; uniform float k; void main(){ gl_FragColor=vec4(mix(c*3.2,vec3(4.),.45),k); }"));return R.layers.set(1),R.renderOrder=3,R}),_=new Lt,m=[1,.72].map((R,b)=>{let p=new mt(new Ht(1,1,1,56,28,!0).translate(0,.5,0),_p({uniforms:{t:{value:0},k:{value:0},c:{value:new Ie},r:{value:R},s:{value:b?1.6:1}}},"uniform float t, r, k; varying vec2 q; varying float e, z; float R(float v){ return (.85+3.7*pow(v,1.15))*r*k; } void main(){ float v=position.y; vec2 d=normalize(position.xz); float rad=R(v)*(1.+.05*sin(atan(d.y,d.x)*3.-t*9.+v*7.)); vec3 p=vec3(d.x*rad+sin(t*3.1+v*3.6)*.75*v,v*8.6*(.35+.65*k),d.y*rad+cos(t*2.6+v*3.2)*.75*v); q=vec2(atan(d.y,d.x)/6.2831853,v); vec3 n=normalize(normalMatrix*vec3(d.x,-.38,d.y)); vec4 w=modelViewMatrix*vec4(p,1.); e=abs(dot(n,normalize(w.xyz))); z=-w.z; gl_Position=projectionMatrix*w; }",ax+"uniform float t, k, s; uniform vec3 c; varying vec2 q; varying float e, z; void main(){ float v=q.y, a=q.x*3.+v*2.3*s+t*1.9*s, f=fract(a), id=floor(a); float ru=n2(vec2(a*1.0,v*26.+t*3.))*.14+n2(vec2(q.x*40.+t*20.*s,v*60.))*.10; float w=mix(.40,.50,v); float band=smoothstep(0.,.05,f-ru)*smoothstep(w+.05,w-.02,f+ru*.6); float thin=smoothstep(.62,.65,f-ru*.2)*smoothstep(.90,.86,f+ru*.15); float air=.26+.16*n2(vec2(q.x*24.+t*16.*s,v*14.-t*3.)); float sh=.55+.45*e; vec3 col=mix(vec3(2.5,2.55,2.7),c*1.9,thin*(1.-band)); col*=sh*(.80+.30*smoothstep(0.,.9,v)); float A=max(band*.93,max(thin*.95,air)); A*=smoothstep(.02,.35,e)*smoothstep(0.,.07,v)*smoothstep(1.,.88,v+ru)*k*smoothstep(2.5,7.,z); gl_FragColor=vec4(col,A); }"));return p.layers.set(1),p.renderOrder=b?2:3,p.frustumCulled=!1,_.add(p),p}),g=new Lt,w=i.Fork.clone(!0);w.position.set(0,0,0);{let R=Xe({color:"#c98a4b",roughness:.4},{kind:"toy"}),b=t({roughness:.4},{bump:.1});w.traverse(p=>{p.isMesh&&(p.material=/grip/.test(p.material.name)?b:R)})}g.add(w),Fl(g),rs(g);let T=yp(40,10,Xe({color:"#e4472f",roughness:.5},{kind:"rubber",bump:.3,drift:!0})),E=new Lt;return E.add(new mt(new Bi(.16,.74,1.7,4,.07),Xe({color:"#8a4f2b",roughness:.55},{kind:"leather",bump:.9}))),Fl(E),rs(E),n.push(s,o.mesh,l.mesh,a,u,...x,_,g,T.mesh,E),n.forEach(R=>{R.visible=!1}),{all:n,tones:e,glove:s,coil:o,cord:l,cup:a,mag:u,hoops:x,wind:_,shells:m,fork:g,band:T,pouch:E,gk:0,mk:0,wk:0,fk:0,slack:0,M:Rn(),MV:Rn(),was:0}}function lx(i,e){let t={};i.traverse(S=>{/^(Glove|Fork)$/.test(S.name)&&(t[S.name]=S)});let n=[ox(t),ox(t)],s={t:{value:0},k:{value:0},j:{value:new q},sun:{value:new q(.4,.8,.4)}},r=new mt(new Bi(4.9,4.9,4.9,9,1.05),_p({side:Ci,uniforms:s},"uniform float t, k; uniform vec3 j; varying vec3 n, q, w; varying float r; void main(){ vec3 p=position; float a=.05*k; p*=1.+a*.6*sin(t*5.+position.yzx*1.4); p.xz+=j.xz*(p.y+2.45)*.20; p.y*=1.+j.y*.22; p.xz*=1.-j.y*.11; q=position; w=normal; n=normalize(normalMatrix*normal); vec4 v=modelViewMatrix*vec4(p,1.); r=1.-abs(dot(n,normalize(v.xyz))); gl_Position=projectionMatrix*v; }",ax+"uniform float t, k; uniform vec3 sun; varying vec3 n, q, w; varying float r; void main(){ float d=max(0.,dot(w,sun)), up=.5+.5*w.y; if(!gl_FrontFacing) d*=.4; vec3 deep=vec3(.95,.03,.13), lit=vec3(2.9,.62,.80); vec3 c=mix(deep,lit,.22*up+.62*d*d+.45*pow(r,2.)); vec3 e=abs(q)/2.45; float rim=smoothstep(.74,.86,max(min(e.x,e.y),max(min(e.y,e.z),min(e.x,e.z))))*smoothstep(1.02,.90,max(min(e.x,e.y),max(min(e.y,e.z),min(e.x,e.z)))); c+=vec3(2.4,1.5,1.7)*rim*(.25+.75*d); vec2 f=abs(w.y)>.6?q.xz:abs(w.x)>.6?q.zy:q.xy; vec2 g=f*1.15+w.xy*3.; vec2 i=floor(g), u=fract(g)-.5; float s=.07+.13*h(i+3.); vec2 o=(vec2(h(i),h(i+9.))-.5)*.5; float b=step(.45,h(i+5.))*smoothstep(s,s-.03,length(u-o)); c+=vec3(1.2,.5,.6)*b*smoothstep(s*.4,s,length(u-o)); vec2 m=f/2.45-vec2(-.42,.44); float win=smoothstep(.02,-.02,max(abs(m.x)-.26,abs(m.y)-.17))*smoothstep(.012,.03,abs(m.x))*step(abs(w.y),.5); c+=vec3(3.2)*win*.55; gl_FragColor=vec4(c,(.44+.42*pow(r,1.6)+.25*rim+.35*win+.10*b)*min(1.,k)); }"));r.layers.set(1),r.renderOrder=2,r.visible=!1,r.rotation.y=.62;{let S=r.material.clone();S.side=hn,S.uniforms=s;let C=new mt(r.geometry,S);C.layers.set(1),C.renderOrder=1,r.add(C)}let o=0,l=0,a=Rn(),c=Rn(),u=34,h=new kn(new Float32Array(u*3),3),d=new fi(new Bi(.62,.62,.62,3,.16),Xe({color:"#ff2f5e",roughness:.12},{kind:"gloss",drift:!0,thin:.6}),u),f=Array.from({length:u},()=>({life:0})),x=new qe,_=new Yt,m=new zn,g=Rn(),w=Rn();d.geometry.setAttribute("drift",h),d.frustumCulled=!1,d.castShadow=!0,d.receiveShadow=!0;for(let S=0;S<u;S++)d.setMatrixAt(S,x.makeScale(0,0,0));d.visible=!1;let T=0,E=[...n.flatMap(S=>S.all),r,d];e.add(...E);let R=Rn(),b=Rn(),p=Rn(),v=Rn(),M=new qe,y=(S,C,A)=>{S.position.copy(C),S.quaternion.setFromUnitVectors(rx,A)};return{all:E,tint(S,C){for(let A of n[S].tones)A.color.set(C);for(let A of n[S].hoops)A.material.uniforms.c.value.set(C);for(let A of n[S].shells)A.material.uniforms.c.value.set(C)},sun(S){s.sun.value.copy(S)},light:s.sun.value,wobble(S,C){c.x-=C[0]*S,c.z-=C[2]*S,c.y-=4},burst(S,C,A,L){T=u,d.visible=!0,f.forEach(N=>{let V=Math.random()*6.283,B=Math.random()*2-.6,U=4+Math.random()*9;Object.assign(N,{life:1,x:S+Math.cos(V)*1.5,y:C+B,z:A+Math.sin(V)*1.5,vx:Math.cos(V)*U+L[0]*.22,vy:4+Math.random()*8,vz:Math.sin(V)*U+L[2]*.22,a:Math.random()*6,w:4+Math.random()*9,s:.45+Math.random()*.9})}),o=l=0,r.visible=!1},clear(){T=0,d.visible=!1,o=l=0,r.visible=!1;for(let S of n)S.gk=S.mk=S.wk=S.fk=0,S.coil.hide(),S.cord.hide(),S.band.hide(),S.all.forEach(C=>{C.visible=!1})},update(S,C,A,L,N,V,B){let U=A[2];N=Math.max(N,1e-4),n.forEach((O,P)=>{let H=S[P],z=A[P],W=L[P];if(!(P<B)){O.live!==!1&&(O.live=!1,O.all.forEach(j=>{j.visible=!1}));return}O.live=!0;let $=H.arm;if(O.glove.visible=!!$.on,$.on){R.set(-.2,.62,0).applyQuaternion(W).add(z),b.fromArray($.p),p.copy(b).sub(R);let j=p.length()||1;p.divideScalar(j),O.gk=Math.min(1,O.gk+N*14),$.on===2?O.face||=p.clone():O.face=null;let ne=O.face?O.face.lerp(p,_h(6,N)).normalize():p;y(O.glove,b,ne),O.glove.scale.setScalar(.45+.55*O.gk),v.copy(b).addScaledVector(ne,-1.45*O.glove.scale.x),p.copy(v).sub(R);let se=p.length()||1;p.divideScalar(se);let de=Rn(p.y,p.z,p.x).cross(p).normalize(),le=de.clone().cross(p),Te=15,ve=O.coil.line.length-1,Oe=$.on===2?Math.min(1,se/8):0;for(let Le=0;Le<=ve;Le++){let ke=Le/ve,J=.4*vp(ke,0,.05)*vp(1-ke,0,.05),xt=ke*Te*6.2832,st=Math.sin(ke*9-V*40)*Math.sin(ke*Math.PI)*.7*Oe;O.coil.line[Le].copy(R).addScaledVector(p,se*ke).addScaledVector(de,Math.cos(xt)*J+st).addScaledVector(le,Math.sin(xt)*J)}O.coil.draw(.075)}else O.gk&&(O.gk=0,O.face=null),O.coil.mesh.visible&&O.coil.hide();let Y=H.rope;if(O.cup.visible=!!Y.on,Y.on){R.set(-2.12,.18,0).applyQuaternion(W).add(z),b.fromArray(Y.p),Y.on===2?(b.sub(p.fromArray(C.p)).add(U),p.copy(b).sub(U).normalize()):p.copy(R).sub(b).normalize(),y(O.cup,b,p),v.copy(b).addScaledVector(p,1.05);let j=R.distanceTo(v),ne=O.cord.line.length-1,se=Y.on===2?Math.max(0,(Y.len??j)-j-.6):.4;O.slack+=(se-O.slack)*_h(9,N);let de=Y.on===1?1:Math.max(0,1-Y.t*4);for(let le=0;le<=ne;le++){let Te=le/ne,ve=O.cord.line[le].copy(R).lerp(v,Te);ve.y-=Math.sin(Te*Math.PI)*Math.min(1.6,Math.sqrt(O.slack)*.9),de&&(ve.y+=Math.sin(Te*16-V*34)*.35*de*Math.sin(Te*Math.PI),ve.x+=Math.cos(Te*13-V*29)*.3*de*Math.sin(Te*Math.PI)),ve.y=Math.max(.09,ve.y)}O.cord.draw(.085)}else O.cord.mesh.visible&&(O.cord.hide(),O.slack=0);let K=H.mag>0;if(O.mk+=((K?1:0)-O.mk)*_h(K?16:22,N),O.mag.visible=O.mk>.03,O.mag.visible){R.set(-.15,.98,0).applyQuaternion(W).add(z),p.copy(U).sub(R).normalize();let j=H.mag<.7?.5+.5*Math.cos(H.mag*26):1;b.copy(p).lerp(v.set(1,0,0).applyQuaternion(W),.35).normalize(),y(O.mag,R,b),O.mag.rotateX(Math.sin(V*38)*.05),O.mag.scale.setScalar(O.mk*(1.12+Math.sin(V*38)*.025));let ne=R.distanceTo(U);O.hoops.forEach((se,de)=>{let le=(de/6+V*1.25)%1,Te=le*le*(3-2*le);se.visible=!0,se.position.copy(U).lerp(R,Te),se.quaternion.setFromUnitVectors(rx,p),se.scale.setScalar(2.05-1.35*Te),se.material.uniforms.k.value=Math.sin(le*Math.PI)*O.mk*j*(.22+.6*vp(ne,4,11))})}else O.hoops[0].visible&&O.hoops.forEach(j=>{j.visible=!1});let pe=H.wind;O.wk+=((pe.on?1:0)-O.wk)*_h(pe.on?7:8,N),O.wind.visible=O.wk>.03,O.wind.visible&&(pe.on&&O.wind.position.set(pe.x,0,pe.z),O.shells.forEach(j=>{j.material.uniforms.t.value=V,j.material.uniforms.k.value=O.wk}));let oe=H.fork,ee=oe.on?Math.min(1,O.fk+N*11):0;O.fk=ee;let he=oe.on>1.42?fw((1.7-oe.on)/.26,0,1):1;if(O.fork.visible=O.pouch.visible=!!oe.on,oe.on){O.fork.position.fromArray(oe.p),O.fork.quaternion.fromArray(oe.q);let j=(ee<1?ee*(1.5-.5*ee):1)*he;if(O.fork.scale.setScalar(Math.max(.01,j)),O.fork.updateMatrixWorld(),p.set(-2.28,.05,0).applyQuaternion(W).add(z),H.sling>0)O.M.copy(p),O.MV.set(0,0,0);else{R.set(.1,1.15,0).applyMatrix4(O.fork.matrixWorld),O.was>0&&O.MV.copy(R).sub(O.M).multiplyScalar(26);for(let de=0;de<4;de++){let le=N/4;O.MV.addScaledVector(v.copy(R).sub(O.M),900*le).multiplyScalar(Math.exp(-7*le)),O.M.addScaledVector(O.MV,le)}}O.was=H.sling,b.set(0,0,1).applyQuaternion(O.fork.quaternion),R.set(0,1.42,-2.1).applyMatrix4(O.fork.matrixWorld),v.set(0,1.42,2.1).applyMatrix4(O.fork.matrixWorld);let ne=O.band.line.length-1,se=.86*j;for(let de=0;de<=ne;de++){let le=de/ne,Te=O.band.line[de];le<.4?Te.copy(R).lerp(p.copy(O.M).addScaledVector(b,-se),le/.4):le>.6?Te.copy(p.copy(O.M).addScaledVector(b,se)).lerp(v,(le-.6)/.4):Te.copy(O.M).addScaledVector(b,se*(le-.5)*10)}O.band.draw(de=>.13*Math.max(.05,j)*(Math.abs(de-.5)<.1?.6:1)),O.pouch.position.copy(O.M),O.pouch.quaternion.copy(O.fork.quaternion),O.pouch.scale.setScalar(Math.max(.01,j))}else O.was=0,O.band.mesh.visible&&O.band.hide()});let I=C.jelly>0,k=Math.min(N,.03);if(l+=(((I?1:0)-o)*300-l*15)*k,o=I?Math.max(0,o+l*k):Math.max(0,o-N*7),I||(l=0),r.visible=o>.03,r.visible?(c.addScaledVector(a,-260*k).multiplyScalar(Math.exp(-5*k)),a.addScaledVector(c,k).clampLength(0,1.3),s.j.value.copy(a),s.t.value=V,s.k.value=o*(I&&C.jelly<.8?.78+.22*Math.cos(C.jelly*26):1),r.position.copy(U),r.scale.setScalar(Math.max(.05,o))):(a.set(0,0,0),c.set(0,0,0)),T){let O=0;for(let P=0;P<u;P++){let H=f[P];if(H.life<=0){d.setMatrixAt(P,x.makeScale(0,0,0));continue}O++,H.life-=N/1.5,H.vy-=22*N,H.x+=H.vx*N,H.y+=H.vy*N,H.z+=H.vz*N,H.a+=H.w*N;let z=.3*H.s;H.y<z&&(H.y=z,H.vy<0&&(H.vy*=-.35),H.vx*=.7,H.vz*=.7,H.w*=.6);let W=H.s*Math.min(1,H.life*4);d.setMatrixAt(P,x.compose(g.set(H.x,H.y,H.z),_.setFromEuler(m.set(H.a,H.a*.7,0)),w.setScalar(W))),h.setXYZ(P,H.vx*N,H.vy*N,H.vz*N)}d.instanceMatrix.needsUpdate=h.needsUpdate=!0,T=O,d.visible=O>0}}}}var dw=i=>{try{return JSON.parse(localStorage.getItem(i)||"{}")}catch{return{}}},Ul={keys:{drive:["W","A","S","D"],boost:["Shift"],jump:["Space"],twice:["Space","Space"],flip:["W","+","Space","Space"],look:["F"],power:["E"],drift:["Q"],air:["W","A","S","D"],ball:["R"],pause:["Esc"]},pad:{drive:["RT","LT","Stick"],boost:["B"],jump:["A"],twice:["A","A"],flip:["Stick","+","A","A"],look:["Y"],power:["RB"],drift:["X"],air:["Stick"],ball:["Back"],pause:["Start"]},touch:{drive:["Left thumb"],boost:["Boost"],jump:["Jump"],twice:["Jump","Jump"],flip:["Push","+","Jump","Jump"],look:["Ball"],power:["Power"],air:["Left thumb"],pause:["Pause"]}},Mp=(i,e)=>(Ul[i][e]||[]).map(t=>t==="+"?"<u>+</u>":`<kbd${i==="pad"&&/^[ABXY]$/.test(t)?` class="pad${t}"`:""}>${t}</kbd>`).join(""),cx=[["drive","Drive and steer"],["boost","Boost. White lines refill it"],["jump","Jump. Hold to go higher"],["twice","Double jump"],["flip","Flip the way you steer"],["look","Lock the view on the ball"],["power","Use your power"],["drift","Drift round tight turns"],["ball","New ball, in Practice"]],pw=[["drive","Drive",i=>i.time>.1],["look","Look at the ball",i=>i.lost>.6&&!i.locked,"look"],["boost","Boost",i=>i.time>3&&i.ground&&i.tank>.8,"tank"],["jump","Jump",i=>i.time>8&&i.ground&&i.speed>6,"jump"],["twice","Double jump. Hold a direction to flip",i=>i.since.jump<6&&i.ground&&i.time>9,"jump"],["lines","White lines refill boost",i=>i.tank<.25&&i.ground],["drift","Drift round tight turns",i=>i.time>34&&i.ground&&i.speed>12&&i.turning]];function ux(i,e){let t=dw("boing.learned"),n={},s=null,r=0,o=.2,l="keys",a=0,c={jump:99},u=()=>{try{localStorage.setItem("boing.learned",JSON.stringify(t))}catch{}},h=()=>{i.classList.remove("on"),e(null),s=null};return{get known(){return t},since:c,set device(f){f!==l&&(l=f,s&&d(s))},get device(){return l},did(f){f==="jump"&&(c.jump=0),!t[f]&&(t[f]=1,u(),s?.[0]===f&&(i.classList.add("done"),a=.75,e(null)))},reset(){r=0,o=.2,h(),i.classList.remove("done")},stop(){h()},step(f,x){if(c.jump+=f,x.since=c,a>0){a-=f,a<=0&&(i.classList.remove("done"),h(),o=.9);return}if(s){r+=f,r>(s[0]==="drive"?12:7)?(n[s[0]]=(n[s[0]]||0)+1,n[s[0]]>2&&(t[s[0]]=1,u()),h(),o=5):s[0]==="look"&&x.lost===0&&r>2.5&&(h(),o=3);return}if(o-=f,o>0)return;let _=pw.find(([m,,g])=>!t[m]&&!(l==="touch"&&!Ul.touch[m]&&m!=="lines")&&g(x));_&&(s=_,r=0,d(_),i.classList.add("on"),e(l==="touch"?_[3]:null))}};function d([f,x]){i.innerHTML=`<span class="caps">${l==="touch"&&f!=="drive"?"":Mp(l,f)}</span><b>${x}</b><svg viewBox="0 0 24 24"><path d="M5 13l5 5L20 7"/></svg>`}}var hx={tap:[["hit4"],.5,.15],hit:[["hit1","hit3"],.7,.2],slam:[["hit2"],.95,.3],net:[["net"],.6,.15],jump:[["jump"],.42,.1],roll:[["roll"],.4,.1],land:[["land1"],.4,.12],thump:[["land2"],.55,.15],bump:[["bump1"],.5,.15],crash:[["crash1","crash2"],.75,.25],punch:[["punch"],.75,.2],punchHit:[["punch_hit"],1,.35],rope:[["rope"],.55,.12],ropeStick:[["rope_stick"],.75,.2],ropeOff:[["rope_off"],.6,.2],magnet:[["magnet"],.42,.12],magKick:[["magnet_off"],.75,.25],twister:[["twister"],.7,.2],jelly:[["jelly"],.8,.2],jellyHit:[["jelly_burst"],.9,.25],stretch:[["stretch"],.5,.08],fling:[["fling"],.85,.25],ignite:[["boost_start"],.4,.12],fizzle:[["boost_end"],.3,.1],ready:[["ready"],.34,.1],go:[["go"],.34,.25],tick:[["last_ten"],.5,.08],final:[["final"],.5,.3],replay:[["replay"],.4,0],move:[["ui_move"],.16,0],focus:[["focus"],.4,0],pick:[["ui_pick"],.4,0],back:[["ui_back"],.34,0],goalUs:[["goal_us"],.62,.1],goalThem:[["goal_them"],.5,.08],win:[["win"],.7,0],lose:[["lose"],.62,0],cheer:[["cheer1","cheer2"],.7,.05],ooh:[["ooh"],.5,.05],aww:[["aww"],.5,.05]},Mh={castle:{bounce:[["bounce1","bounce2"],.62,.16],big:[["bounce3"],.8,.22],skid:"skid_vinyl",crowd:["crowd_castle",.3],tune:"music_castle",echo:[.9,2600,.32]},toybox:{bounce:[["wood1"],.6,.2],big:[["wood2"],.8,.25],skid:"skid_wood",crowd:["crowd_toybox",.42],tune:"music_toybox",echo:[.55,4200,.45]},pool:{bounce:[["tile1"],.6,.3],big:[["tile2"],.8,.35],skid:"skid_tile",crowd:["crowd_pool",.36],tune:"music_pool",echo:[1.7,6500,.6]}},fx=.72,aa=.1,dx=i=>{try{return localStorage.getItem(i)}catch{return null}},px=(i,e)=>{try{localStorage.setItem(i,e)}catch{}};function mx(){let i,e,t,n,s,r,o,l,a,c=dx("boing.sound")!=="off",u=dx("boing.music")!=="off",h="castle",d=null,f=null,x=!1,_=!1,m=!1,g=null,w=fetch("assets/snd/loops.json").then(U=>U.json()).then(U=>{g=U}).catch(()=>{g={}}),T={},E={},R={},b={},p={},v={x:0,y:0,z:0,rx:1,ry:0,rz:0},M=U=>T[U]?Promise.resolve(T[U]):E[U]||=fetch(`assets/snd/${U}.mp3`).then(I=>{if(!I.ok)throw Error(I.status);return I.arrayBuffer()}).then(I=>i.decodeAudioData(I)).then(I=>(delete E[U],T[U]=I)).catch(I=>{delete E[U],console.warn("sound",U,I.message)}),y=(U,I)=>{let k=i.createGain();return k.gain.value=U,k.connect(I),k},S=(U,I,k=.08)=>U.setTargetAtTime(I,i.currentTime,k);function C(U){let[I,k,O]=Mh[U].echo,P=Math.ceil(I*i.sampleRate),H=i.createBuffer(2,P,i.sampleRate);for(let z=0;z<2;z++){let W=H.getChannelData(z),X=0;for(let $=0;$<P;$++){let Y=$/P,K=1-Math.exp(-6.283*k*(1-.75*Y)/i.sampleRate);X+=(Math.random()*2-1-X)*K,W[$]=X*Math.pow(1-Y,3.2)*Math.min(1,$/(.004*i.sampleRate))}}l.buffer=H,S(a.gain,O,.1)}function A(U,I,k,O=0,P=!1){let H=T[I];if(!H||!g[I])return;if(R[U]?.file===I)return R[U];let z=R[U];z&&(S(z.g.gain,0,.15),z.s.stop(i.currentTime+1));let W=i.createBufferSource(),X=y(0,k),$=i.createBiquadFilter(),Y=null;return W.buffer=H,W.loop=!0,W.loopStart=aa,W.loopEnd=aa+g[I],$.type="lowpass",$.frequency.value=18e3,W.connect($),P?(Y=i.createStereoPanner(),$.connect(Y).connect(X)):$.connect(X),W.start(0,aa),O&&S(X.gain,O,.6),R[U]={s:W,g:X,p:Y,f:$,file:I,vol:O}}async function L(U){if(d=U,!i)return;let I=U&&u&&c&&!_?U:null;if(f?.file===I)return;if(f){let H=f;f=null,S(H.g.gain,0,.35),H.s.stop(i.currentTime+2),H.file!==I&&delete T[H.file]}if(!I)return;await w;let k=await M(I);if(!k||!g[I]||d!==U||!u||!c||_||f)return;let O=i.createBufferSource(),P=y(0,r);O.buffer=k,O.loop=!0,O.loopStart=aa,O.loopEnd=aa+g[I],O.connect(P),O.start(0,aa),S(P.gain,I==="music_menu"?.46:.36,.5),f={s:O,g:P,file:I}}function N(U){let I=U[0]-v.x,k=U[1]-v.y,O=U[2]-v.z,P=Math.hypot(I,k,O)||1;return{pan:Math.max(-.85,Math.min(.85,(I*v.rx+k*v.ry+O*v.rz)/Math.max(P,7))),vol:1/(1+Math.max(0,P-9)/22),tone:Math.max(1800,19e3*Math.exp(-Math.max(0,P-9)/34))}}function V(U,I=1,k=1,O=null){if(!i||!c||_||I<.02)return;let P=U==="bounce"||U==="big"?Mh[h][U]:hx[U];if(!P)return;let[H,z,W]=P,X=i.currentTime;if(X-(b[U]??-1)<.045)return;b[U]=X;let $=p[U]=H.length>1?((p[U]??-1)+1+(Math.random()*(H.length-1)|0))%H.length:0,Y=T[H[$]];if(!Y)return;let K=i.createBufferSource(),pe=i.createGain(),oe=O&&N(O);K.buffer=Y,K.playbackRate.value=k*(.95+Math.random()*.1)||1,pe.gain.value=Math.min(1.2,I)*z*(oe?oe.vol:1);let ee=K;if(oe){let he=i.createBiquadFilter(),j=i.createStereoPanner();he.type="lowpass",he.frequency.value=oe.tone,j.pan.value=oe.pan,ee=K.connect(he).connect(j)}if(ee.connect(pe),pe.connect(W?t:n),W){let he=i.createGain();he.gain.value=W*(oe?.6+.8*(1-oe.vol):1),pe.connect(he),he.connect(o)}K.start()}let B={play:V,get on(){return c},get musicOn(){return u},get ctx(){return i},get master(){return e},async start(){if(i){i.resume();return}i=new(window.AudioContext||window.webkitAudioContext);let U=i.createDynamicsCompressor();U.threshold.value=-7,U.knee.value=5,U.ratio.value=14,U.attack.value=.002,U.release.value=.14,e=y(c?.85:0,U),U.connect(i.destination),B.out=U,t=y(fx,e),n=y(1,e),s=y(1,e),r=y(1,e),o=i.createGain(),l=i.createConvolver(),a=y(0,e),o.connect(l).connect(a),C(h),d&&L(d),B.parts={fx:t,beds:s,songs:r},await w,await Promise.all([...new Set([...Object.values(hx).flatMap(I=>I[0]),"engine_low","engine_mid","engine_high","boost_loop"])].map(M)),x=!0;for(let[I,k]of[["low","engine_low"],["mid","engine_mid"],["high","engine_high"],["burn","boost_loop"]])A(I,k,s);A("rival","engine_mid",s,0,!0),A("rivalBurn","boost_loop",s,0,!0),await B.world(h)},async world(U){if(h=U,!i)return;let I=Mh[U];C(U),await w,await Promise.all([...I.bounce[0],...I.big[0],I.skid,I.crowd[0]].map(M)),h===U&&(A("skid",I.skid,s),A("crowd",I.crowd[0],s,I.crowd[1]))},music(U){L(U==="match"?Mh[h].tune:U==="menu"?"music_menu":null)},toggle(){return c=!c,px("boing.sound",c?"on":"off"),i&&S(e.gain,c?.85:0,.05),L(d),c},toggleMusic(){return u=!u,px("boing.music",u?"on":"off"),L(d),u},pause(U){_=!1,i&&(S(t.gain,U?0:fx,.05),S(s.gain,U?0:1,.05),r.gain.cancelScheduledValues(i.currentTime),S(r.gain,U?.35:1,.15))},sleep(U){i&&(U?i.suspend():i.resume())},duck(U,I){if(!i)return;let k=i.currentTime,O=r.gain;O.cancelScheduledValues(k),O.setTargetAtTime(U,k,.06),O.setTargetAtTime(1,k+I,.7)},swell(U){let I=R.crowd;I&&S(I.g.gain,I.vol*U,.5)},listen(U){let I=U.matrixWorld.elements;v.x=I[12],v.y=I[13],v.z=I[14],v.rx=I[0],v.ry=I[1],v.rz=I[2]},drive(U,I,k,O,P,H,z){if(!x||!R.low)return;let W=Math.min(1,U/30),X=Math.min(1,W*.86+I*.16+(H?.08:0)),$=Math.max(0,1-X*2.4),Y=Math.max(0,X*1.9-.9),K=Math.max(0,1-$-Math.min(1,Y)),pe=O?.15+I*.1+W*.06:0;for(let[oe,ee,he]of[["low",$*.5,.9+X*.9],["mid",K,.72+X*.62],["high",Math.min(1,Y),.62+X*.45]]){let j=R[oe];j&&(S(j.s.playbackRate,he,.07),S(j.g.gain,pe*Math.sqrt(ee),.07),S(j.f.frequency,2600+I*5200+W*6e3,.1))}R.burn&&(S(R.burn.g.gain,O&&P?.2:0,P?.05:.09),S(R.burn.s.playbackRate,.92+W*.2,.1)),O&&P!==m&&V(P?"ignite":"fizzle"),m=O&&P,R.skid&&(S(R.skid.g.gain,O?Math.min(.26,Math.max(0,k-4)*.034):0,.05),S(R.skid.s.playbackRate,.9+Math.min(.3,k*.014),.08));for(let oe of["rival","rivalBurn"]){let ee=R[oe];if(!ee)continue;if(!z||!O){S(ee.g.gain,0,.1);continue}let he=N(z.at),j=Math.min(1,z.speed/30);S(ee.p.pan,he.pan,.06),S(ee.f.frequency,he.tone,.1),S(ee.g.gain,he.vol*he.vol*(oe==="rival"?.13+j*.08:z.boosting?.2:0),.08),S(ee.s.playbackRate,oe==="rival"?.68+j*.6:.88,.08)}}};return B}var Ze=i=>document.getElementById(i),Yl=new URLSearchParams(location.search),Xt=_n.clamp,Px={...be};Object.assign(be,JSON.parse(localStorage.getItem("boing.tune")||"{}"));var ma;try{ma=new Ju({canvas:Ze("view"),antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"})}catch{throw Ze("fail").hidden=!1,Ze("fail").textContent="Boing needs WebGL. Try the latest Chrome, Edge, Safari or Firefox.",new Error("no webgl")}ma.shadowMap.enabled=!0;var qn=new lr,Fe=new ln(68,1,.15,900),ni=new Hr("#fff",2.5),bt=mx(),Qe=Cg(Date.now()&65535);ni.castShadow=!0;Object.assign(ni.shadow.camera,{left:-62,right:62,top:52,bottom:-52,near:5,far:150});ni.shadow.mapSize.set(4096,4096);ni.shadow.bias=-4e-4;ni.shadow.normalBias=.09;ni.shadow.radius=5;ni.layers.enable(1);qn.add(ni,ni.target);var Dt=Ug(ma,ni),gx=Yl.get("look")||(matchMedia("(pointer: coarse)").matches?"low":"high");Dt.use(Nl[gx]?gx:"high");var mw=[Yl.get("world"),localStorage.getItem("boing.world"),"castle"].find(i=>ti[i]),Mi,ls=mw;hh(ls);var gw=new eh,xw=i=>gw.loadAsync("assets/"+i).then(e=>e.scene);var vw=new Zo(ma),Ix={},yw={},Bp=i=>yw[i]||=new qs().loadAsync(`assets/env/${i}.webp`).then(e=>{e.generateMipmaps=!0,e.minFilter=Ii,Ix[i]=e});Bp(ti[ls].env);var[xx,_w,Lx,Mw,bw]=await Promise.all(["car.glb","ball.glb","seats.glb","logo.glb","powers.glb"].map(xw)),Np={parts:[],materials:[]};Lx.updateMatrixWorld(!0);Lx.traverse(i=>{if(i.isMesh){let e=i.geometry.clone().applyMatrix4(i.matrixWorld),t=i.material.color;e.userData.keep=!0,Np.parts.push(e),Np.materials.push(Math.max(t.r,t.g,t.b)-Math.min(t.r,t.g,t.b)>.15)}});await document.fonts.load("20px Titan");var Hi=[xp(xx,Is,Dt.uniforms),xp(xx,Is,Dt.uniforms)],as=ix(_w),Wt=sx(qn,Dt),Vi=lx(bw,qn);qn.add(rs(Hi[0].group),rs(Hi[1].group),rs(as.group));var Ns=new Lt;[...Mw.children].sort((i,e)=>i.position.x-e.position.x).forEach((i,e)=>{i.traverse(t=>{t.isMesh&&(t.material=new pn({color:[ra,"#2fb8ff",Is,ra,"#2fb8ff"][e],roughness:.34,clearcoat:1,clearcoatRoughness:.07}),t.material.userData.look={kind:"vinyl",bump:.5},t.castShadow=t.receiveShadow=!0)}),i.userData.y=i.position.y,Ns.add(i)});Ns.position.set(0,2.4,0);qn.add(rs(Ns));var Sw=()=>[Hi[0].group,Hi[1].group,as.group,Ns,...Wt.all,...Vi.all],vx=(i,e,t=new q(0,3.2,0))=>vw.fromScene(i,0,.1,900,{size:e,position:t}),bp=null;async function ww(i){let[e,t,n]=i.sun,s=t*Math.PI/180,r=n*Math.PI/180;ni.color.setRGB(...e.map(h=>h/Math.max(...e))),ni.intensity=Math.max(...e),ni.position.set(Math.cos(s)*Math.cos(r),Math.sin(s),Math.cos(s)*Math.sin(r)).multiplyScalar(76),ni.updateMatrixWorld(),Jt.uSunDir.value.copy(ni.position).normalize(),Vi.sun(Jt.uSunDir.value),Jt.uSunCol.value.setRGB(...e),Jt.uPane.value=i.pane||0,Mi.tick(0),Jt.uGlow.value=0;let o=new lr,l=Mi.sky.parent;o.add(Mi.sky);let a=vx(o,256);l.add(Mi.sky);let c=Sw().filter(h=>h.visible);Mi.group.traverse(h=>{h.userData.goal&&c.push(h)}),c.forEach(h=>{h.visible=!1}),qn.environment=a.texture,await Promise.all([Dt.warm(qn,Fe),Ng()]),Jt.uBoxed.value=0,ma.shadowMap.needsUpdate=!0;let u=bp;bp=vx(qn,256),qn.environment=bp.texture,Jt.uBoxed.value=1,a.dispose(),u?.dispose(),c.forEach(h=>{h.visible=!0}),Jt.uBounce.value=i.bounce??.28,Hl=null,Jt.uGlow.value=1,Dt.exposure=i.exp,Dt.uni.uHaze.set(i.haze[0],i.haze[1],i.haze[2]||0,0),Dt.uni.uAir.setRGB(...i.air),Dt.uni.uTint.set(...i.tint),Dt.uni.uGrade.set(i.grade[0],i.grade[1],1,0),Dt.cut()}var ha=!1,Ah=null;async function Dh(i){if(ha){Ah=()=>Dh(i);return}ha=!0;try{await Tw(i),Ew()}finally{ha=!1}let e=Ah;Ah=null,e&&await e()}function Ew(){let i=[];qn.traverse(e=>{i.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1}),Fe.position.set(0,6,20),Fe.lookAt(0,2,0);try{for(let e of[null,{at:20,amount:.5},null])Dt.dof=e,Dt.shutter=.24,Dt.render(qn,Fe,1/60,_i)}finally{i.forEach(([e,t,n])=>{e.visible=t,e.frustumCulled=n}),Dt.cut()}}async function Tw(i){let e=ti[i];hh(i),await Bp(e.env),ls=i,bt.world(i),localStorage.setItem("boing.world",i),Mi&&(qn.remove(Mi.group),Mi.dispose()),Mi=Kg(i,{seats:Np,sky:Ix}),qn.add(Mi.group);{let t=[];Mi.group.traverse(n=>{n.userData.mirror&&t.push(n)}),Dt.plane=t.length?t:null}e.teams.forEach((t,n)=>{Hi[n].paint.get("paint")?.color.set(t),Vi.tint(n,t),document.body.style.setProperty("--team"+n,t)}),fh(qn),await ww(e),Ns.children[2].traverse(t=>{t.isMesh&&t.material.color.set(i==="castle"?"#35c46a":Is)});for(let t of[1,4])Ns.children[t].traverse(n=>{n.isMesh&&n.material.color.set(i==="pool"?"#8447ff":"#2fb8ff")});[...Ze("worlds").children].forEach(t=>t.setAttribute("aria-checked",t.dataset.k===i))}for(let i in ti){let e=document.createElement("button");e.innerHTML=`<img src="assets/ui/${i}.webp" alt=""><span>${ti[i].name}</span>`,e.dataset.k=i,e.setAttribute("role","radio"),e.onclick=async()=>{await Dh(i),_t==="title"&&!ha&&no()},Ze("worlds").append(e)}var Fh=ta[localStorage.getItem("boing.level")]?localStorage.getItem("boing.level"):"normal",Uh=ip(Qe,1,Fh,Date.now()%9999+1),Aw=ip(Qe,0,"hard",7),ki=Pg(Qe);function Nx(i){Fh=i,localStorage.setItem("boing.level",i),Uh.set(i),[...Ze("levels").children].forEach(e=>e.setAttribute("aria-checked",e.dataset.k===i))}for(let i in ta){let e=document.createElement("button");e.textContent=ta[i].name,e.dataset.k=i,e.setAttribute("role","radio"),e.onclick=()=>Nx(i),Ze("levels").append(e)}Nx(Fh);var $l=new Set,Sr={},bi=localStorage.getItem("boing.ballcam")==="1",Dp=[],Rw=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyE","KeyQ","KeyF"];addEventListener("keydown",i=>{i.metaKey||i.ctrlKey||i.altKey||(_t==="play"&&Rw.includes(i.code)&&i.preventDefault(),!i.repeat&&(Oh("keys"),$l.add(i.code),i.code==="Space"&&(Sr.jump=1),i.code==="KeyE"&&(Sr.power=1),fa(i.code)))});addEventListener("keyup",i=>$l.delete(i.code));addEventListener("blur",()=>{$l.clear(),Ln.clear(),(_t==="play"||_t==="replay")&&!to&&Gl()});var Ln=Ig(()=>fa("KeyF")),Cw=i=>{for(let e of["look","jump","tank"])Ze(e).classList.toggle("lit",e===i)},Nn=ux(Ze("tip"),Cw);function Oh(i){if(Nn.device!==i){Nn.device=i;for(let e of document.querySelectorAll("[data-cap]"))e.textContent=Ul[i][e.dataset.cap]?.[0]??"";document.body.classList.toggle("onpad",i==="pad")}}addEventListener("touchstart",()=>Oh("touch"),{passive:!0});Ln.on&&Oh("touch");Ze("halt").onclick=()=>Gl();addEventListener("pointerdown",i=>{_t==="replay"&&i.target.id!=="halt"&&zx(),_t==="title"&&bt.start()},!0);Ze("view").addEventListener("pointerdown",()=>Ze("view").focus());function fa(i){if(_t==="title"&&bt.start(),_t==="replay"&&(i==="Space"||i==="Enter")){zx(),Sr.jump=0;return}i==="Escape"&&(_t==="play"||_t==="replay"?Gl():_t==="pause"&&kx()),i==="KeyT"&&Jx(),i==="KeyM"&&bt.toggle(),_t==="play"&&((i==="KeyF"||i==="KeyC")&&(bi=!bi,Ph=.45,localStorage.setItem("boing.ballcam",bi?"1":"0"),Ze("look").classList.toggle("on",bi),bt.play("focus",1,bi?1:.8),bi&&Nn.did("look")),i==="KeyR"&&li==="free"&&Qe.dropBall())}var Rh=0,Sp=0,wp=!1;function yx(i){let e=Qe.input,t=(...f)=>f.some(x=>$l.has(x))?1:0,n=t("KeyW","ArrowUp")-t("KeyS","ArrowDown"),s=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft");Rh+=Xt(s-Rh,-i*(s?9:14),i*(s?9:14)),(Qe.car.ground>1||n!==Sp&&!n)&&(Sp=n);let r=Rh,o=n===Sp?0:n,l=n,a=t("Space"),c=t("ShiftLeft","ShiftRight"),u=t("KeyQ"),h=t("KeyE"),d=navigator.getGamepads?.().find(f=>f&&f.connected&&f.mapping==="standard");if(d){let f=T=>d.buttons[T]?.pressed,x=T=>Math.abs(T)<.14?0:(T-Math.sign(T)*.14)/.86,_=x(d.axes[0]),m=x(d.axes[1]),g=d.buttons[7].value-d.buttons[6].value;(_||m||d.buttons.some(T=>T.pressed))&&Oh("pad"),Math.abs(g)>.05&&(n=g),_&&(r=_),m&&(o=-m),(_||m||Math.abs(g)>.05)&&(l=-m),a||=f(0),c||=f(1),u||=f(2),h||=f(5);let w=T=>Dp[T];f(3)&&!w(3)&&fa("KeyF"),f(9)&&!w(9)&&fa("Escape"),f(8)&&!w(8)&&fa("KeyR"),f(0)&&!w(0)&&_t!=="play"&&document.querySelector("#card:not([hidden]) button, #menu:not([hidden]) #play")?.click(),Dp=d.buttons.map(T=>T.pressed)}if(Ln.on){(Ln.x||Ln.y)&&(r=Ln.x,n=Math.abs(Ln.y)<.2&&Math.abs(Ln.x)>.3?.6:Xt(Ln.y*1.5,-1,1),l=o=Ln.y,Qe.car.ground>1?wp=!0:Math.abs(Ln.y)<.2&&(wp=!1),wp&&(o=0)),a||=Ln.jump,c||=Ln.boost,h||=Ln.power;for(let f in Ln.taps)Sr[f]=1;Ln.taps={}}e.drive=Xt(n,-1,1),e.steer=Xt(r,-1,1),e.pitch=Xt(o,-1,1),e.aim=Xt(l,-1,1),e.jump=!!(a||Sr.jump),e.boost=!!c,e.drift=!!u,e.power=!!(h||Sr.power)}var Dx=+Yl.get("time")||180,_t="title",Fx="play",li="match",tr=[0,0],eo=Dx,pa=!1,Kr=0,da=1,to=Yl.has("auto"),Ks=0,Ch=JSON.parse(localStorage.getItem("boing.powers")||"{}"),Ux=['<svg viewBox="0 0 52 52"><path d="M2 20h5v18H2zM8 24l5-5 2 14-5 5zM15 24l5-5 1 14-4 5z"/><path d="M22 17h5v23h-5z"/><path d="M29 18q3-9 12-8 9 1 9 12v7q0 12-12 12h-9z"/><path d="M30 16q-1-9 7-10 7 0 7 6-6-1-9 1-3 1-5 3z"/></svg>','<svg viewBox="0 0 52 52"><path d="M3 45q2-13 12-14 8-1 12-8l4 3q-5 9-15 10-7 1-8 10z"/><path d="M26 20l7-7 9 9-7 7zM33 9q-1-5 3-6 13 1 14 14-2 4-7 2z"/></svg>','<svg viewBox="0 0 52 52"><path d="M7 21v7a19 19 0 0 0 38 0v-7H34v7a8 8 0 0 1-16 0v-7z"/><path d="M7 17h11v-7H7zM34 17h11v-7H34z"/><path d="M24 4h4v11h-4z"/></svg>','<svg viewBox="0 0 52 52"><path d="M6 5h40q3 6-4 8H12Q4 12 6 5zM11 17h31q2 6-4 7H17q-7-1-6-7zM17 28h20q2 5-3 6H22q-6-1-5-6zM22 38h11q1 6-5 10-3 0-2-3-4-2-4-7z"/></svg>','<svg viewBox="0 0 52 52"><path d="M23 50V35C14 33 8 26 8 15h7c0 8 4 13 11 13s11-5 11-13h7c0 11-6 18-15 20v15z"/><path d="M8 4h7v8H8zM37 4h7v8h-7z"/><path d="M17 7q9 13 18 0l2 3q-11 15-22 0z"/></svg>','<svg viewBox="0 0 52 52"><path fill-rule="evenodd" d="M12 5h28q8 0 8 8v26q0 8-8 8H12q-8 0-8-8V13q0-8 8-8zm14 9a12 12 0 1 0 0 24 12 12 0 0 0 0-24z"/><path d="M26 20l6 4.400-2.300 7h-7.400L20 24.400z"/></svg>'],Gi=(i,e)=>{Ze(i).hidden=!e};function wr(i){if(ha){Ah=()=>wr(i);return}li=i,tr=[0,0],eo=Dx,pa=!1,Qe.n=i==="match"?2:1,Qe.reset(),Uh.reset(),_t="play",Ns.visible=!1,Wn=null,Ze("veil").style.opacity=0,da=1,En.uParty.value=0,Gi("menu",!1),Gi("card",!1),Gi("hud",!0),Ze("hud").classList.remove("again"),Ze("clock").hidden=i==="free",Ze("gb").hidden=i!=="match",er("ga",0),er("gb",0),bt.start(),bt.music("match"),Ze("view").focus(),Rh=0,Nn.reset(),zp=Ih=0,Ze("look").classList.toggle("on",bi),Ox()}function Ox(){Qe.kickoff(),Lh(),ki.clear(),Wt.clear(),Vi.clear(),Up=!1,kl=ca=ua=0,Dt.cut(),Ks=.75,Kr=0,_t="play",Ze("hud").classList.remove("again")}var Fp=()=>Math.sin(ti[ls].sun[2]*Math.PI/180)<0?-1:1;function no(){Dt.cut(),_t="title",Ns.visible=!0,Gi("menu",!0),Gi("hud",!1),Gi("card",!1),Qe.n=1,Qe.reset();let i=Fp();Ns.rotation.y=i<0?Math.PI:0,Qe.place(9.5*i,5.2*i,i<0?.5+Math.PI:.5),Qe.ball.p.splice(0,3,-9.5*i,Pt,5.5*i),Lh(),Vi.clear(),Nn.stop(),bt.music("menu"),Ze("play").focus({focusVisible:!1})}function Pw(){if(li==="free"||ki.now-ki.first<40)return kp();bt.play("replay",1),Hp(()=>{_t="replay",Ze("big").classList.remove("on"),Wt.clear(),Vi.clear(),Op=0,Dt.cut(),En.uParty.value=0,Ze("hud").classList.add("again");{let e=Qe.scored>0;er("by",li==="match"?e?"Your goal":"Rival\u2019s goal":"Your goal"),Ze("rep").style.setProperty("--who",ti[ls].teams[e?0:1])}let i=Bx;$e={t:Math.max(ki.first,i-165),at:i,end:Math.min(ki.now-2,i+40),who:Qe.n>1&&Qe.ball.by||0,side:Qe.ball.p[2]>0?-1:1,dir:Qe.scored,look:null,shot:(tr[0]+tr[1])%2,cheered:!1}})}function kp(){if(li==="run"&&eo<=0||pa)return Hx();_t==="replay"&&(En.uParty.value=0),Ox()}function zx(){_t==="replay"&&!Wn&&Hp(kp)}var Wn=null,$e=null,Bx=0,Hp=i=>{Wn={t:0,fn:i}};function Iw(i){if(Wn){if(Wn.t+=i/.24,Wn.t>=1&&Wn.fn){let e=Wn.fn;if(Wn.fn=null,e(),!Wn)return}{let e=Math.min(2,Wn.t),t=e<1?1-(1-e)**2:1+(e-1)**2;Ze("veil").style.opacity=1,Ze("veil").style.setProperty("--w",(t-1).toFixed(3))}Wn.t>=2&&(Wn=null,Ze("veil").style.opacity=0)}}var Lw=`Models
Football: Smirnoff Alexander (CC BY 3.0), edited
Stadium seats: Zsky (CC BY 3.0), edited

Sounds and music
Made with AI, using OpenAI

Light, skies and surfaces: Poly Haven (CC0)
Lettering: Titan One (OFL)
Three.js (MIT)`;function zh(i,e,t){Ze("card").classList.remove("long","pairs","guide"),Ze("ct").textContent=i,Ze("cs").textContent=e,Ze("cs").hidden=!e,Ze("keys").innerHTML="",Ze("cb").replaceChildren(...t.map(([n,s],r)=>{let o=document.createElement("button");return o.textContent=n,r||(o.className="big"),o.onclick=s,o})),Gi("card",!0),Ze("cb").firstChild.focus({focusVisible:!1})}function Vp(i){zh("How to play","",[["Got it",i]]),Ze("card").classList.add("guide");let e=Nn.device;Ze("keys").innerHTML=`<div class="moves">${cx.filter(([t])=>Ul[e][t]).map(([t,n])=>`<div class="caps">${Mp(e,t)}</div><div>${n}</div>`).join("")}</div><div class="powers">${js.map((t,n)=>`<i>${Ux[n]}</i><div><b>${t.name}</b><span>${t.does}</span></div>`).join("")}</div>`}function Gl(){_t!=="pause"&&(Fx=_t),_t="pause",bt.pause(!0);let i=(e,t,n)=>[e+(t?" on":" off"),()=>{n(),Gl()}];zh("Paused","",[["Keep playing",kx],i("Sound",bt.on,bt.toggle),i("Music",bt.musicOn,bt.toggleMusic),["How to play",()=>Vp(Gl)],["Start again",()=>{bt.pause(!1),wr(li)}],["Menu",()=>{bt.pause(!1),no()}]]),Ze("card").classList.add("pairs")}function kx(){bt.pause(!1),Gi("card",!1),_t=Fx,Ze("view").focus(),Nh=performance.now()}function Hx(){_t="over",Gi("hud",!1),Gi("card",!1);let[i,e]=tr,t=li==="run"?i>0:i>e,n,s;if(En.uParty.value=t?1:0,bt.duck(.12,6),bt.play("final",1),setTimeout(()=>{_t==="over"&&(bt.play(t?"win":"lose",1),bt.play(t?"cheer":"aww",.8))},1700),setTimeout(()=>{_t==="over"&&bt.music("menu")},6200),li==="run"){let r=Math.max(i,+localStorage.getItem("boing.best")||0);n=i===1?"1 goal":i+" goals",s=i&&i>=r?"Your best yet":"Best is "+r,localStorage.setItem("boing.best",r)}else{let r="boing.row."+Fh,o=t?(+localStorage.getItem(r)||0)+1:0;localStorage.setItem(r,o),n=t?"You win":e-i===1?"So close":"They win",s=`${i} to ${e}`+(o>1?`. ${o} in a row`:"")}zh(n,s,[["Again",()=>wr(li)],["Menu",no]])}Ze("who").onclick=()=>{Gi("menu",!1),zh("Credits",Lw,[["Back",no]]),Ze("card").classList.add("long")};Ze("how").onclick=()=>{Gi("menu",!1),Vp(no)};Ze("play").onclick=()=>wr("match");Ze("solo").onclick=()=>wr("run");Ze("free").onclick=()=>wr("free");{let i=null,e=n=>n.target.closest?.("button"),t=n=>{let s=e(n);s&&s!==i&&bt.play("move",1),i=s};addEventListener("pointerover",t),addEventListener("focusin",n=>{n.target.matches?.(":focus-visible")&&t(n)}),addEventListener("click",n=>{let s=e(n);s&&!s.closest("#hud")&&bt.play(/^(Back|Menu|Got it)$/.test(s.textContent)?"back":"pick",1)},!0)}document.addEventListener("visibilitychange",()=>bt.sleep(document.hidden));var Wl=0,_x=-9,Ep=99,Mx=1;function Nw(){for(let i of Qe.events){let{kind:e,x:t,y:n,z:s,power:r,extra:o,who:l}=i,a=l===0,c=Qe.cars[l],u=a?1:Xt(16/(Math.hypot(t-Qe.car.p[0],s-Qe.car.p[2])+1),.12,.8),h=(x,_,m)=>bt.play(x,_,m,a?null:[t,n,s]);e==="hit"&&(Wl=r,Vx(r,t,n,s,o),r>9&&a&&(Ls=Math.min(.25,r*.006))),e==="bounce"&&(uh(t,n,s,Math.min(1.1,r*.036)),as.hit(r*.8,...o),Math.abs(t)>47?r>3&&bt.play("net",Math.min(1,r*.06),1,[t,n,s]):r>2&&bt.play(r>14?"big":"bounce",r>14?Math.min(1.1,.5+r*.018):.18+r*.06,1.1-Math.min(.2,r*.009),[t,n,s]),Math.abs(t)>42&&Math.abs(t)<47&&Math.abs(s)<7.5+6&&Math.abs(o[0])>.4&&r>9&&!Qe.scored&&_i-_x>9&&(_x=_i,bt.play("ooh",.9))),e==="land"&&(uh(c.p[0],c.p[1]-Qn,c.p[2],Math.min(.7,.2+r*.3)),h(r>1.1?"thump":"land",Math.min(1,.3+r*.45)),Wt.puff(t,n-.8,s,6,6,.3,"#ffffff",.8)),e==="bump"&&(uh(t,n,s,Math.min(.9,r*.045)),h("bump",Math.min(1,.15+r*.045))),e==="crash"&&(h("crash",Math.min(1.1,.35+r*.032)),Wt.puff(t,n,s,10,7,.28,"#ffffff",3),Ls=Math.min(.3,r*.01)),(e==="jump"||e==="roll")&&(h(e,1),Wt.puff(t,n-.7,s,5,4,.25,"#ffffff",.5),a&&!to&&(Nn.did("jump"),(e==="roll"||r>1.1)&&Nn.did("twice")));let d=ti[ls].teams[a?0:1];e==="punch"&&(h("punch",1),Wt.puff(t,n,s,6,4,.26,"#ffffff",1)),e==="punchHit"&&(h("punchHit",1),Tp(r,t,n,s,o,a,d)),e==="punchCar"&&(h("punchHit",.9,.85),Wt.puff(t,n,s,12,8,.28,"#ffffff",3),Ls=.25*u),e==="rope"&&h("rope",1),e==="ropeStick"&&(h("ropeStick",1),as.hit(7,0,1,0),Wt.puff(t,n,s,5,3,.2,"#ffffff",1)),e==="ropeOff"&&(h("ropeOff",1),Wt.puff(t,n,s,6,5,.2,"#ffffff",1.5)),e==="magnet"&&h("magnet",1),e==="magKick"&&(h("magKick",1),Math.hypot(t-c.p[0],s-c.p[2])<9&&(Wl=26,as.hit(20,...c.f),Wt.puff(t-c.f[0]*1.5,n,s-c.f[2]*1.5,9,6,.24,"#ffffff",1.5),a&&(Ls=.14))),e==="twister"&&(h("twister",1),Wt.puff(t,.5,s,10,6,.34,"#ffffff",2)),e==="windGot"&&as.hit(8,0,1,0),e==="windCar"&&Wt.puff(t,n,s,10,7,.28,"#ffffff",3),e==="windEnd"&&Wt.puff(t,1.5,s,14,7,.36,"#ffffff",3),e==="stretch"&&h("stretch",1,2.3),e==="fling"&&(h("fling",1),Wt.puff(t,n-.5,s,16,6,.34,"#ffffff",1.5),Wt.bits(t,.6,s,14,d),a&&(Ls=.2,Vl=Math.max(Vl,90))),e==="slingHit"&&(h("punchHit",1,.9),Tp(r,t,n,s,o,a,d)),e==="jelly"&&(h("jelly",1),Vi.wobble(5,[.6,0,.4]),Wt.puff(t,n,s,12,7,.26,"#ffb3c4",2)),e==="jellyHit"&&(h("jellyHit",1),Vi.burst(t,n,s,Qe.ball.v),Tp(r,t,n,s,o,a,"#ff4f78")),e==="jellyEnd"&&(h("jellyHit",.45,1.25),Vi.burst(t,n,s,[0,0,0])),a&&e==="wait"&&(r&&Ww("Too far",1.1),Ze("pow").classList.remove("no"),Ze("pow").offsetWidth,Ze("pow").classList.add("no"));let f=["punch","rope","magnet","twister","stretch","jelly"].indexOf(e);if(a&&f>=0&&(Ch[f]=(Ch[f]||0)+1,localStorage.setItem("boing.powers",JSON.stringify(Ch))),e==="goal"){let x=o>0;if(da=.3,Kr=1.9,Bx=ki.now,x||li==="match"){let _=x?0:1,m=x?"ga":"gb";tr[_]++,er(m,tr[_]),Ze(m).classList.add("up"),setTimeout(()=>Ze(m).classList.remove("up"),260);let g=Ze("big");g.style.setProperty("--who",ti[ls].teams[_]),g.textContent=g.dataset.t=x?"Goal!":"Oh no!",g.classList.toggle("sad",!x),g.classList.remove("on"),g.offsetWidth,g.classList.add("on")}Gx(t,n,s,x)}}}function Tp(i,e,t,n,s,r,o){Wl=i,as.hit(i*1.2,...s),Wt.puff(e,t,n,14,9,.3,"#ffffff",2.5,.8),Wt.bits(e,Math.max(.6,t),n,16,o),r&&(Ls=.28,da=.22)}function Vx(i,e,t,n,s,r=1){as.hit(i,...s),Math.abs(e)<45&&Wt.puff(e-s[0]*.5,t-s[1]*.5,n-s[2]*.5,Math.min(6,1+i*.2),6,.15+i*.004,"#ffffff",1.2,.6),bt.play(i<6?"tap":i<19?"hit":"slam",(i<6?.3+i*.1:i<19?.4+i*.032:Math.min(1.15,.6+i*.016))*r,1,[e,t,n])}function Gx(i,e,t,n,s=1){En.uParty.value=n?1:.6,s===1&&(bt.duck(.18,3),bt.play(n?"goalUs":"goalThem",1)),bt.play(n?"cheer":"aww",s);let r=ti[ls].teams[n?0:1],o=Math.sign(i);Wt.burst(o*(46+.6),Xt(e,2.6,5),t*.7,r),Wt.confetti(i,e,t,Math.sign(i),[...Array(3).fill(ti[ls].teams[n?0:1]),"#fff6e6","#2fb8ff","#ff5a5f"],n?1:.6)}var xi=new q,bh=new q,os=new q(0,1,0),yr=new q(1,0,0),Cn=new q,an=new q,Sh=[0,0,0],Up=!1,Ls=0,Vl=68,Ph=0,ca=0,ua=0,kl=0;function Dw(i,e,t){let n=Qe.car,s=Math.hypot(...n.v),r=n.ground>1;an.set(r?n.n[0]:0,r?n.n[1]:1,r?n.n[2]:0),os.lerp(an,1-Math.exp(-(r?5.5:3)*i)).normalize();let o=bi||Qe.scored,l=yi.copy(t).sub(e).dot(os),a=Math.sqrt(Math.max(0,yi.lengthSq()-l*l)),c=o?Xt(Math.atan2(l-1,a)/.9,0,1):0;if(o)Cn.copy(yi).addScaledVector(os,-l).normalize(),a<5&&Cn.lerp(yr,1-_n.smoothstep(a,1.2,5));else if(Cn.set(...n.f),s>5){an.set(...n.v).divideScalar(s);let d=an.dot(Cn)<-.3;r?d||Cn.lerp(an,.35):Cn.copy(an)}Cn.addScaledVector(os,-Cn.dot(os)),Cn.lengthSq()<.02&&Cn.copy(yr),Cn.normalize(),Up||(yr.copy(Cn),os.set(0,1,0)),yr.lerp(Cn,1-Math.exp(-(Qe.scored&&!bi?2.4:bi?Ph>0?17:10:Ph>0?12:r?8:3.2)*i)),Ph-=i,ca+=(c-ca)*(1-Math.exp(-6*i)),yr.addScaledVector(os,-yr.dot(os)).normalize(),kl+=((n.rope.on===2?1:0)-kl)*(1-Math.exp(-(n.rope.on===2?5:3)*i));let u=7.6+s*.035+11*kl+5.5*ca*ca,h=3.15-1.55*ca+5*kl;xi.copy(e).addScaledVector(yr,-u).addScaledVector(os,h);for(let d=0;d<3;d++){let f=tn(xi.x,xi.y,xi.z);if(f>.7)break;Di(xi.x,xi.y,xi.z,Sh),xi.x+=Sh[0]*(.7-f),xi.y+=Sh[1]*(.7-f),xi.z+=Sh[2]*(.7-f)}if(bh.copy(e).addScaledVector(yr,7).addScaledVector(os,1.5),o&&(an.copy(t),an.y=Xt(an.y,e.y-2,e.y+9),bh.lerp(an,Xt(12/Math.max(12,e.distanceTo(t)),.25,.6))),Vl+=((n.boosting?80:68+Math.min(s,30)*.24)-Vl)*(1-Math.exp(-5*i)),Ls*=Math.exp(-7*i),Ls>.004&&(xi.x+=(Math.random()-.5)*Ls,xi.y+=(Math.random()-.5)*Ls),Fe.position.copy(xi),Fe.up.copy(os),Fe.lookAt(bh),Fe.fov=Vl*(Fe.aspect<1.3?1.15:1),Fe.updateProjectionMatrix(),Up=!0,bi){let d=_=>{yi.copy(bh).lerp(t,_),Fe.lookAt(yi),Fe.updateMatrixWorld(),mn.copy(t).applyMatrix4(Fe.matrixWorldInverse);let m=-mn.z,g=Math.tan(Fe.fov*Math.PI/360);return m>.5&&(Math.abs(mn.y)+Pt)/m/g<.96&&(Math.abs(mn.x)+Pt)/m/g/Fe.aspect<.94},f=0,x=1;if(d(0))x=0;else for(let _=0;_<7;_++){let m=(f+x)/2;d(m)?x=m:f=m}ua+=(x-ua)*(x>ua?1:1-Math.exp(-8*i)),d(ua)}else ua=0}var Fw=()=>Fe.aspect<1.5?1.5/Fe.aspect:1;function Uw(i){Fe.up.set(0,1,0),Fe.fov=2*Math.atan(Math.tan(17*Math.PI/180)*Fw())*180/Math.PI,Fe.position.set(Math.sin(i*.25)*4*Fp(),5.2+Math.sin(i*.4)*.3,28.5*Fp()),Fe.lookAt(0,innerHeight<480?2.9:4.1,0),Fe.updateProjectionMatrix(),Ns.children.forEach((e,t)=>{let n=Math.max(0,Math.sin(i*2.4-t*.55)),s=Math.pow(n,2)*.55;e.position.y=e.userData.y+s,e.scale.set(1+(.06-s*.12)*(n?1:.4),1-(.06-s*.12)*(n?1:.4),1)})}var Bh=i=>[i(),i(),i()],Wx=()=>new q,Gp=()=>new Yt,qx=Bh(Wx),Xx=Bh(Gp),br=Bh(Wx),Ol=Bh(Gp),Ow=Gp(),Yx=[...Qe.cars,Qe.ball],[Wi,ql,zt]=br;function Lh(){Yx.forEach((i,e)=>{qx[e].set(...i.p),Xx[e].set(...i.q)})}var bx=[0,0],Op=0,zp=0,Ih=0,Jr=0,_r=0,Nh=performance.now(),_i=0,Mr=1,Ap=1,Qs={},vi={n:0,sum:0,worst:[],late:0},Sx=1;function Xl(){Dt.size(innerWidth,innerHeight,Math.min(devicePixelRatio,2),Mr),Fe.aspect=innerWidth/innerHeight,Fe.updateProjectionMatrix()}addEventListener("resize",Xl);var wh=0,Rp=6,Cp=!1;function zw(i){if(vi.sum+=i,vi.n++,i>21&&vi.late++,vi.n<45)return;let e=vi.sum/vi.n,t=vi.late;vi.sum=vi.n=vi.late=0,!(_i<2)&&(e>18.5&&Mr>.55?(Cp&&(Rp=Math.min(60,Rp*2)),Cp=!1,wh=0,Mr=Math.max(.55,Mr*.88),Xl()):!t&&Mr<Sx?++wh>=Rp&&(wh=0,Cp=!0,Mr=Math.min(Sx,Mr*1.1),Xl()):wh=0)}var er=(i,e)=>{Qs[i]!==e&&(Qs[i]=e,Ze(i).textContent=e)},wx=(i,e)=>{e=e.toFixed(1),Qs[i]!==e&&(Qs[i]=e,Ze(i).style.strokeDashoffset=e)},zl=16.7,Pp=0;function $x(i){if(requestAnimationFrame($x),i>Pp){let s=i-Pp;Pp=i,s>3&&s<40&&(zl+=(s-zl)*(s<zl?.25:.01))}let e=Math.max(1,Math.floor(17.2/zl)),t=i-Nh;if(t<(e-.5)*zl)return;Nh=i;let n=Math.min(t/1e3,.05);document.hidden||ha||(Zx(n),t<200&&(zw(t),vi.worst.length<4e3&&vi.worst.push(t)))}var Ex=i=>Object.assign(i,{drive:0,boost:!1,jump:!1,power:!1,drift:!1});function Zx(i,e=!0){if(_t==="pause"){yx(i),Ax(),e&&Tx(i);return}_i+=i,yx(i),Iw(i);let t=_t==="play",n=_t==="replay",s=Qe.cars,r=Qe.ball,o=i;if(t){Ks>0&&Ks<=i&&bt.play("go",1),Ks=Math.max(0,Ks-i),da+=(1-da)*(1-Math.exp(-i*(Kr>1.2?.8:5))),o=i*da,_r+=o;let c=0;for(;_r>=ft&&c++<8;)_r-=ft,Ks>0?Qe.cars.forEach(u=>Ex(u.input)):(to&&Aw.think(ft),Qe.n>1&&Uh.think(ft)),Lh(),Qe.step(),Sr.jump=Sr.power=0,to||(Qe.input.jump=Qe.input.jump&&!!($l.has("Space")||Dp[0]||Ln.jump)),Nw(),ki.record(Wl),Wl=0;if(c>8&&(_r=0),Kr>0)Kr-=i,Kr<=0&&(Kr=0,Wn||Pw());else if(li!=="free"&&!Ks&&!pa&&!Wn&&!Qe.scored&&(eo-=i,eo<=0))if(eo=0,li==="match"&&tr[0]===tr[1])pa=!0;else return Hx()}else if(_t==="over")for(_r+=i;_r>=ft;)_r-=ft,Qe.cars.forEach(c=>{Ex(c.input),c.input.steer=0}),Lh(),Qe.step();if(n){o=i*($e.t>$e.at-40&&$e.t<$e.at+12?.45:1);let c=Math.floor($e.t);$e.t=Math.min($e.end,$e.t+o*60),ki.show($e.t),s=ki.cars,r=ki.ball;for(let u=c+1;u<=$e.t;u++){let h=ki.hitAt(u);if(h>1){let d=Cn.set(...r.v).normalize();Vx(h,r.p[0]-d.x*Pt,r.p[1]-d.y*Pt,r.p[2]-d.z*Pt,[d.x,d.y,d.z],.6)}}!$e.cheered&&$e.t>=$e.at&&($e.cheered=!0,Gx(...r.p,$e.dir>0,.5)),$e.t>=$e.end&&!Wn&&Hp(kp),[...s,r].forEach((u,h)=>{br[h].set(...u.p),Ol[h].set(...u.q)})}else{let c=t||_t==="over"?_r/ft:1;Yx.forEach((u,h)=>{br[h].copy(qx[h]).lerp(Cn.set(...u.p),c),Ol[h].copy(Xx[h]).slerp(Ow.set(...u.q),c)})}Hi[1].group.visible=Qe.n>1;for(let c=0;c<Qe.n;c++){let u=s[c],h=Hi[c].group;h.position.copy(br[c]),h.quaternion.copy(Ol[c]),Hi[c].update(u,u.v,o,_i),(t||n)&&Vw(c,u,br[c],o)}if(t||n)for(let c=0;c<Qe.n;c++){let u=s[c].wind;u.on&&(bx[c]+=o*40)>1&&(bx[c]%=1,Wt.puff(u.x,.4,u.z,1,5,.3,"#ffffff",2.2,.8))}if(n&&(Op>0&&!r.jelly&&Vi.burst(...r.p,r.v),Op=r.jelly),Qr>.7&&(t||n)){let c=Math.abs(zt.x)-46;c>.4&&(c+Pt>6.1||Math.abs(zt.z)+Pt>7.5-.4||zt.y+Pt>7.2-.3)&&Math.hypot(...r.v)>5&&(Qr=0)}as.group.position.copy(zt),as.update(r,Ol[2],o,_i),Lg(i,_i),Mi.tick(_i),Wt.update(o,zt.x,zt.y,zt.z,Fe.position),Vi.update(s,r,br,Ol,o,_i,_t==="title"?0:Qe.n),t?(Dw(i,Wi,zt),Xw(i)):n?Gw(i):Uw(_i);let l=s[0],a=Qe.n>1&&s[1];Fe.updateMatrixWorld(),bt.listen(Fe),bt.drive(Math.hypot(...l.v),l.boosting?1:Math.abs(Qe.input.drive),l.ground>1?l.slip:0,t,!!l.boosting,l.ground<2,a?{at:a.p,speed:Math.hypot(...a.v),boosting:a.boosting}:null),bt.swell(t?1+1.1*_n.smoothstep(Math.abs(zt.x),46*.55,46):_t==="title"?.45:.8),Ax(),e&&Tx(i)}var Ip=Dt.U.uGone.value,Lp={x:0,y:0,z:0,w:0},Hl=null;function Bw(i){for(let e of[-1,1]){let t=0;if(_t==="play")for(let n=0;n<18;n++){let s=n/20,r=(Fe.position.x+(Wi.x-Fe.position.x)*s)*e,o=Fe.position.y+(Wi.y-Fe.position.y)*s,l=Fe.position.z+(Wi.z-Fe.position.z)*s,a=Math.abs(l),c=l<0?1:2;if(r>46+.8||Math.hypot(r-46,o-7.2-1.17)<2&&a<7.5+1)t=3;else if(Math.hypot(r-46,a-7.5-1.17)<2.1&&o<7.2+2.5)t|=c;else if(r>40-1.6&&r<=46&&Math.abs(a-7.5-1)<1.9){let u=Math.min(0,r-46),h=Math.asin(Xt(1+u/6,0,1));o<6*(1-Math.cos(h))+2.1&&(t|=c)}}for(let n of[1,2]){let s="xyzw"[(e>0?2:0)+n-1];Lp[s]=t&n?.35:Lp[s]-i,Ip[s]=Lp[s]>0?1:0}}if(!Hl){Hl=[];let e=new Pn;Mi.group.traverse(t=>{t.userData.goal&&t.castShadow&&(e.setFromObject(t),Hl.push([t,e.min.x>0?2:0,e.min.z>0?2:e.max.z<0?1:3]))})}for(let[e,t,n]of Hl){let s=Ip[t?"z":"x"],r=Ip[t?"w":"y"];e.castShadow=!(n===1?s:(n===2||s)&&r)}}function kw(){let i=[br[2],...br.slice(0,Qe.n)].map(n=>Fe.position.distanceTo(n)),e=i[0],t=i.filter(n=>n>6&&n<e+34);return $e.near=($e.near??Math.min(...t,e))+(Math.min(...t,e)-($e.near??0))*.12,$e.far=($e.far??Math.max(...t,e))+(Math.max(...t,e)-($e.far??0))*.12,{at:$e.near,far:$e.far,amount:.64}}function Tx(i){Hw(),Bw(i),Dt.U.uNear.value.set(zt.x,zt.y,zt.z,1),Dt.U.uMe.value.set(Wi.x,Wi.y,Wi.z,_t==="play"?1:0),Qr+=i,Dt.U.uNet.value.set(zt.x,zt.y,zt.z,Qr<3?2.1*(1-Math.exp(-Qr*26))*Math.exp(-Qr*1.9)*(.45+.55*Math.cos(Qr*9)):0),Dt.ball=Object.assign(as.group.position,{r:Pt}),Dt.shutter=_t==="replay"?.26:.24,Dt.tidy=_t==="replay"?.85:0,Dt.dof=_t==="replay"&&$e?kw():_t==="title"?{at:28.5,amount:.5}:null,Dt.render(qn,Fe,i,_i)}var on=new q,Bl=[0,1,0];function Hw(){Fe.updateMatrixWorld();let i=Dt.uni;for(let e=0;e<2;e++){let t=Hi[e].group,n=t.visible;if(i.uCars[e].w=n?1:0,!n)continue;i.uCarC[e].copy(Hi[e].paint.get("paint").color),t.updateMatrixWorld(),on.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Fe.matrixWorldInverse),i.uCars[e].set(on.x,on.y,on.z,1);let s=t.matrixWorld.elements;i.uCarF[e].set(s[0],s[1],s[2]).transformDirection(Fe.matrixWorldInverse),i.uCarU[e].set(s[4],s[5],s[6]).transformDirection(Fe.matrixWorldInverse),on.set(-3.1,-.55,0).applyMatrix4(t.matrixWorld).applyMatrix4(Fe.matrixWorldInverse),i.uFlame[e].set(on.x,on.y,on.z,Hi[e].burn*(1.1+.5*Math.sin(_i*71))),Hi[e].hubs.forEach((r,o)=>{let l=e*4+o;on.setFromMatrixPosition(r.matrixWorld);let a=tn(on.x,on.y,on.z);Di(on.x,on.y,on.z,Bl),on.x-=Bl[0]*a,on.y-=Bl[1]*a,on.z-=Bl[2]*a,on.applyMatrix4(Fe.matrixWorldInverse),i.uTyre[l].set(on.x,on.y,on.z,Xt(1-(a-.74)/.3,0,1)),i.uTyreN[l].set(...Bl).transformDirection(Fe.matrixWorldInverse)})}}var Qr=9,la=[0,0],Eh=[new q,new q],Th=new q;function Vw(i,e,t,n){let s=e.boosting,r=s||e.slip>5&&e.ground>1,o=t.distanceTo(Eh[i]);if(!r||o>6){Eh[i].copy(t),la[i]=0;return}la[i]+=Math.max(o/.42,n*40);let l=Math.min(4,Math.floor(la[i])),a=s?.35:.9,c=s?6:1.2;if(l){la[i]-=l,la[i]>1&&(la[i]=0);for(let u=0;u<l;u++){Ap=-Ap;let h=Ap*(s?.36:.85);Th.copy(Eh[i]).lerp(t,(u+1)/l),Wt.puff(Th.x-e.f[0]*c-e.u[0]*a+e.s[0]*h,Th.y-e.f[1]*c-e.u[1]*a+e.s[1]*h,Th.z-e.f[2]*c-e.u[2]*a+e.s[2]*h,1,.7,s?.2:.24,"#ffffff",.5,s?.5:.6)}s&&Wt.puff(t.x-e.f[0]*3.4-e.u[0]*.4,t.y-e.f[1]*3.4-e.u[1]*.4,t.z-e.f[2]*3.4-e.u[2]*.4,1,6,.024,"#ffb347",1.8,.45,3.5),Eh[i].copy(t)}}function Gw(i){let e=$e.dir,t=$e.who??0,n=t?ql:Wi;Cn.copy(n).sub(zt);let s=Cn.length(),r=Xt(1.7-s/26,0,1);$e.shot?Fe.position.set(e*28,1.7,$e.side*11.5):Fe.position.set(e*21,3.2,$e.side*16);{let u=_n.smoothstep(15-Fe.position.distanceTo(zt),0,9)*7;$e.dodge=$e.dodge===void 0?u:$e.dodge+(u-$e.dodge)*(1-Math.exp(-(u>$e.dodge?10:2)*i)),Fe.position.z+=$e.side*$e.dodge,Fe.position.y+=$e.dodge*.25}Fe.position.x-=e*($e.pull??0)*.7,Fe.position.z+=$e.side*($e.pull??0)*.45,an.copy(zt).addScaledVector(Cn,.48*r),an.y=Math.max(1.8,an.y*.85+.9),$e.look||($e.look=an.clone(),$e.fov=40),$e.look.lerp(an,1-Math.exp(-9*i));let o=Fe.position.distanceTo($e.look),l=Math.max(6.4,s*.8*r+4.4);an.copy(n).sub(Fe.position).normalize(),yi.copy($e.look).sub(Fe.position).normalize();let a=r>.1?2*Math.atan(Math.tan(Math.min(1.1,Math.acos(Xt(an.dot(yi),-1,1))+5.5/n.distanceTo(Fe.position)))/Fe.aspect)*57.3:0;$e.pull=Xt(($e.pull??0)+(a-58)*i*3,0,16),$e.fov+=(Xt(Math.max(a,2*Math.atan(l/o)*57.3),24,70)-$e.fov)*(1-Math.exp(-9*i)),an.copy(n).sub(Fe.position).normalize(),yi.copy(zt).sub(Fe.position).normalize();let c=Xt(1-Math.acos(Xt(an.dot(yi),-1,1))*57.3/9,0,1)*r;$e.lift=($e.lift??0)+(c*5-($e.lift??0))*(1-Math.exp(-3*i));{let u=0;for(let h of Qe.n>1?[Wi,ql]:[Wi])u=Math.max(u,Xt(1-(Math.hypot(h.x-Fe.position.x,h.z-Fe.position.z)-4)/5,0,1)*Xt((h.y+5-Fe.position.y)/3,0,1));$e.up=($e.up??u*4.5)+(u*4.5-($e.up??u*4.5))*(1-Math.exp(-6*i)),Fe.position.y+=$e.up}Fe.position.y+=$e.lift,Fe.position.x-=e*$e.lift*.8,Fe.position.distanceTo(zt)<5&&(yi.copy(Fe.position).sub(zt),yi.y=Math.max(yi.y,.5),Fe.position.copy(zt).addScaledVector(yi.normalize(),5)),Fe.up.set(0,1,0),Fe.fov=$e.fov*(Fe.aspect<1.3?1.2:1),an.copy($e.look),an.y+=o*Math.tan(Fe.fov/114.6)*.3*Xt(1.6-$e.look.y/5,0,1),Fe.lookAt(an),Fe.updateProjectionMatrix()}var mn=new q,yi=new q;function Ax(){let i=Ze("tag");if(!(_t==="play"&&Qe.n>1&&!Qe.scored)){i.style.opacity=0;return}let t=Fe.position.distanceTo(ql),n=Math.tan(Fe.fov*Math.PI/360),s=innerHeight/2/n;mn.copy(ql).applyMatrix4(Fe.matrixWorldInverse);let r=-mn.z;if(r<1||t<11){i.style.opacity=0;return}let o=innerWidth/2+mn.x/r*s,l=innerHeight/2-mn.y/r*s-1.9/r*s;mn.copy(zt).applyMatrix4(Fe.matrixWorldInverse);let a=-mn.z;if(a>1&&a<r){let h=innerWidth/2+mn.x/a*s,d=innerHeight/2-mn.y/a*s,f=(Pt+.25)/a*s;Math.abs(o-h)<f&&Math.abs(l-d)<f&&(l=Math.min(l,d-Math.sqrt(f*f-(o-h)**2)))}Math.abs(o-innerWidth/2)<150&&l<132&&(l=132);let c=o<20||o>innerWidth-20||l<30||l>innerHeight;i.style.opacity=c?0:1;let u=Xt(26/t,.62,1);i.style.transform=`translate(${o-26}px,${l-52}px) scale(${u})`,i.style.transformOrigin="50% 100%"}function Rx(i,e,t){mn.copy(e).applyMatrix4(Fe.matrixWorldInverse);let n=mn.z<0;mn.applyMatrix4(Fe.projectionMatrix);let s=mn.x,r=mn.y,o=t&&(!n||Math.abs(s)>1||Math.abs(r)>1.04);if(i.style.opacity=o?1:0,!o)return;n||(s=-s,r=-r);let l=Math.max(Math.abs(s)/.92,Math.abs(r)/.84)||1;s/=l,r/=l;let a=Math.atan2(s*innerWidth,r*innerHeight);Math.abs(s)*innerWidth<330&&(r=Math.min(r,1-250/innerHeight)),r=Math.max(r,-1+(s>.15?560:230)/innerHeight);let c=Xt((s+1)/2*innerWidth,46,innerWidth-46),u=Xt((1-r)/2*innerHeight,46,innerHeight-46);i.style.transform=`translate(${c-36}px,${u-36}px)`,i.firstElementChild.style.transform=`rotate(${a}rad)`}function Ww(i,e){er("pname",i),er("pdoes",""),Jr=e,Ze("pow").classList.add("talk")}var qw=i=>{let e=js[i.power.kind].reach;return!e||Wi.distanceTo(zt)<=e};function Xw(i){let e=Qe.power,t=Qe.car,n=Rg(t),s=n?n[0]:e.kind,r=!n&&e.charge>=1,o=qw(t),l=!((Ch[s]||0)>1);wx("arc",100-t.tank/be.tank*100),wx("parc",100-(n?n[1]:e.charge)*100);let a=Math.max(0,Math.ceil(eo));a!==Ep&&(li!=="free"&&a<11&&a>0&&a<Ep&&!pa&&bt.play("tick",a<4?1.2:.8,a<4?1.12:1),Ep=a),Mx<1&&e.charge>=1&&(bt.play("ready",1),n||(Jr=Math.max(Jr,l?0:2.2))),Mx=e.charge,er("clock",pa&&!Qe.scored?"Next goal wins":(a/60|0)+":"+String(a%60).padStart(2,"0")),Qs.kind!==s&&(Qs.kind=s,Ze("icon").innerHTML=Ux[s]),Jr-=i;let c=n&&js[s].again;(Jr<=0||r||c)&&(Jr>0&&Qs.pname==="Too far"||(er("pname",c||js[s].name),er("pdoes",r&&l?js[s].does:"")));let u=Ze("pow").classList;u.toggle("talk",Jr>0||!!c||r&&l),u.toggle("ready",r||!!c),u.toggle("far",r&&!o),u.toggle("works",!!n),Rx(Ze("arrow"),zt,!0),Rx(Ze("arrow2"),ql,Qe.n>1&&!Qe.scored),Ze("arrow").classList.toggle("new",!Nn.known.look);let h=Ze("lock"),d=-mn.copy(zt).applyMatrix4(Fe.matrixWorldInverse).z,f=r&&o&&js[s].reach&&!Qe.scored&&d>3&&!Ks;if(Qs.aim!==f&&(Qs.aim=f,h.classList.toggle("on",f)),f){let m=innerHeight/2/Math.tan(Fe.fov*Math.PI/360)/d;h.style.transform=`translate(${(innerWidth/2+mn.x*m).toFixed(1)}px,${(innerHeight/2-mn.y*m).toFixed(1)}px)`;let g=Math.max(30,(Pt+.45)*m);h.style.setProperty("--w",g.toFixed(1)+"px")}if(to||Qe.scored){Qe.scored&&Nn.stop();return}Ks||(zp+=i);let x=Math.hypot(...t.v);Ih=Ze("arrow").style.opacity==="1"?Ih+i:0,x>6&&Nn.did("drive"),t.boosting&&t.tank<2.6&&Nn.did("boost"),Qe.input.drift&&t.slip>3&&Nn.did("drift"),t.onLine&&t.tank>1.5&&t.tank<2.9&&Nn.known.boost&&!Qe.input.boost&&Nn.did("lines"),Nn.step(i,{time:zp,speed:x,ground:t.ground>1,tank:t.tank/be.tank,lost:Ih,locked:bi,far:Wi.distanceTo(zt),high:zt.y,turning:Math.abs(Qe.input.steer)>.8})}var jx=[["driveSpeed","Drive speed",12,30],["topSpeed","Boost speed",20,45],["push","Acceleration",8,40],["boostPush","Boost power",5,30],["turnSlow","Turning, slow",.1,.4],["turnFast","Turning, fast",.02,.12],["grip","Grip",4,40],["driftGrip","Drift grip",1,12],["gravity","Gravity",6,22],["jump","Jump",2,9],["airTurn","Air turning",2,9],["ballGravity","Ball weight",4,20],["ballBounce","Ball bounce",.3,.9],["hitPush","Hit power",0,1.5],["powerTime","Seconds per power",2,30]];function Jx(){let i=Ze("tune");if(i.hidden=!i.hidden,i.hidden)return;i.replaceChildren(...jx.map(([t,n,s,r])=>{let o=document.createElement("label");o.innerHTML=`<span>${n}</span><output>${+be[t].toFixed(3)}</output><input type="range" min="${s}" max="${r}" step="${(r-s)/100}" value="${be[t]}">`;let l=o.lastChild;return l.oninput=()=>{be[t]=+l.value,o.children[1].textContent=+be[t].toFixed(3),Cx()},l.onchange=()=>l.blur(),o}));let e=document.createElement("button");e.textContent="Put back",e.onclick=()=>{Object.assign(be,Px),Cx(),i.hidden=!0,Jx(),e.blur()},i.append(e)}var Cx=()=>localStorage.setItem("boing.tune",JSON.stringify(Object.fromEntries(jx.map(([i])=>[i,be[i]]).filter(([i,e])=>e!==Px[i]))));Xl();await Dh(ls);no();!matchMedia("(pointer: coarse)").matches&&!navigator.connection?.saveData&&setTimeout(()=>{for(let i in ti)i!==ls&&(hh(i),Bp(ti[i].env))},3e3);Ze("load").style.cssText="opacity:0;pointer-events:none";setTimeout(()=>Ze("load").remove(),450);window.boing={sound:bt,pipe:Dt,TIERS:Nl,fit:Xl,sim:Qe,start:wr,title:no,setWorld:Dh,tick:Zx,cost:vi,renderer:ma,cam:Fe,scene:qn,get state(){return _t},get score(){return tr},get mode(){return li},replay:ki,rival:Uh,gear:Vi,coach:Nn,guide:Vp,look:i=>{i!==bi&&fa("KeyF")},set clock(i){eo=i},get ratio(){return Mr},soft:En,setAuto:i=>{to=i}};to&&wr(Yl.get("mode")||"match");requestAnimationFrame(i=>{Nh=i,$x(i)});
