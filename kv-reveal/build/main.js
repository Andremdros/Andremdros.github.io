import{teach as c1}from"/kv-reveal/hand.js";var Dd=0,Au=1,Nd=2;var Ba=1,Fd=2,Nr=3,ms=0,Nn=1,wt=2,Gs=0,Fr=1,Ru=2,Cu=3,Pu=4,Bn=5;var Ws=100,Ud=101,Od=102,Bd=103,Tl=104,gs=200,An=201,zd=202,kd=203,Iu=204,Fn=205,Hd=206,Vd=207,Gd=208,Wd=209,qd=210,Xd=211,Yd=212,$d=213,Zd=214,Wo=0,qo=1,Xo=2,Sr=3,Yo=4,$o=5,Zo=6,Ko=7,Lu=0,Kd=1,Jd=2,Ti=0,Du=1,Nu=2,Fu=3,Uu=4,Ou=5,Bu=6,zu=7,mu="attached",jd="detached",ku=300,Ki=301,xs=302,qs=303,za=304,ls=1e3,Mi=1001,Jo=1002,Ct=1003,Al=1004;var Hu=1005;var Tt=1006,Qd=1007;var yn=1008;var Xn=1009,Vu=1010,Gu=1011,Ur=1012,Rl=1013,Yn=1014,dn=1015,nn=1016,Cl=1017,Pl=1018,Xs=1020,Wu=35902,qu=35899,Xu=1021,Yu=1022,Rn=1023,wi=1026,Ai=1027,Ys=1028,Il=1029,vs=1030,Ll=1031;var Dl=1033,ka=33776,Ha=33777,Va=33778,Ga=33779,Nl=35840,Fl=35841,Ul=35842,Ol=35843,Bl=36196,zl=37492,kl=37496,Hl=37488,Vl=37489,Wa=37490,Gl=37491,Wl=37808,ql=37809,Xl=37810,Yl=37811,$l=37812,Zl=37813,Kl=37814,Jl=37815,jl=37816,Ql=37817,ec=37818,tc=37819,nc=37820,ic=37821,sc=36492,rc=36494,ac=36495,oc=36283,lc=36284,qa=36285,cc=36286;var ha=2300,jo=2301,Vo=2302,gu=2303,xu=2400,vu=2401,_u=2402;var ef=3200;var $u=0,tf=1,Cn="",Dn="srgb",da="srgb-linear",fa="linear",Et="srgb";var Go=7680;var nf=519,sf=512,rf=513,af=514,Zu=515,of=516,lf=517,Ku=518,Ju=519,cf=35044;var ju="300 es",ti=2e3,pa=2001;function Am(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rm.Float16Array=Float16Array);function Cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){let i=ma("canvas");return i.style.display="block",i}var Kh={},br=null;function Qu(...i){let e="THREE."+i.shift();br?br("log",e,...i):console.log(e,...i)}function hf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=hf(i);let e="THREE."+i.shift();if(br)br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=hf(i);let e="THREE."+i.shift();if(br)br("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Si(...i){let e=i.join(" ");e in Kh||(Kh[e]=!0,Ke(...i))}function df(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ff={[Wo]:Wo,[Xo]:Zo,[Yo]:Yo,[Sr]:$o,[qo]:qo,[Zo]:Xo,[Ko]:Ko,[$o]:Sr},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,Qo=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Pm(i,e){return(i%e+e)%e}function Vc(i,e,t){return(1-t)*i+t*e}function uc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Im(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],d=r[a+0],h=r[a+1],f=r[a+2],v=r[a+3];if(p!==v||l!==d||c!==h||u!==f){let m=l*d+c*h+u*f+p*v;m<0&&(d=-d,h=-h,f=-f,v=-v,m=-m);let x=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);x=Math.sin(x*M)/b,o=Math.sin(o*M)/b,l=l*x+d*o,c=c*x+h*o,u=u*x+f*o,p=p*x+v*o}else{l=l*x+d*o,c=c*x+h*o,u=u*x+f*o,p=p*x+v*o;let M=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=M,c*=M,u*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],d=r[a+1],h=r[a+2],f=r[a+3];return e[t]=o*f+u*p+l*h-c*d,e[t+1]=l*f+u*d+c*p-o*h,e[t+2]=c*f+u*h+o*d-l*p,e[t+3]=u*f-o*p-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),d=l(n/2),h=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=d*u*p+c*h*f,this._y=c*h*p-d*u*f,this._z=c*u*f+d*h*p,this._w=c*u*p-d*h*f;break;case"YXZ":this._x=d*u*p+c*h*f,this._y=c*h*p-d*u*f,this._z=c*u*f-d*h*p,this._w=c*u*p+d*h*f;break;case"ZXY":this._x=d*u*p-c*h*f,this._y=c*h*p+d*u*f,this._z=c*u*f+d*h*p,this._w=c*u*p-d*h*f;break;case"ZYX":this._x=d*u*p-c*h*f,this._y=c*h*p+d*u*f,this._z=c*u*f-d*h*p,this._w=c*u*p+d*h*f;break;case"YZX":this._x=d*u*p+c*h*f,this._y=c*h*p+d*u*f,this._z=c*u*f-d*h*p,this._w=c*u*p-d*h*f;break;case"XZY":this._x=d*u*p-c*h*f,this._y=c*h*p-d*u*f,this._z=c*u*f+d*h*p,this._w=c*u*p+d*h*f;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],d=n+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new U,Jh=new en,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],d=n[2],h=n[5],f=n[8],v=s[0],m=s[3],x=s[6],M=s[1],b=s[4],E=s[7],R=s[2],y=s[5],g=s[8];return r[0]=a*v+o*M+l*R,r[3]=a*m+o*b+l*y,r[6]=a*x+o*E+l*g,r[1]=c*v+u*M+p*R,r[4]=c*m+u*b+p*y,r[7]=c*x+u*E+p*g,r[2]=d*v+h*M+f*R,r[5]=d*m+h*b+f*y,r[8]=d*x+h*E+f*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,d=o*l-u*r,h=c*r-a*l,f=t*p+n*d+s*h;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=p*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new nt,jh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){let i={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[da]:{primaries:e,whitePoint:n,transfer:fa,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var xt=Dm();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=ma("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nm=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=$s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Fm=0,Xc=new U,an=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Tt,a=yn,o=Rn,l=Xn,c=i.DEFAULT_ANISOTROPY,u=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=$s(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=ku;an.DEFAULT_ANISOTROPY=1;var Je=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],p=l[8],d=l[1],h=l[5],f=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+h+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,E=(h+1)/2,R=(x+1)/2,y=(u+d)/4,g=(p+v)/4,w=(f+m)/4;return b>E&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=y/n,r=g/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=y/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-f)*(m-f)+(p-v)*(p-v)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-f)/M,this.y=(p-v)/M,this.z=(d-u)/M,this.w=Math.acos((c+h+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ga=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,p,d,h,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,p,d,h,f,v,m)}set(e,t,n,s,r,a,o,l,c,u,p,d,h,f,v,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=p,x[14]=d,x[3]=h,x[7]=f,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*p,f=o*u,v=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=h+f*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=f+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,h=l*p,f=c*u,v=c*p;t[0]=d+v*o,t[4]=f*o-h,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=h*o-f,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,h=l*p,f=c*u,v=c*p;t[0]=d-v*o,t[4]=-a*p,t[8]=f+h*o,t[1]=h+f*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,h=a*p,f=o*u,v=o*p;t[0]=l*u,t[4]=f*c-h,t[8]=d*c+v,t[1]=l*p,t[5]=v*c+d,t[9]=h*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,f=o*l,v=o*c;t[0]=l*u,t[4]=v-d*p,t[8]=f*p+h,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*p+f,t[10]=d-v*p}else if(e.order==="XZY"){let d=a*l,h=a*c,f=o*l,v=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=d*p+v,t[5]=a*u,t[9]=h*p-f,t[2]=f*p-h,t[6]=o*u,t[10]=v*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Om)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ss.crossVectors(n,Vn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ss.crossVectors(n,Vn)),ss.normalize(),ho.crossVectors(Vn,ss),s[0]=ss.x,s[4]=ho.x,s[8]=Vn.x,s[1]=ss.y,s[5]=ho.y,s[9]=Vn.y,s[2]=ss.z,s[6]=ho.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],d=n[9],h=n[13],f=n[2],v=n[6],m=n[10],x=n[14],M=n[3],b=n[7],E=n[11],R=n[15],y=s[0],g=s[4],w=s[8],F=s[12],P=s[1],N=s[5],H=s[9],O=s[13],k=s[2],G=s[6],Y=s[10],A=s[14],V=s[3],W=s[7],$=s[11],Z=s[15];return r[0]=a*y+o*P+l*k+c*V,r[4]=a*g+o*N+l*G+c*W,r[8]=a*w+o*H+l*Y+c*$,r[12]=a*F+o*O+l*A+c*Z,r[1]=u*y+p*P+d*k+h*V,r[5]=u*g+p*N+d*G+h*W,r[9]=u*w+p*H+d*Y+h*$,r[13]=u*F+p*O+d*A+h*Z,r[2]=f*y+v*P+m*k+x*V,r[6]=f*g+v*N+m*G+x*W,r[10]=f*w+v*H+m*Y+x*$,r[14]=f*F+v*O+m*A+x*Z,r[3]=M*y+b*P+E*k+R*V,r[7]=M*g+b*N+E*G+R*W,r[11]=M*w+b*H+E*Y+R*$,r[15]=M*F+b*O+E*A+R*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],d=e[10],h=e[14],f=e[3],v=e[7],m=e[11],x=e[15],M=l*h-c*d,b=o*h-c*p,E=o*d-l*p,R=a*h-c*u,y=a*d-l*u,g=a*p-o*u;return t*(v*M-m*b+x*E)-n*(f*M-m*R+x*y)+s*(f*b-v*R+x*g)-r*(f*E-v*y+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],d=e[10],h=e[11],f=e[12],v=e[13],m=e[14],x=e[15],M=t*o-n*a,b=t*l-s*a,E=t*c-r*a,R=n*l-s*o,y=n*c-r*o,g=s*c-r*l,w=u*v-p*f,F=u*m-d*f,P=u*x-h*f,N=p*m-d*v,H=p*x-h*v,O=d*x-h*m,k=M*O-b*H+E*N+R*P-y*F+g*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(o*O-l*H+c*N)*G,e[1]=(s*H-n*O-r*N)*G,e[2]=(v*g-m*y+x*R)*G,e[3]=(d*y-p*g-h*R)*G,e[4]=(l*P-a*O-c*F)*G,e[5]=(t*O-s*P+r*F)*G,e[6]=(m*E-f*g-x*b)*G,e[7]=(u*g-d*E+h*b)*G,e[8]=(a*H-o*P+c*w)*G,e[9]=(n*P-t*H-r*w)*G,e[10]=(f*y-v*E+x*M)*G,e[11]=(p*E-u*y-h*M)*G,e[12]=(o*F-a*N-l*w)*G,e[13]=(t*N-n*F+s*w)*G,e[14]=(v*b-f*R-m*M)*G,e[15]=(u*R-p*b+d*M)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,d=r*c,h=r*u,f=r*p,v=a*u,m=a*p,x=o*p,M=l*c,b=l*u,E=l*p,R=n.x,y=n.y,g=n.z;return s[0]=(1-(v+x))*R,s[1]=(h+E)*R,s[2]=(f-b)*R,s[3]=0,s[4]=(h-E)*y,s[5]=(1-(d+x))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(f+b)*g,s[9]=(m-M)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let c=1/a,u=1/o,p=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=p,si.elements[9]*=p,si.elements[10]*=p,t.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ti,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),f,v;if(l)f=r/(a-r),v=a*r/(a-r);else if(o===ti)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===pa)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,l=!1){let c=this.elements,u=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s),f,v;if(l)f=1/(a-r),v=a/(a-r);else if(o===ti)f=-2/(a-r),v=-(a+r)/(a-r);else if(o===pa)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new U,si=new ut,Um=new U(0,0,0),Om=new U(1,1,1),ss=new U,ho=new U,Vn=new U,ed=new ut,td=new en,cs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ed,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return td.setFromEuler(this),this.setFromQuaternion(td,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bm=0,nd=new U,ur=new en,ki=new ut,fo=new U,na=new U,zm=new U,km=new en,id=new U(1,0,0),sd=new U(0,1,0),rd=new U(0,0,1),ad={type:"added"},Hm={type:"removed"},hr={type:"childadded",child:null},Yc={type:"childremoved",child:null},$c=!0,Zc=!0,ni=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new cs,n=new en,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new nt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(id,e)}rotateY(e){return this.rotateOnAxis(sd,e)}rotateZ(e){return this.rotateOnAxis(rd,e)}translateOnAxis(e,t){return nd.copy(e).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(id,e)}translateY(e){return this.translateOnAxis(sd,e)}translateZ(e){return this.translateOnAxis(rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(na,fo,this.up):ki.lookAt(fo,na,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(ki),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),hr.child=e,this.dispatchEvent(hr),hr.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hm),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=e}};ni.DEFAULT_UP=new U(0,1,0);var vn=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),h=.02,f=.005;c.inputState.pinching&&d>h+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var vt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Pm(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Kc(a,r,e+1/3),this.g=Kc(a,r,e),this.b=Kc(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let n=pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return xt.workingToColorSpace(Tn.copy(this),e),Math.round(pt(Tn.r*255,0,255))*65536+Math.round(pt(Tn.g*255,0,255))*256+Math.round(pt(Tn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Dn){xt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Ns),ri.s===0&&(ri.h=Ns.h),Ns.s===0&&(Ns.h=ri.h);let n=Vc(ri.h,Ns.h,t),s=Vc(ri.s,Ns.s,t),r=Vc(ri.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new vt;vt.NAMES=pf;var ci=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new U,Hi=new U,Jc=new U,Vi=new U,dr=new U,fr=new U,od=new U,jc=new U,Qc=new U,eu=new U,tu=new Je,nu=new Je,iu=new Je,va=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Hi.subVectors(n,t),Jc.subVectors(e,t);let a=ai.dot(ai),o=ai.dot(Hi),l=ai.dot(Jc),c=Hi.dot(Hi),u=Hi.dot(Jc),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,h=(c*l-o*u)*d,f=(a*u-o*l)*d;return r.set(1-h-f,f,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return tu.setScalar(0),nu.setScalar(0),iu.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,n),iu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(tu,r.x),a.addScaledVector(nu,r.y),a.addScaledVector(iu,r.z),a}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Hi.subVectors(e,t),ai.cross(Hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),ai.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),fr.subVectors(r,n),jc.subVectors(e,n);let l=dr.dot(jc),c=fr.dot(jc);if(l<=0&&c<=0)return t.copy(n);Qc.subVectors(e,s);let u=dr.dot(Qc),p=fr.dot(Qc);if(u>=0&&p<=u)return t.copy(s);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(dr,a);eu.subVectors(e,r);let h=dr.dot(eu),f=fr.dot(eu);if(f>=0&&h<=f)return t.copy(r);let v=h*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(fr,o);let m=u*f-h*p;if(m<=0&&p-u>=0&&h-f>=0)return od.subVectors(r,s),o=(p-u)/(p-u+(h-f)),t.copy(s).addScaledVector(od,o);let x=1/(m+v+d);return a=v*x,o=d*x,t.copy(n).addScaledVector(dr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ia),mo.subVectors(this.max,ia),pr.subVectors(e.a,ia),mr.subVectors(e.b,ia),gr.subVectors(e.c,ia),!su(Gm,pr,mr,gr,mo)))return!1;rs.subVectors(mr,pr),as.subVectors(gr,mr),Fs.subVectors(pr,gr);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Fs.z,Fs.y,rs.z,0,-rs.x,as.z,0,-as.x,Fs.z,0,-Fs.x,-rs.y,rs.x,0,-as.y,as.x,0,-Fs.y,Fs.x,0];return su(t,pr,mr,gr,mo)?(go.crossVectors(rs,as),t=[go.x,go.y,go.z],su(t,pr,mr,gr,mo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new U,new U,new U,new U,new U,new U,new U,new U],oi=new U,po=new Yi,pr=new U,mr=new U,gr=new U,rs=new U,as=new U,Fs=new U,ia=new U,mo=new U,go=new U,Us=new U,Gm=[1,0,0,0,1,0,0,0,1];function su(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),u=n.dot(Us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Qt=new U,xo=new _e,Wm=0,bt=class extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?eh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Im(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lm(e,this.array)}};var _a=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ya=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _n=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},qm=new Yi,sa=new U,ru=new U,$i=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(ru)),this.expandByPoint(sa.copy(e.center).sub(ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xm=0,ei=new ut,au=new ni,xr=new U,Gn=new Yi,ra=new Yi,_i=new U,vo=new U,_o=new U,Nt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Am(e)?ya:_a)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return au.lookAt(e),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _n(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,Gn.min),_o.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(vo.addVectors(Gn.min,ra.min),_o.addVectors(Gn.max,ra.max),Gn.expandByPoint(vo),Gn.expandByPoint(_o)):(Gn.expandByPoint(ra.min),Gn.expandByPoint(ra.max))}Gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)_i.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_i));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)_i.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),_i.add(xr)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new U,l[F]=new U;let u=new U,p=new U,d=new U,h=new _e,f=new _e,v=new _e,m=new U,x=new U;function M(F,P,N){c[F]=c[P]=c[N]=1,u.fromBufferAttribute(n,F),p.fromBufferAttribute(n,P),d.fromBufferAttribute(n,N),h.fromBufferAttribute(r,F),f.fromBufferAttribute(r,P),v.fromBufferAttribute(r,N),p.sub(u),d.sub(u),f.sub(h),v.sub(h);let H=1/(f.x*v.y-v.x*f.y);isFinite(H)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(H),x.copy(d).multiplyScalar(f.x).addScaledVector(p,-v.x).multiplyScalar(H),o[F].add(m),o[P].add(m),o[N].add(m),l[F].add(x),l[P].add(x),l[N].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let F=0,P=b.length;F<P;++F){let N=b[F],H=N.start,O=N.count;for(let k=H,G=Math.min(e.count,H+O);k<G;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new U,R=new U,y=new U,g=new U;function w(F){y.fromBufferAttribute(s,F),g.copy(y);let P=o[F];E.copy(P),E.sub(y.multiplyScalar(y.dot(P))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),R.crossVectors(g,P);let H=R.dot(l[F])<0?-1:1;a.setXYZW(F,E.x,E.y,E.z,H)}for(let F=0,P=n.count;F<P;++F)c[F]&&w(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,p=new U;if(e)for(let d=0,h=e.count;d<h;d+=3){let f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,d=new c.constructor(l.length*u),h=0,f=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*u;for(let x=0;x<u;x++)d[f++]=c[h++]}return new bt(d,u,p)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let d=0,h=p.length;d<h;d++)u.push(p[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ou=new U,Ym=new U,$m=new nt,li=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ou.subVectors(n,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$m.getNormalMatrix(e),s=this.coplanarPoint(ou).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zm=0,us=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Fr,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Fn,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new U,lu=new U,yo=new U,Mo=new U,Tr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lu.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Mo.copy(this.origin).sub(lu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(yo),o=Mo.dot(this.direction),l=-Mo.dot(yo),c=Mo.lengthSq(),u=Math.abs(1-a*a),p,d,h,f;if(u>0)if(p=a*l-o,d=a*o-l,f=r*u,p>=0)if(d>=-f)if(d<=f){let v=1/u;p*=v,d*=v,h=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d<=-f?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c):d<=f?(p=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(lu).addScaledVector(yo,d),h}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,d=e.y-a.y,h=e.z-a.z,f=t.x-a.x,v=t.y-a.y,m=t.z-a.z,x=n.x-a.x,M=n.y-a.y,b=n.z-a.z,E=Math.abs(l),R=Math.abs(c),y=Math.abs(u),g,w,F,P,N,H,O,k,G,Y,A,V;if(E>=R&&E>=y?(F=l,H=p,G=f,V=x,l>=0?(g=c,w=u,P=d,N=h,O=v,k=m,Y=M,A=b):(g=u,w=c,P=h,N=d,O=m,k=v,Y=b,A=M)):R>=y?(F=c,H=d,G=v,V=M,c>=0?(g=u,w=l,P=h,N=p,O=m,k=f,Y=b,A=x):(g=l,w=u,P=p,N=h,O=f,k=m,Y=x,A=b)):(F=u,H=h,G=m,V=b,u>=0?(g=l,w=c,P=p,N=d,O=f,k=v,Y=x,A=M):(g=c,w=l,P=d,N=p,O=v,k=f,Y=M,A=x)),F===0)return null;let W=g/F,$=w/F,Z=1/F,ee=P-W*H,xe=N-$*H,C=O-W*G,ce=k-$*G,me=Y-W*V,de=A-$*V,he=me*ce-de*C,Ie=ee*de-xe*me,Qe=C*xe-ce*ee;if(s){if(he<0||Ie<0||Qe<0)return null}else if((he<0||Ie<0||Qe<0)&&(he>0||Ie>0||Qe>0))return null;let Ce=he+Ie+Qe;if(Ce===0)return null;let Ue=Z*(he*H+Ie*G+Qe*V);return(Ce>0?Ue<0:Ue>0)?null:this.at(Ue/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},il=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ld=new ut,Os=new Tr,So=new $i,cd=new U,bo=new U,wo=new U,Eo=new U,ud=new U,hd=new U,dd=new U,To=new _e,Ao=new _e,Ro=new _e,cu=new Je,Co=new Je,fd=new U,Po=new U,ht=class extends ni{constructor(e=new Nt,t=new il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Co.setScalar(0);for(let c=0,u=a.length;c<u;c++){let p=l[c];p!==0&&(cu.fromBufferAttribute(a[c],t),o?Co.addScaledVector(cu,p):Co.addScaledVector(cu.sub(n),p))}n.add(Co)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(So.containsPoint(Os.origin)===!1&&(Os.intersectSphere(So,cd)===null||Os.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),Os.copy(e.ray).applyMatrix4(ld),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],x=a[m.materialIndex],M=Math.max(m.start,h.start),b=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let E=M,R=b;E<R;E+=3){let y=o.getX(E),g=o.getX(E+1),w=o.getX(E+2);s=Io(this,x,e,n,c,u,p,y,g,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=f,x=v;m<x;m+=3){let M=o.getX(m),b=o.getX(m+1),E=o.getX(m+2);s=Io(this,a,e,n,c,u,p,M,b,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],x=a[m.materialIndex],M=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let E=M,R=b;E<R;E+=3){let y=E,g=E+1,w=E+2;s=Io(this,x,e,n,c,u,p,y,g,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=f,x=v;m<x;m+=3){let M=m,b=m+1,E=m+2;s=Io(this,a,e,n,c,u,p,M,b,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Km(i,e,t,n,s,r,a,o){let l;if(e.side===Nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Po);return c<t.near||c>t.far?null:{distance:c,point:Po.clone(),object:i}}function Io(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,bo),i.getVertexAttribute("position",l,wo),i.getVertexAttribute("position",c,Eo);let u=Km(i,e,t,n,bo,wo,Eo,fd);if(u){let p=new U;va.getBarycoord(fd,bo,wo,Eo,p),s&&(i.getVertexAttribute("uv",o,To),i.getVertexAttribute("uv",l,Ao),i.getVertexAttribute("uv",c,Ro),u.uv=new _e().addScaledVector(To,p.x).addScaledVector(Ao,p.y).addScaledVector(Ro,p.z)),r&&(i.getVertexAttribute("uv1",o,To),i.getVertexAttribute("uv1",l,Ao),i.getVertexAttribute("uv1",c,Ro),u.uv1=new _e().addScaledVector(To,p.x).addScaledVector(Ao,p.y).addScaledVector(Ro,p.z)),a&&(i.getVertexAttribute("normal",o,ud),i.getVertexAttribute("normal",l,hd),i.getVertexAttribute("normal",c,dd),u.normal=new U().addScaledVector(ud,p.x).addScaledVector(hd,p.y).addScaledVector(dd,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};va.getNormal(bo,wo,Eo,d.normal),u.face=d,u.barycoord=p}return u}var aa=new Je,pd=new Je,md=new Je,gd=new Je,oa=new Je,Lo=new U,uu=new $i,xd=new ut,hu=new Tr,Ma=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mu,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lo),this.boundingBox.expandByPoint(Lo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $i),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lo),this.boundingSphere.expandByPoint(Lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(s),e.ray.intersectsSphere(uu)!==!1&&(xd.copy(s).invert(),hu.copy(e.ray).applyMatrix4(xd),!(this.boundingBox!==null&&hu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(oa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,oa),n.x=oa.x,n.y=oa.y,n.z=oa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;pd.fromBufferAttribute(s.attributes.skinIndex,e),md.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(aa.copy(t),t.set(0,0,0,0)):(aa.set(t.x,t.y,t.z,1),t.set(0,0,0)),aa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=md.getComponent(r);if(a!==0){let o=pd.getComponent(r);gd.copy(aa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(gd,a)}}return t.isVector4&&(t.w=aa.w),t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends ni{constructor(){super(),this.isBone=!0,this.type="Bone"}},On=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ct,u=Ct,p,d){super(null,a,o,l,c,u,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vd=new ut,Jm=new ut,Sa=class i{constructor(e=[],t=[]){this.uuid=$s(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Jm;vd.multiplyMatrices(o,t[r]),vd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new On(t,e,e,Rn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new Ar),this.bones.push(a),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Zi=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Bs=new $i,jm=new _e(.5,.5),Do=new U,zs=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,a=new li){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],d=r[6],h=r[7],f=r[8],v=r[9],m=r[10],x=r[11],M=r[12],b=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-a,h-u,x-f,R-M).normalize(),s[1].setComponents(c+a,h+u,x+f,R+M).normalize(),s[2].setComponents(c+o,h+p,x+v,R+b).normalize(),s[3].setComponents(c-o,h-p,x-v,R-b).normalize(),n)s[4].setComponents(l,d,m,E).normalize(),s[5].setComponents(c-l,h-d,x-m,R-E).normalize();else if(s[4].setComponents(c-l,h-d,x-m,R-E).normalize(),t===ti)s[5].setComponents(c+l,h+d,x+m,R+E).normalize();else if(t===pa)s[5].setComponents(l,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=jm.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_d=new ut,sl=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(_d,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var rl=class extends us{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yd=new ut,yu=new Tr,No=new $i,Fo=new U,ba=class extends ni{constructor(e=new Nt,t=new rl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;yd.copy(s).invert(),yu.copy(e.ray).applyMatrix4(yd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let f=d,v=h;f<v;f++){let m=c.getX(f);Fo.fromBufferAttribute(p,m),Md(Fo,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(p.count,a.start+a.count);for(let f=d,v=h;f<v;f++)Fo.fromBufferAttribute(p,f),Md(Fo,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Md(i,e,t,n,s,r,a){let o=yu.distanceSqToPoint(i);if(o<t){let l=new U;yu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wa=class extends an{constructor(e=[],t=Ki,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ui=class extends an{constructor(e,t,n=Yn,s,r,a,o=Ct,l=Ct,c,u=wi,p=1){if(u!==wi&&u!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ea=class extends ui{constructor(e,t=Yn,n=Ki,s,r,a=Ct,o=Ct,l,c=wi){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ta=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rr=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],d=0,h=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _n(c,3)),this.setAttribute("normal",new _n(u,3)),this.setAttribute("uv",new _n(p,2));function f(v,m,x,M,b,E,R,y,g,w,F){let P=E/g,N=R/w,H=E/2,O=R/2,k=y/2,G=g+1,Y=w+1,A=0,V=0,W=new U;for(let $=0;$<Y;$++){let Z=$*N-O;for(let ee=0;ee<G;ee++){let xe=ee*P-H;W[v]=xe*M,W[m]=Z*b,W[x]=k,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[x]=y>0?1:-1,u.push(W.x,W.y,W.z),p.push(ee/g),p.push(1-$/w),A+=1}}for(let $=0;$<w;$++)for(let Z=0;Z<g;Z++){let ee=d+Z+G*$,xe=d+Z+G*($+1),C=d+(Z+1)+G*($+1),ce=d+(Z+1)+G*$;l.push(ee,xe,ce),l.push(xe,C,ce),V+=6}o.addGroup(h,V,F),h+=V,d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(a-u)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new ut;for(let h=0;h<=e;h++){let f=h/e;s[h]=this.getTangentAt(f,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(pt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,f))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(pt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],h*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*p+this.aX,c=d*p+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},al=class extends Cr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,p){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+p)+(l-o)/p;d*=u,h*=u,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Sd=new U,bd=new U,du=new th,fu=new th,pu=new th,ol=class extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(bd.subVectors(s[0],s[1]).add(s[0]),c=bd);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Sd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Sd),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(p),h),v=Math.pow(p.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),du.initNonuniformCatmullRom(c.x,p.x,d.x,u.x,f,v,m),fu.initNonuniformCatmullRom(c.y,p.y,d.y,u.y,f,v,m),pu.initNonuniformCatmullRom(c.z,p.z,d.z,u.z,f,v,m)}else this.curveType==="catmullrom"&&(du.initCatmullRom(c.x,p.x,d.x,u.x,this.tension),fu.initCatmullRom(c.y,p.y,d.y,u.y,this.tension),pu.initCatmullRom(c.z,p.z,d.z,u.z,this.tension));return n.set(du.calc(l),fu.calc(l),pu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Qm(i,e){let t=1-i;return t*t*e}function e0(i,e){return 2*(1-i)*i*e}function t0(i,e){return i*i*e}function ca(i,e,t,n){return Qm(i,e)+e0(i,t)+t0(i,n)}function n0(i,e){let t=1-i;return t*t*t*e}function i0(i,e){let t=1-i;return 3*t*t*i*e}function s0(i,e){return 3*(1-i)*i*i*e}function r0(i,e){return i*i*i*e}function ua(i,e,t,n,s){return n0(i,e)+i0(i,t)+s0(i,n)+r0(i,s)}var Aa=class extends Wn{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ua(e,s.x,r.x,a.x,o.x),ua(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Wn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ua(e,s.x,r.x,a.x,o.x),ua(e,s.y,r.y,a.y,o.y),ua(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends Wn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Wn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Wn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ca(e,s.x,r.x,a.x),ca(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Wn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ca(e,s.x,r.x,a.x),ca(e,s.y,r.y,a.y),ca(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(wd(o,l.x,c.x,u.x,p.x),wd(o,l.y,c.y,u.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},Mu=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:ol,CubicBezierCurve:Aa,CubicBezierCurve3:ll,EllipseCurve:Cr,LineCurve:Ra,LineCurve3:cl,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:ul,SplineCurve:Pa}),hl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Mu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ia=class extends hl{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ra(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ca(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Aa(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Cr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hs=class extends Ia{constructor(e){super(e),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ia().fromJSON(s))}return this}};function a0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=mf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=h0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,p=l;for(let d=t;d<s;d+=t){let h=i[d],f=i[d+1];h<o&&(o=h),f<l&&(l=f),h>u&&(u=h),f>p&&(p=f)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return La(r,a,t,o,l,c,0),a}function mf(i,e,t,n,s){let r;if(s===S0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ed(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ed(a/n|0,i[a],i[a+1],r);return r&&Pr(r,r.next)&&(Na(r),r=r.next),r}function ks(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Pr(t,t.next)||qt(t.prev,t,t.next)===0)){if(Na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function La(i,e,t,n,s,r,a){if(!i)return;!a&&r&&g0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?l0(i,n,s,r):o0(i)){e.push(l.i,i.i,c.i),Na(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=c0(ks(i),e),La(i,e,t,n,s,r,2)):a===2&&u0(i,e,t,n,s,r):La(ks(i),e,t,n,s,r,1);break}}}function o0(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),p=Math.min(o,l,c),d=Math.max(s,r,a),h=Math.max(o,l,c),f=n.next;for(;f!==e;){if(f.x>=u&&f.x<=d&&f.y>=p&&f.y<=h&&la(s,o,r,l,a,c,f.x,f.y)&&qt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function l0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(qt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,p=r.y,d=a.y,h=Math.min(o,l,c),f=Math.min(u,p,d),v=Math.max(o,l,c),m=Math.max(u,p,d),x=Su(h,f,e,t,n),M=Su(v,m,e,t,n),b=i.prevZ,E=i.nextZ;for(;b&&b.z>=x&&E&&E.z<=M;){if(b.x>=h&&b.x<=v&&b.y>=f&&b.y<=m&&b!==s&&b!==a&&la(o,u,l,p,c,d,b.x,b.y)&&qt(b.prev,b,b.next)>=0||(b=b.prevZ,E.x>=h&&E.x<=v&&E.y>=f&&E.y<=m&&E!==s&&E!==a&&la(o,u,l,p,c,d,E.x,E.y)&&qt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;b&&b.z>=x;){if(b.x>=h&&b.x<=v&&b.y>=f&&b.y<=m&&b!==s&&b!==a&&la(o,u,l,p,c,d,b.x,b.y)&&qt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;E&&E.z<=M;){if(E.x>=h&&E.x<=v&&E.y>=f&&E.y<=m&&E!==s&&E!==a&&la(o,u,l,p,c,d,E.x,E.y)&&qt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function c0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Pr(n,s)&&xf(n,t,t.next,s)&&Da(n,s)&&Da(s,n)&&(e.push(n.i,t.i,s.i),Na(t),Na(t.next),t=i=s),t=t.next}while(t!==i);return ks(t)}function u0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_0(a,o)){let l=vf(a,o);a=ks(a,a.next),l=ks(l,l.next),La(a,e,t,n,s,r,0),La(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function h0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=mf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(v0(c))}s.sort(d0);for(let r=0;r<s.length;r++)t=f0(s[r],t);return t}function d0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function f0(i,e){let t=p0(i,e);if(!t)return e;let n=vf(t,i);return ks(n,n.next),ks(t,t.next)}function p0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Pr(i,t))return t;do{if(Pr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);Da(t,i)&&(p<u||p===u&&(t.x>a.x||t.x===a.x&&m0(a,t)))&&(a=t,u=p)}t=t.next}while(t!==o);return a}function m0(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function g0(i,e,t,n){let s=i;do s.z===0&&(s.z=Su(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,x0(s)}function x0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Su(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function v0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function la(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&gf(i,e,t,n,s,r,a,o)}function _0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!y0(i,e)&&(Da(i,e)&&Da(e,i)&&M0(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Pr(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Pr(i,e){return i.x===e.x&&i.y===e.y}function xf(i,e,t,n){let s=Oo(qt(i,e,t)),r=Oo(qt(i,e,n)),a=Oo(qt(t,n,i)),o=Oo(qt(t,n,e));return!!(s!==r&&a!==o||s===0&&Uo(i,t,e)||r===0&&Uo(i,n,e)||a===0&&Uo(t,i,n)||o===0&&Uo(t,e,n))}function Uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oo(i){return i>0?1:i<0?-1:0}function y0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Da(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function M0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vf(i,e){let t=bu(i.i,i.x,i.y),n=bu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ed(i,e,t,n){let s=bu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var wu=class{static triangulate(e,t,n=2){return a0(e,t,n)}},bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Td(e),Ad(n,e);let a=e.length;t.forEach(Td);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ad(n,t[l]);let o=wu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Td(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ad(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ir=class i extends Nt{constructor(e=new hs([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new _n(s,3)),this.setAttribute("uv",new _n(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:b0,b,E=!1,R,y,g,w;if(x){b=x.getSpacedPoints(u),E=!0,d=!1;let se=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(u,se),y=new U,g=new U,w=new U}d||(m=0,h=0,f=0,v=0);let F=o.extractPoints(c),P=F.shape,N=F.holes;!bi.isClockWise(P)&&(P=P.reverse());for(let se=0,J=N.length;se<J;se++){let ae=N[se];bi.isClockWise(ae)&&(N[se]=ae.reverse())}function O(se){let ae=10000000000000001e-36,Ne=se[0];for(let Se=1;Se<=se.length;Se++){let $e=Se%se.length,Fe=se[$e],Ye=Fe.x-Ne.x,Ge=Fe.y-Ne.y,We=Ye*Ye+Ge*Ge,L=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ne.x),Math.abs(Ne.y)),_t=ae*L*L;if(We<=_t){se.splice($e,1),Se--;continue}Ne=Fe}}O(P),N.forEach(O);let k=N.length,G=P;for(let se=0;se<k;se++){let J=N[se];P=P.concat(J)}function Y(se,J,ae){return J||et("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(J,ae)}let A=P.length;function V(se,J,ae){let Ne,Se,$e,Fe=se.x-J.x,Ye=se.y-J.y,Ge=ae.x-se.x,We=ae.y-se.y,L=Fe*Fe+Ye*Ye,_t=Fe*We-Ye*Ge;if(Math.abs(_t)>Number.EPSILON){let tt=Math.sqrt(L),qe=Math.sqrt(Ge*Ge+We*We),Me=J.x-Ye/tt,Pt=J.y+Fe/tt,oe=ae.x-We/qe,Q=ae.y+Ge/qe,T=((oe-Me)*We-(Q-Pt)*Ge)/(Fe*We-Ye*Ge);Ne=Me+Fe*T-se.x,Se=Pt+Ye*T-se.y;let _=Ne*Ne+Se*Se;if(_<=2)return new _e(Ne,Se);$e=Math.sqrt(_/2)}else{let tt=!1;Fe>Number.EPSILON?Ge>Number.EPSILON&&(tt=!0):Fe<-Number.EPSILON?Ge<-Number.EPSILON&&(tt=!0):Math.sign(Ye)===Math.sign(We)&&(tt=!0),tt?(Ne=-Ye,Se=Fe,$e=Math.sqrt(L)):(Ne=Fe,Se=Ye,$e=Math.sqrt(L/2))}return new _e(Ne/$e,Se/$e)}let W=[];for(let se=0,J=G.length,ae=J-1,Ne=se+1;se<J;se++,ae++,Ne++)ae===J&&(ae=0),Ne===J&&(Ne=0),W[se]=V(G[se],G[ae],G[Ne]);let $=[],Z,ee=W.concat();for(let se=0,J=k;se<J;se++){let ae=N[se];Z=[];for(let Ne=0,Se=ae.length,$e=Se-1,Fe=Ne+1;Ne<Se;Ne++,$e++,Fe++)$e===Se&&($e=0),Fe===Se&&(Fe=0),Z[Ne]=V(ae[Ne],ae[$e],ae[Fe]);$.push(Z),ee=ee.concat(Z)}let xe;if(m===0)xe=bi.triangulateShape(G,N);else{let se=[],J=[];for(let ae=0;ae<m;ae++){let Ne=ae/m,Se=h*Math.cos(Ne*Math.PI/2),$e=f*Math.sin(Ne*Math.PI/2)+v;for(let Fe=0,Ye=G.length;Fe<Ye;Fe++){let Ge=Y(G[Fe],W[Fe],$e);Ie(Ge.x,Ge.y,-Se),Ne===0&&se.push(Ge)}for(let Fe=0,Ye=k;Fe<Ye;Fe++){let Ge=N[Fe];Z=$[Fe];let We=[];for(let L=0,_t=Ge.length;L<_t;L++){let tt=Y(Ge[L],Z[L],$e);Ie(tt.x,tt.y,-Se),Ne===0&&We.push(tt)}Ne===0&&J.push(We)}}xe=bi.triangulateShape(se,J)}let C=xe.length,ce=f+v;for(let se=0;se<A;se++){let J=d?Y(P[se],ee[se],ce):P[se];E?(g.copy(R.normals[0]).multiplyScalar(J.x),y.copy(R.binormals[0]).multiplyScalar(J.y),w.copy(b[0]).add(g).add(y),Ie(w.x,w.y,w.z)):Ie(J.x,J.y,0)}for(let se=1;se<=u;se++)for(let J=0;J<A;J++){let ae=d?Y(P[J],ee[J],ce):P[J];E?(g.copy(R.normals[se]).multiplyScalar(ae.x),y.copy(R.binormals[se]).multiplyScalar(ae.y),w.copy(b[se]).add(g).add(y),Ie(w.x,w.y,w.z)):Ie(ae.x,ae.y,p/u*se)}for(let se=m-1;se>=0;se--){let J=se/m,ae=h*Math.cos(J*Math.PI/2),Ne=f*Math.sin(J*Math.PI/2)+v;for(let Se=0,$e=G.length;Se<$e;Se++){let Fe=Y(G[Se],W[Se],Ne);Ie(Fe.x,Fe.y,p+ae)}for(let Se=0,$e=N.length;Se<$e;Se++){let Fe=N[Se];Z=$[Se];for(let Ye=0,Ge=Fe.length;Ye<Ge;Ye++){let We=Y(Fe[Ye],Z[Ye],Ne);E?Ie(We.x,We.y+b[u-1].y,b[u-1].x+ae):Ie(We.x,We.y,p+ae)}}}me(),de();function me(){let se=s.length/3;if(d){let J=0,ae=A*J;for(let Ne=0;Ne<C;Ne++){let Se=xe[Ne];Qe(Se[2]+ae,Se[1]+ae,Se[0]+ae)}J=u+m*2,ae=A*J;for(let Ne=0;Ne<C;Ne++){let Se=xe[Ne];Qe(Se[0]+ae,Se[1]+ae,Se[2]+ae)}}else{for(let J=0;J<C;J++){let ae=xe[J];Qe(ae[2],ae[1],ae[0])}for(let J=0;J<C;J++){let ae=xe[J];Qe(ae[0]+A*u,ae[1]+A*u,ae[2]+A*u)}}n.addGroup(se,s.length/3-se,0)}function de(){let se=s.length/3,J=0;he(G,J),J+=G.length;for(let ae=0,Ne=N.length;ae<Ne;ae++){let Se=N[ae];he(Se,J),J+=Se.length}n.addGroup(se,s.length/3-se,1)}function he(se,J){let ae=se.length;for(;--ae>=0;){let Ne=ae,Se=ae-1;Se<0&&(Se=se.length-1);for(let $e=0,Fe=u+m*2;$e<Fe;$e++){let Ye=A*$e,Ge=A*($e+1),We=J+Ne+Ye,L=J+Se+Ye,_t=J+Se+Ge,tt=J+Ne+Ge;Ce(We,L,_t,tt)}}}function Ie(se,J,ae){l.push(se),l.push(J),l.push(ae)}function Qe(se,J,ae){Ue(se),Ue(J),Ue(ae);let Ne=s.length/3,Se=M.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);Ee(Se[0]),Ee(Se[1]),Ee(Se[2])}function Ce(se,J,ae,Ne){Ue(se),Ue(J),Ue(Ne),Ue(J),Ue(ae),Ue(Ne);let Se=s.length/3,$e=M.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);Ee($e[0]),Ee($e[1]),Ee($e[3]),Ee($e[1]),Ee($e[2]),Ee($e[3])}function Ue(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Ee(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return w0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Mu[s.type]().fromJSON(s)),new i(n,e.options)}},b0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],p=e[n*3+2],d=e[s*3],h=e[s*3+1],f=e[s*3+2],v=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-p),new _e(d,1-f),new _e(v,1-x)]:[new _e(o,1-l),new _e(u,1-p),new _e(h,1-f),new _e(m,1-x)]}};function w0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tn=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=e/o,d=t/l,h=[],f=[],v=[],m=[];for(let x=0;x<u;x++){let M=x*d-a;for(let b=0;b<c;b++){let E=b*p-r;f.push(E,-M,0),v.push(0,0,1),m.push(b/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let b=M+c*x,E=M+c*(x+1),R=M+1+c*(x+1),y=M+1+c*x;h.push(b,E,y),h.push(E,R,y)}this.setIndex(h),this.setAttribute("position",new _n(f,3)),this.setAttribute("normal",new _n(v,3)),this.setAttribute("uv",new _n(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hs=class i extends Nt{constructor(e=new hs([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new _n(s,3)),this.setAttribute("normal",new _n(r,3)),this.setAttribute("uv",new _n(a,2));function c(u){let p=s.length/3,d=u.extractPoints(t),h=d.shape,f=d.holes;bi.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,x=f.length;m<x;m++){let M=f[m];bi.isClockWise(M)===!0&&(f[m]=M.reverse())}let v=bi.triangulateShape(h,f);for(let m=0,x=f.length;m<x;m++){let M=f[m];h=h.concat(M)}for(let m=0,x=h.length;m<x;m++){let M=h[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,x=v.length;m<x;m++){let M=v[m],b=M[0]+p,E=M[1]+p,R=M[2]+p;n.push(b,E,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return E0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function E0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function Rd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function T0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var _f={clone:Zs,merge:Pn},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=T0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dl=class extends lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fl=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:r=e,o=2*t-n;break;case _u:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vu:a=e,l=2*n-t;break;case _u:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,f=(n-t)/(s-t),v=f*f,m=v*f,x=-d*m+2*d*v-d*f,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,b=(-1-h)*m+(1.5+h)*v+.5*f,E=h*m-h*v;for(let R=0;R!==o;++R)r[R]=x*a[u+R]+M*a[c+R]+b*a[l+R]+E*a[p+R];return r}},gl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),p=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*u;return r}},xl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vl=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let f=(n-t)/(s-t),v=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*f;return r}let d=o*2,h=e-1;for(let f=0;f!==o;++f){let v=a[c+f],m=a[l+f],x=h*d+f*2,M=p[x],b=p[x+1],E=e*d+f*2,R=u[E],y=u[E+1],g=P0(n,t,M,R,s);r[f]=yf(g,v,b,y,m)}return r}};function yf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function C0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function P0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=yf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=C0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Bo(e.settings)&&(n.settings={inTangents:vr(e.settings.inTangents,Array),outTangents:vr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case jo:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break;case gu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Bo(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Bo(this.settings)&&(Pd(this.settings.inTangents,e),Pd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,h=p+n;for(let f=0;f!==n;++f){let v=t[p+f];if(v!==t[d+f]||v!==t[h+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=jo;var fs=class extends qn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ha;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="color";var yl=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};yl.prototype.ValueTypeName="number";var Ml=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fa=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends qn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ha;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};Sl.prototype.ValueTypeName="vector";var bl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],f=c[p+1];if(h.global&&(h.lastIndex=0),h.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mf=new bl,wl=class{constructor(e){this.manager=e!==void 0?e:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=new U,ko=new en,yi=new U,Ua=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zo,ko,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,ko,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(zo,ko,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,ko,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new U,Id=new _e,Ld=new _e,hn=class extends Ua{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Ld),t.subVectors(Ld,Id)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Lr=class extends Ua{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Vs=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _r=-90,yr=1,Dr=class extends ni{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(_r,yr,e,t);s.layers=this.layers,this.add(s);let r=new hn(_r,yr,e,t);r.layers=this.layers,this.add(r);let a=new hn(_r,yr,e,t);a.layers=this.layers,this.add(a);let o=new hn(_r,yr,e,t);o.layers=this.layers,this.add(o);let l=new hn(_r,yr,e,t);l.layers=this.layers,this.add(l);let c=new hn(_r,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,d,h),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},El=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",I0=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",L0="[^"+ih.replace("\\.","")+"]",D0=/((?:WC+[\/:])*)/.source.replace("WC",sh),N0=/(WCOD+)?/.source.replace("WCOD",L0),F0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),U0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),O0=new RegExp("^"+D0+N0+F0+U0+"$"),B0=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],Eu=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(e){let t=O0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(n)||Ho.includes(t.objectIndex)||Ho.includes(s)||Ho.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Eu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G1=new Float32Array(1);var Tu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var qi=z0();function z0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function k0(i){Math.abs(i)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),qi.floatView[0]=i;let e=qi.uint32View[0],t=e>>23&511;return qi.baseTable[t]+((e&8388607)>>qi.shiftTable[t])}function H0(i){let e=i>>10;return qi.uint32View[0]=qi.mantissaTable[qi.offsetTable[e]+(i&1023)]+qi.exponentTable[e],qi.floatView[0]}var Oa=class{static toHalfFloat(e){return k0(e)}static fromHalfFloat(e){return H0(e)}};function rh(i,e,t,n){let s=V0(n);switch(t){case Xu:return i*e;case Ys:return i*e/s.components*s.byteLength;case Il:return i*e/s.components*s.byteLength;case vs:return i*e*2/s.components*s.byteLength;case Ll:return i*e*2/s.components*s.byteLength;case Yu:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case Dl:return i*e*4/s.components*s.byteLength;case ka:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:case Ol:return Math.max(i,16)*Math.max(e,8)/4;case Nl:case Ul:return Math.max(i,8)*Math.max(e,8)/2;case Bl:case zl:case Hl:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kl:case Wa:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sc:case rc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qa:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function V0(i){switch(i){case Xn:case Vu:return{byteLength:1,components:1};case Ur:case Gu:case nn:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case Yn:case Rl:case dn:return{byteLength:4,components:1};case Wu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function W0(i){let e=new WeakMap;function t(l,c){let u=l.array,p=l.usage,d=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,p),l.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=i.HALF_FLOAT;else if(u instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let p=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,p);else{d.sort(s);let h=0;for(let f=1;f<d.length;f++){let v=d[h],m=d[f];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++h,d[h]=m)}d.length=h+1;for(let f=0,v=d.length;f<v;f++){let m=d[f];i.bufferSubData(u,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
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
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`vec3 transformedNormal = objectNormal;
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
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ig=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ug=`#ifdef USE_ANISOTROPY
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Vg=`uniform sampler2D dfgLUT;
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
}`,Gg=`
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ex=`#if defined( USE_POINTS_UV )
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
#endif`,tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sx=`#if defined( USE_MORPHCOLORS )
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
#endif`,rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fx=`#ifdef USE_NORMALMAP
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
#endif`,px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_x=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cx=`float getShadowMask() {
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
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform float backgroundBlurriness;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,Jx=`#if DEPTH_PACKING == 3200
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
}`,jx=`#define DISTANCE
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
}`,Qx=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,uv=`#define NORMAL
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
}`,hv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,fv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,xv=`#define TOON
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
}`,vv=`uniform float size;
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
}`,_v=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,bv=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:q0,alphahash_pars_fragment:X0,alphamap_fragment:Y0,alphamap_pars_fragment:$0,alphatest_fragment:Z0,alphatest_pars_fragment:K0,aomap_fragment:J0,aomap_pars_fragment:j0,batching_pars_vertex:Q0,batching_vertex:eg,begin_vertex:tg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:ag,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:ug,color_pars_fragment:hg,color_pars_vertex:dg,color_vertex:fg,common:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:gg,displacementmap_vertex:xg,emissivemap_fragment:vg,emissivemap_pars_fragment:_g,colorspace_fragment:yg,colorspace_pars_fragment:Mg,envmap_fragment:Sg,envmap_common_pars_fragment:bg,envmap_pars_fragment:wg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Ug,envmap_vertex:Tg,fog_vertex:Ag,fog_pars_vertex:Rg,fog_fragment:Cg,fog_pars_fragment:Pg,gradientmap_pars_fragment:Ig,lightmap_pars_fragment:Lg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ng,lights_pars_begin:Fg,lights_toon_fragment:Og,lights_toon_pars_fragment:Bg,lights_phong_fragment:zg,lights_phong_pars_fragment:kg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Gg,lights_fragment_maps:Wg,lights_fragment_end:qg,lightprobes_pars_fragment:Xg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:Kg,map_fragment:Jg,map_pars_fragment:jg,map_particle_fragment:Qg,map_particle_pars_fragment:ex,metalnessmap_fragment:tx,metalnessmap_pars_fragment:nx,morphinstance_vertex:ix,morphcolor_vertex:sx,morphnormal_vertex:rx,morphtarget_pars_vertex:ax,morphtarget_vertex:ox,normal_fragment_begin:lx,normal_fragment_maps:cx,normal_pars_fragment:ux,normal_pars_vertex:hx,normal_vertex:dx,normalmap_pars_fragment:fx,clearcoat_normal_fragment_begin:px,clearcoat_normal_fragment_maps:mx,clearcoat_pars_fragment:gx,iridescence_pars_fragment:xx,opaque_fragment:vx,packing:_x,premultiplied_alpha_fragment:yx,project_vertex:Mx,dithering_fragment:Sx,dithering_pars_fragment:bx,roughnessmap_fragment:wx,roughnessmap_pars_fragment:Ex,shadowmap_pars_fragment:Tx,shadowmap_pars_vertex:Ax,shadowmap_vertex:Rx,shadowmask_pars_fragment:Cx,skinbase_vertex:Px,skinning_pars_vertex:Ix,skinning_vertex:Lx,skinnormal_vertex:Dx,specularmap_fragment:Nx,specularmap_pars_fragment:Fx,tonemapping_fragment:Ux,tonemapping_pars_fragment:Ox,transmission_fragment:Bx,transmission_pars_fragment:zx,uv_pars_fragment:kx,uv_pars_vertex:Hx,uv_vertex:Vx,worldpos_vertex:Gx,background_vert:Wx,background_frag:qx,backgroundCube_vert:Xx,backgroundCube_frag:Yx,cube_vert:$x,cube_frag:Zx,depth_vert:Kx,depth_frag:Jx,distance_vert:jx,distance_frag:Qx,equirect_vert:ev,equirect_frag:tv,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:av,meshlambert_frag:ov,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:uv,meshnormal_frag:hv,meshphong_vert:dv,meshphong_frag:fv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:xv,points_vert:vv,points_frag:_v,shadow_vert:yv,shadow_frag:Mv,sprite_vert:Sv,sprite_frag:bv},$a=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rr(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Gs});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===yn&&(t.minFilter=Tt),new Dr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},fc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new ht(new Rr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ki||e.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pc(i,e,t){return new $a(i,{minFilter:yn,generateMipmaps:e,type:nn,colorSpace:da,depthBuffer:t})}function zr(i,e,t){return new lt({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Nn,blending:Gs,depthTest:!1,depthWrite:!1})}function Sf(i){return zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(i){return zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wv=256,wf=256,Ev=512,lh=class{constructor(e){this._cubeMapGenerator=new fc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(uc(6/r),16),wv),o=Math.min(2*a,wf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pc(a,!1,!1),n.texture.minFilter=Tt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tv());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ki||e.mapping===xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(uc(s),wf),Ev);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Tv(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ci={basic:{uniforms:Pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Pn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Pn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new vt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Pn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Pn([De.points,De.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Pn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Pn([De.common,De.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Pn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Pn([De.sprite,De.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Pn([De.common,De.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Pn([De.lights,De.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ci.physical={uniforms:Pn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var hc={r:0,b:0,g:0},Av=new ut,Wf=new nt;Wf.set(-1,0,0,0,1,0,0,0,1);function Rv(i,e,t,n,s,r){let a=new vt(0),o=s===!0?0:1,l,c,u=null,p=0,d=null,h=new WeakMap,f=null;function v(R){let y=R.isScene===!0?R.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Ki||g===xs||g===qs||g===za)&&R.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(R):y=e.get(y)}return y}function m(R){let y=R.background,g=h.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},h.set(R,g));let w=R.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==w){let F=y.image;if(!(F&&(y.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;f===null&&(f=new lh(i)),g.renderTarget=f.fromTexture(y,w,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function x(R){let y=!1,g=v(R);g===null?b(a,o):g&&g.isColor&&(b(g,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,y){let g=v(y);g&&g.isCubeTexture?(c===void 0&&(c=new ht(new Rr(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Zs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,F,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wf),c.material.toneMapped=xt.getTransfer(g.colorSpace)!==Et,(u!==g||p!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,p=g.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ht(new tn(2,2),new lt({name:"BackgroundMaterial",uniforms:Zs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xt.getTransfer(g.colorSpace)!==Et,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||p!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,p=g.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function b(R,y){R.getRGB(hc,nh(i)),t.buffers.color.setClear(hc.r,hc.g,hc.b,y,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(R,y=1){a.set(R),o=y,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,b(a,o)},render:x,addToRenderList:M,dispose:E}}function Cv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,H,O,k,G){let Y=!1,A=p(N,k,O,H);r!==A&&(r=A,c(r.object)),Y=h(N,k,O,G),Y&&f(N,k,O,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,E(N,H,O,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function p(N,H,O,k){let G=k.wireframe===!0,Y=n[H.id];Y===void 0&&(Y={},n[H.id]=Y);let A=N.isInstancedMesh===!0?N.id:0,V=Y[A];V===void 0&&(V={},Y[A]=V);let W=V[O.id];W===void 0&&(W={},V[O.id]=W);let $=W[G];return $===void 0&&($=d(l()),W[G]=$),$}function d(N){let H=[],O=[],k=[];for(let G=0;G<t;G++)H[G]=0,O[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:O,attributeDivisors:k,object:N,attributes:{},index:null}}function h(N,H,O,k){let G=r.attributes,Y=H.attributes,A=0,V=O.getAttributes();for(let W in V)if(V[W].location>=0){let Z=G[W],ee=Y[W];if(ee===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),Z===void 0||Z.attribute!==ee||ee&&Z.data!==ee.data)return!0;A++}return r.attributesNum!==A||r.index!==k}function f(N,H,O,k){let G={},Y=H.attributes,A=0,V=O.getAttributes();for(let W in V)if(V[W].location>=0){let Z=Y[W];Z===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor));let ee={};ee.attribute=Z,Z&&Z.data&&(ee.data=Z.data),G[W]=ee,A++}r.attributes=G,r.attributesNum=A,r.index=k}function v(){let N=r.newAttributes;for(let H=0,O=N.length;H<O;H++)N[H]=0}function m(N){x(N,0)}function x(N,H){let O=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;O[N]=1,k[N]===0&&(i.enableVertexAttribArray(N),k[N]=1),G[N]!==H&&(i.vertexAttribDivisor(N,H),G[N]=H)}function M(){let N=r.newAttributes,H=r.enabledAttributes;for(let O=0,k=H.length;O<k;O++)H[O]!==N[O]&&(i.disableVertexAttribArray(O),H[O]=0)}function b(N,H,O,k,G,Y,A){A===!0?i.vertexAttribIPointer(N,H,O,G,Y):i.vertexAttribPointer(N,H,O,k,G,Y)}function E(N,H,O,k){v();let G=k.attributes,Y=O.getAttributes(),A=H.defaultAttributeValues;for(let V in Y){let W=Y[V];if(W.location>=0){let $=G[V];if($===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){let Z=$.normalized,ee=$.itemSize,xe=e.get($);if(xe===void 0)continue;let C=xe.buffer,ce=xe.type,me=xe.bytesPerElement,de=ce===i.INT||ce===i.UNSIGNED_INT||$.gpuType===Rl;if($.isInterleavedBufferAttribute){let he=$.data,Ie=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Qe=$.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ce=0;Ce<W.locationSize;Ce++)x(W.location+Ce,he.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)m(W.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,C);for(let Ce=0;Ce<W.locationSize;Ce++)b(W.location+Ce,ee/W.locationSize,ce,Z,Ie*me,(Qe+ee/W.locationSize*Ce)*me,de)}else{if($.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)x(W.location+he,$.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let he=0;he<W.locationSize;he++)m(W.location+he);i.bindBuffer(i.ARRAY_BUFFER,C);for(let he=0;he<W.locationSize;he++)b(W.location+he,ee/W.locationSize,ce,Z,ee*me,ee/W.locationSize*he*me,de)}}else if(A!==void 0){let Z=A[V];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(W.location,Z);break;case 3:i.vertexAttrib3fv(W.location,Z);break;case 4:i.vertexAttrib4fv(W.location,Z);break;default:i.vertexAttrib1fv(W.location,Z)}}}}M()}function R(){F();for(let N in n){let H=n[N];for(let O in H){let k=H[O];for(let G in k){let Y=k[G];for(let A in Y)u(Y[A].object),delete Y[A];delete k[G]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let H=n[N.id];for(let O in H){let k=H[O];for(let G in k){let Y=k[G];for(let A in Y)u(Y[A].object),delete Y[A];delete k[G]}}delete n[N.id]}function g(N){for(let H in n){let O=n[H];for(let k in O){let G=O[k];if(G[N.id]===void 0)continue;let Y=G[N.id];for(let A in Y)u(Y[A].object),delete Y[A];delete G[N.id]}}}function w(N){for(let H in n){let O=n[H],k=N.isInstancedMesh===!0?N.id:0,G=O[k];if(G!==void 0){for(let Y in G){let A=G[Y];for(let V in A)u(A[V].object),delete A[V];delete G[Y]}delete O[k],Object.keys(O).length===0&&delete n[H]}}}function F(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Pv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Iv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Rn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Xn&&g!==dn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:E,maxSamples:R,samples:y}}function Lv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new li,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||n!==0||s;return s=d,n=p.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=u(p,d,0)},this.setState=function(p,d,h){let f=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,x=i.get(p);if(!s||f===null||f.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,b=M*4,E=x.clippingState||null;l.value=E,E=u(f,d,b,h);for(let R=0;R!==b;++R)E[R]=t[R];x.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,d,h,f){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let x=h+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,E=h;b!==v;++b,E+=4)a.copy(p[b]).applyMatrix4(M,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Ef=256,Dv=3,Nv=20,qf=256,Xf=16,Fv=3,Uv=new U,Ov=new vt,Br=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Uv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,f=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ov));let m=new Dr(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=f,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ef,uc(e))}_fromTexture(e,t){e.mapping===Ki||e.mapping===xs?this._setSize(e.image.length===0?Ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pc(e,!1,!1),n=Math.log2(e)-Dv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bv(),this._integrationMaterial=zv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Fv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Bv(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function zv(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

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
	`)}function kv(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nv}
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
	`)}function Hv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===qs||h===za)if(e.has(d)){let f=e.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let v=new $a(f.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,f=h===qs||h===za,v=h===Ki||h===xs;if(f||v){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Br(i)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return f&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Br(i)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,h){return h===qs?d.mapping=Ki:h===za&&(d.mapping=xs),d}function l(d){let h=0,f=6;for(let v=0;v<f;v++)d[v]!==void 0&&h++;return h===f}function c(d){let h=d.target;h.removeEventListener("dispose",c);let f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let f=t.get(h);f!==void 0&&(t.delete(h),f.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Vv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function Gv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let v=r.get(f);v&&(e.remove(v),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(f){let v=f.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function p(f){let v=f.index,m=f.attributes.position,x=0;if(m===void 0)return;let M=v!==null?v.count:m.count-1,b=m.count>=65535?ya:_a,E=new b(Math.ceil(M/3)*6,1),R=E.array;if(v!==null){let g=v.array;x=v.version;for(let w=0,F=0;w<M;w+=3){let P=g[w+0],N=g[w+1],H=g[w+2];R[F++]=P,R[F++]=N,R[F++]=N,R[F++]=H,R[F++]=H,R[F++]=P}}else{x=m.version;for(let g=0,w=0;g<M;g+=3){let F=g+0,P=g+1,N=g+2;R[w++]=F,R[w++]=P,R[w++]=P,R[w++]=N,R[w++]=N,R[w++]=F}}E.version=x;let y=r.get(f);y&&e.remove(y),r.set(f,E)}function d(f){let v=r.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&p(f)}else p(f);return r.get(f)}function h(){for(let f in s){let v=s[f].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function Wv(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,p*a,h),t.update(d,n,h))}function u(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,h);let v=0;for(let m=0;m<h;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xv(i,e,t){let n=new WeakMap,s=new Je;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==p){let F=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;h===!0&&(b=1),f===!0&&(b=2),v===!0&&(b=3);let E=o.attributes.position.count*b,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let y=new Float32Array(E*R*4*p),g=new ga(y,E,R,p);g.type=dn,g.needsUpdate=!0;let w=b*4;for(let P=0;P<p;P++){let N=m[P],H=x[P],O=M[P],k=E*R*4*P;for(let G=0;G<N.count;G++){let Y=G*w;h===!0&&(s.fromBufferAttribute(N,G),y[k+Y+0]=s.x,y[k+Y+1]=s.y,y[k+Y+2]=s.z,y[k+Y+3]=0),f===!0&&(s.fromBufferAttribute(H,G),y[k+Y+4]=s.x,y[k+Y+5]=s.y,y[k+Y+6]=s.z,y[k+Y+7]=0),v===!0&&(s.fromBufferAttribute(O,G),y[k+Y+8]=s.x,y[k+Y+9]=s.y,y[k+Y+10]=s.z,y[k+Y+11]=O.itemSize===4?s.w:1)}}d={count:p,texture:g,size:new _e(E,R)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];let f=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yv(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var $v={[Du]:"LINEAR_TONE_MAPPING",[Nu]:"REINHARD_TONE_MAPPING",[Fu]:"CINEON_TONE_MAPPING",[Uu]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[zu]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function Zv(i,e,t,n,s,r){let a=new Dt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Nt;u.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _n([0,2,0,0,2,0],2));let p=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(u,p),h=new Lr(-1,1,1,-1,0,1),f=null,v=null,m=!1,x,M=null,b=[],E=!1,R=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let w=0;w<b.length;w++){let F=b[w];F.setSize&&F.setSize(y,g)}},this.setEffects=function(y){b=y,E=b.length>0&&b[0].isRenderPass===!0;let g=a.width,w=a.height;b.length>0&&o===null&&(o=new Dt(g,w,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Dt(g,w,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&b.some(P=>P.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new ui(g,w),r===!0&&(c.format=Ai,c.type=Xs)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let P=0;P<b.length;P++){let N=b[P];N.setSize&&N.setSize(g,w),F&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===Ti&&b.length===0)return!1;if(M=g,g!==null){let w=g.width,F=g.height;(a.width!==w||a.height!==F)&&this.setSize(w,F)}return E===!1&&y.setRenderTarget(a),x=y.toneMapping,y.toneMapping=Ti,!0},this.hasRenderPass=function(){return E},this.end=function(y){y.toneMapping=x,m=!0;let g=performance.now(),w=(g-R)/1e3;R=g;let F=a,P=o;for(let N=0;N<b.length;N++){let H=b[N];H.enabled!==!1&&(H.render(y,P,F,w),H.needsSwap!==!1&&(F=P,P=P===o?l:o))}if(f!==y.outputColorSpace||v!==y.toneMapping){f=y.outputColorSpace,v=y.toneMapping,p.defines={},xt.getTransfer(f)===Et&&(p.defines.SRGB_TRANSFER="");let N=$v[v];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=F.texture,y.setRenderTarget(M),y.render(d,h),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var Yf=new an,$f=new ui(1,1),Zf=new Ea(1),Kf=new ga,Jf=new nl,jf=new wa,Tf=[],Af=[],Rf=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gc(i,e){let t=Af[e];t===void 0&&(t=new Int32Array(e),Af[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function e_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Pf.set(n),i.uniformMatrix2fv(this.addr,!1,Pf),ln(t,n)}}function t_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),ln(t,n)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Rf.set(n),i.uniformMatrix4fv(this.addr,!1,Rf),ln(t,n)}}function i_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function o_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function xc(i){return i.version===0&&(i.compareFunction=Ju,i.needsUpdate=!0),i}function h_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xc($f):r=Yf,t.setTexture2D(e||r,s)}function d_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jf,s)}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xc(Zf):r=jf,t.setTextureCube(e||r,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kf,s)}function m_(i){switch(i){case 5126:return Kv;case 35664:return Jv;case 35665:return jv;case 35666:return Qv;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,e){i.uniform1fv(this.addr,e)}function x_(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function v_(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function __(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function y_(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M_(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S_(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function b_(i,e){i.uniform1iv(this.addr,e)}function w_(i,e){i.uniform2iv(this.addr,e)}function E_(i,e){i.uniform3iv(this.addr,e)}function T_(i,e){i.uniform4iv(this.addr,e)}function A_(i,e){i.uniform1uiv(this.addr,e)}function R_(i,e){i.uniform2uiv(this.addr,e)}function C_(i,e){i.uniform3uiv(this.addr,e)}function P_(i,e){i.uniform4uiv(this.addr,e)}function I_(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xc($f):a=Yf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function L_(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jf,r[a])}function D_(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xc(Zf):a=jf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function N_(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kf,r[a])}function F_(i){switch(i){case 5126:return g_;case 35664:return x_;case 35665:return v_;case 35666:return __;case 35674:return y_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return b_;case 35667:case 35671:return w_;case 35668:case 35672:return E_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m_(t.type)}},uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function If(i,e){i.seq.push(e),i.map[e.id]=e}function U_(i,e,t){let n=i.name,s=n.length;for(ah.lastIndex=0;;){let r=ah.exec(n),a=ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){If(t,c===void 0?new ch(o,i,e):new uh(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new hh(o),If(t,p)),t=p}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);U_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Lf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var O_=37297,B_=0;function z_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Df=new nt;function k_(i){xt._getMatrix(Df,xt.workingColorSpace,i);let e=`mat3( ${Df.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case fa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+z_(i.getShaderSource(e),o)}else return r}function H_(i,e){let t=k_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V_={[Du]:"Linear",[Nu]:"Reinhard",[Fu]:"Cineon",[Uu]:"ACESFilmic",[Bu]:"AgX",[zu]:"Neutral",[Ou]:"Custom"};function G_(i,e){let t=V_[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dc=new U;function W_(){xt.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function X_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ya(i){return i!==""}function Ff(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace($_,Z_)}function Z_(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dh(t)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(i){return i.replace(K_,J_)}function J_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var j_={[Ba]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function Q_(i){return j_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ey={[xs]:"ENVMAP_MODE_REFRACTION"};function ty(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ey[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ny={[Lu]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function iy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ny[i.combine]||"ENVMAP_BLENDING_NONE"}function sy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Q_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ty(t),p=iy(t),d=q_(t),h=X_(r),f=s.createProgram(),v,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ya).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ya).join(`
`),m.length>0&&(m+=`
`)):(v=[Bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),m=[Bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ti?G_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,H_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),a=dh(a),a=Ff(a,t),a=Uf(a,t),o=dh(o),o=Ff(o,t),o=Uf(o,t),a=Of(a),o=Of(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+v+a,b=x+m+o,E=Lf(s,s.VERTEX_SHADER,M),R=Lf(s,s.FRAGMENT_SHADER,b);s.attachShader(f,E),s.attachShader(f,R),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function y(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(f)||"",H=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(R)||"",k=N.trim(),G=H.trim(),Y=O.trim(),A=!0,V=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,E,R);else{let W=Nf(s,E,"vertex"),$=Nf(s,R,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+W+`
`+$)}else k!==""?Ke("WebGLProgram: Program Info Log:",k):(G===""||Y==="")&&(V=!1);V&&(P.diagnostics={runnable:A,programLog:k,vertexShader:{log:G,prefix:v},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(E),s.deleteShader(R),g=new Or(s,f),w=Y_(s,f)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(f,O_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B_++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=E,this.fragmentShader=R,this}var ry=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ph(e),t.set(e,n)),n}},ph=class{constructor(e){this.id=ry++,this.code=e,this.usedTimes=0}};function ay(i){return i===vs||i===Wa||i===qa}function oy(i,e,t,n,s,r){let a=new xa,o=new fh,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,w,F,P,N,H){let O=P.fog,k=N.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,A=e.get(g.envMap||G,Y),V=d[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&Ke("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=$!==void 0?$.length:0,ee=0;k.morphAttributes.position!==void 0&&(ee=1),k.morphAttributes.normal!==void 0&&(ee=2),k.morphAttributes.color!==void 0&&(ee=3);let xe,C,ce,me;if(V){let Le=Ci[V];xe=Le.vertexShader,C=Le.fragmentShader}else{xe=g.vertexShader,C=g.fragmentShader;let Le=o.getVertexShaderStage(g),at=o.getFragmentShaderStage(g);o.update(g,Le,at),ce=Le.id,me=at.id}let de=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,Qe=N.isBatchedMesh===!0,Ce=!!g.map,Ue=!!g.matcap,Ee=!!A,se=Ee&&A.isPMREMTexture===!0,J=!!g.aoMap,ae=!!g.lightMap,Ne=!!g.bumpMap&&g.wireframe===!1,Se=!!g.normalMap,$e=!!g.displacementMap,Fe=!!g.emissiveMap,Ye=!!g.metalnessMap,Ge=!!g.roughnessMap,We=g.anisotropy>0,L=g.clearcoat>0,_t=g.diffuseRoughness>0,tt=g.dispersion>0,qe=g.retroreflectivity>0,Me=g.iridescence>0,Pt=g.sheen>0,oe=g.transmission>0,Q=We&&!!g.anisotropyMap,T=L&&!!g.clearcoatMap,_=L&&!!g.clearcoatNormalMap,z=L&&!!g.clearcoatRoughnessMap,re=_t&&!!g.diffuseRoughnessMap,ne=Me&&!!g.iridescenceMap,pe=Me&&!!g.iridescenceThicknessMap,ge=Pt&&!!g.sheenColorMap,j=Pt&&!!g.sheenRoughnessMap,ie=!!g.specularMap,le=!!g.specularColorMap,Oe=!!g.specularIntensityMap,I=oe&&!!g.transmissionMap,te=oe&&!!g.thicknessMap,fe=!!g.gradientMap,ye=!!g.alphaMap,be=g.alphaTest>0,Pe=!!g.alphaHash,je=!!g.extensions,ue=Ti;g.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ue=i.toneMapping);let He=se?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Ve={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:xe,fragmentShader:C,defines:g.defines,customVertexShaderID:ce,customFragmentShaderID:me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:Qe,batchingColor:Qe&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ce,matcap:Ue,envMap:Ee,envMapMode:Ee&&A.mapping,envMapPMREM:se,envMapMaxLod:se?He.length-1:null,envMapSize:se?He[0].width:null,aoMap:J,lightMap:ae,bumpMap:Ne,normalMap:Se,displacementMap:$e,emissiveMap:Fe,normalMapObjectSpace:Se&&g.normalMapType===tf,normalMapTangentSpace:Se&&g.normalMapType===$u,packedNormalMap:Se&&g.normalMapType===$u&&ay(g.normalMap.format),metalnessMap:Ye,roughnessMap:Ge,anisotropy:We,anisotropyMap:Q,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:_t,diffuseRoughnessMap:re,dispersion:tt,retroreflection:qe,iridescence:Me,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:Pt,sheenColorMap:ge,sheenRoughnessMap:j,specularMap:ie,specularColorMap:le,specularIntensityMap:Oe,transmission:oe,transmissionMap:I,thicknessMap:te,gradientMap:fe,opaque:g.transparent===!1&&g.blending===Fr&&g.alphaToCoverage===!1,alphaMap:ye,alphaTest:be,alphaHash:Pe,combine:g.combine,mapUv:Ce&&h(g.map.channel),aoMapUv:J&&h(g.aoMap.channel),lightMapUv:ae&&h(g.lightMap.channel),bumpMapUv:Ne&&h(g.bumpMap.channel),normalMapUv:Se&&h(g.normalMap.channel),displacementMapUv:$e&&h(g.displacementMap.channel),emissiveMapUv:Fe&&h(g.emissiveMap.channel),metalnessMapUv:Ye&&h(g.metalnessMap.channel),roughnessMapUv:Ge&&h(g.roughnessMap.channel),anisotropyMapUv:Q&&h(g.anisotropyMap.channel),clearcoatMapUv:T&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&h(g.sheenRoughnessMap.channel),specularMapUv:ie&&h(g.specularMap.channel),specularColorMapUv:le&&h(g.specularColorMap.channel),specularIntensityMapUv:Oe&&h(g.specularIntensityMap.channel),transmissionMapUv:I&&h(g.transmissionMap.channel),thicknessMapUv:te&&h(g.thicknessMap.channel),alphaMapUv:ye&&h(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Se||We),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Ce||ye),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&Se===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:he,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ce&&g.map.isVideoTexture===!0&&xt.getTransfer(g.map.colorSpace)===Et,decodeVideoTextureEmissive:Fe&&g.emissiveMap.isVideoTexture===!0&&xt.getTransfer(g.emissiveMap.colorSpace)===Et,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===wt,flipSided:g.side===Nn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:je&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&g.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function v(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)w.push(F),w.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(m(w,g),x(w,g)),w.push(g.customProgramCacheKey),w.join()}function m(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function x(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let w=d[g.type],F;if(w){let P=Ci[w];F=_f.clone(P.uniforms)}else F=g.uniforms;return F}function b(g,w){let F=u.get(w);return F!==void 0?++F.usedTimes:(F=new sy(i,w,g,s),c.push(F),u.set(w,F)),F}function E(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function y(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:M,acquireProgram:b,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:y}}function ly(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,f,v,m,x){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:h,material:f,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:x},i[e]=M):(M.id=d.id,M.object=d,M.geometry=h,M.material=f,M.materialVariant=a(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=m,M.group=x),e++,M}function l(d,h,f,v,m,x,M){M.reversedDepth===!0&&(m=-m);let b=o(d,h,f,v,m,x);f.transmission>0?n.push(b):f.transparent===!0?s.push(b):t.push(b)}function c(d,h,f,v,m,x){let M=o(d,h,f,v,m,x);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):t.unshift(M)}function u(d,h){t.length>1&&t.sort(d||cy),n.length>1&&n.sort(h||zf),s.length>1&&s.sort(h||zf)}function p(){for(let d=e,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function uy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new kf,i.set(n,[a])):s>=r.length?(a=new kf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function hy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new vt};break;case"SpotLight":t={position:new U,direction:new U,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function dy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fy=0;function py(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function my(i){let e=new hy,t=dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new ut,a=new ut;function o(c){let u=0,p=0,d=0,h=0,f=0,v=0,m=0,x=0,M=0,b=0,E=0,R=0,y=0,g=0,w=0,F=0;c.sort(py);for(let N=0,H=c.length;N<H;N++){let O=c[N],k=O.color,G=O.intensity,Y=O.distance,A=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===vs?A=O.shadow.map.texture:A=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=k.r*G,p+=k.g*G,d+=k.b*G;else if(O.isSunLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let W=O.shadow,$=t.get(O);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[f]=$,n.sunShadowMap[f]=A;let Z=W.getViewportCount();for(let ee=0;ee<Z;ee++)n.sunShadowMatrix[v+ee]=W.getMatrix(ee),n.sunShadowCascade[v+ee]=W._cascadeData[ee];v+=Z,f++}n.sun[h]=V,h++}else if(O.isDirectionalLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let W=O.shadow,$=t.get(O);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=A,n.directionalShadowMatrix[m]=O.shadow.matrix,R++}n.directional[m]=V,m++}else if(O.isSpotLight){let V=e.get(O);V.position.setFromMatrixPosition(O.matrixWorld),V.color.copy(k).multiplyScalar(G),V.distance=Y,V.coneCos=Math.cos(O.angle),V.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),V.decay=O.decay,n.spot[M]=V;let W=O.shadow;if(O.map&&(n.spotLightMap[w]=O.map,w++,W.updateMatrices(O),O.castShadow&&F++),n.spotLightMatrix[M]=W.matrix,O.castShadow){let $=t.get(O);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=A,g++}M++}else if(O.isRectAreaLight){let V=e.get(O);V.color.copy(k).multiplyScalar(G),V.halfWidth.set(O.width*.5,0,0),V.halfHeight.set(0,O.height*.5,0),n.rectArea[b]=V,b++}else if(O.isPointLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),V.distance=O.distance,V.decay=O.decay,O.castShadow){let W=O.shadow,$=t.get(O);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=A,n.pointShadowMatrix[x]=O.shadow.matrix,y++}n.point[x]=V,x++}else if(O.isHemisphereLight){let V=e.get(O);V.skyColor.copy(O.color).multiplyScalar(G),V.groundColor.copy(O.groundColor).multiplyScalar(G),n.hemi[E]=V,E++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=d;let P=n.hash;(P.sunLength!==h||P.directionalLength!==m||P.pointLength!==x||P.spotLength!==M||P.rectAreaLength!==b||P.hemiLength!==E||P.numSunShadows!==f||P.numDirectionalShadows!==R||P.numPointShadows!==y||P.numSpotShadows!==g||P.numSpotMaps!==w)&&(n.sun.length=h,n.directional.length=m,n.spot.length=M,n.rectArea.length=b,n.point.length=x,n.hemi.length=E,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-F,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=F,P.sunLength=h,P.directionalLength=m,P.pointLength=x,P.spotLength=M,P.rectAreaLength=b,P.hemiLength=E,P.numSunShadows=f,P.numDirectionalShadows=R,P.numPointShadows=y,P.numSpotShadows=g,P.numSpotMaps=w,n.version=fy++)}function l(c,u){let p=0,d=0,h=0,f=0,v=0,m=0,x=u.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let E=c[M];if(E.isSunLight){let R=n.sun[p];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(x),p++}else if(E.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),d++}else if(E.isSpotLight){let R=n.spot[f];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),f++}else if(E.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let R=n.point[h];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(x),h++}else if(E.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Hf(i){let e=new my(i),t=[],n=[],s=[];function r(p){u.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hf(i),e.set(s,[o])):r>=a.length?(o=new Hf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,_y=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],yy=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Vf=new ut,Xa=new U,oh=new U;function My(i,e,t){let n=new zs,s=new _e,r=new _e,a=new Je,o=new fl,l=new pl,c={},u=t.maxTextureSize,p={[ms]:Nn,[Nn]:ms,[wt]:wt},d=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:xy,fragmentShader:vy}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let f=new Nt;f.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ht(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let x=this.type;this.render=function(y,g,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Fd&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ba);let F=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Gs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=x!==this.type;O&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=y.length;k<G;k++){let Y=y[k],A=Y.shadow;if(A===void 0){Ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let V=A.getFrameExtents();s.multiply(V),r.copy(A.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,A.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,A.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(A.camera._reversedDepth=W,A.map===null||O===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Nr){if(Y.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Dt(s.x,s.y,{format:vs,type:nn,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),A.map.texture.name=Y.name+".shadowMap",A.map.depthTexture=new ui(s.x,s.y,dn),A.map.depthTexture.name=Y.name+".shadowMapDepth",A.map.depthTexture.format=wi,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Ct,A.map.depthTexture.magFilter=Ct}else Y.isPointLight?(A.map=new $a(s.x),A.map.depthTexture=new Ea(s.x,Yn)):(A.map=new Dt(s.x,s.y),A.map.depthTexture=new ui(s.x,s.y,Yn)),A.map.depthTexture.name=Y.name+".shadowMap",A.map.depthTexture.format=wi,this.type===Ba?(A.map.depthTexture.compareFunction=W?Ku:Zu,A.map.depthTexture.minFilter=Tt,A.map.depthTexture.magFilter=Tt):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Ct,A.map.depthTexture.magFilter=Ct);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let $=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();Y.isPointLight!==!0&&A.updateMatrices(Y,w);let Z=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:w.layers;for(let ee=0;ee<$;ee++){let xe=A.getCamera(ee);if(Y.isPointLight){let C=A.camera,ce=A.matrix,me=Y.distance||C.far;me!==C.far&&(C.far=me,C.updateProjectionMatrix()),Xa.setFromMatrixPosition(Y.matrixWorld),C.position.copy(Xa),oh.copy(C.position),oh.add(_y[ee]),C.up.copy(yy[ee]),C.lookAt(oh),C.updateMatrixWorld(),ce.makeTranslation(-Xa.x,-Xa.y,-Xa.z),Vf.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),A._frustum.setFromProjectionMatrix(Vf,C.coordinateSystem,C.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)i.setRenderTarget(A.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(A.map),i.clear());let C=A.getViewport(ee);a.set(r.x*C.x,r.y*C.y,r.x*C.z,r.y*C.w),H.viewport(a)}n=A.getFrustum(ee),E(g,w,xe,Y,Z,this.type)}A.isPointLightShadow!==!0&&this.type===Nr&&M(A,w),A.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(F,P,N)};function M(y,g){let w=e.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new Dt(s.x,s.y,{format:vs,type:nn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,w,d,v,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,w,h,v,null)}function b(y,g,w,F){let P=null,N=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)P=N;else if(P=w.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let H=P.uuid,O=g.uuid,k=c[H];k===void 0&&(k={},c[H]=k);let G=k[O];G===void 0&&(G=P.clone(),k[O]=G,g.addEventListener("dispose",R)),P=G}if(P.visible=g.visible,P.wireframe=g.wireframe,F===Nr?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:p[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=i.properties.get(P);H.light=w}return P}function E(y,g,w,F,P,N){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Nr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let k=e.update(y),G=y.material;if(Array.isArray(G)){let Y=k.groups;for(let A=0,V=Y.length;A<V;A++){let W=Y[A],$=G[W.materialIndex];if($&&$.visible){let Z=b(y,$,F,N);y.onBeforeShadow(i,y,g,w,k,Z,W),i.renderBufferDirect(w,null,k,Z,y,W),y.onAfterShadow(i,y,g,w,k,Z,W)}}}else if(G.visible){let Y=b(y,G,F,N);y.onBeforeShadow(i,y,g,w,k,Y,null),i.renderBufferDirect(w,null,k,Y,y,null),y.onAfterShadow(i,y,g,w,k,Y,null)}}let O=y.children;for(let k=0,G=O.length;k<G;k++)E(O[k],g,w,F,P,N)}function R(y){y.target.removeEventListener("dispose",R);for(let w in c){let F=c[w],P=y.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function Sy(i,e){function t(){let I=!1,te=new Je,fe=null,ye=new Je(0,0,0,0);return{setMask:function(be){fe!==be&&!I&&(i.colorMask(be,be,be,be),fe=be)},setLocked:function(be){I=be},setClear:function(be,Pe,je,ue,He){He===!0&&(be*=ue,Pe*=ue,je*=ue),te.set(be,Pe,je,ue),ye.equals(te)===!1&&(i.clearColor(be,Pe,je,ue),ye.copy(te))},reset:function(){I=!1,fe=null,ye.set(-1,0,0,0)}}}function n(){let I=!1,te=!1,fe=null,ye=null,be=null;return{setReversed:function(Pe){if(te!==Pe){let je=e.get("EXT_clip_control");Pe?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),te=Pe;let ue=be;be=null,this.setClear(ue)}},getReversed:function(){return te},setTest:function(Pe){Pe?he(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Pe){fe!==Pe&&!I&&(i.depthMask(Pe),fe=Pe)},setFunc:function(Pe){if(te&&(Pe=ff[Pe]),ye!==Pe){switch(Pe){case Wo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Pe}},setLocked:function(Pe){I=Pe},setClear:function(Pe){be!==Pe&&(be=Pe,te&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){I=!1,fe=null,ye=null,be=null,te=!1}}}function s(){let I=!1,te=null,fe=null,ye=null,be=null,Pe=null,je=null,ue=null,He=null;return{setTest:function(Ve){I||(Ve?he(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Ve){te!==Ve&&!I&&(i.stencilMask(Ve),te=Ve)},setFunc:function(Ve,Le,at){(fe!==Ve||ye!==Le||be!==at)&&(i.stencilFunc(Ve,Le,at),fe=Ve,ye=Le,be=at)},setOp:function(Ve,Le,at){(Pe!==Ve||je!==Le||ue!==at)&&(i.stencilOp(Ve,Le,at),Pe=Ve,je=Le,ue=at)},setLocked:function(Ve){I=Ve},setClear:function(Ve){He!==Ve&&(i.clearStencil(Ve),He=Ve)},reset:function(){I=!1,te=null,fe=null,ye=null,be=null,Pe=null,je=null,ue=null,He=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},p={},d={},h=new WeakMap,f=[],v=null,m=!1,x=null,M=null,b=null,E=null,R=null,y=null,g=null,w=new vt(0,0,0),F=0,P=!1,N=null,H=null,O=null,k=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,V=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),A=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),A=V>=2);let $=null,Z={},ee=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),C=new Je().fromArray(ee),ce=new Je().fromArray(xe);function me(I,te,fe,ye){let be=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(I,Pe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<fe;je++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(te+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Pe}let de={};de[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Sr),Se(!1),$e(Au),he(i.CULL_FACE),ae(Gs);function he(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Ie(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Qe(I,te){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[I]===te?!1:(i.bindFramebuffer(I,te),d[I]=te,!0)}function Ce(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function Ue(I,te){let fe=f,ye=!1;if(I){fe=h.get(te),fe===void 0&&(fe=[],h.set(te,fe));let be=I.textures;if(fe.length!==be.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,je=be.length;Pe<je;Pe++)fe[Pe]=i.COLOR_ATTACHMENT0+Pe;fe.length=be.length,ye=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ye=!0);ye&&i.drawBuffers(fe)}function Ee(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let se={[Ws]:i.FUNC_ADD,[Ud]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};se[Bd]=i.MIN,se[Tl]=i.MAX;let J={[gs]:i.ZERO,[An]:i.ONE,[zd]:i.SRC_COLOR,[Iu]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[Fn]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[Yd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[Zd]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(I,te,fe,ye,be,Pe,je,ue,He,Ve){if(I===Gs){m===!0&&(Ie(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),I!==Bn){if(I!==x||Ve!==P){if((M!==Ws||R!==Ws)&&(i.blendEquation(i.FUNC_ADD),M=Ws,R=Ws),Ve)switch(I){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ru:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",I);break}else switch(I){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cu:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",I);break}b=null,E=null,y=null,g=null,w.set(0,0,0),F=0,x=I,P=Ve}return}be=be||te,Pe=Pe||fe,je=je||ye,(te!==M||be!==R)&&(i.blendEquationSeparate(se[te],se[be]),M=te,R=be),(fe!==b||ye!==E||Pe!==y||je!==g)&&(i.blendFuncSeparate(J[fe],J[ye],J[Pe],J[je]),b=fe,E=ye,y=Pe,g=je),(ue.equals(w)===!1||He!==F)&&(i.blendColor(ue.r,ue.g,ue.b,He),w.copy(ue),F=He),x=I,P=!1}function Ne(I,te){I.side===wt?Ie(i.CULL_FACE):he(i.CULL_FACE);let fe=I.side===Nn;te&&(fe=!fe),Se(fe),I.blending===Fr&&I.transparent===!1?ae(Gs):ae(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ye=I.stencilWrite;o.setTest(ye),ye&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ye(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function $e(I){I!==Dd?(he(i.CULL_FACE),I!==H&&(I===Au?i.cullFace(i.BACK):I===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),H=I}function Fe(I){I!==O&&(A&&i.lineWidth(I),O=I)}function Ye(I,te,fe){I?(he(i.POLYGON_OFFSET_FILL),(k!==te||G!==fe)&&(k=te,G=fe,a.getReversed()&&(te=-te,fe=-fe),i.polygonOffset(te,fe))):Ie(i.POLYGON_OFFSET_FILL)}function Ge(I){I?he(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function We(I){I===void 0&&(I=i.TEXTURE0+Y-1),$!==I&&(i.activeTexture(I),$=I)}function L(I,te,fe){fe===void 0&&($===null?fe=i.TEXTURE0+Y-1:fe=$);let ye=Z[fe];ye===void 0&&(ye={type:void 0,texture:void 0},Z[fe]=ye),(ye.type!==I||ye.texture!==te)&&($!==fe&&(i.activeTexture(fe),$=fe),i.bindTexture(I,te||de[I]),ye.type=I,ye.texture=te)}function _t(){let I=Z[$];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function qe(){try{i.compressedTexImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function Me(){try{i.texSubImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function T(){try{i.texStorage2D(...arguments)}catch(I){et("WebGLState:",I)}}function _(){try{i.texStorage3D(...arguments)}catch(I){et("WebGLState:",I)}}function z(){try{i.texImage2D(...arguments)}catch(I){et("WebGLState:",I)}}function re(){try{i.texImage3D(...arguments)}catch(I){et("WebGLState:",I)}}function ne(I){return p[I]!==void 0?p[I]:i.getParameter(I)}function pe(I,te){p[I]!==te&&(i.pixelStorei(I,te),p[I]=te)}function ge(I){C.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),C.copy(I))}function j(I){ce.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ce.copy(I))}function ie(I,te){let fe=c.get(te);fe===void 0&&(fe=new WeakMap,c.set(te,fe));let ye=fe.get(I);ye===void 0&&(ye=i.getUniformBlockIndex(te,I.name),i.uniformBlockBinding(te,ye,ye),fe.set(I,ye))}function le(I,te,fe){let be=c.get(te).get(I);l[be]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,fe),l[be]=fe)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},$=null,Z={},d={},l={},h=new WeakMap,f=[],v=null,m=!1,x=null,M=null,b=null,E=null,R=null,y=null,g=null,w=new vt(0,0,0),F=0,P=!1,N=null,H=null,O=null,k=null,G=null,C.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ie,bindFramebuffer:Qe,getBoundFramebuffer:Ce,drawBuffers:Ue,useProgram:Ee,setBlending:ae,setMaterial:Ne,setFlipSided:Se,setCullFace:$e,setLineWidth:Fe,setPolygonOffset:Ye,setScissorTest:Ge,activeTexture:We,bindTexture:L,unbindTexture:_t,compressedTexImage2D:tt,compressedTexImage3D:qe,texImage2D:z,texImage3D:re,pixelStorei:pe,getParameter:ne,updateUBOMapping:ie,uniformBlockBinding:le,texStorage2D:T,texStorage3D:_,texSubImage2D:Me,texSubImage3D:Pt,compressedTexSubImage2D:oe,compressedTexSubImage3D:Q,scissor:ge,viewport:j,reset:Oe}}function by(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap,p=new Set,d,h=new WeakMap,f=new Set,v=new FinalizationRegistry(T=>f.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,_){return m?new OffscreenCanvas(T,_):ma("canvas")}function M(T,_,z){let re=1,ne=Q(T);if((ne.width>z||ne.height>z)&&(re=z/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let pe=Math.floor(re*ne.width),ge=Math.floor(re*ne.height);d===void 0&&(d=x(pe,ge));let j=_?x(pe,ge):d;return j.width=pe,j.height=ge,j.getContext("2d").drawImage(T,0,0,pe,ge),Ke("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+ge+")."),j}else return"data"in T&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function b(T){return T.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function E(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,_,z,re,ne,pe=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=_;if(_===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8),z===i.UNSIGNED_SHORT&&ge&&(j=ge.R16_EXT),z===i.SHORT&&ge&&(j=ge.R16_SNORM_EXT)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),_===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8),z===i.UNSIGNED_SHORT&&ge&&(j=ge.RG16_EXT),z===i.SHORT&&ge&&(j=ge.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RG8UI),z===i.UNSIGNED_SHORT&&(j=i.RG16UI),z===i.UNSIGNED_INT&&(j=i.RG32UI),z===i.BYTE&&(j=i.RG8I),z===i.SHORT&&(j=i.RG16I),z===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),z===i.UNSIGNED_INT&&(j=i.RGB32UI),z===i.BYTE&&(j=i.RGB8I),z===i.SHORT&&(j=i.RGB16I),z===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),z===i.UNSIGNED_INT&&(j=i.RGBA32UI),z===i.BYTE&&(j=i.RGBA8I),z===i.SHORT&&(j=i.RGBA16I),z===i.INT&&(j=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_SHORT&&ge&&(j=ge.RGB16_EXT),z===i.SHORT&&ge&&(j=ge.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),_===i.RGBA){let ie=pe?fa:xt.getTransfer(ne);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=ie===Et?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ge&&(j=ge.RGBA16_EXT),z===i.SHORT&&ge&&(j=ge.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(T,_){let z;return T?_===null||_===Yn||_===Xs?z=i.DEPTH24_STENCIL8:_===dn?z=i.DEPTH32F_STENCIL8:_===Ur&&(z=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Yn||_===Xs?z=i.DEPTH_COMPONENT24:_===dn?z=i.DEPTH_COMPONENT32F:_===Ur&&(z=i.DEPTH_COMPONENT16),z}function w(T,_){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ct&&T.minFilter!==Tt?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function F(T){let _=new WeakRef(T);n.get(T).__ref=_,f.add(_),v.register(T,_,_)}function P(T){let _=n.get(T).__ref;_!==void 0&&(f.delete(_),v.unregister(_))}function N(T){O(T.target)}function H(T){k(T.target)}function O(T){T.removeEventListener("dispose",N),P(T),Y(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&p.delete(T)}function k(T){T.removeEventListener("dispose",H),P(T),V(T)}function G(){for(let T of f){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?k(_):O(_))}f.clear(),p.clear()}function Y(T){let _=n.get(T);if(_.__webglInit===void 0)return;let z=T.source,re=h.get(z);if(re){let ne=re[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&A(T),Object.keys(re).length===0&&h.delete(z)}n.remove(T)}function A(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let z=T.source,re=h.get(z);delete re[_.__cacheKey],a.memory.textures--}function V(T){let _=n.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let z=T.depthTexture;if(z&&z.renderTarget===T&&O(z),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(_.__webglFramebuffer[ne]))for(let pe=0;pe<_.__webglFramebuffer[ne].length;pe++)i.deleteFramebuffer(_.__webglFramebuffer[ne][pe]);else i.deleteFramebuffer(_.__webglFramebuffer[ne]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ne])}else{if(Array.isArray(_.__webglFramebuffer))for(let ne=0;ne<_.__webglFramebuffer.length;ne++)i.deleteFramebuffer(_.__webglFramebuffer[ne]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ne=0;ne<_.__webglColorRenderbuffer.length;ne++)_.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ne]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let re=T.textures;for(let ne=0,pe=re.length;ne<pe;ne++){let ge=n.get(re[ne]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(re[ne])}n.remove(T)}let W=0;function $(){W=0}function Z(){return W}function ee(T){W=T}function xe(){let T=W;return T>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function C(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function ce(T,_){let z=n.get(T);if(T.isVideoTexture&&Pt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let re=T.image;if(re===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(z,T,_);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function me(T,_){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){ae(z,T,_);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function de(T,_){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){ae(z,T,_);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function he(T,_){let z=n.get(T);if(T.version>0&&z.__version!==T.version){Ne(z,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let Ie={[ls]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},Qe={[Ct]:i.NEAREST,[Al]:i.NEAREST_MIPMAP_NEAREST,[Hu]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[Qd]:i.LINEAR_MIPMAP_NEAREST,[yn]:i.LINEAR_MIPMAP_LINEAR},Ce={[sf]:i.NEVER,[Ju]:i.ALWAYS,[rf]:i.LESS,[Zu]:i.LEQUAL,[af]:i.EQUAL,[Ku]:i.GEQUAL,[of]:i.GREATER,[lf]:i.NOTEQUAL};function Ue(T,_){let z=_.magFilter,re=_.minFilter;if(_.type===dn&&_.format!==wi&&_.format!==Ai&&e.has("OES_texture_float_linear")===!1&&((z!==Ct||re!==Ct&&re!==Al)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Ct,re=re!==Ct&&re!==Tt&&_.mipmaps.length>0?Al:Ct),i.texParameteri(T,i.TEXTURE_WRAP_S,Ie[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ie[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ie[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Qe[z]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Qe[re]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ce[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ct||_.minFilter!==Hu&&_.minFilter!==yn||_.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ee(T,_){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",N),F(_));let re=_.source,ne=h.get(re);ne===void 0&&(ne={},h.set(re,ne));let pe=C(_);if(pe!==T.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ne[pe].usedTimes++;let ge=ne[T.__cacheKey];ge!==void 0&&(ne[T.__cacheKey].usedTimes--,ge.usedTimes===0&&A(_)),T.__cacheKey=pe,T.__webglTexture=ne[pe].texture}return z}function se(T,_,z){return Math.floor(Math.floor(T/z)/_)}function J(T,_,z,re){let pe=T.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,re,_.data);else{pe.sort((Oe,I)=>Oe.start-I.start);let ge=0;for(let Oe=1;Oe<pe.length;Oe++){let I=pe[ge],te=pe[Oe],fe=I.start+I.count,ye=se(te.start,_.width,4),be=se(I.start,_.width,4);te.start<=fe+1&&ye===be&&se(te.start+te.count-1,_.width,4)===ye?I.count=Math.max(I.count,te.start+te.count-I.start):(++ge,pe[ge]=te)}pe.length=ge+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Oe=0,I=pe.length;Oe<I;Oe++){let te=pe[Oe],fe=Math.floor(te.start/4),ye=Math.ceil(te.count/4),be=fe%_.width,Pe=Math.floor(fe/_.width),je=ye,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,be,Pe,je,ue,z,re,_.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function ae(T,_,z){let re=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(re=i.TEXTURE_3D);let ne=Ee(T,_),pe=_.source;t.bindTexture(re,T.__webglTexture,i.TEXTURE0+z);let ge=n.get(pe);if(pe.version!==ge.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ue=xt.getPrimaries(xt.workingColorSpace),He=_.colorSpace===Cn?null:xt.getPrimaries(_.colorSpace),Ve=_.colorSpace===Cn||ue===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ie=M(_.image,!1,s.maxTextureSize);ie=oe(_,ie);let le=r.convert(_.format,_.colorSpace),Oe=r.convert(_.type),I=y(_.internalFormat,le,Oe,_.normalized,_.colorSpace,_.isVideoTexture);Ue(re,_);let te,fe=_.mipmaps,ye=_.isVideoTexture!==!0,be=ge.__version===void 0||ne===!0,Pe=pe.dataReady,je=w(_,ie);if(_.isDepthTexture)I=g(_.format===Ai,_.type),be&&(ye?t.texStorage2D(i.TEXTURE_2D,1,I,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,I,ie.width,ie.height,0,le,Oe,null));else if(_.isDataTexture)if(fe.length>0){ye&&be&&t.texStorage2D(i.TEXTURE_2D,je,I,fe[0].width,fe[0].height);for(let ue=0,He=fe.length;ue<He;ue++)te=fe[ue],ye?Pe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,te.width,te.height,le,Oe,te.data):t.texImage2D(i.TEXTURE_2D,ue,I,te.width,te.height,0,le,Oe,te.data);_.generateMipmaps=!1}else ye?(be&&t.texStorage2D(i.TEXTURE_2D,je,I,ie.width,ie.height),Pe&&J(_,ie,le,Oe)):t.texImage2D(i.TEXTURE_2D,0,I,ie.width,ie.height,0,le,Oe,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ye&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,I,fe[0].width,fe[0].height,ie.depth);for(let ue=0,He=fe.length;ue<He;ue++)if(te=fe[ue],_.format!==Rn)if(le!==null)if(ye){if(Pe)if(_.layerUpdates.size>0){let Ve=rh(te.width,te.height,_.format,_.type);for(let Le of _.layerUpdates){let at=te.data.subarray(Le*Ve/te.data.BYTES_PER_ELEMENT,(Le+1)*Ve/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Le,te.width,te.height,1,le,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,ie.depth,le,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,I,te.width,te.height,ie.depth,0,te.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,ie.depth,le,Oe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,I,te.width,te.height,ie.depth,0,le,Oe,te.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ye&&be&&t.texStorage2D(i.TEXTURE_2D,je,I,fe[0].width,fe[0].height);for(let ue=0,He=fe.length;ue<He;ue++)te=fe[ue],_.format!==Rn?le!==null?ye?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,te.width,te.height,le,te.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,I,te.width,te.height,0,te.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Pe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,te.width,te.height,le,Oe,te.data):t.texImage2D(i.TEXTURE_2D,ue,I,te.width,te.height,0,le,Oe,te.data)}else if(_.isDataArrayTexture)if(ye){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,I,ie.width,ie.height,ie.depth),Pe)if(_.layerUpdates.size>0){let ue=rh(ie.width,ie.height,_.format,_.type);for(let He of _.layerUpdates){let Ve=ie.data.subarray(He*ue/ie.data.BYTES_PER_ELEMENT,(He+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ie.width,ie.height,1,le,Oe,Ve)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,le,Oe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,ie.width,ie.height,ie.depth,0,le,Oe,ie.data);else if(_.isData3DTexture)ye?(be&&t.texStorage3D(i.TEXTURE_3D,je,I,ie.width,ie.height,ie.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,le,Oe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,I,ie.width,ie.height,ie.depth,0,le,Oe,ie.data);else if(_.isFramebufferTexture){if(be)if(ye)t.texStorage2D(i.TEXTURE_2D,je,I,ie.width,ie.height);else{let ue=ie.width,He=ie.height;for(let Ve=0;Ve<je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,I,ue,He,0,le,Oe,null),ue>>=1,He>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ue){ue.appendChild(ie),p.add(_),ue.onpaint=at=>{let It=at.changedElements;for(let $t of p)It.includes($t.image)&&($t.needsUpdate=!0)},ue.requestPaint();return}let He;try{He=ue.getElementImageDefaultSize(ie)}catch(at){if(at.name!=="InvalidStateError")throw at;ue.requestPaint();return}let Ve=Math.ceil(He.width),Le=Math.ceil(He.height);if(Ve===0||Le===0)return;(be||T.__width!==Ve||T.__height!==Le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Le,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Ve,T.__height=Le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Ve,height:Le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ye&&be){let ue=Q(fe[0]);t.texStorage2D(i.TEXTURE_2D,je,I,ue.width,ue.height)}for(let ue=0,He=fe.length;ue<He;ue++)te=fe[ue],ye?Pe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,le,Oe,te):t.texImage2D(i.TEXTURE_2D,ue,I,le,Oe,te);_.generateMipmaps=!1}else if(ye){if(be){let ue=Q(ie);t.texStorage2D(i.TEXTURE_2D,je,I,ue.width,ue.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Oe,ie)}else t.texImage2D(i.TEXTURE_2D,0,I,le,Oe,ie);b(_)&&_.mipmapsAutoUpdate===!0&&E(re),ge.__version=pe.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Ne(T,_,z){if(_.image.length!==6)return;let re=Ee(T,_),ne=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let pe=n.get(ne);if(ne.version!==pe.__version||re===!0){t.activeTexture(i.TEXTURE0+z);let ge=xt.getPrimaries(xt.workingColorSpace),j=_.colorSpace===Cn?null:xt.getPrimaries(_.colorSpace),ie=_.colorSpace===Cn||ge===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let le=_.isCompressedTexture||_.image[0].isCompressedTexture,Oe=_.image[0]&&_.image[0].isDataTexture,I=[];for(let Le=0;Le<6;Le++)!le&&!Oe?I[Le]=M(_.image[Le],!0,s.maxCubemapSize):I[Le]=Oe?_.image[Le].image:_.image[Le],I[Le]=oe(_,I[Le]);let te=I[0],fe=r.convert(_.format,_.colorSpace),ye=r.convert(_.type),be=y(_.internalFormat,fe,ye,_.normalized,_.colorSpace),Pe=_.isVideoTexture!==!0,je=pe.__version===void 0||re===!0,ue=ne.dataReady,He=w(_,te);Ue(i.TEXTURE_CUBE_MAP,_);let Ve;if(_.isDepthTexture){if(be=g(_.format===Ai,_.type),je)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,te.width,te.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,be,te.width,te.height,0,fe,ye,null)}else if(le){Pe&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,be,te.width,te.height);for(let Le=0;Le<6;Le++){Ve=I[Le].mipmaps;for(let at=0;at<Ve.length;at++){let It=Ve[at];_.format!==Rn?fe!==null?Pe?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at,0,0,It.width,It.height,fe,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at,be,It.width,It.height,0,It.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at,0,0,It.width,It.height,fe,ye,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at,be,It.width,It.height,0,fe,ye,It.data)}}}else{if(Ve=_.mipmaps,Pe&&je){Ve.length>0&&He++;let Le=Q(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,be,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Oe){Pe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,I[Le].width,I[Le].height,fe,ye,I[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,be,I[Le].width,I[Le].height,0,fe,ye,I[Le].data);for(let at=0;at<Ve.length;at++){let $t=Ve[at].image[Le].image;Pe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at+1,0,0,$t.width,$t.height,fe,ye,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at+1,be,$t.width,$t.height,0,fe,ye,$t.data)}}else{Pe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,fe,ye,I[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,be,fe,ye,I[Le]);for(let at=0;at<Ve.length;at++){let It=Ve[at];Pe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at+1,0,0,fe,ye,It.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,at+1,be,fe,ye,It.image[Le])}}}b(_)&&_.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),pe.__version=ne.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Se(T,_,z,re,ne,pe){let ge=r.convert(z.format,z.colorSpace),j=r.convert(z.type),ie=y(z.internalFormat,ge,j,z.normalized,z.colorSpace),le=n.get(_),Oe=n.get(z);if(Oe.__renderTarget=_,!le.__hasExternalTextures){let I=Math.max(1,_.width>>pe),te=Math.max(1,_.height>>pe);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,ie,I,te,_.depth,0,ge,j,null):t.texImage2D(ne,pe,ie,I,te,0,ge,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Me(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ne,Oe.__webglTexture,0,qe(_)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ne,Oe.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(T,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let re=_.depthTexture,ne=re&&re.isDepthTexture?re.type:null,pe=g(_.stencilBuffer,ne),ge=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(_),pe,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(_),pe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,pe,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,T)}else{let re=_.textures;for(let ne=0;ne<re.length;ne++){let pe=re[ne],ge=r.convert(pe.format,pe.colorSpace),j=r.convert(pe.type),ie=y(pe.internalFormat,ge,j,pe.normalized,pe.colorSpace);Me(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(_),ie,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(_),ie,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ie,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(T,_,z){let re=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(_.depthTexture);ne.__renderTarget=_;let pe=re?_.depthTexture.image[0]:_.depthTexture.image;(!ne.__webglTexture||pe.width!==_.width||pe.height!==_.height)&&(pe.width=_.width,pe.height=_.height,_.depthTexture.needsUpdate=!0),re?he(_.depthTexture,0):ce(_.depthTexture,0);let ge=ne.__webglTexture,j=qe(_),ie=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,le=_.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===wi)Me(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ie,ge,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,le,ie,ge,0);else if(_.depthTexture.format===Ai)Me(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ie,ge,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,le,ie,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(T){let _=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let re=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),re){let ne=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),_.__depthDisposeCallback=ne}_.__boundDepthTexture=re}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let re=0;re<6;re++)Fe(_.__webglFramebuffer[re],T,re);else T.texture.mipmaps.length>0?Fe(_.__webglFramebuffer[0],T,0):Fe(_.__webglFramebuffer,T,0);else if(z){_.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[re]),_.__webglDepthbuffer[re]===void 0)_.__webglDepthbuffer[re]=i.createRenderbuffer(),$e(_.__webglDepthbuffer[re],T,!1);else{let ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=_.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,pe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),$e(_.__webglDepthbuffer,T,!1);else{let ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(T,_,z){let re=n.get(T);_!==void 0&&Se(re.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ye(T)}function We(T){let _=T.texture,z=n.get(T),re=n.get(_);T.addEventListener("dispose",H),F(T);let ne=T.textures,pe=T.isWebGLCubeRenderTarget===!0,ge=ne.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=_.version,a.memory.textures++),pe){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(_.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let ie=0;ie<_.mipmaps.length;ie++)z.__webglFramebuffer[j][ie]=i.createFramebuffer()}else z.__webglFramebuffer[j]=i.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<_.mipmaps.length;j++)z.__webglFramebuffer[j]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ge)for(let j=0,ie=ne.length;j<ie;j++){let le=n.get(ne[j]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Me(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){let ie=ne[j];z.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let le=r.convert(ie.format,ie.colorSpace),Oe=r.convert(ie.type),I=y(ie.internalFormat,le,Oe,ie.normalized,ie.colorSpace,T.isXRRenderTarget===!0),te=qe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,I,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,z.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,_);for(let j=0;j<6;j++)if(_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)Se(z.__webglFramebuffer[j][ie],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie);else Se(z.__webglFramebuffer[j],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(_)?E(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let j=0,ie=ne.length;j<ie;j++){let le=ne[j],Oe=n.get(le),I=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Oe.__webglTexture),Ue(I,le),Se(z.__webglFramebuffer,T,le,i.COLOR_ATTACHMENT0+j,I,0),b(le)&&E(I)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),Ue(j,_),_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)Se(z.__webglFramebuffer[ie],T,_,i.COLOR_ATTACHMENT0,j,ie);else Se(z.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,j,0);b(_)?E(j):_.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ye(T)}function L(T){let _=T.textures;for(let z=0,re=_.length;z<re;z++){let ne=_[z];if(b(ne)&&ne.mipmapsAutoUpdate===!0){let pe=R(T),ge=n.get(ne).__webglTexture;t.bindTexture(pe,ge),E(pe),t.unbindTexture()}}}let _t=[];function tt(T){if(T.samples>0){if(Me(T)===!1){let _=T.textures,z=T.width,re=T.height,ne=i.COLOR_BUFFER_BIT,pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(T),j=_.length>1;if(j)for(let le=0;le<_.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let le=0;le<_.length;le++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[le]);let Oe=n.get(_[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,z,re,0,0,z,re,ne,i.NEAREST),l===!0&&(_t.length=0,_t.push(i.COLOR_ATTACHMENT0+le),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&_t.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let le=0;le<_.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ge.__webglColorRenderbuffer[le]);let Oe=n.get(_[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function qe(T){return Math.min(s.maxSamples,T.samples)}function Me(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Pt(T){let _=a.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function oe(T,_){let z=T.colorSpace,re=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==da&&z!==Cn&&(xt.getTransfer(z)===Et?(re!==Rn||ne!==Xn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",z)),_}function Q(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=$,this.getTextureUnits=Z,this.setTextureUnits=ee,this.setTexture2D=ce,this.setTexture2DArray=me,this.setTexture3D=de,this.setTextureCube=he,this.rebindTextures=Ge,this.setupRenderTarget=We,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Me,this.dispose=G}function wy(i,e){function t(n,s=Cn){let r,a=xt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===Rn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===Ys)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===ka||n===Ha||n===Va||n===Ga)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Fl||n===Ul||n===Ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Wa||n===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===zl)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wl||n===ql||n===Xl||n===Yl||n===$l||n===Zl||n===Kl||n===Jl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===lc||n===qa||n===cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:Ey,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,d=null,h=null,f=null,v=typeof XRWebGLBinding<"u",m=new mh,x={},M=t.getContextAttributes(),b=null,E=null,R=[],y=[],g=new _e,w=null,F=null,P=new hn;P.viewport=new Je;let N=new hn;N.viewport=new Je;let H=[P,N],O=new El,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let ce=R[C];return ce===void 0&&(ce=new Er,R[C]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(C){let ce=R[C];return ce===void 0&&(ce=new Er,R[C]=ce),ce.getGripSpace()},this.getHand=function(C){let ce=R[C];return ce===void 0&&(ce=new Er,R[C]=ce),ce.getHandSpace()};function Y(C){let ce=y.indexOf(C.inputSource);if(ce===-1)return;let me=R[ce];me!==void 0&&(me.update(C.inputSource,C.frame,c||a),me.dispatchEvent({type:C.type,data:C.inputSource}))}function A(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",V);for(let C=0;C<R.length;C++){let ce=y[C];ce!==null&&(y[C]=null,R[C].disconnect(ce))}k=null,G=null,m.reset();for(let C in x)delete x[C];if(e.setRenderTarget(b),h=null,d=null,p=null,s=null,E=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),F!==null){let C=F.camera;C.fov=F.fov,C.zoom=F.zoom,C.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",A),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,de=null,he=null;M.depth&&(he=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?Ai:wi,de=M.stencil?Xs:Yn);let Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Dt(d.textureWidth,d.textureHeight,{format:Rn,type:Xn,depthTexture:new ui(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),E=new Dt(h.framebufferWidth,h.framebufferHeight,{format:Rn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(C){for(let ce=0;ce<C.removed.length;ce++){let me=C.removed[ce],de=y.indexOf(me);de>=0&&(y[de]=null,R[de].disconnect(me))}for(let ce=0;ce<C.added.length;ce++){let me=C.added[ce],de=y.indexOf(me);if(de===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=y.length){y.push(me),de=Ie;break}else if(y[Ie]===null){y[Ie]=me,de=Ie;break}if(de===-1)break}let he=R[de];he&&he.connect(me)}}function W(C,ce){ce===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(ce.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let ce=C.near,me=C.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(me=m.depthFar)),O.near=N.near=P.near=ce,O.far=N.far=P.far=me,(k!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,G=O.far),O.layers.mask=C.layers.mask|6,P.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let de=C.parent,he=O.cameras;W(O,de);for(let Ie=0;Ie<he.length;Ie++)W(he[Ie],de);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&C.isPerspectiveCamera&&(F={camera:C,fov:C.fov,zoom:C.zoom}),$(C,O,de)};function $(C,ce,me){me===null?C.matrix.copy(ce.matrixWorld):(C.matrix.copy(me.matrixWorld),C.matrix.invert(),C.matrix.multiply(ce.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(ce.projectionMatrix),C.projectionMatrixInverse.copy(ce.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Qo*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(C){l=C,d!==null&&(d.fixedFoveation=C),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=C)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(C){return x[C]};let Z=null;function ee(C,ce){if(u=ce.getViewerPose(c||a),f=ce,u!==null){let me=u.views;h!==null&&(e.setRenderTargetFramebuffer(E,h.framebuffer),e.setRenderTarget(E));let de=!1;me.length!==O.cameras.length&&(O.cameras.length=0,de=!0);for(let Ce=0;Ce<me.length;Ce++){let Ue=me[Ce],Ee=null;if(h!==null)Ee=h.getViewport(Ue);else{let J=p.getViewSubImage(d,Ue);Ee=J.viewport,Ce===0&&(e.setRenderTargetTextures(E,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(E))}let se=H[Ce];se===void 0&&(se=new hn,se.layers.enable(Ce),se.viewport=new Je,H[Ce]=se),se.matrix.fromArray(Ue.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Ue.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Ce===0&&(O.matrix.copy(se.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),de===!0&&O.cameras.push(se)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Ce=p.getDepthInformation(me[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(he&&he.includes("camera-access")&&v){e.state.unbindTexture(),p=n.getBinding();for(let Ce=0;Ce<me.length;Ce++){let Ue=me[Ce].camera;if(Ue){let Ee=x[Ue];Ee||(Ee=new Ta,x[Ue]=Ee);let se=p.getCameraImage(Ue);Ee.sourceTexture=se}}}}for(let me=0;me<R.length;me++){let de=y[me],he=R[me];de!==null&&he!==void 0&&he.update(de,ce,c||a)}Z&&Z(C,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),f=null}let xe=new Gf;xe.setAnimationLoop(ee),this.setAnimationLoop=function(C){Z=C},this.dispose=function(){}}},Ay=new ut,Qf=new nt;Qf.set(-1,0,0,0,1,0,0,0,1);function Ry(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,nh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,b,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),p(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&h(m,x,E)):x.isMeshMatcapMaterial?(r(m,x),f(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,M,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Nn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Nn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=e.get(x),b=M.envMap,E=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(E)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qf),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=b*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function p(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function h(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Nn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let M=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cy(i,e,t,n){let s={},r={};function a(M,b){let E=b.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,b){let E=s[M.id];E===void 0&&(f(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",m));let R=b.program;n.updateUBOMapping(M,R);let y=e.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let b=i.createBuffer(),E=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],E=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,g=E.length;y<g;y++){let w=E[y];if(Array.isArray(w))for(let F=0,P=w.length;F<P;F++)u(w[F],y,F,R);else u(w,y,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,b,E,R){if(d(M,b,E,R)===!0){let y=M.__offset,g=M.value;if(Array.isArray(g)){let w=0;for(let F=0;F<g.length;F++){let P=g[F],N=v(P,!0);p(P,M.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function p(M,b,E){typeof M=="number"||typeof M=="boolean"?b[E]=M:M.isMatrix3?(b[E]=M.elements[0],b[E+1]=M.elements[1],b[E+2]=M.elements[2],b[E+3]=0,b[E+4]=M.elements[3],b[E+5]=M.elements[4],b[E+6]=M.elements[5],b[E+7]=0,b[E+8]=M.elements[6],b[E+9]=M.elements[7],b[E+10]=M.elements[8],b[E+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-E),E):M.toArray(b,E)}function d(M,b,E,R){let y=M.value,g=b+"_"+E;if(Array.isArray(y)){R[g]===void 0&&(R[g]=[]);let w=R[g],F=!1;for(let P=0;P<y.length;P++)h(y[P],w,P)===!0&&(F=!0);return F}return h(y,R,g)}function h(M,b,E){if(b[E]===void 0)return typeof M=="number"||typeof M=="boolean"?b[E]=M:ArrayBuffer.isView(M)?b[E]=M.slice():b[E]=M.clone(),!0;{let R=b[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return b[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function f(M){let b=M.uniforms,E=0,R=16;for(let g=0,w=b.length;g<w;g++){let F=Array.isArray(b[g])?b[g]:[b[g]];for(let P=0,N=F.length;P<N;P++){let H=F[P],O=Array.isArray(H.value)?H.value:[H.value],k=Array.isArray(b[g])||Array.isArray(H.value),G=E;for(let A=0,V=O.length;A<V;A++){let W=O[A],$=v(W,k),Z=E%R,ee=Z%$.boundary,xe=Z+ee;E+=ee,xe!==0&&R-xe<$.storage&&(E+=R-xe),A===0&&(G=E),E+=$.storage}let Y=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Y((E-G)/Float32Array.BYTES_PER_ELEMENT),H.__offset=G}}let y=E%R;return y>0&&(E+=R-y),M.__size=E,M.__cache={},this}function v(M,b){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(M){let b=M.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function Iy(){return Ri===null&&(Ri=new On(Py,16,16,vs,nn),Ri.name="DFG_LUT",Ri.minFilter=Tt,Ri.magFilter=Tt,Ri.wrapS=Mi,Ri.wrapT=Mi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var mc=class{constructor(e={}){let{canvas:t=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Xn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let v=h,m=new Set([Dl,Ll,Il]),x=new Set([Xn,Yn,Ur,Xs,Cl,Pl]),M=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,y=null,g=[],w=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,H=null,O=null,k=null,G=null;this._outputColorSpace=Dn;let Y=0,A=0,V=null,W=-1,$=null,Z=new Je,ee=new Je,xe=null,C=new vt(0),ce=0,me=t.width,de=t.height,he=1,Ie=null,Qe=null,Ce=new Je(0,0,me,de),Ue=new Je(0,0,me,de),Ee=!1,se=new zs,J=new sl,ae=!1,Ne=!1,Se=new ut,$e=new U,Fe=new Je,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function We(){return V===null?he:1}let L=n;function _t(S,B){return t.getContext(S,B)}let tt,qe,Me,Pt,oe,Q,T,_,z,re,ne,pe,ge,j,ie,le,Oe,I,te,fe,ye,be,Pe;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Le,!1),L===null){let B="webgl2";if(L=_t(B,S),L===null)throw _t(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(S){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),et("WebGLRenderer: "+S.message),S}function je(){tt=new Vv(L),tt.init(),ye=new wy(L,tt),qe=new Iv(L,tt,e,ye),Me=new Sy(L,tt),qe.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),G=L.createFramebuffer(),Pt=new qv(L),oe=new ly,Q=new by(L,tt,Me,oe,qe,ye,Pt),T=new Hv(P),_=new W0(L),be=new Cv(L,_),z=new Gv(L,_,Pt,be),re=new Yv(L,z,_,be,Pt),I=new Xv(L,qe,Q),ie=new Lv(oe),ne=new oy(P,T,tt,qe,be,ie),pe=new Ry(P,oe),ge=new uy,j=new gy(tt),Oe=new Rv(P,T,Me,re,f,l),le=new My(P,re,qe),Pe=new Cy(L,Pt,qe,Me),te=new Pv(L,tt,Pt),fe=new Wv(L,tt,Pt),Pt.programs=ne.programs,P.capabilities=qe,P.extensions=tt,P.properties=oe,P.renderLists=ge,P.shadowMap=le,P.state=Me,P.info=Pt}v!==Xn&&(F=new Zv(v,t.width,t.height,o,s,r));let ue=new gh(P,L);this.xr=ue,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=tt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=tt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(S){S===void 0||S===he||(he=S,this.setSize(me,de,!1))},this.getSize=function(S){return S.set(me,de)},this.setSize=function(S,B,K=!0){if(ue.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}me=S,de=B,t.width=Math.floor(S*he),t.height=Math.floor(B*he),K===!0&&(t.style.width=S+"px",t.style.height=B+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(me*he,de*he).floor()},this.setDrawingBufferSize=function(S,B,K){me=S,de=B,he=K,t.width=Math.floor(S*K),t.height=Math.floor(B*K),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(v===Xn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Z)},this.getViewport=function(S){return S.copy(Ce)},this.setViewport=function(S,B,K,q){S.isVector4?Ce.set(S.x,S.y,S.z,S.w):Ce.set(S,B,K,q),Me.viewport(Z.copy(Ce).multiplyScalar(We()).round())},this.getScissor=function(S){return S.copy(Ue)},this.setScissor=function(S,B,K,q){S.isVector4?Ue.set(S.x,S.y,S.z,S.w):Ue.set(S,B,K,q),Me.scissor(ee.copy(Ue).multiplyScalar(We()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(S){Me.setScissorTest(Ee=S)},this.setOpaqueSort=function(S){Ie=S},this.setTransparentSort=function(S){Qe=S},this.getClearColor=function(S){return S.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,K=!0){let q=0;if(S){let X=!1;if(V!==null){let Ae=V.texture.format;X=m.has(Ae)}if(X){let Ae=V.texture.type,Be=x.has(Ae),ve=Oe.getClearColor(),Re=Oe.getClearAlpha(),Xe=ve.r,Ze=ve.g,ot=ve.b;Be?(M[0]=Xe,M[1]=Ze,M[2]=ot,M[3]=Re,L.clearBufferuiv(L.COLOR,0,M)):(b[0]=Xe,b[1]=Ze,b[2]=ot,b[3]=Re,L.clearBufferiv(L.COLOR,0,b))}else q|=L.COLOR_BUFFER_BIT}B&&(q|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),H=S},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),F!==null&&F.dispose(),Oe.dispose(),ge.dispose(),j.dispose(),Q.dispose(),oe.dispose(),T.dispose(),re.dispose(),z.dispose(),be.dispose(),Pe.dispose(),ne.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Is),ue.removeEventListener("sessionend",jr),xi.stop()};function He(S){S.preventDefault(),Qu("WebGLRenderer: Context Lost."),N=!0}function Ve(){Qu("WebGLRenderer: Context Restored."),N=!1;let S=Pt.autoReset,B=le.enabled,K=le.autoUpdate,q=le.needsUpdate,X=le.type;je(),Pt.autoReset=S,le.enabled=B,le.autoUpdate=K,le.needsUpdate=q,le.type=X}function Le(S){et("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function at(S){let B=S.target;B.removeEventListener("dispose",at),It(B)}function It(S){$t(S),oe.remove(S)}function $t(S){let B=oe.get(S).programs;B!==void 0&&(B.forEach(function(K){ne.releaseProgram(K)}),(S.isShaderMaterial||S.isNodeMaterial)&&ne.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,K,q,X,Ae){B===null&&(B=Ye);let Be=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=gn(S,B,K,q,X);Me.setMaterial(q,Be);let Re=K.index,Xe=1;if(q.wireframe===!0){if(Re=z.getWireframeAttribute(K),Re===void 0)return;Xe=2}let Ze=K.drawRange,ot=K.attributes.position,ke=Ze.start*Xe,ct=(Ze.start+Ze.count)*Xe;Ae!==null&&(ke=Math.max(ke,Ae.start*Xe),ct=Math.min(ct,(Ae.start+Ae.count)*Xe)),Re!==null?(ke=Math.max(ke,0),ct=Math.min(ct,Re.count)):ot!=null&&(ke=Math.max(ke,0),ct=Math.min(ct,ot.count));let Rt=ct-ke;if(Rt<0||Rt===1/0)return;be.setup(X,q,ve,K,Re);let yt,St=te;if(Re!==null&&(yt=_.get(Re),St=fe,St.setIndex(yt)),X.isMesh)q.wireframe===!0?(Me.setLineWidth(q.wireframeLinewidth*We()),St.setMode(L.LINES)):St.setMode(L.TRIANGLES);else if(X.isLine){let Zt=q.linewidth;Zt===void 0&&(Zt=1),Me.setLineWidth(Zt*We()),X.isLineSegments?St.setMode(L.LINES):X.isLineLoop?St.setMode(L.LINE_LOOP):St.setMode(L.LINE_STRIP)}else X.isPoints?St.setMode(L.POINTS):X.isSprite&&St.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))St.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Zt=X._multiDrawStarts,ze=X._multiDrawCounts,Gt=X._multiDrawCount,Mt=Re?_.get(Re).bytesPerElement:1,Qn=oe.get(q).currentProgram.getUniforms();for(let cn=0;cn<Gt;cn++)Qn.setValue(L,"_gl_DrawID",cn),St.render(Zt[cn]/Mt,ze[cn])}else if(X.isInstancedMesh)St.renderInstances(ke,Rt,X.count);else if(K.isInstancedBufferGeometry){let Zt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ze=Math.min(K.instanceCount,Zt);St.renderInstances(ke,Rt,ze)}else St.render(ke,Rt)};function Jn(S,B,K,q){H!==null&&S.isNodeMaterial&&H.setObject(q,S),ae===!0&&ie.setState(S,K,!1),S.transparent===!0&&S.side===wt&&S.forceSinglePass===!1?(S.side=Nn,S.needsUpdate=!0,Ls(S,B,q),S.side=ms,S.needsUpdate=!0,Ls(S,B,q),S.side=wt):Ls(S,B,q)}this.compile=function(S,B,K=null){K===null&&(K=S),H!==null&&H.renderStart(S,B,K),y=j.get(K),y.init(B),w.push(y),K.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),S!==K&&S.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),H!==null&&H.updateLights(y.state.lightsArray),Ne=this.localClippingEnabled,ae=ie.init(this.clippingPlanes,Ne),ae===!0&&ie.setGlobalState(this.clippingPlanes,B),H!==null&&le.render(y.state.shadowsArray,K,B);let q=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let Be=0;Be<Ae.length;Be++){let ve=Ae[Be];Jn(ve,K,B,X),q.add(ve)}else Jn(Ae,K,B,X),q.add(Ae)}),y=w.pop(),H!==null&&H.renderEnd(),q},this.compileAsync=function(S,B,K=null){let q=this.compile(S,B,K);return new Promise(X=>{function Ae(){if(q.forEach(function(Be){let Re=oe.get(Be).currentProgram;(Re===void 0||Re.isReady())&&q.delete(Be)}),q.size===0){X(S);return}setTimeout(Ae,10)}tt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Hn=null;function jn(S){Hn&&Hn(S)}function Is(){xi.stop()}function jr(){xi.start()}let xi=new Gf;xi.setAnimationLoop(jn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(S){Hn=S,ue.setAnimationLoop(S),S===null?xi.stop():xi.start()},ue.addEventListener("sessionstart",Is),ue.addEventListener("sessionend",jr),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;H!==null&&H.renderStart(S,B);let K=ue.enabled===!0&&ue.isPresenting===!0,q=F!==null&&(V===null||K)&&F.begin(P,V);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(B),B=ue.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,B,V),y=j.get(S,w.length),y.init(B),y.state.textureUnits=Q.getTextureUnits(),w.push(y),Se.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?J.setFromArrayCamera(B):se.setFromProjectionMatrix(Se,ti,B.reversedDepth),Ne=this.localClippingEnabled,ae=ie.init(this.clippingPlanes,Ne),R=ge.get(S,g.length),R.init(),g.push(R),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Be=P.xr.getDepthSensingMesh();Be!==null&&Qr(Be,B,-1/0,P.sortObjects)}Qr(S,B,0,P.sortObjects),R.finish(),H!==null&&H.updateLights(y.state.lightsArray),P.sortObjects===!0&&R.sort(Ie,Qe),Ge=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ge&&Oe.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),ae===!0&&ie.beginShadows();let X=y.state.shadowsArray;if(le.render(X,S,B),ae===!0&&ie.endShadows(),(q&&F.hasRenderPass())===!1){let Be=R.opaque,ve=R.transmissive;if(y.setupLights(),B.isArrayCamera){let Re=B.cameras;if(ve.length>0)for(let Xe=0,Ze=Re.length;Xe<Ze;Xe++){let ot=Re[Xe];lo(Be,ve,S,ot)}Ge&&Oe.render(S);for(let Xe=0,Ze=Re.length;Xe<Ze;Xe++){let ot=Re[Xe];is(R,S,ot,ot.viewport)}}else ve.length>0&&lo(Be,ve,S,B),Ge&&Oe.render(S),is(R,S,B)}V!==null&&A===0&&(Q.updateMultisampleRenderTarget(V),Q.updateRenderTargetMipmap(V)),q&&F.end(P),S.isScene===!0&&S.onAfterRender(P,S,B),be.resetDefaultState(),W=-1,$=null,w.pop(),w.length>0?(y=w[w.length-1],Q.setTextureUnits(y.state.textureUnits),ae===!0&&ie.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,H!==null&&H.renderEnd()};function Qr(S,B,K,q){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)y.pushLight(S),S.castShadow&&y.pushShadow(S);else if(S.isSprite){let Be=B.isArrayCamera?J:se;if(!S.frustumCulled||S.intersectsFrustum(Be)){q&&Fe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Se);let ve=re.update(S),Re=S.material;Re.visible&&R.push(S,ve,Re,K,Fe.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let Be=B.isArrayCamera?J:se;if(!S.frustumCulled||S.intersectsFrustum(Be)){let ve=re.update(S),Re=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Fe.copy(S.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Fe.copy(ve.boundingSphere.center)),Fe.applyMatrix4(S.matrixWorld).applyMatrix4(Se)),Array.isArray(Re)){let Xe=ve.groups;for(let Ze=0,ot=Xe.length;Ze<ot;Ze++){let ke=Xe[Ze],ct=Re[ke.materialIndex];ct&&ct.visible&&R.push(S,ve,ct,K,Fe.z,ke,B)}}else Re.visible&&R.push(S,ve,Re,K,Fe.z,null,B)}}}let Ae=S.children;for(let Be=0,ve=Ae.length;Be<ve;Be++)Qr(Ae[Be],B,K,q)}function is(S,B,K,q){let{opaque:X,transmissive:Ae,transparent:Be}=S;y.setupLightsView(K),ae===!0&&ie.setGlobalState(P.clippingPlanes,K),q&&Me.viewport(Z.copy(q)),X.length>0&&Oi(X,B,K),Ae.length>0&&Oi(Ae,B,K),Be.length>0&&Oi(Be,B,K),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function lo(S,B,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[q.id]===void 0){let ke=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[q.id]=new Dt(1,1,{generateMipmaps:!0,type:ke?nn:Xn,minFilter:yn,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ae=y.state.transmissionRenderTarget[q.id],Be=q.viewport||Z;Ae.setSize(Be.z*P.transmissionResolutionScale,Be.w*P.transmissionResolutionScale);let ve=P.getRenderTarget(),Re=P.getActiveCubeFace(),Xe=P.getActiveMipmapLevel();P.setRenderTarget(Ae),P.getClearColor(C),ce=P.getClearAlpha(),ce<1&&P.setClearColor(16777215,.5),P.clear(),Ge&&Oe.render(K);let Ze=P.toneMapping;P.toneMapping=Ti;let ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),y.setupLightsView(q),ae===!0&&ie.setGlobalState(P.clippingPlanes,q),Oi(S,K,q),Q.updateMultisampleRenderTarget(Ae),Q.updateRenderTargetMipmap(Ae),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ct=0,Rt=B.length;ct<Rt;ct++){let yt=B[ct],{object:St,geometry:Zt,material:ze,group:Gt}=yt;if(ze.side===wt&&St.layers.test(q.layers)){let Mt=ze.side;ze.side=Nn,ze.needsUpdate=!0,ea(St,K,q,Zt,ze,Gt),ze.side=Mt,ze.needsUpdate=!0,ke=!0}}ke===!0&&(Q.updateMultisampleRenderTarget(Ae),Q.updateRenderTargetMipmap(Ae))}P.setRenderTarget(ve,Re,Xe),P.setClearColor(C,ce),ot!==void 0&&(q.viewport=ot),P.toneMapping=Ze}function Oi(S,B,K){let q=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Ae=S.length;X<Ae;X++){let Be=S[X],{object:ve,geometry:Re,group:Xe}=Be,Ze=Be.material;Ze.allowOverride===!0&&q!==null&&(Ze=q),ve.layers.test(K.layers)&&ea(ve,B,K,Re,Ze,Xe)}}function ea(S,B,K,q,X,Ae){H!==null&&X.isNodeMaterial&&H.setObject(S,X),S.onBeforeRender(P,B,K,q,X,Ae),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(P,B,K,q,S,Ae),X.transparent===!0&&X.side===wt&&X.forceSinglePass===!1?(X.side=Nn,X.needsUpdate=!0,P.renderBufferDirect(K,B,q,X,S,Ae),X.side=ms,X.needsUpdate=!0,P.renderBufferDirect(K,B,q,X,S,Ae),X.side=wt):P.renderBufferDirect(K,B,q,X,S,Ae),S.onAfterRender(P,B,K,q,X,Ae)}function co(S){let B=0;for(let K of S)K.texture!==null&&B++;return B}function Ls(S,B,K){B.isScene!==!0&&(B=Ye);let q=oe.get(S),X=y.state.lights,Ae=y.state.shadowsArray,Be=X.state.version,ve=ne.getParameters(S,X.state,Ae,B,K,y.state.lightProbeGridArray),Re=ne.getProgramCacheKey(ve),Xe=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let Ze=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=T.get(S.envMap||q.environment,Ze),q.envMapRotation=q.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Xe===void 0&&(S.addEventListener("dispose",at),Xe=new Map,q.programs=Xe,q.programVariants=new Map);let ot=Xe.get(Re);if(ot!==void 0){if(q.currentProgram===ot&&q.lightsStateVersion===Be)return Vt(S,ve),ot}else ve.uniforms=ne.getUniforms(S),H!==null&&S.isNodeMaterial&&H.build(S,K,ve),S.onBeforeCompile(ve,P),ot=ne.acquireProgram(ve,Re),Xe.set(Re,ot),q.uniforms=ve.uniforms;let ke=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ke.clippingPlanes=ie.uniform),Vt(S,ve),q.needsLights=xn(S),q.lightsStateVersion=Be,q.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.sunLights.value=X.state.sun,ke.sunLightShadows.value=X.state.sunShadow,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.sunShadowMatrix.value=X.state.sunShadowMatrix,ke.sunShadowCascade.value=X.state.sunShadowCascade,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=co(y.state.lightProbeGridArray),q.currentProgram=ot,q.uniformsList=null,ot}function jt(S,B,K,q,X){let Ae=oe.get(S),Be=Ae.currentProgram.id+","+q+","+X,ve=Ae.programVariants.get(Be);return ve===void 0?(ve=Ls(S,B,K),Ae.programVariants.set(Be,ve)):(Ae.currentProgram=ve,Ae.uniformsList=null,Ae.outputColorSpace=q,Ae.toneMapping=X),ve}function zt(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=Or.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Vt(S,B){let K=oe.get(S);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function gn(S,B,K,q,X){B.isScene!==!0&&(B=Ye),Q.resetTextureUnits();let Ae=B.fog,Be=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,ve=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:xt.workingColorSpace,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Xe=T.get(q.envMap||Be,Re),Ze=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ot=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!K.morphAttributes.position,ct=!!K.morphAttributes.normal,Rt=!!K.morphAttributes.color,yt=Ti;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(yt=P.toneMapping);let St=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Zt=St!==void 0?St.length:0,ze=oe.get(q),Gt=y.state.lights;if(ae===!0&&(Ne===!0||S!==$)){let At=S===$&&q.id===W;ie.setState(q,S,At)}let Mt=!1,Qn=!1;q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Gt.state.version||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==Xe||q.fog===!0&&ze.fog!==Ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ie.numPlanes||ze.numIntersection!==ie.numIntersection)||ze.vertexAlphas!==Ze||ze.vertexTangents!==ot||ze.morphTargets!==ke||ze.morphNormals!==ct||ze.morphColors!==Rt||ze.morphTargetsCount!==Zt||ze.numLightProbeGrids!==co(y.state.lightProbeGridArray)?Mt=!0:(ze.outputColorSpace!==ve||ze.toneMapping!==yt)&&(Qn=!0):(Mt=!0,ze.__version=q.version);let cn=ze.currentProgram;(Mt===!0||Qn===!0)&&(cn=Qn===!0?jt(q,B,X,ve,yt):Ls(q,B,X),H&&q.isNodeMaterial&&H.onUpdateProgram(q,cn,ze));let Ds=!1,vi=!1,zi=!1,ft=cn.getUniforms(),Wt=ze.uniforms;if(Me.useProgram(cn.program)&&(Ds=!0,vi=!0,zi=!0),q.id!==W&&(W=q.id,vi=!0),Ds||$!==S){Me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ft.setValue(L,"projectionMatrix",S.projectionMatrix),ft.setValue(L,"viewMatrix",S.matrixWorldInverse);let kt=ft.map.cameraPosition;kt!==void 0&&kt.setValue(L,$e.setFromMatrixPosition(S.matrixWorld)),qe.logarithmicDepthBuffer&&ft.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ft.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),$!==S&&($=S,vi=!0,zi=!0)}if(ze.needsLights&&(Gt.state.sunShadowMap.length>0&&ft.setValue(L,"sunShadowMap",Gt.state.sunShadowMap,Q),Gt.state.directionalShadowMap.length>0&&ft.setValue(L,"directionalShadowMap",Gt.state.directionalShadowMap,Q),Gt.state.spotShadowMap.length>0&&ft.setValue(L,"spotShadowMap",Gt.state.spotShadowMap,Q),Gt.state.pointShadowMap.length>0&&ft.setValue(L,"pointShadowMap",Gt.state.pointShadowMap,Q)),X.isSkinnedMesh){ft.setOptional(L,X,"bindMatrix"),ft.setOptional(L,X,"bindMatrixInverse");let At=X.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ft.setValue(L,"boneTexture",At.boneTexture,Q))}X.isBatchedMesh&&(ft.setOptional(L,X,"batchingTexture"),ft.setValue(L,"batchingTexture",X._matricesTexture,Q),ft.setOptional(L,X,"batchingIdTexture"),ft.setValue(L,"batchingIdTexture",X._indirectTexture,Q),ft.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&ft.setValue(L,"batchingColorTexture",X._colorsTexture,Q));let un=K.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&I.update(X,K,cn),(vi||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,ft.setValue(L,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(Wt.envMapIntensity.value=B.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Iy()),vi){if(ft.setValue(L,"toneMappingExposure",P.toneMappingExposure),ze.needsLights&&Bi(Wt,zi),Ae&&q.fog===!0&&pe.refreshFogUniforms(Wt,Ae),pe.refreshMaterialUniforms(Wt,q,he,de,y.state.transmissionRenderTarget[S.id]),ze.needsLights&&ze.numLightProbeGrids>0){let At=E,kt=0;for(let Ln of y.state.lightProbeGridArray)Ln.texture!==null&&(At.textures[kt]=Ln.texture,At.min[kt]=Ln.boundingBox.min,At.max[kt]=Ln.boundingBox.max,At.resolution[kt]=Ln.resolution,At.intensity[kt]=Ln.intensity,kt++);for(let Ln in At)At[Ln].length=kt;Wt.probesSH.value=At.textures,Wt.probesMin.value=At.min,Wt.probesMax.value=At.max,Wt.probesResolution.value=At.resolution,Wt.probesIntensity.value=At.intensity}Or.upload(L,zt(ze),Wt,Q)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Or.upload(L,zt(ze),Wt,Q),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ft.setValue(L,"center",X.center),ft.setValue(L,"modelViewMatrix",X.modelViewMatrix),ft.setValue(L,"normalMatrix",X.normalMatrix),ft.setValue(L,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let At=q.uniformsGroups;for(let kt=0,Ln=At.length;kt<Ln;kt++){let ta=At[kt];Pe.update(ta,cn),Pe.bind(ta,cn)}}return cn}function Bi(S,B){S.ambientLightColor.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function xn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(S,B,K){let q=oe.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),oe.get(S.texture).__webglTexture=B,oe.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let K=oe.get(S);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,K=0){V=S,Y=B,A=K;let q=null,X=!1,Ae=!1;if(S){let ve=oe.get(S);if(ve.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(L.FRAMEBUFFER,ve.__webglFramebuffer),Z.copy(S.viewport),ee.copy(S.scissor),xe=S.scissorTest,Me.viewport(Z),Me.scissor(ee),Me.setScissorTest(xe),W=-1;return}else if(ve.__webglFramebuffer===void 0)Q.setupRenderTarget(S);else if(ve.__hasExternalTextures)Q.rebindTextures(S,oe.get(S.texture).__webglTexture,oe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ze=S.depthTexture;if(ve.__boundDepthTexture!==Ze){if(Ze!==null&&oe.has(Ze)&&(S.width!==Ze.image.width||S.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(S)}}let Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Ae=!0);let Xe=oe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?q=Xe[B][K]:q=Xe[B],X=!0):S.samples>0&&Q.useMultisampledRTT(S)===!1?q=oe.get(S).__webglMultisampledFramebuffer:Array.isArray(Xe)?q=Xe[K]:q=Xe,Z.copy(S.viewport),ee.copy(S.scissor),xe=S.scissorTest}else Z.copy(Ce).multiplyScalar(he).round(),ee.copy(Ue).multiplyScalar(he).round(),xe=Ee;if(K!==0&&(q=O),Me.bindFramebuffer(L.FRAMEBUFFER,q)&&Me.drawBuffers(S,q),Me.viewport(Z),Me.scissor(ee),Me.setScissorTest(xe),X){let ve=oe.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,ve.__webglTexture,K)}else if(Ae){let ve=B;for(let Re=0;Re<S.textures.length;Re++){let Xe=oe.get(S.textures[Re]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Re,Xe.__webglTexture,K,ve)}}else if(S!==null&&K!==0){let ve=oe.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ve.__webglTexture,K)}W=-1};function or(S){let B=oe.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=qe.textureFormatReadable(S.format),B.__typeReadable=qe.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,K,q,X,Ae,Be,ve=0){if(!(S&&S.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Be!==void 0&&(Re=Re[Be]),Array.isArray(Re)&&(Re=Re[0]),Re){let Xe=Me.getBoundFramebuffer(L.READ_FRAMEBUFFER);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Re);try{let Ze=S.textures[ve],ot=Ze.format,ke=Ze.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve);let ct=or(Ze);if(ct.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-q&&K>=0&&K<=S.height-X&&L.readPixels(B,K,q,X,ye.convert(ot),ye.convert(ke),Ae)}finally{Me.bindFramebuffer(L.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(S,B,K,q,X,Ae,Be,ve=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Be!==void 0&&(Re=Re[Be]),Array.isArray(Re)&&(Re=Re[0]),Re)if(B>=0&&B<=S.width-q&&K>=0&&K<=S.height-X){let Xe=Me.getBoundFramebuffer(L.READ_FRAMEBUFFER);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Re);let Ze=S.textures[ve],ot=Ze.format,ke=Ze.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve);let ct=or(Ze);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.bufferData(L.PIXEL_PACK_BUFFER,Ae.byteLength,L.STREAM_READ),L.readPixels(B,K,q,X,ye.convert(ot),ye.convert(ke),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(L.READ_FRAMEBUFFER,Xe);let yt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await df(L,yt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ae),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Rt),L.deleteSync(yt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,K=0){let q=Math.pow(2,-K),X=Math.floor(S.image.width*q),Ae=Math.floor(S.image.height*q),Be=B!==null?B.x:0,ve=B!==null?B.y:0;Q.setTexture2D(S,0),Me.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,Be,ve,X,Ae),Me.unbindTexture()},this.copyTextureToTexture=function(S,B,K=null,q=null,X=0,Ae=0){let Be,ve,Re,Xe,Ze,ot,ke,ct,Rt,yt=S.isCompressedTexture?S.mipmaps[Ae]:S.image;if(K!==null)Be=K.max.x-K.min.x,ve=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,Xe=K.min.x,Ze=K.min.y,ot=K.isBox3?K.min.z:0;else{let ft=Math.pow(2,-X);Be=Math.floor(S.width*ft),ve=Math.floor(S.height*ft),S.isDataArrayTexture?Re=yt.depth:S.isData3DTexture?Re=Math.floor(yt.depth*ft):Re=1,Xe=0,Ze=0,ot=0}q!==null?(ke=q.x,ct=q.y,Rt=q.z):(ke=0,ct=0,Rt=0);let St=ye.convert(B.format),Zt=ye.convert(B.type),ze;B.isData3DTexture?(Q.setTexture3D(B,0),ze=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Q.setTexture2DArray(B,0),ze=L.TEXTURE_2D_ARRAY):(Q.setTexture2D(B,0),ze=L.TEXTURE_2D),Me.activeTexture(L.TEXTURE0),Me.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),Me.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Me.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let Gt=Me.getParameter(L.UNPACK_ROW_LENGTH),Mt=Me.getParameter(L.UNPACK_IMAGE_HEIGHT),Qn=Me.getParameter(L.UNPACK_SKIP_PIXELS),cn=Me.getParameter(L.UNPACK_SKIP_ROWS),Ds=Me.getParameter(L.UNPACK_SKIP_IMAGES);Me.pixelStorei(L.UNPACK_ROW_LENGTH,yt.width),Me.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt.height),Me.pixelStorei(L.UNPACK_SKIP_PIXELS,Xe),Me.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),Me.pixelStorei(L.UNPACK_SKIP_IMAGES,ot);let vi=S.isDataArrayTexture||S.isData3DTexture,zi=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let ft=oe.get(S),Wt=oe.get(B),un=oe.get(ft.__renderTarget),At=oe.get(Wt.__renderTarget);Me.bindFramebuffer(L.READ_FRAMEBUFFER,un.__webglFramebuffer),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let kt=0;kt<Re;kt++)vi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,oe.get(S).__webglTexture,X,ot+kt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,oe.get(B).__webglTexture,Ae,Rt+kt)),L.blitFramebuffer(Xe,Ze,Xe+Be,Ze+ve,ke,ct,ke+Be,ct+ve,L.DEPTH_BUFFER_BIT,L.NEAREST);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||oe.has(S)){let ft=oe.get(S),Wt=oe.get(B);Me.bindFramebuffer(L.READ_FRAMEBUFFER,k),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let un=0;un<Re;un++)vi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ft.__webglTexture,X,ot+un):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ft.__webglTexture,X),zi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wt.__webglTexture,Ae,Rt+un):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wt.__webglTexture,Ae),X!==0?L.blitFramebuffer(Xe,Ze,Xe+Be,Ze+ve,ke,ct,ke+Be,ct+ve,L.COLOR_BUFFER_BIT,L.NEAREST):zi?L.copyTexSubImage3D(ze,Ae,ke,ct,Rt+un,Xe,Ze,Be,ve):L.copyTexSubImage2D(ze,Ae,ke,ct,Xe,Ze,Be,ve);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else zi?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(ze,Ae,ke,ct,Rt,Be,ve,Re,St,Zt,yt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(ze,Ae,ke,ct,Rt,yt.width,yt.height,Re,St,yt.data):L.texSubImage3D(ze,Ae,ke,ct,Rt,Be,ve,Re,St,Zt,yt):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ae,ke,ct,Be,ve,St,Zt,yt.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ae,ke,ct,yt.width,yt.height,St,yt.data):L.texSubImage2D(L.TEXTURE_2D,Ae,ke,ct,Be,ve,St,Zt,yt);Me.pixelStorei(L.UNPACK_ROW_LENGTH,Gt),Me.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt),Me.pixelStorei(L.UNPACK_SKIP_PIXELS,Qn),Me.pixelStorei(L.UNPACK_SKIP_ROWS,cn),Me.pixelStorei(L.UNPACK_SKIP_IMAGES,Ds),Ae===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&L.generateMipmap(ze),Me.unbindTexture()},this.initRenderTarget=function(S){oe.get(S).__webglFramebuffer===void 0&&Q.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Q.setTextureCube(S,0):S.isData3DTexture?Q.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Q.setTexture2DArray(S,0):Q.setTexture2D(S,0),Me.unbindTexture()},this.resetState=function(){Y=0,A=0,V=null,Me.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var ep=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(`Missing ${i}: ${e.status}`);return e.arrayBuffer()},vc=async i=>{let e=await ep(`public/data/${i}.fld`),t=new DataView(e),n=t.getUint16(0,!0),s=t.getUint16(2,!0),r=t.getFloat32(4,!0),a=t.getFloat32(8,!0),o=new Uint8Array(e,16),l=n*s,c=new Uint16Array(l),u=new Float32Array(l),p=(a-r)/65535;for(let d=0,h=0;d<s;d++)for(let f=0;f<n;f++,h++){let v=o[h]|o[h+l]<<8,m=v>>>1^-(v&1),x=f?c[h-1]:0,M=d?c[h-n]:0,b=f&&d?c[h-n-1]:0;c[h]=x+M-b+m,u[h]=c[h]*p+r}return{w:n,h:s,f:u}},_c=async i=>{let e=new Uint8Array(await ep(`public/data/${i}.env`)),t=256,n=128,s=t*n,r=new Uint16Array(s*4),a=Oa.toHalfFloat;for(let l=0;l<s;l++){let c=2**(e[l+3*s]-128)/255;for(let u=0;u<3;u++)r[l*4+u]=a(e[l+u*s]*c);r[l*4+3]=a(1)}let o=new On(r,t,n,Rn,nn);return o.mapping=qs,o.magFilter=o.minFilter=Tt,o.wrapS=ls,o.needsUpdate=!0,o},_s=async(i,e=!0)=>{let t=await fetch(i);if(!t.ok)throw new Error(`Missing ${i}: ${t.status}`);let n=await createImageBitmap(await t.blob(),{imageOrientation:"flipY",colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new an(n);return s.flipY=!1,s.colorSpace=e?Dn:Cn,s.generateMipmaps=!0,s.minFilter=yn,s.anisotropy=8,s.needsUpdate=!0,s},tp=new ci,Ly=new Lr(-1,1,1,-1,0,1),xh=new ht(new tn(2,2));xh.frustumCulled=!1;tp.add(xh);var ys=(i,e,t)=>{xh.material=e,i.setRenderTarget(t),i.render(tp,Ly)},Ms="varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",yc=(i,{w:e,h:t,f:n},{size:s,unit:r=1,flip:a=!1,radial:o=!1})=>{let l=new On(n,e,t,Ys,dn);l.magFilter=l.minFilter=Ct,l.needsUpdate=!0;let c=new Dt(e,t,{type:nn,magFilter:Tt,minFilter:yn,generateMipmaps:!0,depthBuffer:!1});c.texture.anisotropy=8;let u=new lt({depthTest:!1,uniforms:{t:{value:l},s:{value:new _e(s[0]/e,s[1]/t)},k:{value:1/r}},vertexShader:Ms,fragmentShader:`precision highp float; uniform sampler2D t; uniform vec2 s; uniform float k; varying vec2 u; 
  float a(ivec2 p,int x,int y){ ivec2 z=textureSize(t,0); p=clamp(p+ivec2(x,y),ivec2(0),z-1); return texelFetch(t,p,0).r; }
  void main(){ ivec2 z=textureSize(t,0),p=ivec2(u*vec2(z)); ${a?"p.y=z.y-1-p.y;":""} float l=a(p,-1,-1)+4.*a(p,-1,0)+a(p,-1,1),r=a(p,1,-1)+4.*a(p,1,0)+a(p,1,1),d=a(p,-1,-1)+4.*a(p,0,-1)+a(p,1,-1),q=a(p,-1,1)+4.*a(p,0,1)+a(p,1,1); float h=(l+r+4.*a(p,0,-1)+4.*a(p,0,1)+16.*a(p,0,0))/36.; float e=${o?"min(1.,length(u-.5)*2.)":"0."}; gl_FragColor=vec4((r-l)/(12.*s.x),(q-d)/(12.*s.y)*${a?"-1.":"1."},h*k,e); }`});return ys(i,u,c),i.setRenderTarget(null),u.dispose(),l.dispose(),c.texture},np=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(`Missing ${i}: ${e.status}`);let t=await createImageBitmap(await e.blob(),{imageOrientation:"flipY",colorSpaceConversion:"none",premultiplyAlpha:"premultiply"}),n=new an(t);return n.flipY=!1,n.premultiplyAlpha=!0,n.colorSpace=Cn,n.generateMipmaps=!0,n.minFilter=yn,n.anisotropy=8,n.needsUpdate=!0,n};var Ss=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return .5*vn(p)+.27*vn(p*2.03+17.)+.15*vn(p*4.1-9.)+.08*vn(p*8.3+3.); }`,bs=`
uniform samplerCube eA,eB; uniform float eK,uMir,eYaw,uGlow; uniform vec3 uEye; uniform vec4 uLine[4]; uniform vec3 uGold,uGreen; uniform float uExpo;
vec3 env(vec3 d,float r){ float c=cos(eYaw),s=sin(eYaw); d=vec3(d.x*c+d.z*s,d.y,d.z*c-d.x*s); float l=5.*r*(2.-r); return mix(textureLod(eA,d,l).rgb,textureLod(eB,d,l).rgb,eK); }
float ggx(float nh,float a){ float d=nh*nh*(a*a-1.)+1.; return a*a/(3.1416*d*d); }
vec3 lineLight(vec3 P,vec3 N,vec3 V,float r){ vec3 R=reflect(-V,N),sum=vec3(0.); float a=max(r*r,.05);
 for(int i=0;i<2;i++){ vec4 A=uLine[i*2],B=uLine[i*2+1]; if(A.w<=0.) continue; vec3 l0=A.xyz-P,ld=B.xyz-A.xyz; float rd=dot(R,ld),t=clamp((dot(R,l0)*rd-dot(l0,ld))/(dot(ld,ld)-rd*rd+1e-4),0.,1.); vec3 L=l0+ld*t; vec3 cr=dot(L,R)*R-L; L+=cr*clamp(B.w/max(length(cr),1e-3),0.,1.); float d2=dot(L,L),d=sqrt(d2); L/=d; float nl=max(dot(N,L),0.); vec3 H=normalize(L+V); float aa=clamp(a+B.w/(2.*d),0.,1.); vec3 c=mix(uGold,uGreen,smoothstep(.02,.70,t)); sum+=c*A.w*nl*ggx(max(dot(N,H),0.),aa)*(a*a)/(aa*aa)/(d2*.16+1.6); }
 sum*=uGlow; return sum/(1.+.55*max(sum.r,max(sum.g,sum.b))); }`,ip=`
vec3 neutral(vec3 c){ float s=.8-.04,ds=.15; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<s)return c; float d=1.-s; float np=1.-d*d/(p+d-s); c*=np/p; float g=1.-1./(ds*(p-np)+1.); return mix(c,vec3(np),g); }`,sp=i=>`
precision highp float; ${i}
varying vec3 vW; uniform vec3 uEye; uniform float uTime,uMode,uDay,uOpen; uniform vec4 uSun; uniform vec3 uCore,uEdge,uDeep; uniform int uFam; float trw(float x){ return abs(fract(x)-.5)*2.; } float bolt(vec2 p,float s){ float y=p.y,o=0.,a=.9,f=.55; for(int i=0;i<4;i++){ o+=(trw(y*f+s*3.7+float(i)*.31)-.5)*a; a*=.52; f*=2.13; } return abs(p.x-o); }
vec3 at(float z){ vec3 r=normalize(vW-uEye); return uEye+r*((z-uEye.z)/r.z); }
void main(){ vec3 p0=at(-18.5),p1=at(-22.),p2=at(-29.); vec3 day=vec3(1.6,1.57,1.5);
  float hy=p2.y; float cl=fb(vec2(p1.x*.22+uTime*.02,p1.y*.75)),cf=fb(vec2(p2.x*.12-uTime*.01+4.,p2.y*.5));
  vec3 dawn=mix(vec3(1.12,.52,.30),vec3(.20,.36,.68),smoothstep(.2,4.2,hy+1.6*(cf-.5))); dawn=mix(dawn,vec3(1.25,.80,.62),.75*smoothstep(.46,.74,cl)*exp(-abs(hy-1.2)*.35)); dawn*=.82+.4*cf; dawn+=vec3(.7,.42,.22)*exp(-pow((p2.x-uSun.x*1.3)/5.,2.)-pow((hy-.3)/1.1,2.));
  vec2 sun=uEye.xy+(uSun.xy-uEye.xy)*(uEye.z+29.)/(uEye.z+20.); vec2 q=(p2.xy-sun)*vec2(.8,.92); float r=length(q)/uSun.z,an=atan(q.y,q.x); vec2 dr=q/max(length(q),.001); float ray=pow(vn(dr*3.1+vec2(uTime*.10,4.)),2.)*smoothstep(.6,3.,r); if(uFam==1) ray=.25*ray+.9*pow(vn(dr*vec2(9.,9.)+floor(uTime*3.)*.37),5.)*smoothstep(.4,2.,r); if(uFam==2) ray=1.2*pow(vn(vec2(q.x*1.3+.25*sin(q.y*1.4+uTime*.8),q.y*.28-uTime*.45)),2.)*smoothstep(-.6,.9,q.y)*smoothstep(4.6,.4,abs(q.x)); if(uFam==3){ float s=q.x+q.y*.34; ray=1.1*pow(vn(vec2(s*1.5+uTime*.05,2.)),2.)*smoothstep(-1.5,3.5,q.y)+.35*pow(vn(vec2(s*4.6-uTime*.07,7.)),3.)*smoothstep(-1.,3.5,q.y); } if(uFam==4){ float s=q.x-q.y*.62; ray=1.15*smoothstep(.45,.75,vn(vec2(s*1.15+uTime*.03,3.)))*smoothstep(-1.4,1.2,q.y)*(.55+.45*vn(q*2.2)); } if(uFam==5){ float a6=abs(fract(an*1.2732+uTime*.012)-.5)*2.,R=r*1.15-uTime*.10; ray=.85*pow(trw(R+a6*.35),6.)*smoothstep(.5,1.4,r)+.35*pow(a6,5.)*smoothstep(.5,2.,r); }
  vec3 gold=uCore,em=uEdge*.68,deep=uDeep; float t=r+1.3*(cf-.5);
  vec3 c=mix(gold*.72,mix(gold*.5,em*.95,.6),smoothstep(.3,1.9,t)); c=mix(c,em*.42,smoothstep(1.4,3.4,t)); c=mix(c,deep,smoothstep(2.4,5.8,t)); c+=mix(gold,em,smoothstep(1.,5.,r))*ray*exp(-r/4.)*.9; c+=(gold*.6+.35)*uSun.w*exp(-r*r/.8);
  for(int i=0;i<4;i++){ float fi=float(i),z=-27.+fi*2.; vec2 p=at(z).xy; float w=p.x*(.16+.05*fi)+fi*7.3+uTime*(.02+.012*fi); float crest=(3.4-fi*.86)*(.45+1.1*vn(vec2(w,fi*3.1)))+.42*(vn(vec2(w*4.3,fi))-.5)+.16*(vn(vec2(w*13.,fi+4.))-.5); if(uFam==1){ float tw=abs(fract(w*1.35+fi*.37)-.5)*2.,tz=abs(fract(w*3.1+fi*.11)-.5)*2.; crest=(2.7-fi*.68)*(.30+.62*tw*(.6+.8*h21(vec2(floor(w*1.35+fi*.37+.5),fi))))+.55*tz*tz; } if(uFam==2){ crest=(3.1-fi*.74)*(.30+1.15*(1.-abs(2.*vn(vec2(w*1.25,fi*3.1))-1.)))+.55*(1.-abs(2.*vn(vec2(w*4.,fi))-1.))-.35; } if(uFam==3){ crest=(2.5-fi*.62)+.34*sin(w*9.+fi*1.7+uTime*.5)+.16*sin(w*21.-uTime*.8); } if(uFam==4){ float b=fract(w*9.),h=h21(vec2(floor(w*9.),fi)); crest=(2.4-fi*.55)*(.6+.6*vn(vec2(w,fi*3.1)))+(.55+.95*h)*(1.-pow(abs(b-.5-.18*(h-.5))*2.,.8)); } if(uFam==5){ float ax=abs(p.x-uSun.x)*(.16+.05*fi)+fi*2.3; crest=(4.6-fi*1.0)*smoothstep(.1,1.4,ax-fi*2.3)*(.5+.6*vn(vec2(ax*1.4,fi)))+.25; } float dn=crest-p.y; float m=smoothstep(-.12,.22,dn); vec2 l=p-uSun.xy; float near=exp(-length(l*vec2(.5,.62))/2.1); vec3 body=mix(deep*(1.1-.2*fi),em*.55,.12+.5*near)*(.42+.6*vn(p*vec2(.7,1.3)+fi)); body+=gold*near*(.20-.03*fi); vec3 rim=mix(em*1.7,gold*1.5,smoothstep(.12,.6,near)); body+=rim*exp(-max(dn,0.)*4.5)*(.16+.62*near); c=mix(c,body,m*(.88-.06*fi)); }
  float n=vn(p0.xy*vec2(5.,5.)+vec2(uTime*.35,-uTime*.6)); vec2 cell=floor(p0.xy*2.2+vec2(0.,-uTime*.55)),fr=fract(p0.xy*2.2+vec2(0.,-uTime*.55))-.5; float s=h21(cell); vec2 o=(vec2(h21(cell+3.),h21(cell+7.))-.5)*.6; float sp=smoothstep(.09*s,0.,length(fr-o))*step(.72,s); if(uFam!=0){ float vy=uFam==2?1.5:uFam==3?.45:uFam==4?-.35:uFam==5?.0:.9,sz=uFam==1?.055:uFam==3?.16:uFam==4?.12:uFam==5?.10:.07,den=uFam==1?.86:uFam==5?.80:.70; vec2 sw=vec2(uFam==4?.35*sin(p0.y*1.4+uTime*.8):uFam==2?.16*sin(p0.y*3.+uTime*2.):0.,0.); vec2 g2=(p0.xy+sw)*2.2+vec2(uFam==5?.25*uTime*sign(p0.y-uSun.y):0.,-uTime*vy); cell=floor(g2); fr=fract(g2)-.5; s=h21(cell); o=(vec2(h21(cell+3.),h21(cell+7.))-.5)*.6; vec2 e=fr-o; float l2=length(e*(uFam==4?vec2(1.,2.2):uFam==2?vec2(1.5,.6):vec2(1.))); sp=uFam==3?.55*smoothstep(.018,.0,abs(l2-sz*s)):smoothstep(sz*s,0.,l2); sp*=step(den,s); if(uFam==1) sp*=step(.45,fract(s*31.+uTime*2.3)); } if(uFam==1){ for(int i=0;i<3;i++){ float fi=float(i),tk=floor(uTime*1.7+fi*.41),sd=h21(vec2(tk,fi)),lf=fract(uTime*1.7+fi*.41); vec2 bp=vec2(p1.x-uSun.x-(fi-1.)*3.1-(sd-.5)*1.6,p1.y); float bd=bolt(bp,sd*9.+fi),am=exp(-lf*4.5)*step(.35,sd); c+=(gold*.9+.5)*am*(1.4*smoothstep(.05,.0,bd)+.20*exp(-bd*2.6)); } }
  c+=sp*mix(gold,em*2.,h21(cell+1.))*2.2*exp(-length(p0.xy-uSun.xy)/3.4);
  vec3 col=mix(day,mix(dawn,c*uOpen,uMode),uDay); gl_FragColor=vec4(col,1.); }`,rp="varying vec2 u; varying vec3 vW; uniform float uMir; void main(){ u=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; w.y*=uMir; gl_Position=projectionMatrix*viewMatrix*w; }";var ap=i=>`
precision highp float; ${i}
varying vec2 u; varying vec3 vW; uniform float uTime,uAmt,uHalf; uniform vec3 uCore,uEdge; uniform vec2 uAt;
void main(){ float t=uTime*.05,n=fb(vec2(vW.x*.5+uTime*.10,vW.y*.8-uTime*.05)); float crest=.95+1.05*vn(vec2(vW.x*.30+t,2.))*vn(vec2(vW.x*.13-t,9.))+.55*(vn(vec2(vW.x*1.1+t*2.,5.))-.5)+.20*(vn(vec2(vW.x*3.1+t*3.,7.))-.5)+.08*(vn(vec2(vW.x*8.,3.))-.5); float dn=crest-vW.y; vec2 q=vW.xy-uAt; float g=exp(-dot(q,q)*.045); float a=smoothstep(-.45,.85,dn)*(.70+.30*n)*min(1.,uAmt*7.)+smoothstep(.35,.9,n+.2-.12*vW.y)*uAmt*.5; float side=1.-smoothstep(.55,1.25,abs(vW.x-uAt.x)/uHalf); a=min(a,.92)*side; vec3 c=mix(uEdge*.24,uCore*.50,.04+.30*g)*(.6+.7*n)+mix(uEdge,uCore,.3+.6*g)*exp(-max(dn,0.)*5.)*smoothstep(-.10,.1,dn)*(.10+.55*g); gl_FragColor=vec4(c*a,a); }`;var Mc=(i,e)=>{let t=Math.imul(i|0,374761393)^Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},$n=i=>{let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},Mn=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*s*(s*(s*6-15)+10),o=r*r*r*(r*(r*6-15)+10),l=Mc(t,n),c=Mc(t+1,n),u=Mc(t,n+1),p=Mc(t+1,n+1);return(l+(c-l)*a+(u-l)*o+(l-c-u+p)*a*o)*2-1};var st=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},op=i=>1-Math.abs(2*(i-Math.floor(i))-1),Te=(i,e,t)=>i+(e-i)*t;var sn=-16,vh=2.3,Pi=.82;var Ks=.7,Ii=1.3,ws=.905,kn=.63,Bt=.88,Sc=(i,e,t,{L:n,w:s,g:r,a,tilt:o})=>{let l=$n(i);return Array.from({length:e},(c,u)=>{let p=(l()-.5)*o;return{x:((u+.15+.7*l())/e-.5)*t,c:Math.cos(p),s:Math.sin(p),L:n*(.45+.9*l()),w:s*(.6+.8*l()),g:r*(.6+.8*l()),a:a*(.5+.8*l())*(l()<.3?-1:1)}})};var Dy=(i,e)=>{let t=$n(e),n=i.map(()=>t()-.5);return(s,r)=>{let a=0,o=u=>i[u].x+r*i[u].s/i[u].c;for(;a<i.length-1&&o(a+1)<s;)a++;if(a>=i.length-1||s<o(0))return n[Math.min(a,n.length-1)];let l=o(a),c=o(a+1);return Te(n[a],n[a+1],(s-l)/Math.max(.05,c-l))}},Ny=Sc(5,18,62,{L:13,w:.05,g:.018,a:.5,tilt:.34}),uw=Sc(12,90,62,{L:3,w:.045,g:.035,a:.4,tilt:.6}),hw=Dy(Ny,9);var dw=Sc(8,18,50,{L:9,w:.18,g:.05,a:.13,tilt:1.1}),fw=Sc(31,60,50,{L:2.6,w:.1,g:.08,a:.12,tilt:.9});var bc=[-15,0,30,24],Es=[-13,0,26,24];var Fy=i=>{let e=$n(i*77+5),t=[];for(let n=0;n<22;n++){let s=n%2,r=n%5===4;t.push(r?{x:e()<.5?-.02:1.02,y:.25+.5*e(),a:(e()-.5)*.7+Math.PI/2,L:.1+.12*e(),w:.012+.016*e(),k:.2+.2*e()}:{x:.04+.92*e(),y:s?.93:.07,a:(e()-.5)*.75+(s?Math.PI:0),L:.1+.26*e()*e(),w:.012+.016*e(),k:.34+.3*e()})}return t},pw=Fy(1);var _h=(i,e=1)=>{let t=(f,v)=>.05*Mn(f*5.3,v*5+4)+.022*Mn(f*15,v*3+7)+.009*Mn(f*42,v+1),n=(f,v)=>i[f].x+i[f].lean*v+.075*Mn(v*1.7,f*9.1+2),s=f=>Math.max(0,1-f/.55)**2,r=[],a=.022/e;for(let f=0;f<40*e;f++)r.push(vh*f/(40*e));let o=Math.max(...i.map(f=>f.top))+.2;for(let f=vh;f<o;f+=a)r.push(f);for(let f=o;f<12.5;f+=.09/e)r.push(f);for(let f=12.5;f<=33;f+=.8)r.push(f);let l=[],c=[],u=[],p=r.length,d=0;for(let f=0;f<=i.length;f++){let v=f?n(f-1,0):-31,m=f<i.length?n(f,0):31,x=new Set([v,m]),M=.062/e;for(let y=Math.ceil(v/(Pi/2))*(Pi/2);y<m;y+=Pi/2)y-v>.004&&m-y>.004&&x.add(y);let b=Math.round(Pi/2/M);for(let y=Math.ceil(v/(Pi/2)-1)*(Pi/2);y<m;y+=Pi/2)if(Math.abs(y)<12)for(let g=1;g<b;g++){let w=y+g*Pi/2/b;w-v>.4&&m-w>.4&&x.add(w)}for(let y=.007/e,g=y;g<.7;g+=y,y*=1.13)f&&v+g<m&&x.add(v+g),f<i.length&&m-g>v&&x.add(m-g);let E=[...x].sort((y,g)=>y-g),R=E.length;for(let y of r)for(let g of E){let w=g-v,F=m-g,P=f?Math.max(0,1-w/Math.min(4,m-v)):0,N=f<i.length?Math.max(0,1-F/Math.min(4,m-v)):0,H=g+(f?n(f-1,y)-v:0)*P**1.5+(f<i.length?n(f,y)-m:0)*N**1.5+(f?t(y,f-1)*s(w):0)+(f<i.length?t(y,f)*s(F):0),O=f&&(w<=F||f===i.length);l.push(H,y,.02+.52*(1-op(g/Pi)),f),c.push(Math.min(f?w:99,f<i.length?F:99),O||f===0&&w<F?1:-1,O?f-1:f<i.length?f:9)}for(let y=0;y<p-1;y++)for(let g=0;g<R-1;g++){let w=d+y*R+g;u.push(w,w+1,w+R+1,w,w+R+1,w+R)}d+=p*R}let h=new Nt;return h.setAttribute("m",new bt(new Float32Array(l),4)),h.setAttribute("e",new bt(new Float32Array(c),3)),h.setIndex(new bt(new Uint32Array(u),1)),h};var Xt=20,yh=i=>{let e=()=>new U,t=Array.from({length:Xt},e),n=t.map(e),s=t.map(e),r=t.map(e),a=e(),o=e(),l=e(),c=e(),u=new U(0,1,0),p=new U(0,1,0),d=e(),h=e(),f=new en,v=new en,m=new en,x=new ut,M=e(),b=null,E=!1,R=!1,y=0,g=1.6,w=1,F=0,P=0,N=0,H=0,O=0,k=$=>{let Z=0,ee=Math.PI;for(let xe=0;xe<18;xe++){let C=(Z+ee)/2;Math.sin(C)/C>$?Z=C:ee=C}return(Z+ee)/2},G=($,Z)=>{h.copy(Z).sub($);let ee=Math.max(1e-4,h.length());o.copy(h).divideScalar(ee),l.set(0,0,1).addScaledVector(o,-o.z).normalize();let xe=k(Math.min(.999,ee/O)),C=O/(2*xe);g=xe;for(let ce=0;ce<Xt;ce++){let me=-xe+2*xe*ce/(Xt-1);s[ce].copy($).addScaledVector(o,C*(Math.sin(me)+Math.sin(xe))).addScaledVector(l,C*(Math.cos(me)-Math.cos(xe)))}c.crossVectors(o,l),w=c.y<0?-1:1,p.copy(c).multiplyScalar(w)},Y=$=>{let Z=Math.min(.09,O*.55),ee=.026+Math.min(.07,O*.3),xe=Math.atan2(ee,Z),C=Math.hypot(Z,ee),ce=Math.min(.05,O*.3);b||(h.copy(t[Xt-1]).sub(a),b=E?{a:Math.atan2(Math.max(.004,h.z),-i*h.x),d:Math.hypot(h.x,h.z),y:h.y,k:0,v:0,fade:1,fresh:!0}:{a:xe,d:C,y:ce,k:1,v:0,fade:0});let me=Math.max(1,Math.round($*480)),de=$/me;for(let Ee=0;Ee<me;Ee++)b.v+=(170*(1-b.k)-13*b.v)*de,b.k+=b.v*de;let he=Math.min(1,Math.max(0,b.k)),Ie=b.a+(xe-b.a)*b.k,Qe=Math.sin(Math.PI*he)*Math.min(1,Math.abs(b.a-xe)),Ce=b.y+(ce-b.y)*b.k,Ue=b.d+(C-b.d)*b.k;Ue+=(O-Ue)*Qe,Ue=Math.min(Ue,Math.sqrt(Math.max(1e-6,.996*O*O-Ce*Ce))),M.set(a.x-i*Math.cos(Ie)*Ue,a.y+Ce,Math.max(.006,a.z+Math.sin(Ie)*Ue)),G(a,M),b.fresh&&(b.fresh=!1,t.forEach((Ee,se)=>r[se].copy(Ee).sub(s[se]))),b.fade*=Math.exp(-$*22);for(let Ee=0;Ee<Xt;Ee++)h.copy(t[Ee]),t[Ee].copy(s[Ee]).addScaledVector(r[Ee],b.fade),t[Ee].z<.004&&(t[Ee].z=.004),n[Ee].copy(t[Ee]).sub(h).divideScalar(Math.max($,.001));E=!0,t[0].copy(a),u.lerp(p,1-Math.exp(-$*30)).normalize()},A=($,Z)=>{b=null,G(a,Z);let ee=Math.max(1,Math.round($*480)),xe=$/ee;for(let C=0;C<Xt;C++){E||t[C].copy(s[C]);let ce=C/(Xt-1),me=34*(1.5-.5*ce);for(let Qe=0;Qe<ee;Qe++)h.copy(s[C]).sub(t[C]).multiplyScalar(me*me).addScaledVector(n[C],-1.9*me),n[C].addScaledVector(h,xe),t[C].addScaledVector(n[C],xe);let de=Math.min(1,Math.max(0,(.588-t[C].y)/.05)),he=Math.min(1,Math.max(0,(.37-Math.abs(t[C].x))/.03)),Ie=.004+.036*de*de*(3-2*de)*he;t[C].z<Ie&&(t[C].z=Ie,n[C].z=Math.max(0,n[C].z))}E=!0,t[0].copy(a),t[Xt-1].copy(Z),u.lerp(p,1-Math.exp(-$*14)).normalize()},V=($,{floor:Z,bound:ee})=>{if(!y){d.set(0,0,0);for(let Ee of t)d.addScaledVector(Ee,1/Xt);t.forEach((Ee,se)=>r[se].copy(Ee).sub(d)),f.setFromRotationMatrix(x.makeBasis(o,l,h.crossVectors(o,l))),F=1.15,N=i*2.2}y+=$;let xe=i*(.35+Math.min(.3,Math.max(.075,(ee-.35)/2)));d.x+=(xe-d.x)*(1-Math.exp(-$*9)),d.z+=(.1-d.z)*(1-Math.exp(-$*3)),F-=5.4*$,d.y+=F*$,g=1.75+(g-1.75)*Math.exp(-$*6),N+=(-P*(H?60:0)-N*(H?5:.4))*$,P+=N*$;let C=Math.cos(P),ce=Math.sin(P);o.set(0,ce,C),l.set(0,-C,ce),v.setFromRotationMatrix(x.makeBasis(o,l,h.crossVectors(o,l)));let me=Math.min(1,y/.42),de=me*me*(3-2*me);m.slerpQuaternions(f,v,de),o.set(1,0,0).applyQuaternion(m),l.set(0,1,0).applyQuaternion(m),c.set(0,0,1).applyQuaternion(m);let he=O/(2*g),Ie=Math.sin(g)/g,Qe=Math.min(1,y/.24),Ce=Qe*Qe*(3-2*Qe),Ue=9;for(let Ee=0;Ee<Xt;Ee++){let se=-g+2*g*Ee/(Xt-1);s[Ee].copy(d).addScaledVector(o,he*Math.sin(se)).addScaledVector(l,he*(Math.cos(se)-Ie)),t[Ee].copy(d).add(r[Ee]).lerp(s[Ee],Ce);let J=.545-t[Ee].y;J>0&&J<.2&&Math.abs(t[Ee].x)<.37&&(t[Ee].y+=J*Math.min(1,(.37-Math.abs(t[Ee].x))/.02)),Ue=Math.min(Ue,t[Ee].y)}if(Ue<Z){let Ee=Z-Ue;d.y+=Ee;for(let se of t)se.y+=Ee;F<0&&(H||(N+=i*3),F=H||F>-.8?0:-F*.18,H=1)}u.copy(c).multiplyScalar(w)};return{x:t,wide:u,step:($,Z)=>{if(O=Math.max(.001,Z.length),R)return V($,Z);a.set(Z.front,Z.y,.004),Z.finger?A($,Z.finger):Y($)},release:()=>{R=!0},get loose(){return R}}};var Uy="varying vec3 vP,vN,vX,vY; varying vec2 u; uniform float uMir;",Oy="float hj(float n){ return fract(sin(n*91.7+4.1)*4375.5); } float jag(float x,float s){ float a=x*46.+1.7*sin(x*17.+s)+s*3.,i=floor(a),f=fract(a),pk=.25+.5*hj(i+s); float t=f<pk?f/pk:(1.-f)/(1.-pk); float b=x*131.+s; return (.0016+.0072*hj(i+s+.5))*t+.0012*(1.-abs(2.*fract(b)-1.))+.0060*(sin(x*8.3+s*2.)*.5+.5*sin(x*21.+s)); }",By="vec4 w=modelMatrix*vec4(p,1.); mat3 M=mat3(modelMatrix); vP=w.xyz; vN=M*n; vX=M*tx; vY=M*ty; w.y*=uMir; gl_Position=projectionMatrix*viewMatrix*w;",lp=(i,{map:e,rm:t,relief:n})=>{let s=Array.from({length:Xt*2},()=>new U),r={rope:{value:s},uFront:{value:new _e(0,0)},uLoose:{value:0},uWhole:{value:0},uWide:{value:[new U(0,1,0),new U(0,1,0)]},uMouth:{value:0},tMap:{value:e},tRm:{value:t},tH:{value:n},uFade:{value:1}},a=`${Uy} attribute vec3 q; uniform vec3 rope[${Xt*2}]; uniform vec2 uFront; uniform vec3 uWide[2]; uniform float uLoose,uWhole; uniform float uMouth; uniform sampler2D tH; varying float vS; const float W=${Ks},H=${Ii},C=${ws};
  float soft(vec2 u){ float a=0.,k=0.; for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ vec2 o=vec2(float(i),float(j)); float w=exp(-dot(o,o)*.35); a+=w*texture2D(tH,clamp(u+o*vec2(.0055,.003),0.,1.)).z; k+=w; } return a/k; }
  vec3 cr(vec3 a,vec3 b,vec3 c,vec3 d,float t){ return .5*(2.*b+(c-a)*t+(2.*a-5.*b+4.*c-d)*t*t+(3.*b-a-3.*c+d)*t*t*t); }
  void main(){ u=q.xy; vS=q.z; float s=abs(q.z)>1.5?1.:0.; float side=sign(q.z); float tri=1.-abs(2.*fract(u.x*28.)-1.); float y=(u.y-.5)*H; if(u.y>.985) y+=tri*.018; if(u.y<.015) y-=tri*.018;
   float x=(u.x-.5)*W*(1.-.022*sin(3.1416*clamp(u.y,0.,1.))); float X=u.x*2.-1.; float ac=pow(max(0.,1.-pow(abs(X),3.2)),.62); float de=min(u.y,1.-u.y)-.0654; float z=side>0.?soft(u):max(.0015,.066*ac*pow(smoothstep(0.,.225,de),.62));
   float open=uMouth*ac*smoothstep(.62,C,u.y)*(s>.5?0.:1.); z+=.05*open; float fr=uLoose>.5?1.:max(smoothstep(0.,.05,uFront.x-u.x*W),smoothstep(0.,.05,uFront.y-(1.-u.x)*W)); if(s>.5) z=mix(z,.0014+.004*(1.-smoothstep(.915,.945,u.y))*ac,fr); vec3 p=vec3(x,y,side*z),n=vec3(0.,0.,side),tx=vec3(1.,0.,0.),ty=vec3(0.,1.,0.);
   if(s>.5){ float a=u.x*W, f=0.; int o=0; float dir=1.; if(uFront.x>0.&&a<=uFront.x+1e-4){ f=max(0.,(uFront.x-a)/uFront.x); } else if(uFront.y>0.&&a>=W-uFront.y-1e-4){ f=max(0.,(a-W+uFront.y)/uFront.y); o=${Xt}; dir=-1.; } else f=-1.;
     if(f>=0.){ float k=clamp(f,0.,1.)*float(${Xt-1}); int i=int(min(k,float(${Xt-2}))); float t=k-float(i); vec3 b=rope[o+i],c=rope[o+i+1],A=i>0?rope[o+i-1]:2.*b-c,D=i<${Xt-2}?rope[o+i+2]:2.*c-b; vec3 g=cr(A,b,c,D,t),T=normalize(cr(A,b,c,D,min(1.,t+.05))-cr(A,b,c,D,max(0.,t-.05)))*-dir; vec3 yw=mix(vec3(0.,1.,0.),o==0?uWide[0]:uWide[1],smoothstep(0.,uLoose>.5?.001:.45,f)); vec3 Y=normalize(yw-T*dot(yw,T)); n=normalize(cross(T,Y))*side; float yo=y-.588-(u.y>.985?tri*.011:0.); if(yo<0.) yo*=mix(1.,.42,smoothstep(0.,.10,f)*(1.-uWhole)); p=g+Y*yo+n*z; tx=T; ty=Y; } }
   ${By} }`,o=`precision highp float; ${bs} varying vec3 vP,vN,vX,vY; varying vec2 u; varying float vS; uniform sampler2D tMap,tRm,tH; uniform float uDark,uFade,uMouth,uLoose; uniform vec2 uFront; ${Oy}
  void main(){ vec3 V=normalize(uEye-vP),N=normalize(vN); bool strip=abs(vS)>1.5; bool outer=vS>0.; bool rear=vS<0.; float cu=${ws}+(rear?.030+jag(u.x,5.3)*1.15:jag(u.x,1.)); float over_=u.y-cu; float ripped=uLoose>.5&&strip?1.:max(smoothstep(0.,.004,uFront.x-u.x*${Ks}),smoothstep(0.,.004,uFront.y-(1.-u.x)*${Ks})); if(!strip&&over_>.008*(1.-ripped)) discard; if(strip&&over_<0.) discard;
   vec3 g=texture2D(tH,u).xyz; float band=min(u.y,1.-u.y)<.0654?1.:0.; float f=u.x*56.,fw=fwidth(f); float rb=band*(1.-smoothstep(.3,.6,fw)); g.x=g.x*(1.-band)+rb*.62*cos(f*6.2832); 
   if(outer) N=normalize(N-normalize(vX)*g.x-normalize(vY)*g.y); else N=normalize(N-normalize(vX)*rb*(strip?.05:.8)*cos(f*6.2832));
   bool inside=dot(vN,V)<0.; if(strip&&inside&&ripped>.5) discard; if(inside) N=-N; if(strip&&!outer){ float q2=sin(u.x*23.+u.y*31.)+.6*sin(u.x*13.-u.y*47.+2.),q1=u.x*7.+.5*sin(u.y*26.+u.x*9.); q1=fract(q1)-.5; vec3 X=normalize(vX),Y=normalize(vY); N=normalize(N+X*(.07*q2+.22*sign(q1)*smoothstep(.12,.0,abs(q1))*smoothstep(0.,.02,abs(q1)))+Y*.08*sin(u.x*11.+u.y*30.)); } vec3 al; float me,ro,cc=0.;
   if(outer&&!inside){ al=texture2D(tMap,u).rgb; vec3 q=texture2D(tRm,u).rgb; me=smoothstep(.02,.8,q.b); ro=q.g; float bare=smoothstep(.93,.985,q.b); ro=max(ro,.15); { vec3 a=dFdx(N),b=dFdy(N); ro=min(.6,sqrt(ro*ro+min(.16,.7*(dot(a,a)+dot(b,b))))); }; al=mix(al,vec3(.9,.913,.925),bare); cc=1.-bare; } else { al=vec3(.80,.82,.83); me=1.; ro=.36; }
   vec3 R=reflect(-V,N); float up=smoothstep(-.35,.2,R.y); float nv=max(dot(N,V),0.); vec3 F=mix(vec3(.04),al,me); F+=(max(vec3(1.-ro),F)-F)*pow(1.-nv,5.); vec3 c=env(R,ro)*F*mix(.62,1.,up)+al*(1.-me)*env(N,1.); c+=cc*env(R,.12)*(.04+.5*pow(1.-nv,5.))*.55; c+=F*lineLight(vP,N,V,ro);
   float occ=1.; if(inside) occ=strip?.8:mix(mix(.55,.09,smoothstep(.80,.87,u.y)),.80,smoothstep(${ws}+.002,${ws}+.046,u.y)); { float fw2=fwidth(over_),wd=.0016+.0020*hj(floor(u.x*160.)); float ed=(1.-smoothstep(wd-fw2,wd+fw2,abs(over_)))*ripped*(strip?.55:1.); c=mix(c,vec3(.93,.93,.92)*(.42+.5*up),ed*.94); } occ*=mix(.5,1.,smoothstep(0.,.10,vP.y+.02)); gl_FragColor=vec4(c*occ*mix(1.,.86,uDark)*uFade,0.); }`,l=new lt({side:wt,uniforms:{...i,...r},vertexShader:a,fragmentShader:o}),c=(h,f,v,m,x)=>{let M=[],b=[];for(let R=0;R<=f;R++)for(let y=0;y<=h;y++)M.push(y/h,v+(m-v)*R/f,x);for(let R=0;R<f;R++)for(let y=0;y<h;y++){let g=R*(h+1)+y,w=g+h+1;b.push(g,g+1,w+1,g,w+1,w)}let E=new Nt;return E.setAttribute("q",new bt(new Float32Array(M),3)),E.setIndex(b),E},u=new vn,p=new vn;u.add(new ht(c(168,200,0,.962,-1),l),new ht(c(224,280,0,.93,1),l)),p.add(new ht(c(224,12,.9,1,-2),l),new ht(c(224,12,.9,1,2),l));let d=new vn;return d.add(u,p),d.traverse(h=>{h.frustumCulled=!1}),{group:d,body:u,strip:p,P:r,rope:s}};var cp=(i,{refl:e,depth:t,relief:n})=>{let s=new tn(200,69,1,1).rotateX(-Math.PI/2).translate(0,0,sn+40-34.5),r={t:{value:e},d:{value:t},tF:{value:n},r:{value:new _e},nf:{value:new _e},uTaps:{value:16},uSpread:{value:.2},uC:{value:Array.from({length:4},()=>new Je(0,0,0,0))},uCh:{value:Array.from({length:4},()=>new Je(1,0,0,0))},uWave:{value:new Je(0,0,-1,0)},uFloor:{value:1},uFar:{value:0},uSpot:{value:new Je(0,0,0,0)},uFog:{value:new Je(0,4,0,0)}},a=new lt({side:wt,uniforms:{...i,...r},vertexShader:"varying vec3 vP; varying float z; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vec4 p=viewMatrix*w; z=-p.z; gl_Position=projectionMatrix*p; }",fragmentShader:`precision highp float; uniform sampler2D t,d,tF; uniform vec2 r,nf; uniform float uSpread,uFloor,uFar; uniform int uTaps; uniform vec4 uC[4],uCh[4],uWave,uFog,uSpot; uniform vec3 uGold,uGreen; varying vec3 vP; varying float z;
  float lin(float x){ float c=x*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-c*(nf.y-nf.x)); }
  void main(){ if(uFar<.5&&vP.z<-16.) discard; vec2 g=texture2D(tF,(vec2(vP.x,vP.z-(${sn}.))-vec2(${Es[0]}.,${Es[1]}.))/vec2(${Es[2]}.,${Es[3]}.)).xy; vec2 n=-g*smoothstep(-26.,-14.,vP.z);
   float glint=0.; if(uWave.z>=0.){ vec2 q=vP.xz-uWave.xy; float R=length(q),f=R-uWave.z*2.6; float a=uWave.w*exp(-R*R*2.6)*R*exp(-uWave.z*3.2)*cos(uWave.z*13.); n+=q/max(R,.05)*a*1.1; a*=.5; glint=max(0.,a); }
   vec2 u=gl_FragCoord.xy/r+vec2(n.x*.045,-n.y*.11); float ja=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))*6.283,h=0.; for(int i=0;i<6;i++){ float q=float(i)/5.,th=ja+float(i)*2.4; h+=max(0.,lin(texture2D(d,u+vec2(cos(th)*r.y/r.x,sin(th))*q*uSpread*.30).r)-z); } h/=6.; float h0=max(0.,lin(texture2D(d,u).r)-z); h=mix(h0,h,smoothstep(1.2,2.4,h0)); float e=clamp(h/(h+z),0.,1.)*uSpread; vec3 c=vec3(0.); float a=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))*6.283; float N=float(uTaps);
   for(int i=0;i<16;i++){ if(i>=uTaps) break; float q=(float(i)+.5)/N,R=sqrt(q),th=a+float(i)*2.4; vec2 o=vec2(cos(th)*.28*r.y/r.x,sin(th))*R*e; c+=textureLod(t,u+o,log2(1.+e*r.y*.16)+min(1.,e*30.)).rgb; } c/=N; c*=mix(vec3(.88,.893,.905)*uFloor,vec3(.97),smoothstep(-9.,-15.9,vP.z)*step(uFloor,.99));
   float k=1.; for(int i=0;i<4;i++){ if(uCh[i].y<=0.) continue; vec2 q=vP.xz-uC[i].xy, ax=vec2(cos(uC[i].w),-sin(uC[i].w)); float al=dot(q,ax),ac=dot(q,vec2(-ax.y,ax.x)); float ex=max(0.,abs(al)-uC[i].z); float s=length(vec2(ex,ac*(ac>0.?.8:1.))),hh=uCh[i].x; k*=1.-uCh[i].y*(.62*exp(-s/(.022+.5*hh))+.30*exp(-s/(.13+.8*hh)))*exp(-hh*3.2); }
   c*=k*(1.+glint*.8); if(uSpot.w>0.){ vec2 q=(vP.xz-uSpot.xz)*vec2(.34,.20); c+=mix(uGold,uGreen,smoothstep(0.,1.8,length(q)))*uSpot.w*.17*exp(-dot(q,q)); } if(uFog.w>0.){ float dz=vP.z-uFog.z,wob=.5*sin(vP.x*1.3)+.3*sin(vP.x*2.9+1.); float f=uFog.w*(1.-smoothstep(.45,1.2,abs(vP.x-uFog.x)/uFog.y))*(dz>0.?smoothstep(3.6+wob,0.,dz):1.); vec3 fc=mix(uGreen*.22,uGold*.46,.30)+mix(uGreen,uGold,.4)*.10; c=mix(c,fc,f*.88); } gl_FragColor=vec4(c,0.); }`}),o=new ht(s,a);return o.frustumCulled=!1,{mesh:o,P:r}};var Ji=[30,26],Mh=`
uniform float uFlat,uFold,uWaveT,uWaveX,uWaveA,uPush; uniform vec4 uLift,uCen; uniform sampler2D tSky; uniform vec4 skyBox;
const float SEAM=-16.,BAND=2.3; vec3 nF;
float bulge(vec2 m){ vec2 q=(m-uCen.xy)/uCen.zw; float r=length(q); return uPush*exp(-pow(r,1.5)*1.5)*min(1.,m.y/2.4); }
vec3 film(float x,float S,float hem){ float d=S-BAND; vec3 p,n=vec3(0.,0.,1.); float wob=.12*sin(x*.37+1.)+.09*sin(x*.83);
  if(d<=0.){ p=vec3(x,mix(hem,BAND,S/BAND),SEAM+wob); }
  else { float a=d/30.*1.948; vec2 e0=vec2(BAND+8.5*sin(a),23.-23.*cos(a)),e1=vec2(BAND+d-.0016*d*d,.011*d*d),n0=normalize(vec2(-sin(a)/8.5,cos(a)/23.)),e2=mix(e0,e1,uFlat); n=normalize(vec3(0.,mix(n0,vec2(-.02*d,1.),uFlat))); p=vec3(x,e2.x,SEAM+wob*(1.-smoothstep(0.,2.,d))+e2.y); }
  float k=uLift.x*exp(-pow((x-uLift.y)/uLift.z,2.)),up=max(0.,d); p.y+=k*exp(-up*uLift.w); p+=n*k*(.5*exp(-pow((d-1.2)/1.6,2.))+.3*uFlat*smoothstep(0.,BAND,p.y)*exp(-up*.4));
  if(uWaveT>0.){ float r=length(vec2(x-uWaveX,S*.8)),f=r-uWaveT*9.; p+=n*uWaveA*sin(f*1.05)*exp(-f*f*.20)*exp(-uWaveT*1.5)*smoothstep(0.,.10,uWaveT); }
  p+=n*bulge(vec2(x,S)); nF=n; return p; }
float relief(vec2 m){ return texture2D(tSky,(vec2(m.x,max(0.,m.y-BAND))-skyBox.xy)/skyBox.zw).z*uFold*step(BAND,m.y); }`,up=`
attribute vec4 m; attribute vec3 e; uniform float uMir; ${Mh}
varying vec2 vM; varying vec3 vP,vN,vT,vB;
void main(){ float x=m.x,S=m.y,h=.03; vec3 p=film(x,S,m.z),nn=nF; vec3 a=(film(x+e.y*h,S,m.z)-p)*e.y,b=S>h?p-film(x,S-h,m.z):film(x,S+h,m.z)-p; vT=a/h; vB=b/h; vN=normalize(cross(vT,vB)); p+=vN*relief(vec2(x,S)); vM=vec2(x,S); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p.x,uMir*p.y,p.z,1.); }`,wc=(i,e,t)=>`
precision highp float; ${i} ${e}
uniform vec4 uTint; uniform float uHolo,uHue;
uniform float uFold,uRough,uDim,uDayL,uKnee,uCreaseH,uRibPx,uPx,uFront,uCrum,uOpenK,uLit,uShade,uHole,uLeak; uniform vec4 skyBox,uCrease,uCen,uMon,uBoxR; uniform sampler2D tSky,tRad,tMon; uniform vec4 uSpot; uniform sampler2D tHole; uniform vec4 uHoleB;
varying vec2 vM; varying vec3 vP,vN,vT,vB; ${t?"varying vec4 vD; varying float vId;":""}
vec2 bsp(sampler2D t,vec2 v){ vec2 z=vec2(textureSize(t,0)),p=v*z-.5,f=fract(p); p-=f; vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w3=f*f*f/6.,w2=1.-w0-w1-w3,a=w0+w1,b=w2+w3,A=(p-.5+w1/a)/z,B=(p+1.5+w3/b)/z; return (texture2D(t,A).xy*a.x+texture2D(t,vec2(B.x,A.y)).xy*b.x)*a.y+(texture2D(t,vec2(A.x,B.y)).xy*a.x+texture2D(t,B).xy*b.x)*b.y; }
float hole(vec2 p){ return texture2D(tHole,(p-uHoleB.xy)/uHoleB.zw).r; }
vec3 mouth(vec3 P,vec3 R,float r){ if(R.z>-.02) return vec3(0.); float t=(-16.6-P.z)/R.z,gz=smoothstep(.02,.55,-R.z); if(t<0.) return vec3(0.); vec2 q=(P.xy+R.xy*t-uCen.xy)/uCen.zw; float l=length(q),n=.5; return mix(uGold,uGreen,smoothstep(.1,1.3,l))*(.10+.42*exp(-l*l*1.4))*smoothstep(1.7,.2,l)*gz; }
void main(){ vec2 M=vM; float x=M.x,S=M.y,d=S-2.3; vec2 g=vec2(0.); float hd=9.;
  ${t?"if(vP.y<-.01) discard;":"if(uHole>.0){ hd=hole(M); if(hd<-.018) discard; }"}
  vec3 V=normalize(uEye-vP); bool back=dot(normalize(vN),V)<0.; float band=smoothstep(2.25,2.5,S);
  if(d>0.) g+=bsp(tSky,(vec2(x,d)-skyBox.xy)/skyBox.zw)*uFold;
  float cq=99.,cw=1.,ck=0.; if(uCreaseH>0.&&d>-.3){ float dd=max(d,0.); cq=x-(uCrease.x+uCrease.y*dd+.34*sin(dd*.33)*smoothstep(0.,3.,dd)); cw=.16+.11*dd; ck=uCreaseH*smoothstep(uCrease.z,uCrease.z-3.,dd); float u=clamp(abs(cq)/cw,0.,1.),in_=1.-smoothstep(.55,1.,u); g*=1.-in_*ck; g.x-=mix(-.24,.38,smoothstep(-.42,.42,cq/cw))*in_*ck; }
  if(uCrum>0.){ vec2 q=M-uCen.xy; float r=length(q),gr=smoothstep(uFront,uFront-3.,r)*uCrum; if(gr>0.){ vec4 t=texture2D(tRad,q/uBoxR.xy+uBoxR.zw); g=g*(1.-.55*gr*exp(-r/9.))+t.xy*gr*mix(.10,1.,band); } }
  float rib=0.,ra=0.,rs=1.,rk=0.,rf=0.,rw=0.; if(d<.02){ float f=x/.0912,w=fwidth(f),lv=max(0.,log2(uRibPx*w*uPx)),n=floor(lv+.28),k=smoothstep(.55,.72,lv-n+0.); float y=smoothstep(0.,.06,2.3-S)*smoothstep(0.,.1,S); float s0=exp2(n),fade=1.-smoothstep(.20,.42,w/(s0*(1.+k))); rib=y*(1.-fade); ra=.655*y*fade; rs=s0; rk=k; rf=f; rw=w; }
  ${t?"vec2 crp=(vec2(vn(M*1.1+vId*5.),vn(M*1.1+31.))-.5)*.42; { float q=vD.y-.5+.10*sin(vD.w*3.+vId*2.),w=.10+.22*vD.w; crp.x+=sign(q)*.26*(1.-smoothstep(0.,w,abs(q)))*smoothstep(0.,.03,abs(q)); crp+=vec2(.05,.16)*sin(vD.z*2.6+vId*1.7+q*3.); } g+=crp*uOpenK*band;":""}
  vec3 N=normalize(normalize(vN)-vT*g.x-vB*g.y); if(back) N=-N;
  float r=clamp(uRough+rib*.22,0.,1.); vec3 foil=vec3(.9,.913,.925); if(back){ r=mix(r,.24,uOpenK); foil=vec3(.86,.87,.875); }
  // The knocks turn the foil into gold, colour or a rainbow, from the middle outwards.
  if(uTint.a>0.||uHolo>0.){ float sp=smoothstep(uFront+1.,uFront-5.,length(M-uCen.xy)); foil*=mix(vec3(1.),uTint.rgb,uTint.a*sp); float t=dot(N.xy,vec2(.9,.6))*1.2+x*.035+S*.05+uHue; foil*=mix(vec3(1.),.42+.95*(.5+.5*cos(6.2832*(t+vec3(0.,.33,.67)))),uHolo*sp); }
  vec3 R=reflect(-V,N),c; if(ra>.001){ c=vec3(0.); for(int i=0;i<6;i++){ float q=rf+(float(i)-2.5)/6.*rw*1.5; vec3 Ni=normalize(N-(back?-1.:1.)*vT*ra*mix(cos(q*6.2832/rs),cos(q*3.1416/rs),rk)); vec3 Ri=reflect(-V,Ni); c+=env(Ri,r)*mix(.55,1.,smoothstep(-.25,.15,Ri.y))/mix(.55,1.,smoothstep(-.25,.15,R.y)); } c/=6.; } else c=env(R,r); if(rib>0.) c=mix(c,.5*(env(reflect(-V,normalize(N+vec3(.45,0.,0.))),r)+env(reflect(-V,normalize(N-vec3(.45,0.,0.))),r)),rib);
  c*=mix(.55,1.,smoothstep(-.25,.15,R.y))*foil;
  if(back){ float y_=dot(c,vec3(.3,.59,.11)); c=mix(c,foil*(y_*1.25+.035),.85*uOpenK); }
  c=mix(c,foil*(c*.62+uDayL),smoothstep(0.,.30,uDayL)); c+=foil*lineLight(vP,N,V,back?r:uRough);
  if(uSpot.w>0.){ vec3 L=uSpot.xyz-vP; float D=length(L); L/=D; float sp=pow(max(dot(N,normalize(L+V)),0.),26.); c+=foil*mix(uGold,uGreen,smoothstep(1.,9.,D))*uSpot.w*(.30*max(dot(N,L),0.)+2.2*sp)/(1.+D*D*.030); }
  if(uCrease.w>0.&&cq<90.){ vec3 lc=mix(uGold,uGreen,smoothstep(1.,14.,d)); float fade=ck*exp(-max(d,0.)/7.); c+=lc*uCrease.w*fade*.30*exp(-pow(cq/(cw*.8)-.35,2.)); }
  { vec2 q=(vP.xy-uMon.xy)/uMon.zw+.5,k=smoothstep(vec2(-.1),vec2(.08),q)*smoothstep(vec2(1.1),vec2(.92),q); if(uShade>0.) c*=1.-.62*textureLod(tMon,clamp(q,0.,1.),3.6).a*k.x*k.y*uShade; }
  ${t?`vec3 lit=mouth(vP,R,r)*(back?1.1:.7); vec3 Lc=normalize(vec3(uCen.xy,-17.2)-vP); lit+=mix(uGold,uGreen,smoothstep(0.,.8,vD.w))*clamp(.5+.5*dot(N,Lc),0.,1.)*(back?.10:.05); c+=foil*lit*uLit*uOpenK;
  float we=fwidth(vD.x),te=.006+.016*vn(M*9.),ed=(1.-smoothstep(te-we,te+we,vD.x))*uOpenK; c=mix(c,vec3(.80,.80,.78)*.62+mix(uGold,uGreen,.4)*uLit*.22,ed*.85);`:"if(uHole>0.){ float nr=exp(-hd/1.1); c*=1.-.35*nr*uOpenK; c+=foil*mix(uGold,uGreen,.7)*.10*nr*uLit; }"}
  { float m=max(c.r,max(c.g,c.b)); c/=1.+uKnee*max(m-.22,0.); }
  ${t?"if(uLeak>0.) c+=mix(uGold,vec3(1.3,1.25,1.1),.4)*uLeak*(.10*exp(-vD.x/.05)+.40*exp(-vD.x/.26))*smoothstep(0.,.25,vD.w-1.+uLeak*1.05);":""}
  if(!(dot(c,c)<1e5)) c=vec3(.12); gl_FragColor=vec4(c*uDim,0.); }`,hp=(i,e,t=640)=>{let n=e.map(h=>h[0]),s=e.map(h=>h[1]),r=2.4,a=[Math.min(...n)-r,-.5,0,0];a[2]=Math.max(...n)+r-a[0],a[3]=Math.max(...s)+r-a[1];let o=e.length,l=new Float32Array(o*4);e.forEach((h,f)=>l.set(h,f*4));let c=new On(l,o,1,Rn,dn);c.needsUpdate=!0;let u=t/Math.max(a[2],a[3]),p=new Dt(Math.round(a[2]*u),Math.round(a[3]*u),{type:nn,magFilter:Tt,minFilter:Tt,depthBuffer:!1}),d=new lt({depthTest:!1,uniforms:{t:{value:c},b:{value:new Je(...a)}},vertexShader:Ms,fragmentShader:`precision highp float; varying vec2 u; uniform sampler2D t; uniform vec4 b; void main(){ vec2 p=b.xy+u*b.zw; float d=1e3,s=1.; vec2 o=texelFetch(t,ivec2(${o-1},0),0).xy; for(int i=0;i<${o};i++){ vec2 a=texelFetch(t,ivec2(i,0),0).xy,e=o-a,w=p-a; vec2 q=w-e*clamp(dot(w,e)/max(dot(e,e),1e-9),0.,1.); if(i>0) d=min(d,dot(q,q)); bvec3 c=bvec3(p.y>=a.y,p.y<o.y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; o=a; } gl_FragColor=vec4(s*sqrt(d)); }`});return ys(i,d,p),i.setRenderTarget(null),d.dispose(),c.dispose(),{texture:p.texture,box:a,dispose:()=>p.dispose()}},zy=i=>`precision highp float; varying vec2 u; uniform vec4 a[${i}],b[${i}]; uniform vec2 box,at;
void main(){ vec2 p=(u-at)*box; float r=length(p),h=0.; 
 for(int i=0;i<${i};i++){ vec4 A=a[i],B=b[i]; vec2 q=p-A.xy; float bend=B.w*sin(length(q)*.42+A.z*7.); float c=cos(A.z+bend),s=sin(A.z+bend); float t=dot(q,vec2(c,s)),x=dot(q,vec2(-s,c)); if(t<=0.||t>=A.w) continue; float W=B.x+B.y*t,k=x/W; float z=k*B.z>0.?abs(k)/3.4:abs(k); if(z<1.){ float e=1.-z; h+=abs(B.z)*W*e*mix(e,1.,.55)*min(1.,t/.5)*pow(1.-t/A.w,.8); } }
 vec2 w=p+vec2(1.1*sin(p.y*.31+1.),.9*sin(p.x*.27+2.)); float an=atan(w.y,w.x),rr=length(w); h+=.17*rr*exp(-rr/8.)*(sin(an*3.+.6+rr*.10)+.55*sin(an*5.+2.3-rr*.14))*smoothstep(.3,3.,rr); h+=.34*sin(rr*.62-.4+.7*sin(an*2.))*exp(-rr/11.)*smoothstep(1.,4.,rr); gl_FragColor=vec4(h,0.,0.,1.); }`,dp=(i,{c:e,poly:t,seed:n=7,size:s=1536})=>{let r=$n(n*131+17),a=[],o=[],l=t.slice(1,-1).map(M=>[Math.atan2(M[1]-e[1],M[0]-e[0]),Math.hypot(M[0]-e[0],M[1]-e[1])]),c=[.5,(e[1]+.5)/Ji[1]],u=(M,b,E,R,y,g)=>{a.push(new Je(Math.cos(M)*b,Math.sin(M)*b,M,E)),o.push(new Je(R,y,g,.2*(r()-.5)))};for(let[M,b]of l)u(M,.15,b+1.5+6*r()*r(),.07,.03,(r()<.5?-1:1)*(.34+.16*r()));for(let M=0;M<5;M++)u(-.35+(M+.2+.6*r())/5*3.84,.8+2.6*r(),3+6*r(),.05,.022,(r()<.5?-1:1)*(.26+.24*r()));for(let M=0;M<12;M++)u(-.4+r()*3.94,.3+4.5*r(),1+2.6*r(),.03,.03,(r()<.5?-1:1)*(.2+.24*r()));let p=a.length,d=s,h=Math.round(s*Ji[1]/Ji[0]),f=new Dt(d,h,{type:dn,format:Ys,magFilter:Ct,minFilter:Ct,depthBuffer:!1}),v=new Dt(d,h,{type:nn,magFilter:Tt,minFilter:yn,generateMipmaps:!0,depthBuffer:!1});v.texture.anisotropy=8;let m=new lt({depthTest:!1,uniforms:{a:{value:a},b:{value:o},box:{value:new _e(...Ji)},at:{value:new _e(...c)}},vertexShader:Ms,fragmentShader:zy(p)}),x=new lt({depthTest:!1,uniforms:{t:{value:f.texture},s:{value:new _e(Ji[0]/d,Ji[1]/h)}},vertexShader:Ms,fragmentShader:"precision highp float; uniform sampler2D t; uniform vec2 s; varying vec2 u; float a(ivec2 p,int x,int y){ ivec2 z=textureSize(t,0); return texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),z-1),0).r; } void main(){ ivec2 p=ivec2(u*vec2(textureSize(t,0))); float l=a(p,-1,-1)+4.*a(p,-1,0)+a(p,-1,1),r=a(p,1,-1)+4.*a(p,1,0)+a(p,1,1),d=a(p,-1,-1)+4.*a(p,0,-1)+a(p,1,-1),q=a(p,-1,1)+4.*a(p,0,1)+a(p,1,1); gl_FragColor=vec4((r-l)/(12.*s.x),(q-d)/(12.*s.y),a(p,0,0),1.); }"});return ys(i,m,f),ys(i,x,v),i.setRenderTarget(null),m.dispose(),x.dispose(),f.dispose(),{texture:v.texture,at:c,dispose:()=>v.dispose()}};var Hr=11,fp=12,Vr=(i,e,t)=>i+(e-i)*t,pp=(i,e,t)=>[Vr(i[0],e[0],t),Vr(i[1],e[1],t)],ji=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),ky=i=>.02+.52*Math.abs(2*(i/.82-Math.floor(i/.82))-1),mp=({poly:i,c:e,seed:t=7,wear:n=1,bow:s=[.115,-.085]})=>{let r=$n(t*613+29),a=i.length,o=i.slice(1).reduce((d,h,f)=>d+ji(h,i[f]),0)/(a-1),l=i.map((d,h)=>{if(h===0||h===a-1)return 0;let f=i[h-1],v=i[h+1],m=(d[0]-f[0])*(v[1]-d[1])-(d[1]-f[1])*(v[0]-d[0]);return o*(m>0?.05:h%3===1?.2+.16*r():.07+.1*r())*n}),c=i.map((d,h)=>{let f=ji(d,e),v=(r()-.5)*.7,m=(d[0]-e[0])/f,x=(d[1]-e[1])/f;return l[h]?[d[0]+(m*Math.cos(v)-x*Math.sin(v))*l[h],d[1]+(m*Math.sin(v)+x*Math.cos(v))*l[h]]:[...d]}),u=c.slice(1).map((d,h)=>{let f=c[h],v=ji(f,d),m=(d[0]-f[0])/v,x=(d[1]-f[1])/v,M=x,b=-m;(e[0]-f[0])*M+(e[1]-f[1])*b<0&&(M=-M,b=-b);let E=k=>(k[0]-f[0])*M+(k[1]-f[1])*b,R=E(i[h]),y=E(i[h+1]),g=.05+.2*l[h],w=.05+.2*l[h+1],F=s[h%2]*(.6+.8*r())*v*n,P=.7+.7*r(),N=[r()*6.3,r()*6.3,r()*6.3,r()*6.3],H=(k,G)=>1-Math.exp(-Math.max(0,k)/G);return{A:f,B:d,L:v,sx:m,sy:x,nx:M,ny:b,o:(k,G=1)=>{let Y=k*v,A=v-Y,V=Vr(R,y,k)+F*Math.sin(Math.PI*k**P)+n*(h===0||h===a-2?.6:1)*(.055*Math.sin(Y*2.3+N[0])*(.35+.65*G)+G*(.034*Math.sin(Y*5.1+N[1])+.015*Math.sin(Y*13+N[2])+.007*Math.sin(Y*29+N[3])));return h===0?V*H(A,w)*Math.min(1,Y/.9):h===a-2?V*H(Y,g)*Math.min(1,A/.9):V*H(Y,g)*H(A,w)}}}),p=u.flatMap((d,h)=>{let f=Math.max(24,Math.ceil(d.L/.055)),v=[];for(let m=0;m<f;m++){let x=m/f,M=.5-.5*Math.cos(Math.PI*x),b=d.o(M);v.push([d.A[0]+d.sx*M*d.L+d.nx*b,Math.max(0,d.A[1]+d.sy*M*d.L+d.ny*b)])}return h===u.length-1&&v.push(d.B),v});return p.push([p.at(-1)[0],-.3],[p[0][0],-.3]),{tip:c,side:u,line:p}},gp=({c:i,seed:e=7,edge:t})=>{let n=t.tip,s=$n(e*977+3),r=n.length,a=[],o=[],l=[],c=[],u=[],p=new Array(Hr).fill(1),d=Math.max(...n.map(M=>ji(M,i))),h=[(n[0][0]+n[r-1][0])*.5+.25,.05],f=Array.from({length:r},(M,b)=>{let E=[[0,0]],R=0,y=1,g=0,w=ji(b?n[b%r]:h,i);for(;R<1;)R+=(.035+.2*s()**2)/w,y=-y,g=g*.94+(s()-.5)*.13,E.push([Math.min(1,R),(y*(.01+.06*s()**3)+g)*Math.max(0,Math.min(1,R*6,(1-R)*6))]);return F=>{let P=0;for(;P<E.length-2&&E[P+1][0]<F;)P++;let[N,H]=E[P],[O,k]=E[P+1];return Vr(H,k,(F-N)/(O-N||1))}}),v=(M,b,E,R)=>{let y=pp(M,b,R),g=ji(M,b),w=E(R);return[y[0]-(b[1]-M[1])/g*w,y[1]+(b[0]-M[0])/g*w]};for(let M=0;M<r-1;M++){let b=n[M],E=n[M+1],R=E[0]-b[0],y=E[1]-b[1],g=Math.hypot(R,y),w=y/g,F=-R/g;(i[0]-b[0])*w+(i[1]-b[1])*F<0&&(w=-w,F=-F);let P=M===0?1:M===r-2?2:0,N=120,H=t.side[M],O=Array.from({length:29},(A,V)=>.5-.5*Math.cos(Math.PI*V/28)),k=a.length/3,G=0;for(let A=0;A<=N;A++){let V=A/N,W=P===1?[Vr(b[0],h[0],V),0]:v(b,i,f[M],V),$=P===2?[Vr(E[0],h[0],V),0]:v(E,i,f[M+1],V);for(let Z of O){let ee=pp(W,$,Z),xe=Math.min(P===1?9:Z*ji(W,$),P===2?9:(1-Z)*ji(W,$));if(P){let he=P===1?Z:1-Z,Ie=f[0](Math.min(1,he));if(ee=[ee[0]+Ie*V*V,ee[1]],xe=Math.min(xe,(1-V)*Math.abs(h[0]-(P===1?b[0]:E[0]))),ee[1]<.6){let Qe=ky(ee[0]);ee[1]<Qe&&(ee[1]=Qe)}}let C=H.o(Z)*(1-V)**3;ee=[ee[0]+w*C,Math.max(0,ee[1]+F*C)];let ce=Math.min(1,Math.max(0,((ee[0]-b[0])*H.sx+(ee[1]-b[1])*H.sy)/g)),me=(ee[0]-b[0])*w+(ee[1]-b[1])*F,de=Math.max(0,me-H.o(ce,Math.exp(-Math.max(0,me-H.o(ce))/.3)));G=Math.max(G,de),a.push(ee[0],ee[1],0),o.push(M,de,V,Z),l.push(ee[0]-w*de,ee[1]-F*de,w,F),c.push(xe)}}p[M]=G;let Y=O.length;for(let A=0;A<N;A++)for(let V=0;V<Y-1;V++){let W=k+A*Y+V;u.push(W,W+1,W+Y+1,W,W+Y+1,W+Y)}}let m=new Nt,x=(M,b,E)=>m.setAttribute(M,new bt(new Float32Array(b),E));return x("position",a,3),x("k",o,4),x("hA",l,4),x("d",c,1),m.setIndex(u),m.userData={H:p,petals:r-1,rad:d},m},xp=`
float pan(float x,float a,float w,float s){ return smoothstep(w+s,w-s,abs(x-a)); }
vec3 studio(vec3 R,float r){ float az=degrees(atan(R.x,R.z)),el=degrees(asin(clamp(R.y,-1.,1.))),s=1.5+42.*r; float n=1./(1.+2.2*r);
 float a=pan(az,-47.,13.,s)*pan(el,24.,34.,s); float b=pan(az,30.,4.5,s)*pan(el,22.,40.,s); float t=pan(el,72.,16.,s*1.2); float k=pan(az,-9.,4.,s)*pan(el,38.,26.,s); float w=pan(az,74.,16.,s)*pan(el,10.,44.,s);
 float f=.055+.09*smoothstep(-20.,60.,el)+.05*smoothstep(60.,150.,abs(az)); return vec3(f)+(a*1.02+b*1.25+t*.34+k*.26+w*.34)*n*vec3(1.,.995,.985); }`,vp=(i,e)=>{let t={uPhi:{value:Array.from({length:Hr},()=>new Je)},uH:{value:new Array(Hr).fill(1)},uTremble:{value:0}},n=`attribute vec4 k,hA; attribute float d; uniform float uMir,uTremble,uTime; uniform vec4 uPhi[${Hr}]; uniform float uH[${Hr}]; ${Mh}
  varying vec2 vM; varying vec3 vP,vN,vT,vB; varying vec4 vD; varying float vId; vec3 turn(vec3 v,vec3 a,float c,float s){ return v*c+cross(a,v)*s+a*dot(a,v)*(1.-c); }
  void main(){ vec2 q=position.xy,m=hA.xy,i=hA.zw; float h=.03,v=k.y; int id=int(k.x+.5); vec4 f=uPhi[id]; float H=uH[id];
   vec3 p=film(q.x,q.y,0.),a=(film(q.x+h,q.y,0.)-p)/h,b=(film(q.x,q.y+h,0.)-p)/h,n=normalize(cross(a,b)); p+=n*relief(q);
   vec3 o=film(m.x,m.y,0.),e=film(m.x+i.x*h,m.y+i.y*h,0.)-o; vec3 al=vec3(-i.y,i.x,0.),en=normalize(e); vec3 no=normalize(cross(en,al)); if(no.z<0.) no=-no; o+=no*relief(m); vec3 ax=normalize(cross(en,no));
   float X=0.,Z=0.,ph=f.x,st=v/${fp}.; for(int j=0;j<${fp};j++){ float g=(float(j)+.5)*st/H; ph=f.x+f.y*g+f.z*sin(g*4.6+k.x*1.9)+uTremble*g*sin(uTime*31.+k.x*2.1); X+=st*cos(ph); Z+=st*sin(ph); } { float g=v/H; ph=f.x+f.y*g+f.z*sin(g*4.6+k.x*1.9)+uTremble*g*sin(uTime*31.+k.x*2.1); }
   float c=cos(ph),s=sin(ph); vec3 w=o+en*X+no*Z+turn(p-o-en*v,ax,c,s); vT=turn(a,ax,c,s); vB=turn(b,ax,c,s); vN=turn(n,ax,c,s); vM=q; vP=w; vD=vec4(d,k.w,k.y,k.z); vId=k.x; gl_Position=projectionMatrix*viewMatrix*vec4(w.x,uMir*w.y,w.z,1.); }`,s=new lt({side:wt,uniforms:{...i,...e,...t},vertexShader:n,fragmentShader:wc(bs,Ss,!0)}),r=new ht(new Nt,s);return r.frustumCulled=!1,r.renderOrder=1,{mesh:r,P:t,set:a=>{r.geometry.dispose(),r.geometry=a,t.uH.value.splice(0,Hr,...a.userData.H)},cut:({c:a,size:o})=>{e.uCen.value.set(a[0],a[1],o[0],o[1]*.55)}}};var Qi=.0115,Hy={plain:0,reverse:1,window:2,sheet:3,etched:4,bullion:5},Sh=(i,e,t)=>{let n=new hs;return n.moveTo(-i+t,-e),n.lineTo(i-t,-e),n.absarc(i-t,-e+t,t,-Math.PI/2,0),n.lineTo(i,e-t),n.absarc(i-t,e-t,t,0,Math.PI/2),n.lineTo(-i+t,e),n.absarc(-i+t,e-t,t,Math.PI/2,Math.PI),n.lineTo(-i,-e+t),n.absarc(-i+t,-e+t,t,Math.PI,Math.PI*1.5),n},_p="varying vec3 vP,vN,vX,vY; varying vec2 u; varying float vZ;",Vy="float pow0(float a,float b){ return pow(max(a,0.),b); }",Gy=`${_p} uniform float uMir; void main(){ vec3 p=position,n=normal; u=vec2(p.x/${kn}+.5,p.y/${Bt}+.5); vZ=p.z; vec4 w=modelMatrix*vec4(p,1.); mat3 M=mat3(modelMatrix); vP=w.xyz; vN=normalize(M*n); vX=normalize(M*vec3(1.,0.,0.)); vY=normalize(M*vec3(0.,1.,0.)); w.y*=uMir; gl_Position=projectionMatrix*viewMatrix*w; }`,Wy=`
vec3 hueOf(float t){ t=fract(t); vec3 a=vec3(.52,.98,.92),b=vec3(.62,.72,1.),c=vec3(1.,.66,.90); return t<.5?mix(a,b,t*2.):mix(b,c,t*2.-1.); }
float band(float x,float w){ float f=abs(fract(x)-.5)*2.; return smoothstep(1.-w,1.,f); }
vec3 finish(vec3 a,vec2 u,vec2 h,float lum,out float gloss){ gloss=1.; vec3 c=a; float kx=u.x*.906+u.y*.590; float art=smoothstep(uArt.x-.004,uArt.x+.004,u.x)*smoothstep(uArt.z+.004,uArt.z-.004,u.x)*smoothstep(uArt.y-.003,uArt.y+.003,u.y)*smoothstep(uArt.w+.003,uArt.w-.003,u.y); float shift=h.x*1.15+h.y*.7+uSweep; float text=mix(1.,mix(.35,1.,smoothstep(.42,.54,u.y)),uSafe);
 if(uFin==0){ return c; }
 if(uFin==1){ vec2 q=u*vec2(1.,1.397)*15.; float row=floor(q.y),fx=fract(q.x+.5*mod(row,2.)),fy=fract(q.y),tw=abs(fx-.5)*2.,e=fy-tw,w=fwidth(e)+.02,up=smoothstep(-w,w,e); float id=floor(q.x+.5*mod(row,2.)); float ph=kx*1.25-shift*1.35+up*.5+.10*h21(vec2(id,row)); float s=pow0(.5+.5*cos(ph*6.2832),2.2); float edge=1.-smoothstep(w,w*2.2,abs(e)); vec3 f=mix(vec3(.80,.86,.92),hueOf(ph*.5+kx),.45); float leg=mix(.24,1.,smoothstep(.06,.55,lum)); c+=(1.-.55*c)*f*(.08+.62*s+.14*edge)*(1.-art)*leg*mix(1.,.50,smoothstep(.55,.50,u.y)*smoothstep(.055,.075,u.x)*smoothstep(.945,.925,u.x)); return c; }
 if(uFin==2){ vec3 l=vec3(0.); vec2 p=u*vec2(1.,1.397); for(int k=0;k<3;k++){ float n=k==0?6.:k==1?11.:21.; vec2 g=p*n+float(k)*7.3,i=floor(g),f=fract(g)-.5; vec2 id=i+float(k)*31.; vec2 o=(vec2(h21(id),h21(id+9.))-.5)*.44; float r=mix(.05,.36,pow(h21(id+4.),1.6)),d=length(f-o),w=fwidth(d)+.012; float disc=1.-smoothstep(r-w,r+w,d),rim=disc*smoothstep(r-.10-w,r-.02,d); float tw=pow0(.5+.5*cos(6.2832*(shift*1.5+h21(id+2.)+kx*.6)),2.); l+=mix(hueOf(h21(id+6.)+shift*.8),vec3(1.),.25)*(disc*.20+rim*.46)*(.10+.90*tw)*step(.30,h21(id+11.)); } float b=pow0(.5+.5*cos(6.2832*(kx*1.5-shift*1.6)),3.); l+=hueOf(kx+shift*.6)*b*.46; c+=(1.-.60*c)*l*art*.95; return c; }
 if(uFin==3){ float t=kx*1.45-shift*1.5+.09*sin(u.y*6.+u.x*3.); vec3 h_=.5+.5*cos(6.2832*(t+vec3(0.,.33,.67))); float b=pow0(.5+.5*cos(6.2832*(kx*.95-shift*1.25)),6.); c+=(1.-.55*c)*(h_*.40+b*.50)*mix(.20,1.,smoothstep(.04,.60,lum))*mix(.80,1.,text); return c; }
 if(uFin==4){ vec2 p=u*vec2(1.,1.397); float fl=vn(p*3.1)*1.6+vn(p*7.+4.)*.35; float ph=(p.y*.55+p.x*.25+fl*.17)*190.; float w=fwidth(ph); float ln=sin(ph)*(1.-smoothstep(1.4,3.,w)); float dir=vn(p*3.1+9.)*6.28; float b=band(kx*2.3-shift*2.+.10*ln+.16*sin(dir),.60); c+=hueOf(kx*.7+shift*.4+dir*.05)*b*(.24+.10*ln)*(.35+.65*lum)*text*1.25; c*=1.+.025*ln*text; c+=pow0(b,6.)*(.13+.05*ln)*text; return c; }
 // Gold leaf: the printed relief tilts the metal, so dark and bright bands run over it whenever the card or the light moves.
 { vec2 p=u*vec2(1.,1.397); float ph=(p.x*.8+p.y*.6)*420.,w=fwidth(ph),ln=sin(ph)*(1.-smoothstep(1.4,3.,w)); const vec3 Y=vec3(.3,.59,.11); vec2 e_=vec2(.0035,0.); vec2 rl=vec2(dot(textureLod(tC,u+e_.xy,1.).rgb-textureLod(tC,u-e_.xy,1.).rgb,Y),dot(textureLod(tC,u+e_.yx,1.).rgb-textureLod(tC,u-e_.yx,1.).rgb,Y));
  float t=kx*1.55-shift*1.9+dot(rl,vec2(2.6,-3.4))+.07*sin(u.y*5.+u.x*2.); float m=.5+.5*cos(t*6.2832),m2=.5+.5*cos(t*12.566+1.3); float k=mix(.45,1.,text); float hi=pow0(m,9.)+.32*pow0(m2,14.);
  vec3 deep=a*a*vec3(.40,.25,.08)+a*vec3(.12,.06,.01); c=mix(deep,a*vec3(1.,.92,.72),mix(1.,smoothstep(.0,.80,m),k*.95)); c+=(a*.55+vec3(.62,.55,.38))*hi*(.80+.20*ln)*k; gloss=2.4; return c; } }`,yp=(i,e,t,{fin:n="plain",art:s=[.075,.545,.925,.895],safe:r=1}={})=>{let a={uSheen:{value:-9},uLevel:{value:1},uRim:{value:0},uVeil:{value:0},uFin:{value:Hy[n]},uFinK:{value:1},uSweep:{value:0},uArt:{value:new Je(...s)},uSafe:{value:r},uGate:{value:new Je(.5,.6,.3,0)},uStudio:{value:0},uShadow:{value:new Je(0,0,1,1)},uShadowK:{value:0},uLip:{value:new _e(0,0)},tMon:{value:null},tSil:{value:null},uPane:{value:0},uWin:{value:new Je},uTime:{value:0},uHeat:{value:.25}},o=`precision highp float; ${Vy} ${bs} ${Ss} ${xp} ${_p} uniform sampler2D tC,tMon,tSil; uniform float uPane,uTime; uniform vec4 uWin; uniform float uSheen,uLevel,uRim,uVeil,uFinK,uSweep,uSafe,uStudio,uShadowK; uniform int uFin; uniform vec4 uArt,uGate,uShadow; uniform vec2 uLip; float lip(vec3 p){ float d=p.y-uLip.x; return 1.-uLip.y*(.66*exp(-max(d,0.)/.034)+.30*exp(-max(d,0.)/.15)); } vec3 sky(vec3 R,float r){ return mix(env(R,r),studio(R,r)*.62,uStudio); }`,l=`${o} ${Wy} void main(){ vec3 V=normalize(uEye-vP),N=normalize(vN); if(dot(N,V)<0.) N=-N; float nv=max(dot(N,V),0.); vec3 R=reflect(-V,N); vec3 a=texture2D(tC,u).rgb; float lum=dot(a,vec3(.3,.59,.11)); vec2 h=vec2(dot(R,vX),dot(R,vY)); float gl; vec3 q=mix(a,finish(a,u,h,sqrt(lum),gl),uFinK); float l=.86+.20*clamp(dot(N,normalize(vec3(-.5,.55,.8))),0.,1.); vec3 c=q*l*uLevel; vec3 e=sky(R,.10); c+=e*(.022+.5*pow0(1.-nv,5.))*.7*gl;
   float s=(u.x*.92+u.y*.38)-uSheen; c+=(a*.5+.5)*(.40*exp(-s*s*260.)+.13*exp(-s*s*30.)); c+=lineLight(vP,N,V,.3)*.10;
   if(uPane>0.&&uWin.z>0.){ vec3 sm=texture2D(tSil,u).rgb; float k=sm.r,fg=smoothstep(.25,.75,sm.g),guard=max(smoothstep(.0,.20,k),fg); { vec3 ink=texture2D(tC,u).rgb; guard*=1.-sm.b*(1.-smoothstep(.26,.44,ink.r-ink.b)*step(.35,ink.r)); } vec2 pr=vec2(dot(V,vX),dot(V,vY))/max(nv,.2),o=uWin.xy-vec2(0.,uWin.w*.24),g=(u-o)/uWin.zw,m=(u-o)*vec2(1.,1.397); float an=atan(m.y,m.x),d=pow(pow(abs(g.x),2.6)+pow(abs(g.y),2.6),.385);
    float fl=vn(m*7.+vec2(uTime*.22,-uTime*.35))*.6+vn(m*19.-uTime*.3)*.4,ray=pow(max(vn(vec2(an*4.6+2.,uTime*.18)),0.),2.2)*.75+pow(max(vn(vec2(an*13.,uTime*.25+5.)),0.),3.)*.5; float e=1.28-d+.40*(fl-.5)+.85*(sqrt(dot(textureLod(tC,u,1.5).rgb,vec3(.3,.59,.11)))-.74)+.16*(ray-.3)-1.95*(1.-uPane)+1.15*fg*uPane;
    float in_=smoothstep(.12,.40,e)*guard,halo=smoothstep(-.30,.30,e+.20*ray)*guard*uPane; vec2 g2=m+pr*.16; float dp=length(g2)+.12*(fl-.5); vec3 lc=mix(uGold*.9+.75,uGold*.78,smoothstep(.0,.13,dp)); lc=mix(lc,uGreen*.98+uGold*.10,smoothstep(.09,.34,dp)); lc+=(uGold*.5+.15)*ray*exp(-dp*4.5)*.8; lc*=.84+.28*fl;
    vec3 back=a*(1.+1.5*halo)*mix(vec3(1.),uGold*.75+uGreen*.35,.55*halo)+(uGreen*.42+uGold*.16)*halo*(.25+.75*lum)*(.7+.9*ray); c=mix(c,back,halo); c=mix(c,lc,in_); }
   else if(uPane>0.){ vec2 s=texture2D(tSil,u).rg; float th=mix(1.02,.50,uPane),w=.07; float in_=smoothstep(th-w,th+w,mix(s.g,s.r,smoothstep(.55,1.,uPane))); vec2 pr=vec2(dot(V,vX),dot(V,vY))/max(nv,.2); vec2 g=(u-vec2(.5,.68))*vec2(1.,1.397)+pr*.22; float d=length(g*vec2(1.,1.15)); float fl=vn(g*5.+vec2(uTime*.35,-uTime*.55))*.6+vn(g*13.-uTime*.4)*.4; float dp=d+.20*(fl-.5); vec3 lc=mix(uGold*.9+.75,uGold*.80,smoothstep(.0,.20,dp)); lc=mix(lc,uGreen*.85+uGold*.10,smoothstep(.14,.46,dp)); float ry=pow(max(vn(vec2(atan(g.y,g.x)*3.2,uTime*.25)),0.),3.); lc+=(uGold*.5+.2)*ry*exp(-d*3.)*1.1; lc*=.80+.35*fl; float ed=smoothstep(.0,.5,in_)*smoothstep(1.,.5,in_); c*=1.-.50*uPane*smoothstep(.05,.6,s.g)*(1.-in_); c+=uGold*uPane*.16*s.g*(1.-in_); c=mix(c,lc,in_); c+=(uGold*.45+.55)*ed*uPane*1.15; }
   if(uGate.w>0.){ vec2 g=(u-uGate.xy)*vec2(1.,1.397); float d=length(g)/uGate.z; float k=uGate.w*smoothstep(1.,.2,d); vec3 hot=mix(uGreen,uGold,smoothstep(.9,.2,d)); c=mix(c,hot*(.55+.75*smoothstep(.7,.0,d)),k*.72); c+=hot*uGate.w*.35*exp(-pow((d-1.)*5.,2.)); }
   if(uShadowK>0.){ vec2 q2=(vP.xy-uShadow.xy)/uShadow.zw+.5; vec2 k=smoothstep(vec2(-.05),vec2(.08),q2)*smoothstep(vec2(1.05),vec2(.92),q2); c*=1.-uShadowK*textureLod(tMon,clamp(q2,0.,1.),3.6).a*k.x*k.y; }
   c+=mix(uGold,uGreen,.35)*uRim*pow0(1.-nv,3.)*.05; gl_FragColor=vec4(c*lip(vP),uVeil); }`,c=`${o} void main(){ vec3 V=normalize(uEye-vP),N=normalize(vN); if(dot(N,V)<0.) N=-N; vec3 c=vec3(.80,.79,.75)*(.30+.55*sky(N,1.))*uLevel; c+=lineLight(vP,N,V,.5)*.6; c+=mix(uGold,uGreen,.35)*uRim*.10; gl_FragColor=vec4(c*lip(vP),uVeil); }`,u=`${o} uniform sampler2D tBack,tRel; uniform float uHeat; void main(){ vec3 V=normalize(uEye-vP),N=normalize(vN); if(dot(N,V)<0.) N=-N; vec2 b=vec2(1.-u.x,u.y); vec3 a=texture2D(tBack,b).rgb,q=texture2D(tRel,b).rgb; float me=q.b; vec2 g=(q.xy*2.-1.)*1.15; vec3 n=normalize(N-vX*g.x+vY*g.y); float nv=max(dot(n,V),0.); vec3 R=reflect(-V,n);
   float r=mix(.42,.20,me); vec3 e=mix(env(R,r)*.62+studio(R,r)*.62,studio(R,r)*1.05,uStudio); vec3 c=mix(a*(.35+.9*env(N,1.))+e*.045,a*(e*1.35+.05),me); c+=(a*.7+.10)*lineLight(vP,n,V,.26)*mix(.25,1.,me);
   vec2 p=(b-vec2(.408,.558))*vec2(${kn},${Bt}); float d=length(p); vec3 hot=mix(uGold,vec3(1.1,1.2,1.35),.5); c+=hot*uHeat*(1.5*exp(-d*d*2600.)+.3*exp(-d*15.)); c+=a*uHeat*(1.-smoothstep(.0,.34,d))*.8; float s=((1.-b.x)*.92+b.y*.38)-uSheen; c+=(a*.6+.25)*me*exp(-s*s*90.)*.8; gl_FragColor=vec4(c*uLevel*lip(vP),uVeil); }`,p=(M,b,E={})=>{let R=new ht(M,new lt({side:wt,uniforms:{...i,...a,tC:{value:e},...E},vertexShader:Gy,fragmentShader:b}));return R.frustumCulled=!1,R},d=Qi,h=kn/2,f=Bt/2,v=(M,b,E)=>new Ir(M,{depth:b,bevelEnabled:!1,curveSegments:10}).translate(0,0,E),m=new vn,x=new Hs(Sh(h,f,.03),12).translate(0,0,-d/2-6e-4);{let M=x.attributes.normal;for(let b=0;b<M.count;b++)M.setXYZ(b,0,0,-1)}return m.add(p(v(Sh(h,f,.03),d,-d/2),c),p(new Hs(Sh(h,f,.03),12).translate(0,0,d/2+6e-4),l),p(x,u,{tBack:{value:t[0]},tRel:{value:t[1]}})),{group:m,P:a,paint:M=>{m.children.forEach(b=>{b.material.uniforms.tC.value=M})}}};var Mp=(i,e=130)=>{let t=$n(4117),n={uOutT:{value:-1},uInT:{value:-1},uInL:{value:.7},uFrom:{value:new U},uTo:{value:new U},uSc:{value:1},uCore:i.uCore,uEdge:i.uEdge,uPuff:{value:0}},s=new tn(1,1),r=new Vs;r.index=s.index,r.setAttribute("position",s.attributes.position);let a=new Float32Array(e*4),o=new Float32Array(e*4);for(let p=0;p<e*4;p++)a[p]=t(),o[p]=t();r.setAttribute("a",new Zi(a,4)),r.setAttribute("b",new Zi(o,4)),r.instanceCount=e;let l={transparent:!0,depthTest:!1,depthWrite:!1,side:wt,blending:Bn,blendSrc:An,blendDst:Fn},c=new ht(r,new lt({...l,uniforms:n,vertexShader:`attribute vec4 a,b; uniform float uOutT,uInT,uInL,uSc; uniform vec3 uFrom,uTo; varying vec2 q; varying float vA,vL,vC;
  mat3 rot(vec3 r){ vec3 c=cos(r),s=sin(r); return mat3(c.y*c.z,c.y*s.z,-s.y, s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y, c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y); }
  void main(){ q=position.xy; vC=b.w; float th=a.x*6.2832,el=sqrt(a.y); vec3 dir=vec3(cos(th)*el,sin(th)*el*1.15,.25+.9*b.x),c; float t,life; vA=0.;
   if(uInT>=0.){ t=uInT-b.y*.22; float k=clamp(t/(uInL*.78),0.,1.),e=k*k*(3.-2.*k); vec3 far=uTo+uSc*vec3(cos(th)*(1.0+1.3*a.y),.35+sin(th)*(.9+.9*a.y),.3+.8*b.x); c=mix(far,uTo+uSc*vec3((a.x-.5)*.5,(a.y-.5)*.5,.02),e); c+=uSc*vec3(-sin(th),cos(th),0.)*.42*sin(3.1416*e); vA=smoothstep(0.,.22,k)*(1.-smoothstep(.86,1.,k)); t=uInT+2.; }
   else { t=uOutT-b.y*.16; float s=1.-exp(-max(t,0.)*2.6); c=uFrom+uSc*(vec3((a.x-.5)*.62,(a.y-.5)*.62,.03)+dir*(1.0+1.1*b.z)*s-vec3(0.,.20,0.)*t*t); life=.75+.75*b.z; vA=smoothstep(0.,.07,t)*(1.-smoothstep(life*.55,life,t)); }
   vec3 an=vec3(a.z*6.+t*(3.+5.*b.x),a.w*6.+t*(2.+6.*b.y),b.z*6.+t*1.5); float sz=uSc*mix(.010,.034,a.z*a.z); mat3 M=rot(an); vec3 n=M*vec3(0.,0.,1.); vL=pow(abs(n.z*.8+n.y*.5),1.8); vec3 p=c+M*vec3(position.xy*vec2(1.,.62+.5*b.w)*sz,0.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); if(vA<=.001) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; varying vec2 q; varying float vA,vL,vC; uniform vec3 uCore,uEdge; void main(){ if(q.x+q.y*(.4+.8*vC)>.42||-q.x*(.3+vC)+q.y>.46) discard; vec3 k=uCore/max(uCore.r,max(uCore.g,uCore.b)),e=uEdge/max(uEdge.r,max(uEdge.g,uEdge.b)); vec3 c=mix(vec3(.52,.53,.54),mix(vec3(1.),mix(k,e,step(.6,vC)),.45),vL); c+=vL*vL*.35; gl_FragColor=vec4(min(c,1.)*vA,vA); }"})),u=new ht(s,new lt({...l,uniforms:n,vertexShader:"varying vec2 q; void main(){ q=position.xy*2.; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; varying vec2 q; uniform vec3 uCore; uniform float uPuff; void main(){ float r=length(q),g=exp(-r*r*7.)-exp(-7.); vec3 k=uCore/max(uCore.r,max(uCore.g,uCore.b)); vec3 c=mix(k,vec3(1.),.35+.5*exp(-r*r*22.)); float a=max(0.,g)*uPuff; gl_FragColor=vec4(c*a,a*.55); }"}));return c.frustumCulled=u.frustumCulled=!1,c.renderOrder=3,u.renderOrder=2,{mesh:c,puff:u,P:n}},Sp=(i,[e,t,n])=>{let a=new OffscreenCanvas(256,358),o=a.getContext("2d",{willReadFrequently:!0}),l=n*256,c=l*i.height/i.width,u=v=>(o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,256,358),o.filter=`blur(${v}px)`,o.setTransform(1,0,0,-1,e*256,(1-t)*358),o.drawImage(i,-l/2,-c/2,l,c),o.getImageData(0,0,256,358).data),p=u(1.2),d=u(11),h=new Uint8Array(256*358*4);for(let v=0;v<358;v++)for(let m=0;m<256;m++){let x=(v*256+m)*4,M=((357-v)*256+m)*4;h[M]=p[x+3],h[M+1]=d[x+3],h[M+3]=255}let f=new On(h,256,358);return f.magFilter=f.minFilter=Tt,f.needsUpdate=!0,f};var qy="vec4 cubic(sampler2D t,vec2 v){ vec2 z=vec2(textureSize(t,0)),p=v*z,c=floor(p-.5)+.5,f=p-c; vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2; vec2 a=(c-1.)/z,b=(c+w2/w)/z,d=(c+2.)/z; vec4 s=textureLod(t,vec2(a.x,a.y),0.)*w0.x*w0.y+textureLod(t,vec2(b.x,a.y),0.)*w.x*w0.y+textureLod(t,vec2(d.x,a.y),0.)*w3.x*w0.y+textureLod(t,vec2(a.x,b.y),0.)*w0.x*w.y+textureLod(t,b,0.)*w.x*w.y+textureLod(t,vec2(d.x,b.y),0.)*w3.x*w.y+textureLod(t,vec2(a.x,d.y),0.)*w0.x*w3.y+textureLod(t,vec2(b.x,d.y),0.)*w.x*w3.y+textureLod(t,d,0.)*w3.x*w3.y; return clamp(s,0.,1.); }",bp="varying vec2 u; varying vec3 vW; uniform float uMir; void main(){ u=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; w.y*=uMir; gl_Position=projectionMatrix*viewMatrix*w; }",wp=(i,e)=>{let t={tMon:{value:i},uClip:{value:new Je(0,0,1,99)},uMir:{value:1},uRim:{value:0},uCore:e.uCore,uEdge:e.uEdge,uUp:{value:1},uHot:{value:0},uIn:{value:1}},n={transparent:!0,depthTest:!1,depthWrite:!1,side:wt,blending:Bn,blendSrc:An,blendDst:Fn},s=new ht(new tn(1,1),new lt({...n,uniforms:t,vertexShader:bp,fragmentShader:`precision highp float; ${qy} varying vec2 u; varying vec3 vW; uniform sampler2D tMon; uniform vec4 uClip; uniform float uRim,uUp,uHot,uIn; uniform vec3 uCore;
  void main(){ float s=dot(vW,uClip.xyz)+uClip.w,w=fwidth(s); if(s<-w) discard; vec4 t=uUp>1.?cubic(tMon,u):texture2D(tMon,u); t*=clamp(s/w+.5,0.,1.); t*=uIn; float g=max(uHot,exp(-s/.03)*uRim); vec3 hot=clamp(uCore/max(uCore.r,max(uCore.g,uCore.b)),0.,1.); hot=mix(hot,vec3(1.),.65); t.rgb=mix(t.rgb,hot*t.a,min(1.,g)); gl_FragColor=t; }`})),r=new ht(s.geometry,new lt({...n,depthTest:!0,blendSrcAlpha:gs,blendDstAlpha:Fn,uniforms:{...t,uMir:{value:-1}},vertexShader:bp,fragmentShader:"precision highp float; varying vec2 u; varying vec3 vW; uniform sampler2D tMon; uniform vec4 uClip; uniform float uIn; void main(){ float s=dot(vW,uClip.xyz)+uClip.w; vec4 t=texture2D(tMon,u); t*=smoothstep(-.02,.02,s)*uIn; if(t.a<.01) discard; gl_FragColor=vec4(pow(t.rgb/t.a,vec3(2.2))*t.a,t.a); }"}));s.frustumCulled=r.frustumCulled=!1,r.renderOrder=8,r.matrixAutoUpdate=!1,r.visible=!1;let a=new ci;return a.add(s),{move:null,look:{x:0,y:0},turned:0,yaw:0,flat:s,mirror:r,scene:a,P:t,aspect:i.image.width/i.image.height,src:i.image.width}};var Ep=(i,e,t=260)=>{let n=$n(911),s=new Float32Array(t*4),r=new Float32Array(t*4);for(let u=0;u<t*4;u++)s[u]=n(),r[u]=n();let a=new tn(2,2),o=new Vs;o.index=a.index,o.setAttribute("position",a.attributes.position),o.setAttribute("a",new Zi(s,4)),o.setAttribute("b",new Zi(r,4)),o.instanceCount=t;let l={uKind:{value:e.kind},uT:{value:-1},uPow:{value:1},uFrom:{value:new U},uAir:{value:0},uAt:{value:new U(0,.8,0)},uClock:{value:0},uA:{value:new U(...e.spark)},uB:{value:new U(...e.core)},uMir:i.uMir},c=new ht(o,new lt({transparent:!0,depthWrite:!1,side:wt,blending:Bn,blendSrc:An,blendDst:An,blendSrcAlpha:gs,blendDstAlpha:An,uniforms:l,vertexShader:`
  attribute vec4 a,b; uniform int uKind; uniform float uT,uPow,uAir,uClock,uMir; uniform vec3 uFrom,uAt; varying vec2 q; varying float vA,vK,vL;
  void main(){ q=position.xy; vK=b.w; float th=a.x*6.2832,el=sqrt(a.y),A=0.,sz=.012,rot=a.w*6.28,st=1.; vec3 c=vec3(0.); vec2 d=vec2(cos(th),sin(th)); bool air=b.z>.62; vL=1.;
   if(!air){ float t=uT-b.y*.10; if(t>0.&&uPow>0.){ float s=1.-exp(-t*2.8),life=(.7+.8*a.z)*(.7+.5*uPow); A=smoothstep(0.,.05,t)*(1.-smoothstep(life*.45,life,t))*step(b.x,.25+.75*uPow); float r=(.35+.95*el)*(.55+.75*uPow);
     if(uKind==0){ float w=th+t*2.6; c=vec3(cos(w)*r*s,sin(th)*.20*s+t*(.35+.5*b.x),sin(w)*r*s*.6+.1); rot=w+1.57; st=3.4; sz=.013; }
     else if(uKind==1){ c=vec3((a.x*2.-1.)*.4+sign(a.x-.5)*r*s*1.3,.10+.55*a.y*sin(min(t*2.2,3.14))+.10*a.y,.35*b.x); sz=.010*(.5+.9*a.z); vL=.35+.65*pow(.5+.5*sin(uClock*9.+a.w*40.),3.); st=1.; }
     else if(uKind==2){ c=vec3(d.x*r*s*.55+.07*sin(t*7.+a.w*9.),d.y*.18*s+t*(.55+.9*b.x)*(.6+.5*uPow),.25*b.x); rot=.35*sin(t*6.+a.w*20.); st=1.8; sz=.017*(1.-.6*t/life); }
     else if(uKind==3){ c=vec3(d*r*s*1.5,.4*b.x*s)+vec3(0.,.25*s-1.5*t*t*.55,0.); rot+=t*(7.*b.x-3.); st=.5+1.6*a.z; sz=.024*(.4+a.z); vL=.25+.9*pow(abs(cos(rot*1.7+a.x*9.)),6.); }
     else if(uKind==4){ float k=clamp(t/.55,0.,1.),o=max(0.,t-.55); r*=mix(1.5,.05,k*k)+1.9*(1.-exp(-o*2.6)); float w=th+k*2.2; c=vec3(cos(w)*r,sin(w)*r,.12); rot=w; st=2.6; sz=.011; A*=.35+.65*k; }
     else if(uKind==5){ float row=floor(a.y*5.)-2.,sd=sign(a.x-.5); c=vec3(sd*(.36+r*s*1.15),row*.19*(1.+.4*s),.05); rot=sd>0.?0.:3.1416; sz=.032*(1.-.35*abs(row)/2.); st=1.; }
     else { float gx=floor(a.x*7.)-3.,gy=floor(a.y*7.)-3.; vec2 h=vec2(gx+.5*mod(gy,2.),gy*.866)*.20; float l=length(h); c=vec3(h*(.6+1.1*s)*(.6+.6*uPow),.12-.25*l); float p=t-l*.35; A*=smoothstep(0.,.08,p); rot=.5236; sz=.062*smoothstep(0.,.25,p)*(1.+.35*s); st=1.; } }
    c+=uFrom; }
   else if(uAir>0.){ float T=uClock*(.05+.06*b.x)+a.w,f=fract(T),w=b.x*6.28; vec3 box=vec3((a.x-.5)*3.4,0.,-1.3+2.3*a.z); A=uAir*smoothstep(0.,.2,f)*(1.-smoothstep(.75,1.,f))*.55; sz=.007;
     if(uKind==0){ c=box+vec3((f-.5)*1.1,.25+1.3*a.y+.14*sin(f*9.+w),0.); rot=.4*cos(f*9.+w); st=3.; sz=.009; }
     else if(uKind==1){ c=box+vec3(.12*sin(f*5.+w),1.5*(1.-f)*(.4+.6*a.y),0.); sz=.005; vL=.2+.8*pow(.5+.5*sin(uClock*6.+w*7.),4.); }
     else if(uKind==2){ c=box+vec3(.09*sin(f*12.+w),1.7*f,0.); rot=.3*sin(f*20.); st=1.8; sz=.008; }
     else if(uKind==3){ c=box+vec3(0.,.2+1.3*a.y,0.); rot=T*20.; st=.6+a.z; sz=.011; vL=.1+1.2*pow(abs(cos(T*26.)),16.); }
     else if(uKind==4){ float k=1.-f; c=vec3(uAt.x+cos(w+f*2.)*1.7*k,uAt.y+sin(w+f*2.)*1.1*k,-.4); rot=w+f*2.+.8; st=2.4; sz=.007; }
     else if(uKind==5){ float sd=sign(a.x-.5); c=vec3(uAt.x+sd*(.55+1.2*f),.25+floor(a.y*5.)*.28,-.4); rot=sd>0.?0.:3.1416; sz=.013; }
     else { c=box+vec3(0.,.2+1.4*a.y,0.); rot=.5236; sz=.034*smoothstep(0.,.6,f); st=1.; } c.xz+=uAt.xz; }
   vA=A; if(A<=.002){ gl_Position=vec4(2.,2.,2.,1.); return; } c.y=max(c.y,.012); c.y*=uMir; vec4 p=viewMatrix*vec4(c,1.); vec2 k=position.xy*sz*vec2(st,1.); if(uKind==2) k=position.xy*sz*vec2(1.,st); float cs=cos(rot),sn=sin(rot); p.xy+=mat2(cs,sn,-sn,cs)*k; gl_Position=projectionMatrix*p; }`,fragmentShader:`precision highp float; uniform int uKind; uniform vec3 uA,uB; varying vec2 q; varying float vA,vK,vL;
  void main(){ float m=0.,r=length(q); if(uKind==0) m=smoothstep(1.,.55,abs(q.x))*smoothstep(1.,.1,abs(q.y)/max(.02,1.-q.x*q.x)); else if(uKind==1) m=max(exp(-r*r*9.),.8*smoothstep(.10,.0,abs(q.x))*smoothstep(1.,0.,abs(q.y))+.8*smoothstep(.10,.0,abs(q.y))*smoothstep(1.,0.,abs(q.x))); else if(uKind==2){ float w=.62*(1.-smoothstep(-.6,1.,q.y))+.02; m=smoothstep(w,w*.2,abs(q.x))*smoothstep(-1.,-.55,q.y); } else if(uKind==3) m=step(q.x*.6+q.y,.46)*step(-q.x*1.2+q.y*.7,.62)*step(-.78,q.y+q.x*.25); else if(uKind==4) m=exp(-q.y*q.y*7.)*smoothstep(1.,-1.,q.x)*smoothstep(-1.,-.8,q.x); else if(uKind==5){ float e=q.x+abs(q.y)*.75; m=smoothstep(.10,.0,abs(e-.25)-.20)*step(abs(q.y),.85); } else { vec2 h=abs(q); float e=max(h.x*.866+h.y*.5,h.y); m=.18*smoothstep(.86,.80,e)+smoothstep(.09,.02,abs(e-.80)); }
   vec3 c=mix(uA,uB,step(.55,vK)); gl_FragColor=vec4(c*m*vA*vL*1.9,1.); }`}));return c.frustumCulled=!1,c.renderOrder=9,{mesh:c,P:l,burst:(u,p,d,h)=>{l.uFrom.value.set(u,p,d),l.uPow.value=h,l.uT.value=0}}};var Tp={dark:[0,.5],press:[.05,.95],burst:.95,card:[0,1.75],fly:[1.75,2.55],land:2.55,name:1.75,turn:!0},Ap=(i,e=0)=>Object.fromEntries(Object.entries(i).map(([t,n])=>[t,t==="dark"?n:t==="press"||t==="card"?[n[0],n[1]+e]:Array.isArray(n)?n.map(s=>s+e):n+e])),Rp={dark:[0,.5],press:[.08,1.3],burst:1.3,card:[0,2.3],fly:[2.75,3.65],land:3.65,name:2.25,turn:!0},Cp={dark:[0,.6],press:[.1,1.75],burst:1.75,card:[0,3.05],fly:[3.65,4.65],land:4.65,name:2.95,turn:!0},Pp={dark:[0,.8],press:[.1,1.8],burst:1.8,card:[0,3.3],fly:[4.7,5.85],land:5.85,name:3.15,turn:!0},Ip={dark:[0,.7],press:[.25,2.45],burst:2.45,card:[0,3.85],art:[3.85,6.2],peak:4.75,fly:[6.2,7.3],land:7.3,name:7.45},Lp={dark:[0,.7],press:[.25,2.12],burst:2.12,card:[0,3.45],gate:[3.35,3.8],out:[3.62,4.7],clear:[4.7,6.55],back:[6.55,7.35],fly:[7.3,8.5],land:8.5,name:8.7},Ts={pass:.8,more:2.1,yaw:{star:-.42,blades:-.42,kick:-.42}},Dp=i=>{let e=Ts.more,t=n=>n.map(s=>s+e);return{...i,strike:i.clear[0]+.55,clear:[i.clear[0],i.clear[1]+e],back:t(i.back),fly:t(i.fly),land:i.land+e,name:i.name+e}};import{beats as Xy}from"/kv-reveal/grade.js";var Un=i=>Math.min(1,Math.max(0,i)),it=(i,e,t)=>Un((i-e)/(t-e)),As=i=>i*i*i*(i*(i*6-15)+10),Yy=i=>1-(1-i)**3,$y=i=>i*i*i,rn=i=>.5-.5*Math.cos(Math.PI*i),Zy=(i,e,t,n=3)=>{let s=Un((i-e.press[0])/(e.press[1]-e.press[0])),r=Xy(n),a=r.reduce((u,p,d)=>u+(d<n-1?.58/(n-1)*As(Un((s-p)/(r[d+1]-p))):.42*$y(Un((s-p)/(1-p)))),0),o=i-e.burst,l=e.press[1]-e.press[0];return{flash:o<0&&i>e.press[0]?r.reduce((u,p,d)=>s<p?u:Math.max(u,(.45+.55*d/n)*Math.exp(-(s-p)*l*6)*st(0,.05,(s-p)*l)),0):0,press:o<0?a:Math.max(.1,1-Yy(Un(o/.5))*.9),b:o,shake:t*(o>0?Math.exp(-o*5):.25*a*a)}},Ky=(i,e,t,{fold:n,calm:s,seed:r=1})=>{for(let a=0;a<e;a++){let o=s?0:.05*((a*7+r*3)%5),l=Math.max(0,t-o),c=Mn(a*3.7+r,2.1),u=t<0?0:1-Math.exp(-l*7.5),p=t<0?0:1-Math.exp(-l*3.6)*(Math.cos(l*5.2)+.55*Math.sin(l*5.2)),d=n[a%n.length]+.1*c;i.uPhi.value[a].set(d*.92*p,d*.55*u,.16*u*(.6+c),0)}};var Np=i=>{let{L:e,S:t,U:n,B:s,FU:r,PM:a,RM:o,E:l,gr:c,mist:u,skies:p,rift:d,being:h,flakes:f,card:v,mon:m,lens:x,spot:M,project:b,mixV:E,contact:R,calm:y,st:g,ray:w,dpr:F,alive:P}=i,N=new U,H=new U,O=new U,k=m.grade??{soft:.3,shake:1,kick:0,rays:.52,hole:[.62,.56]},G=m.tier===2?Tp:{dupla:Rp,ultra:Cp,ilustra:Pp}[k.key]??Ap(m.art?Lp:Ip,k.wait),Y=!y&&m.live&&G.clear?P?.moves?.star:null,A=Y?Dp(G):G,V=k.soft,W=2*Math.PI,$=W*(k.spin??0),Z=(C,ce)=>{let me=C.length;if(ce<=C[0][0])return C[0].slice(1);if(ce>=C[me-1][0])return C[me-1].slice(1);let de=0;for(;ce>C[de+1][0];)de++;let he=C[de],Ie=C[de+1],Qe=Ie[0]-he[0],Ce=(ce-he[0])/Qe,Ue=(Ee,se,J)=>(se[J]-Ee[J])/(se[0]-Ee[0]);return he.slice(1).map((Ee,se)=>{let J=se+1,ae=Ue(he,Ie,J),Ne=de?Ue(C[de-1],he,J):0,Se=de<me-2?Ue(Ie,C[de+2],J):0,$e=(L,_t)=>L*_t<=0?0:2*L*_t/(L+_t),Fe=de?$e(Ne,ae):ae*.4,Ye=de<me-2?$e(ae,Se):0,Ge=Ce*Ce,We=Ge*Ce;return(2*We-3*Ge+1)*he[J]+(We-2*Ge+Ce)*Qe*Fe+(3*Ge-2*We)*Ie[J]+(We-Ge)*Qe*Ye})},ee=(C,ce)=>{let me=C.strike,de=ce?1.12:1;return[[C.out[0],40,4,.74,.2,.05,.02],[C.clear[0],44,10,.8*de,.4,.09,.05],[me+.1,40,0,1.36*de,-2.6,0,-.02],[me+Ts.pass,34,-8,1.46*de,-3,0,0],[me+1.9,40,4,1.4*de,-2.8,0,.01],[C.back[0],20,-2,1.1*de,-1.4,.02,.005],[C.back[1],10,-8,.7,-.4,.05,.02]]},xe=(C,{V1:ce,midX:me,amp:de,time:he})=>{let Ie=Y&&C>A.strike&&C<A.strike+Y.time?{name:"star",t:C-A.strike}:null,Qe=!Ie&&Y&&g.move&&C>A.land+1?{name:g.move.name,t:he-g.move.t}:null;Qe&&Qe.t>P.moves[Qe.name].time&&(g.move=null);let Ce=Ie??(g.move?Qe:null),Ue=Ce?.name==="star"?Ce.t-Ts.pass:-9,Ee=Ue>0?Math.exp(-Ue*5)*st(0,.04,Ue):0,se=C>0,J=e(),ae=J.scene;if(d.mesh.visible=!1,h.flat.visible=h.mirror.visible=f.mesh.visible=f.puff.visible=!1,t.uSpot.value.w=c.P.uSpot.value.w=0,!se)return;let Ne=J.view(ae.t4),Se=J.view(ae.push),$e=J.view(ae.end),Fe=J.shape,Ye=Fe.c,Ge=Zy(C,A,de,k.knocks),We=Ge.b,L=rn(it(C,...A.dark)),_t=We<0?0:1-Math.exp(-We*3.4),tt=rn(it(C,A.land-.3,A.land+.7)),qe=C-A.land,Me=As(it(C,A.fly[0],A.land-.1)),Pt=rn(it(C,A.press[0],A.fly[0]))*(1-Me),oe=Math.sin((C-A.burst)*.62)*st(A.burst,A.burst+1,C)*(1-Me)*(J.tall?.1:.24),Q=E(E(E(ce,Ne,rn(it(C,.05,1.05))),Se,Pt),$e,Me),T=qe>0?Math.exp(-qe*9)*Math.cos(qe*40)*.01:0,_=Ge.shake*.05*k.shake+.05*Ee;Q.z+=de*k.kick*(We<0?-.22*Ge.flash:Math.exp(-We*3.2)*st(0,.08,We)),x(Q,(oe+_*Mn(he*17,1))*de,(T+_*Mn(he*19,5))*de,Math.atan2(oe,Q.z-sn)*.9*de),n.eA.value=l.dusk,n.eB.value=l.night,n.eK.value=L*.35,t.uFlat.value=rn(it(C,0,.62)),t.uFold.value=Te(1,.9,t.uFlat.value),t.uDim.value=Te(t.uDim.value,.4,L),t.uKnee.value=.12*L,n.eYaw.value=-.3*L;let z=t.uLift.value.x,re=s.uMode.value;if(t.uLift.value.x=Te(z,0,rn(it(C,0,.6))),t.uCrease.value.w*=1-it(C,0,.3),t.uCreaseH.value*=1-it(C,.1,.55),t.uWaveT.value=qe>0&&qe<2.6&&!y?qe:-1,t.uWaveX.value=Ye[0],t.uWaveA.value=.55,Ue>0&&Ue<2.2&&(t.uWaveT.value=Ue,t.uWaveA.value=.6),k.wave&&We>0&&qe<0&&We<2.6&&!y&&(t.uWaveT.value=We,t.uWaveA.value=k.wave),m.tint&&t.uTint.value.set(...m.tint),k.holo){let It=y?.72:.72+Math.max(0,We)*.055,$t=k.holo*L,Jn=(Hn,jn=0)=>.5+.5*Math.cos(W*(It+jn+Hn/3));if(t.uHolo.value=k.holo,t.uHue.value=y?0:he*.05,C>.55){let Hn=m.edge.map((jn,Is)=>Te(jn,.92*Jn(Is)**1.6,$t));n.uGreen.value.set(...Hn.map(jn=>jn*1.15+.01)),s.uEdge.value.set(...Hn),s.uDeep.value.set(...Hn.map(jn=>jn*.055))}}d.mesh.visible=!0,t.uHole.value=1,t.uPush.value=2.5*Ge.press*V,t.uCrum.value=(We<0?.15+.85*Ge.press:.8+.35*Math.exp(-We*3))*st(0,.3,C)*(V<1?.8:1),t.uFront.value=2+24*it(C,A.press[0],A.burst+.2)**1.2,t.uOpenK.value=_t,t.uLeak.value=We<0?Math.max(it(C,A.burst-.62,A.burst)**1.6,m.grade&&!y?.72*Ge.flash:0):Math.exp(-We*9),Ky(d.P,Fe.poly.length-1,We,{fold:Fe.fold,calm:y,seed:Fe.seed});let ne=C-(A.peak??(A.clear?A.clear[0]+.62:99)),pe=ne>0?Math.exp(-ne*3.2)*st(0,.05,ne):0;d.P.uTremble.value=(.05*pe+.07*Ee+(qe>0?.045*Math.exp(-qe*6):0))*de;let ge=(k.glow?Te(k.glow,1.12,tt):1)*_t*(1-.08*tt)*(1+.35*Math.exp(-Math.max(0,We)*5)+(A.peak?.75:.35)*pe);t.uLit.value=ge*(A.turn?1.35:1),n.uGlow.value=0;let j=st(.62,.8,C);s.uMode.value=Te(re,1,j),s.uDay.value=1;{let It=st(.28,.64,C),$t=s.uSun.value,Jn=rn(it(C,0,.62));s.uOpen.value=Te(s.uOpen.value,ge,It),s.uSun.value.set(Te($t.x,Ye[0]+.3,Jn),Te($t.y,Ye[1]*.86,Jn),Te($t.z,1,Jn),Te($t.w,.35+.7*pe,Jn))}s.uFam.value=C<.64?s.uFam.value:Fe.beam,a.uniforms.b.value=Te(.12,.16,L),a.uniforms.l.value=0,c.P.uFloor.value=Te(.86,.62,L),c.P.uSpread.value=Te(.05,.06,L),c.P.uFar.value=L,u.visible=C>A.burst,r.uAmt.value=.16*_t*(1-.35*tt),r.uAt.value.set(Ye[0],Ye[1]*.4),r.uHalf.value=ae.size[0]*1.15,u.position.z=sn+1.7,c.P.uFog.value.set(Ye[0],ae.size[0]*1.15,sn+1.7,_t*Te(1,.75,tt));let ie=b(H.set(Ye[0],Ye[1],sn-1));o.uniforms.o.value.set(ie[0]/J.W,1-ie[1]/J.H),o.uniforms.k.value=k.rays*ge,a.uniforms.l.value=J.tall?.62*rn(it(C,A.land,A.land+.5)):0;let le=v.group,Oe=ae.hold,I=A.card[1],te=ce.z-J.zc1,fe=(ce.hy-(Bt/2-ce.eye)*ce.f/te-J.sy(0))/J.s,ye=J.cardPx,be=J.cardX,Pe=Math.PI+J.cardRy+$,je=Math.PI+$,ue=A.burst,He=A.turn?{...ae.third,px:ae.third.px*(k.near??1),d:11.4,ry:-.06}:m.art?Oe:{...Oe,x:Te(Oe.x,.5*J.rw,.8)},Ve=A.turn?14:24,Le=[[0,be,fe,ye,te,Pe,-.03,0],[Te(A.press[0],ue,.36),be,fe-Ve*.5,ye*.985,te,Pe-.1,-.02,0],[Te(A.press[0],ue,.7),be,fe-Ve,ye*.955,te+.1,Te(Pe,je,.7),0,-.008],[ue,be,fe-Ve*1.3,ye*.91,te+.3,je+.03,.03,0],[ue+.1,Te(be,He.x,.2),Te(fe-Ve*1.3,He.y,.35),Te(ye*.91,He.px,.35),Te(te,He.d,.35),2.7+$*.86,.1,.03],[ue+.42,Te(be,He.x,.8),He.y-8,He.px*1.03,He.d,1.05+$*.34,-.05,-.02],[Math.min(ue+.85,I),He.x,He.y-3,He.px*1.02,He.d,.06,-.02,.012],[Math.max(I,ue+.87),He.x,He.y,He.px,He.d,He.ry,0,.012],...A.art?[[Te(A.art[0],A.art[1],.22),ae.art.x,ae.art.y,ae.art.px*.96,7,-.22,.02,.01],[Te(A.art[0],A.art[1],.62),ae.art.x,ae.art.y-4,ae.art.px,6.6,.2,-.02,-.005],[A.art[1],ae.art.x,ae.art.y,ae.art.px*.97,6.8,.04,0,0]]:A.fly[0]>I?[[A.fly[0],He.x+4,He.y-5,He.px*1.03,He.d,A.turn?.16:He.ry*.86,0,.004]]:[]],at=We<0?Ge.press:0;le.visible=!0;{let[It,$t,Jn,Hn,jn,Is,jr]=Z(Le,C),xi=Bt*$e.f/(ae.last.px*J.s),Qr=(J.sx(ae.last.x)-J.W/2)*xi/$e.f,is=it(C,A.fly[0],A.land),lo=Jn*J.s*Hn/(Q.f*Bt),Oi=at*at*de;if(M(Q,J.sx(It)+3*Oi*J.s*Mn(he*23,2),J.sy($t)+3*Oi*J.s*Mn(he*21,7),Hn,le.position),le.scale.setScalar(lo),le.rotation.set(Is+.02*Oi*Mn(he*19,3),jn,jr+.022*Oi*Mn(he*25,9)),v.P.uHeat.value=.25+(We<0?.4*it(C,0,.3)+2.6*Ge.press**1.5*(.5+.5*V):2*Math.exp(-We*4))+(m.grade&&!y?1.5*Ge.flash:0),is>0){let jt=O.set(Qr,Bt/2+Qi/2,$e.z-xi),zt=b(jt),Vt=Q.z-jt.z,gn=rn(Un(is/.9)),Bi=Un((is-.3)/.7)**2.1,xn=Math.exp(Te(Math.log(Hn),Math.log(Vt),gn)),or=Te(Jn*J.s,Q.f*Bt/Vt,gn),S=or*xn/(Q.f*Bt);M(Q,Te(J.sx(It),zt[0],gn),Te(J.sy($t)-26*J.s*Math.sin(Math.PI*Un(is/.62))**2,zt[1],Bi),xn,le.position),le.position.y=Math.max(le.position.y,(Bt*S+Qi)/2),le.scale.setScalar(S),le.rotation.set(Te(Is,-.03,Bi)+.09*Math.sin(Math.PI*Un(is/.9)),Te(jn,ae.last.ry,gn),jr*(1-Bi))}if(qe>0){let jt=(zt,Vt,gn)=>qe>zt&&qe<Vt?4*gn*(qe-zt)*(Vt-qe)/(Vt-zt)**2:0;le.position.y+=(jt(0,.26,.052)+jt(.26,.4,.013))*de,le.rotation.x=-.03+Math.exp(-qe*6)*Math.sin(qe*24)*.065*de,le.rotation.z+=Math.exp(-qe*6)*Math.sin(qe*19)*.018*de,qe>.9&&(le.rotation.y+=(g.px||0)*.2*de*it(qe,.9,1.4))}Ee&&(le.rotation.y+=-.34*Ee*Math.cos(Ue*13),le.rotation.z+=.07*Ee*Math.cos(Ue*11)),Ce&&(h.move=Ce,h.turned=rn(it(Ce.t,0,.25))*(1-rn(it(Ce.t,P.moves[Ce.name].time-.5,P.moves[Ce.name].time))),h.yaw=Ts.yaw[Ce.name]),le.updateMatrixWorld(!0),v.P.uStudio.value=1-.6*tt,v.P.uVeil.value=0,v.P.uRim.value=1.4*(1-tt),v.P.uLevel.value=Te(1,.62,L*(We<0?1:Math.exp(-We*3))),v.P.uSheen.value=Te(-.6,1.8,it(C,A.land+.12,A.land+1.2));let ea=A.art?rn(it(C,A.art[0],A.art[0]+.5))*(1-rn(it(C,A.art[1]-.4,A.art[1]))):0;v.P.uFinK.value=.25+(A.turn?.55*rn(it(C,ue+.4,ue+.8))*(1-rn(it(C,A.fly[0],A.land))):0)+.75*ea+(1-ea)*.6*Math.sin(Math.PI*it(C,A.land+.05,A.land+1.5));{let jt=k.metal?.95:k.holo?.5:0;v.P.uFinK.value=Math.max(v.P.uFinK.value,jt*st(ue+.2,ue+.7,C))}if(v.P.uSweep.value=A.art&&C<A.art[1]?Te(-.3,1.1,it(C,...A.art)):A.turn&&C<A.fly[0]?Te(-.4,.5,it(C,ue+.3,A.fly[0])):Te(0,.9,rn(it(C,A.land,A.land+1.6)))+(k.metal||k.holo?.3*Math.sin((C-A.land-1.6)*.75)*st(A.land+1.6,A.land+2.6,C)*de:0),k.sweep&&!y){let jt=it(C,ue+.3,A.fly[0]+.4),zt=1.5*Math.sin(Math.PI*jt);t.uSpot.value.set(Te(-9,9,jt),Ye[1]+1.4,sn+3.6,zt),c.P.uSpot.value.set(t.uSpot.value.x,0,sn+5,zt)}let co=Math.max(0,le.position.y-Bt/2*le.scale.y);if(R(2,le,kn*.48*le.scale.x,co,.92*Math.max(1-it(C,0,A.press[0]+.5),it(C,A.fly[0]+.3,A.land))),qe>0&&c.P.uWave.value.set(le.position.x,le.position.z,qe<3&&!y?qe:-1,2.6),A.peak&&!y){let jt=H.copy(le.position);f.P.uSc.value=le.scale.x*1.5,f.P.uFrom.value.copy(jt),f.P.uOutT.value=C-A.peak,f.P.uInT.value=-1,f.mesh.visible=C>A.peak&&C<A.peak+1.7;let zt=Math.exp(-((C-A.peak-.45)**2)*2.2);t.uSpot.value.set(le.position.x+Te(-7,7,it(C,A.art[0],A.fly[0])),Ye[1]*.7,sn+3.4,1.3*zt),c.P.uSpot.value.set(t.uSpot.value.x,0,sn+5,1.3*zt)}let Ls=A.gate?rn(it(C,...A.gate))*(1-rn(it(C,A.back[1]-.1,A.back[1]+.55))):0;if(v.P.uPane.value=Ls,v.P.uTime.value=he,m.art){let jt=ae.mon,zt=it(C,...A.out),Vt=it(C,...A.back),gn=m.dir??1,Bi=m.from,xn=As(Un(zt/.96))*(1-As(Un(Vt/.92))),or=Y?jt.px*J.s:Math.min(jt.px*J.s,1.5*h.src/F()),S=zt>0&&Vt<1,B=O.set((Bi[0]-.5)*kn,(Bi[1]-.5)*Bt,Qi/2+.004).applyMatrix4(le.matrixWorld).clone(),K=b(B),q=Q.z-B.z,X=Bi[2]*kn*le.scale.x*Q.f/q;f.P.uSc.value=le.scale.x,f.P.uFrom.value.copy(B),f.P.uTo.value.copy(B),f.P.uOutT.value=C<A.back[0]-.1&&!y?C-A.out[0]:-1,f.P.uInT.value=C>=A.back[0]-.1&&C<A.back[1]+.2&&!y?C-A.back[0]+.1:-1,f.P.uInL.value=A.back[1]-A.back[0]+.12,f.mesh.visible=!y&&C>A.out[0]&&C<A.back[1]+.2;let Ae=y?0:.95*st(A.gate[0]+.05,A.out[0]+.06,C)*Math.exp(-Math.max(0,C-A.out[0]-.06)*4.2)+.85*st(A.back[1]-.28,A.back[1]-.02,C)*Math.exp(-Math.max(0,C-A.back[1]+.02)*4.6);if(f.P.uPuff.value=Ae,f.puff.visible=Ae>.004,f.puff.position.copy(B),f.puff.scale.setScalar(Bt*le.scale.x*1.5),h.flat.visible=S,S){let ve=A.clear[0],[Re,Xe,Ze,ot,ke,ct]=Z(Y?ee(A,J.tall):[[A.out[0],40,4,.74,.2,.05,.02],[ve+.05,38,6,.71,.35,.09,.045],[ve+.32,48,12,.67,.55,.1,.07],[ve+.82,-26,-6,1,-3.2,-.07,-.06],[ve+1.24,-6,-3,.965,-2.2,-.03,-.02],[A.back[0],4,-2,.9,-1.4,.02,.005],[A.back[1],10,-8,.7,-.4,.05,.02]],y?ve+1.24:C),Rt=J.tall?.42:1,yt=jt.d+ot,St=or*Ze,Zt=J.sx(jt.x+Re*Rt*gn),ze=m.stand?Q.hy+(Q.eye-St*yt/Q.f/h.aspect*(m.stand-.5))*Q.f/yt:J.sy(jt.y+Xe),Gt=Vt>0?[-30*gn*Math.sin(Math.PI*Un(Vt/.9)),-122*Math.sin(Math.PI*Un(Vt/.92))]:[-44*gn*Math.sin(Math.PI*Un(zt/.96)),34*Math.sin(Math.PI*Un(zt/.96))],Mt=Te(K[0],Zt,xn)+Gt[0]*J.s*Rt,Qn=Te(K[1],ze,xn)+Gt[1]*J.s*(J.tall?.7:1)*(m.stand&&Vt===0?0:1),cn=Math.exp(Te(Math.log(X),Math.log(St),xn)),Ds=Te(q-.05,yt,xn),vi=Te(le.rotation.y,ke*gn,xn)+(Vt>0?.22:-.2)*gn*Math.sin(Math.PI*xn)*.8,zi=Te(le.rotation.z,ct*gn,xn)+(Vt>0?-.16:.05)*gn*Math.sin(Math.PI*(Vt>0?Vt:zt)),ft=M(Q,Mt,Qn,Ds,h.flat.position),Wt=cn*Ds/Q.f;ft.x+=Ne.eye*0,h.flat.scale.set(Wt,Wt/h.aspect,1),h.flat.rotation.set(0,vi,zi*(y?0:1)),h.P.uClip.value.set(0,0,0,99),h.P.uHot.value=y?0:Math.max(1-st(.1,.42,zt),st(.66,.94,Vt)),h.P.uIn.value=st(0,.1,zt)*(1-st(.9,1,Vt)),h.flat.updateMatrixWorld(!0),h.mirror.visible=!0,h.mirror.matrix.copy(h.flat.matrixWorld),h.mirror.matrixWorld.copy(h.flat.matrixWorld),h.P.uRim.value=0,h.P.uUp.value=2;let un=b(ft),At=Q.z-sn-1.2,kt=Wt*Q.f/(Q.z-ft.z),Ln=24*J.s*(1+.9*st(.8,1,Ze)),ta=M(Q,un[0]+Ln,un[1]+Ln*1.15,At,H);t.uMon.value.set(ta.x,ta.y,kt*At/Q.f,kt/h.aspect*At/Q.f),t.uShade.value=xn;let kc=Q.z-le.position.z,Zh=M(Q,un[0]+Ln*.8*xn,un[1]+Ln*.8*xn,kc,H);v.P.uShadow.value.set(Zh.x,Zh.y,kt*kc/Q.f,kt/h.aspect*kc/Q.f),v.P.uShadowK.value=.66*st(.12,.6,xn),c.P.uC.value[3].set(ft.x,ft.z,Wt*.26,0),c.P.uCh.value[3].set(m.stand?.02:.35,(m.stand?.7:.26)*xn,0,0);let Tm=y?.5:Z([[A.out[0],.2],[ve,.45],[ve+.34,.35],[ve+.92,1.25],[ve+1.4,.7],[A.back[0],.5],[A.back[1],.1]],C)[0],uo=M(Q,un[0]+(y?0:Te(160,-260,it(C,ve+.1,A.back[0])))*J.s*Rt*gn,un[1]-40*J.s,Q.z-sn-3.4,H);t.uSpot.value.set(uo.x,uo.y,uo.z,Tm*st(.05,.5,zt)*(1-st(.4,1,Vt))),c.P.uSpot.value.set(uo.x,0,sn+5,t.uSpot.value.w)}else t.uShade.value=0,v.P.uShadowK.value=0;let Be=C-A.land-.12;if(Be>0){let ve=y?1:As(it(Be,0,.85)),Re=Q.z-le.position.z,[Xe,Ze]=b(le.position),ot=Bt*Q.f/Re,ke=Ze-ot/2,ct=ke-58*J.s,Rt=Y?1.36:1,yt=Math.min(ct+ot*.015,(J.tall?.86*J.W:.42*J.W)/h.aspect)*Rt,St=y?0:Math.sin(Be*1.5)*5*J.s,Zt=ke+ot*(Y?.05:.015)-yt/2+St+(Ce?.name==="star"?.2*yt*h.turned:0),ze=Re-.35,Gt=yt*h.aspect*Te(.35,1,ve),Mt=M(Q,Xe,Te(Ze-ot*.12,Zt,ve),ze,h.flat.position);h.flat.visible=!0,h.flat.scale.set(Gt*ze/Q.f,Gt/h.aspect*ze/Q.f,1),h.flat.rotation.set(0,y?0:.1*Math.sin(Be*.8)+(g.px||0)*.22,y?0:.02*Math.sin(Be*1.1)),h.P.uClip.value.set(0,0,0,99),h.P.uUp.value=2,h.P.uRim.value=0,h.P.uHot.value=y?0:1-st(.15,.7,Be),h.P.uIn.value=st(0,.25,ve),h.flat.updateMatrixWorld(!0);let Qn=M(Q,Xe+10*J.s,Zt+26*J.s,Re,H);v.P.uShadow.value.set(Qn.x,Qn.y,Gt*Re/Q.f,Gt/h.aspect*Re/Q.f),v.P.uShadowK.value=.5*ve}}}};return xe.end=A.land+(A.turn?.35:m.art?.95:.55),xe.scene=C=>A.turn?{...C,size:[C.slit[0]*k.hole[0],C.slit[1]*k.hole[1]]}:m.art?C:{...C,size:C.sizeB},xe.named=A.name,xe.T=A,xe};import{cards as Gp,pack as bh}from"/kv-reveal/order.js";import{LOOK as jy}from"/kv-reveal/look.js";var Fp={normal:{core:[1.5,1.344,1.118],edge:[.8,.632,.434],deep:[.045,.035,.024]},fire:{core:[1.5,.651,.041],edge:[.8,.025,.004],deep:[.045,.001,0]},water:{core:[.412,1.152,1.5],edge:[.005,.124,.8],deep:[0,.007,.045]},electric:{core:[1.5,1.447,.946],edge:[.8,.442,0],deep:[.045,.025,0]},grass:{core:[1.295,1.5,.527],edge:[.07,.8,.04],deep:[.004,.045,.002]},ice:{core:[1.5,1.5,1.5],edge:[.155,.654,.8],deep:[.009,.037,.045]},fighting:{core:[1.5,.668,.292],edge:[.8,.046,.013],deep:[.045,.003,.001]},poison:{core:[1.395,.587,1.5],edge:[.388,.026,.8],deep:[.022,.001,.045]},ground:{core:[1.5,1.074,.457],edge:[.8,.275,.031],deep:[.045,.015,.002]},flying:{core:[1.5,.828,.542],edge:[.193,.433,.8],deep:[.011,.024,.045]},psychic:{core:[1.5,.946,1.074],edge:[.8,.019,.143],deep:[.045,.001,.008]},bug:{core:[1.447,1.5,.651],edge:[.567,.8,.006],deep:[.032,.045,0]},rock:{core:[1.5,1.235,.802],edge:[.8,.526,.19],deep:[.045,.029,.011]},ghost:{core:[.728,.572,1.5],edge:[.129,.063,.8],deep:[.007,.004,.045]},dragon:{core:[1.5,.8,.066],edge:[0,.8,.356],deep:[0,.045,.02]},dark:{core:[1.5,.096,.312],edge:[.698,.401,.8],deep:[.039,.022,.045]},steel:{core:[1.357,1.447,1.5],edge:[.318,.571,.8],deep:[.018,.032,.045]},fairy:{core:[1.5,1.307,1.382],edge:[.8,.233,.427],deep:[.045,.013,.024]}};var Ec={rayquaza:{art:"ray",card:"me06-138",name:"Mega Rayquaza ex",rarity:"Ilustra\xE7\xE3o Rara Especial",count:"6 de 6",sil:[[130,165],[150,290],[185,355],[200,385],[228,440],[240,520],[262,580],[310,605],[350,545],[385,450],[450,400],[490,430],[520,490],[455,512],[405,520],[405,575],[450,578],[530,535],[572,535],[580,582],[520,610],[430,630],[405,675],[650,675],[690,640],[665,580],[668,470],[760,480],[722,422],[870,398],[865,368],[700,345],[620,340],[572,310],[650,262],[655,235],[620,180],[510,175],[505,222],[570,235],[590,255],[540,285],[490,262],[420,225],[340,225],[292,232],[312,160],[282,150],[265,230],[238,292],[192,330],[165,280],[132,190]],from:[.5,.7,.8],fam:"air",core:[1.55,.88,.2],edge:[.03,.62,.33],deep:[0,.042,.042],fin:"etched"},raikou:{art:"p243",card:"me06-136",name:"Raikou ex",rarity:"Ilustra\xE7\xE3o Rara Especial",count:"2 de 6",order:1057,before:{card:"me06-086",name:"Fletchling",rarity:"comum",fin:"plain"},sil:[[340,185],[390,180],[420,225],[440,180],[490,145],[520,122],[620,122],[640,150],[690,185],[700,250],[720,300],[718,370],[690,420],[700,480],[722,520],[722,640],[742,670],[735,705],[640,705],[655,645],[640,602],[600,645],[608,655],[540,642],[500,570],[494,500],[500,420],[470,362],[420,350],[370,260],[342,212]],from:[.6,.68,.66],fam:"volt",core:[1.6,1.42,.62],edge:[.95,.52,.02],deep:[.05,.03,.09],fin:"etched",stand:.93},zinnia:{art:null,card:"me06-140",name:"Confian\xE7a da Z\xEDnia",rarity:"Ilustra\xE7\xE3o Rara Especial",count:"4 de 6",order:1063,before:{card:"me06-058",name:"Spinarak",rarity:"comum",fin:"plain"},fam:"air",core:[1.5,1.344,1.118],edge:[.95,.6,.42],deep:[.15,.085,.07],fin:"etched"},groudon:{art:null,tier:3,card:"me06-111",name:"Groudon",rarity:"Ilustra\xE7\xE3o Rara",count:"5 de 6",order:1071,before:{card:"me06-086",name:"Fletchling",rarity:"comum",fin:"plain"},fam:"fire",core:[1.5,1.08,.47],edge:[.95,.32,.05],deep:[.13,.035,.012],fin:"etched"},alakazam:{art:"p65",card:"sv03.5-201",name:"Alakazam ex",rarity:"Ilustra\xE7\xE3o Rara Especial",count:"5 de 6",order:1079,before:{card:"me06-058",name:"Spinarak",rarity:"comum",fin:"plain"},win:[44,165,856,690],notch:[131,72],text:727,figure:[[278,354],[330,392],[368,402],[377,333],[404,378],[416,412],[440,436],[480,418],[512,412],[546,440],[530,470],[572,488],[556,524],[532,562],[532,604],[500,632],[456,634],[462,664],[492,694],[484,716],[440,712],[398,698],[380,668],[346,660],[346,702],[360,736],[342,744],[300,742],[290,690],[280,640],[290,620],[272,574],[260,520],[276,480],[328,462],[312,420]],from:[.5,.66,.74],fam:"mind",core:[1.5,.946,1.074],edge:[.8,.019,.143],deep:[.045,.001,.008],fin:"etched"}};var Jy="/public/mons/render/",Js=(i,e,t)=>({art:`${Jy}${i}.webp`,from:e,...t}),Up=Js("charizard-mega-x",[.5,.64,.8]),Op=Js("lucario-mega",[.5,.64,.62]),Bp=Js("greninja-mega",[.5,.64,.76],{live:"/public/mons/live/greninja-mega.mon",moves:"/public/mons/live/greninja-mega.moves"}),zp=Js("darkrai-mega",[.5,.64,.84]),kp=Js("zygarde-mega",[.5,.64,.74]),Hp=Js("rayquaza-mega",Ec.rayquaza.from),Tc={"me06-138":Hp,"me06-141":Hp,"me06-136":{art:"public/data/p243-home.webp",from:Ec.raikou.from,stand:Ec.raikou.stand},"me02.5-284":Js("gengar-mega",[.5,.64,.74]),"me02-125":Up,"me02-130":Up,"me01-179":Op,"me01-188":Op,"me04-116":Bp,"me04-122":Bp,"me05-116":zp,"me05-120":zp,"me03-120":kp,"me03-124":kp};import{GRADE as Qy}from"/kv-reveal/grade.js";var Vp={Planta:["grass","grass"],Fogo:["fire","fire"],\u00C1gua:["water","water"],El\u00E9trico:["electric","volt"],Ps\u00EDquico:["psychic","mind"],Lutador:["fighting","air"],Sombrio:["dark","mind"],Metal:["steel","volt"],Drag\u00E3o:["dragon","air"],Incolor:["normal","air"]},e1={"Rara Dupla":"sheet","Ilustra\xE7\xE3o Rara":"sheet","Mega Hiper Raro":"bullion"},t1=Gp.map(i=>Tc[i.id]?.art).find(Boolean),Zn=jy[bh],Ac=bh==="delta"?"":`-${bh}`,wh=i=>`/public/cards/${i}.webp`,Ht=Gp.map(i=>{let[e,t]=Vp[i.type]??Vp.Incolor,n=Qy[i.rarity],s=Fp[e];return{art:null,fam:n?.fam??t,beam:n?.beam,grade:n,spark:n?.spark,tint:n?.tint?.(s),...n?n.light?.(s)??s:{core:Zn.core,edge:Zn.edge,deep:Zn.deep},...i,...Tc[i.id]?.art===t1?Tc[i.id]:{},fin:i.shine?"reverse":i.tier===2?"window":i.tier>2?e1[i.rarity]??"etched":"plain"}});var Za=56,n1=.34,Wp=150,i1=3.4,qp={transparent:!0,depthWrite:!1,side:wt,blending:Bn,blendSrc:An,blendDst:Fn},Xp=(i,e,t)=>{let n=new Float32Array(Za*6),s=new Float32Array(Za*6),r=[];for(let y=0;y<Za-1;y++)r.push(y*2,y*2+1,y*2+2,y*2+1,y*2+3,y*2+2);let a=new Nt;a.setAttribute("position",new bt(n,3)),a.setAttribute("info",new bt(s,3)),a.setIndex(r);let o={uT:{value:0},uPx:{value:1}},l=new ht(a,new lt({...qp,blendEquation:Tl,uniforms:o,vertexShader:"attribute vec3 info; varying vec3 i; void main(){ i=info; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec3 i; uniform float uT; float h(float x){ return fract(sin(x*91.7)*4375.5); } float n(vec2 p){ vec2 c=floor(p),f=fract(p); f=f*f*(3.-2.*f); float a=c.x+c.y*57.; return mix(mix(h(a),h(a+1.),f.x),mix(h(a+57.),h(a+58.),f.x),f.y); }
    void main(){ float e=1.-abs(i.y),a=i.x,s=n(vec2(i.y*11.,a*1.6-uT*2.))*.6+n(vec2(i.y*34.,a*2.4-uT*3.))*.4,k=smoothstep(.0,.45,e)*smoothstep(1.,.10,a)*smoothstep(0.,.16,a)*i.z; float w=smoothstep(.52+.22*a,.74+.22*a,s); vec3 c=mix(vec3(.36,.78,1.),vec3(.95,1.,1.),smoothstep(.62,.90,s)); float o=(w*.80+.07*e)*k; gl_FragColor=vec4(c*o,o); }`})),c=7,u=()=>(c=c*16807%2147483647,c/2147483647),p=new U,d=new U,h=new U,f=[],v=1/60;for(let y=0,g=0;y<Wp&&g<Wp*40;g++){let w=.1+u()*(e-.4);if(i(w,p),i(w+v,d),h.subVectors(d,p).divideScalar(v),h.length()<3+9*u())continue;let P=t*Math.sqrt(u()),N=u()*6.283;f.push([w,p.x+P*Math.cos(N),p.y+P*.45*Math.sin(N),p.z+P*Math.sin(N),h.x*.1+(u()-.5)*2.4,h.y*.1+u()*1.9,h.z*.1+(u()-.5)*2.4,.4+u()**3*1.1]),y++}let m=new Nt;m.setAttribute("position",new bt(new Float32Array(f.flatMap(y=>y.slice(1,4))),3)),m.setAttribute("speed",new bt(new Float32Array(f.flatMap(y=>y.slice(4,7))),3)),m.setAttribute("born",new bt(new Float32Array(f.flatMap(y=>[y[0],y[7]])),2));let x=new ba(m,new lt({...qp,uniforms:o,vertexShader:`attribute vec3 speed; attribute vec2 born; uniform float uT,uPx; varying float k; void main(){ float a=uT-born.x; k=a<0.||a>.95?0.:smoothstep(0.,.05,a)*smoothstep(.95,.5,a); vec3 p=position+speed*a-vec3(0.,${i1.toFixed(1)}*.5*a*a,0.); gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.); gl_PointSize=k<=0.?0.:clamp(projectionMatrix[1][1]*uPx*born.y/gl_Position.w,1.5,uPx*3.); if(k<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; varying float k; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.) discard; float o=k*smoothstep(1.,.45,r)*.78; vec3 c=mix(vec3(.30,.70,1.),vec3(.93,1.,1.),smoothstep(.75,.0,dot(p-vec2(-.25,-.3),p-vec2(-.25,-.3)))); gl_FragColor=vec4(c*o,o); }"}));l.frustumCulled=x.frustumCulled=!1,l.renderOrder=1,x.renderOrder=2;let M=new vn;M.add(l,x);let b=new U,E=new U,R=new U;return{group:M,set:(y,g,w)=>{o.uT.value=y,o.uPx.value=w*.5*.05;for(let F=0;F<Za;F++){let P=F/(Za-1),N=Math.max(0,y-P*n1);i(N,p),i(Math.max(0,N-v),d),h.subVectors(p,d).divideScalar(v);let H=h.length(),O=t*.62*(1-.45*P);b.crossVectors(h,R.subVectors(g,p)),b.lengthSq()<1e-8&&b.set(0,1,0),b.normalize(),F&&b.dot(E)<0&&b.negate(),F&&b.lerp(E,.5).normalize(),E.copy(b),b.multiplyScalar(O);let k=Math.min(1,Math.max(0,(H-2.5)/5));for(let[G,Y]of[[0,1],[1,-1]]){let A=(F*2+G)*3;n[A]=p.x+b.x*Y,n[A+1]=p.y+b.y*Y,n[A+2]=p.z+b.z*Y,s[A]=P,s[A+1]=Y,s[A+2]=k}}a.attributes.position.needsUpdate=a.attributes.info.needsUpdate=!0},dispose:()=>{for(let y of[l,x])y.geometry.dispose(),y.material.dispose()}}};var s1=`varying vec2 u; varying vec3 n,e; varying float q; #include <common>
#include <skinning_pars_vertex>
void main(){ u=uv;
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
 vec4 w=modelMatrix*vec4(transformed,1.); n=mat3(modelMatrix)*objectNormal; e=cameraPosition-w.xyz; q=dot(w.xz,w.xz); gl_Position=projectionMatrix*viewMatrix*w; }`.replace("; #include",`;
#include`),r1=`precision highp float; varying vec2 u; varying vec3 n,e; varying float q; uniform sampler2D map; uniform vec3 tint; uniform float mapped,glass;
void main(){ vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.),E=normalize(e); vec3 c=mapped>.5?texture2D(map,u).rgb:tint; float d=dot(N,normalize(vec3(-.45,.75,.65))),s=smoothstep(-.75,.75,d),r=pow(1.-max(dot(N,E),0.),3.);
 c*=mix(vec3(.70,.74,.90),vec3(1.12),s); c+=vec3(.20,.30,.42)*r*(.35+.65*s); c+=.16*pow(max(dot(N,normalize(normalize(vec3(-.45,.75,.65))+E)),0.),26.); c=mix(c,tint*mix(.74,1.10,s)+vec3(.20,.12,.02)*(exp(-q*2.4)*.5+.8*r),glass); gl_FragColor=vec4(clamp(c,0.,1.),1.); }`,Eh=i=>Math.min(1,Math.max(0,i)),a1=async i=>new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o1=i=>{let e=new DataView(i).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),4+e+(4-e%4)%4]},Yp=async(i,e,{size:[t,n],pad:s=0,px:r=900,moves:a,star:o=86,msaa:l=4})=>{let c=a?fetch(a).then(oe=>oe.ok?a1(oe):null).catch(()=>null):null,u=await fetch(e);if(!u.ok)throw new Error(`Missing ${e}: ${u.status}`);let p=await u.arrayBuffer(),d=new DataView(p).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(new Uint8Array(p,4,d))),f=4+d+(4-d%4)%4,v={i8:Int8Array,u8:Uint8Array,i16:Int16Array,u16:Uint16Array,f32:Float32Array},m=([oe,Q,T])=>new v[oe](p,f+Q,T),x=new Nt,M=m(h.pos),b=new Float32Array(M.length).map((oe,Q)=>h.mid[Q%3]+M[Q]/32767*h.half[Q%3]);x.setAttribute("position",new bt(b,3)),x.setAttribute("normal",new bt(m(h.nor),3,!0)),x.setAttribute("uv",new bt(m(h.uv),2)),x.setAttribute("skinIndex",new bt(m(h.joint),4)),x.setAttribute("skinWeight",new bt(m(h.weight),4,!0)),x.setIndex(new bt(m(h.index),1));let E=await Promise.all(h.images.map(async oe=>{let Q=new an(await createImageBitmap(new Blob([m(oe)],{type:"image/webp"}),{colorSpaceConversion:"none"}));return Q.flipY=!1,Q.wrapS=Q.wrapT=ls,Q.colorSpace=Cn,Q.anisotropy=4,Q.needsUpdate=!0,Q})),R=h.parts.map((oe,Q)=>(x.addGroup(oe.from,oe.count,Q),new lt({vertexShader:s1,fragmentShader:r1,side:wt,uniforms:{map:{value:E[oe.image]??null},mapped:{value:oe.image>=0?1:0},tint:{value:new U(...oe.tint)},glass:{value:oe.glass}}}))),y=h.nodes.map(oe=>{let Q=new Ar;return Q.position.fromArray(oe.t),Q.quaternion.fromArray(oe.r),Q.scale.fromArray(oe.s),Q}),g=new vn,w=new ci,F=m(h.inverse);h.nodes.forEach((oe,Q)=>(oe.p<0?g:y[oe.p]).add(y[Q])),w.add(g);let P=new Ma(x,R);P.frustumCulled=!1,P.bindMode="detached",P.bind(new Sa(h.joints.map(oe=>y[oe]),h.joints.map((oe,Q)=>new ut().fromArray(F,Q*16))),new ut),w.add(P);let N=h.clips.map(oe=>({...oe,tracks:oe.tracks.map(Q=>({...Q,v:m(Q.v)}))})),H=new en,O=new en,k=new U,G=h.nodes.map(oe=>[new U(...oe.t),new en(...oe.r),new U(...oe.s)]),Y=()=>y.forEach((oe,Q)=>{oe.position.copy(G[Q][0]),oe.quaternion.copy(G[Q][1]),oe.scale.copy(G[Q][2])}),A=(oe,Q,T=1)=>{let _=Q/oe.time%1*(oe.frames-1),z=Math.floor(_),re=_-z,ne=Math.min(oe.frames-1,z+1);for(let{n:pe,k:ge,v:j,m:ie}of oe.tracks){let le=y[pe];if(ge==="r")H.fromArray(j,z*4),O.fromArray(j,ne*4),H.normalize().slerp(O.normalize(),re),T<1?le.quaternion.slerp(H,T):le.quaternion.copy(H);else{k.set(...[0,1,2].map(I=>(j[z*3+I]+(j[ne*3+I]-j[z*3+I])*re)*ie));let Oe=ge==="t"?le.position:le.scale;T<1?Oe.lerp(k,T):Oe.copy(k)}}},[V,W,$]=N,Z=.4,ee=V.time*2,xe=W.time*3+$.time,C=oe=>{if(oe<ee)return A(V,oe);let Q=(oe-ee)%xe,T=W.time*3;if(Q<T?A(W,Q):A($,Q-T),oe<ee+Z){let _=1-Eh((oe-ee)/Z);A(V,oe,_*_*(3-2*_))}},ce=oe=>{let Q=Eh(oe);return Q*Q*(3-2*Q)},me=new U,de=new U,he=(oe,Q,T)=>{if(T!=="star")return;let _=ce((Q-.58)/.2)*(1-ce((Q-.84)/.26));if(_<=0)return;let z=y[o];g.updateMatrixWorld(!0),de.setFromMatrixPosition(z.matrixWorld);let re=Eh((Q-.58)/.52);me.set(.75-.5*re,1.75-1.9*re,0).sub(ae.position).normalize().multiplyScalar(3.4).add(ae.position),de.lerp(me,_),z.parent.worldToLocal(de),z.position.copy(de)},Ie=Math.round(r),Qe=Math.round(r*(n+s*2)/(t+s*2)),Ce=new Dt(Ie,Qe,{samples:4,generateMipmaps:!0,minFilter:yn,magFilter:Tt,anisotropy:8,colorSpace:Cn}),[Ue,Ee,se,J]=h.frame,ae=new hn,Ne=t/(t+s*2),Se=n/(n+s*2);{let oe=(Ue+Ee)/2,Q=(se+J)/2,T=t/n,_=Math.max((J-se)/2,(Ee-Ue)/2/T),z=_*T;ae.position.fromArray(h.eye),ae.lookAt(...h.look),ae.updateMatrixWorld(!0),ae.projectionMatrix.makePerspective(oe-z/Ne,oe+z/Ne,Q+_/Se,Q-_/Se,1,40),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}let $e=new vt,Fe={},Ye=await c;if(Ye){let[oe,Q]=o1(Ye);for(let[T,_]of Object.entries(oe.moves)){let z=Fe[T]={..._,tracks:_.tracks.map(pe=>({...pe,v:new Int16Array(Ye,Q+pe.v[1],pe.v[2])}))},re=Math.ceil(z.time*60)+1,ne=[];g.rotation.set(0,0,0);for(let pe=0;pe<re;pe++)Y(),A(W,0),A(z,Math.min(z.time*.9999,pe/60)),he(z,pe/60,T),g.updateMatrixWorld(!0),ne.push(new U().setFromMatrixPosition(y[o].matrixWorld));for(let pe=0;pe<14;pe++){let ge=ne.map(j=>j.clone());for(let j=1;j<re-1;j++)ne[j].copy(ge[j]).multiplyScalar(2).add(ge[j-1]).add(ge[j+1]).multiplyScalar(.25)}z.name=T,z.at=(pe,ge)=>{let j=Math.min(re-1.001,Math.max(0,pe*60)),ie=Math.floor(j);return ge.lerpVectors(ne[ie],ne[ie+1],j-ie)},z.water=Xp(z.at,z.time,1.9),z.water.group.visible=!1,g.add(z.water.group)}Y()}let Ge=new hn,We=new U,L=new _e,_t=new ut,tt=new ut().makeScale(.5,.5,1),qe=null,Me=null,Pt=(oe,Q)=>{let T=i.getClearAlpha(),_=i.getRenderTarget(),z=i.autoClear;i.getClearColor($e),i.setClearColor(0,0),i.autoClear=!0,i.setRenderTarget(oe),i.render(w,Q),i.setRenderTarget(_),i.setClearColor($e,T),i.autoClear=z};return{texture:Ce.texture,width:Ie,height:Qe,moves:Fe,draw:(oe,Q=0,T=null,_=0)=>{let z=Fe[T?.name];if(Ye&&Y(),C(Math.max(0,oe)),z){let ge=Math.min(ce(T.t/.16),ce((z.time-T.t)/.3));A(z,Math.min(z.time*.9999,Math.max(0,T.t)),ge),he(z,T.t,z.name)}g.rotation.set(_,h.yaw+Q,0);let re=y[o].scale,ne=re.x,pe=z&&y[o].position.length()>.35;for(let ge of Object.values(Fe))ge.water.group.visible=!1;pe&&re.setScalar(1e-4),g.updateMatrixWorld(!0),Pt(Ce,ae),pe&&(re.setScalar(ne),g.updateMatrixWorld(!0))},wide:(oe,Q,T,_=1)=>{let z=Fe[T.name];i.getDrawingBufferSize(L),qe?(qe.width!==L.x||qe.height!==L.y)&&qe.setSize(L.x,L.y):(qe=new Dt(L.x,L.y,{samples:l,colorSpace:Cn}),Me=new ht(new tn(2,2),new lt({transparent:!0,depthTest:!1,depthWrite:!1,blending:Bn,blendSrc:An,blendDst:Fn,uniforms:{t:{value:qe.texture},k:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"precision highp float; varying vec2 u; uniform sampler2D t; uniform float k; void main(){ gl_FragColor=texture2D(t,u)*k; }"})),Me.frustumCulled=!1),_t.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse).multiply(Q).multiply(tt);let re=_t.elements;_t.multiplyScalar(1/re[15]),re[8]=re[9]=re[11]=0,re[2]=re[6]=re[14]=0,re[10]=re[15],Ge.position.copy(ae.position),Ge.quaternion.copy(ae.quaternion),Ge.updateMatrixWorld(!0),Ge.projectionMatrix.multiplyMatrices(_t,ae.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),z.water.group.visible=!0,z.water.set(T.t,g.worldToLocal(We.copy(ae.position)),L.y),Pt(qe,Ge),z.water.group.visible=!1,Me.material.uniforms.k.value=_;let ne=i.autoClear;i.autoClear=!1,i.render(Me,Ge),i.autoClear=ne},rest:ee+Z,dispose:()=>{Ce.dispose(),qe?.dispose();for(let oe of Object.values(Fe))oe.water.dispose();x.dispose(),P.skeleton.dispose();for(let oe of R)oe.dispose();for(let oe of E)oe.dispose(),oe.image.close?.()}}};var Ka={D:2.75,M:3.1},Rc={out:[0,.5],fly:[.06,.92]},$p=(i,e)=>i?e?1.44:1.14:e?1:.38,js=[{flip:[.02,.56],land:.6,name:.44,end:.74},{flip:[.56,1.14],land:1.36,name:1.02,end:1.5}],Zp=(i,e)=>As(it(i,...js[e].flip)),Kp=(i,e)=>e?.13*(As(it(i,0,.55))-it(i,1.1,1.36)**2):.045*Math.sin(Math.PI*it(i,0,.6)),Jp=(i,e,t,{V:n,end:s,midX:r,f:a,amp:o})=>{let{spot:l,project:c,L:u}=i,p=e.group,d=Rc,h=it(t,...d.fly),f=sn-2.2,v=n.z-f,m=n.z-s.z,x=c(p.position.set(r+.35,.6,f)),M=c(p.position.set(s.x,s.y,s.z)),b=rn(h**.86),E=Math.exp(Te(Math.log(v),Math.log(m),b)),R=it(h,.42,1)**1.9,y=Math.sin(Math.PI*it(h,0,.8))**2;l(n,Te(x[0],M[0],b)+40*u().s*Math.sin(Math.PI*b),Te(x[1],M[1],Te(b*.35,1,R))-62*u().s*y,E,p.position),p.position.y=Math.max(p.position.y,Bt/2+Qi/2),h>=1&&p.position.set(s.x,s.y,s.z);let g=t-d.fly[1],w=g>0?Math.exp(-g*8)*Math.sin(g*27)*.035*o:0;return p.rotation.set(-.03*R+w,Math.PI*(1-a)+Te(-.25,s.ry,h),.1*Math.sin(Math.PI*h)*(1-R)),p.scale.setScalar(Te(.06,1,st(d.fly[0],d.fly[0]+.16,t))),e.P.uLevel.value=Te(.62,1,st(.1,.8,h)),{k:h,y:Math.max(0,p.position.y-Bt/2)}},jp=(i,e,t,n,s)=>{let r=e.group,a=it(s,...Rc.out)**2.2;r.visible=a<1,r.position.x-=a*(i.W/t.f*(t.z-n)*.5+1),r.rotation.y-=a*.8,r.rotation.z+=a*.1};var Qp=(i,e,t=0,n=136)=>{let s=i/e<.8,r=s?390:1440,a=s?844:900,o=e-n-t-10,l=s?Math.min(i/r,e/a,o/690):Math.min(e/a,i/1180),c=s?Math.max(0,Math.min((e-a*l)*.42,o-690*l)):(e-a*l)/2,d=s?{pack:{f:1099,hy:512,eye:.44,z:5.6},rise:{f:1099,hy:684,eye:.44,z:5.6},t1:{f:1099,hy:520,eye:.42,z:5.6},t4:{f:1e3,hy:452,eye:1,z:5.6},push:{f:1060,hy:470,eye:1,z:5.2},end:{f:1e3,hy:440,eye:.745,z:5.6},packZ:2.556,packX:195,cardPx:376,cardX:195,cardRy:.28,lift:2,end4:{x:195,px:312,ry:-.2},push4:{x0:-6.6,y0:5.6,x1:-1.5,y1:5.2,size:11},mon:{y:4.4,h:6.9},rest:.55,rips:[{x:-4.3,lean:-.02,top:2.7,w:.17,w2:.2},{x:.1,lean:.03,top:8.4,w:.34,w2:3},{x:9,lean:.2,top:3,w:.2,w2:.2}],fly:[[5.18,200,330,80,25,1.5,.1],[5.5,202,334,170,20.4,1.7,.06],[6,200,380,310,9,2.8,-.05],[6.5,197,420,392,4.4,3.46,-.05],[7,196,470,384,3.2,5.6,.03],[7.32,195,505,344,2.9,6.04,.02]],land:7.58}:{pack:{f:1874,hy:610,eye:.384,z:5.6},rise:{f:1874,hy:884,eye:.384,z:5.6},t1:{f:1874,hy:610,eye:.36,z:5.6},t4:{f:1500,hy:712,eye:.62,z:5.6},push:{f:1610,hy:726,eye:.62,z:5},end:{f:1500,hy:700,eye:.262,z:5.6},packZ:1.6,packX:720,cardPx:560,cardX:676,cardRy:.36,lift:1.55,end4:{x:720,px:540,ry:-.24},push4:{x0:-10.2,y0:5.6,x1:-1.7,y1:5,size:13.5},mon:{y:4.5,h:8.2},rest:.5,rips:[{x:-7.6,lean:-.04,top:3.6,w:.3,w2:.34},{x:.35,lean:.05,top:9.4,w:.42,w2:3.7},{x:8.4,lean:.2,top:3.4,w:.24,w2:.28}],fly:[[5.18,744,470,150,25,1.5,.1],[5.5,748,462,300,20.4,1.7,.06],[6,742,446,500,9,2.8,-.05],[6.5,730,440,610,4.2,3.46,-.05],[7,722,440,610,2.9,5.6,.03],[7.32,720,456,565,2.65,6.02,.02]],land:7.58},h=v=>i/2+(v-r/2)*l,f=v=>c+v*l;return{...d,tall:s,s:l,sx:h,sy:f,W:i,H:e,view:v=>({...v,f:v.f*l,hy:f(v.hy)})}};var em={air:{bow:[-.05,-.1],poly:[[-.66,0],[-1.02,.24],[-1.08,.58],[-.82,.88],[-.3,1.05],[.28,1.04],[.8,.88],[1.07,.56],[1,.24],[.66,0]],c:[.02,.5],fold:[2,1.9,1.85,1.95,2.2,1.95,1.85,1.9,2],seed:7,beam:0},volt:{bow:[.03,-.05],poly:[[-.5,0],[-.98,.44],[-.54,.56],[-.66,1.18],[.24,.84],[1,.7],[.6,.4],[.72,0]],c:[0,.47],fold:[2,1.75,1.9,1.6,1.7,1.9,1.9],seed:11,beam:1},fire:{bow:[-.07,.1],poly:[[-.66,0],[-.98,.34],[-.8,.84],[-.42,.62],[-.06,1.24],[.34,.7],[.66,1],[.94,.38],[.68,0]],c:[.02,.4],fold:[1.9,1.7,1.8,1.6,1.6,1.8,1.7,2],seed:5,beam:2},water:{bow:[-.06,-.12],poly:[[-1.3,0],[-1.36,.2],[-1.02,.44],[-.52,.46],[-.04,.6],[.5,.7],[1,.56],[1.36,.24],[1.26,0]],c:[0,.32],fold:[2.1,1.95,2.1,2.2,2.1,1.95,1.9,2.1],seed:3,beam:3},grass:{bow:[-.1,-.06],poly:[[-.24,0],[-.58,.28],[-.68,.62],[-.44,.98],[.1,1.36],[.46,.98],[.68,.62],[.58,.28],[.24,0]],c:[0,.56],fold:[1.9,1.75,1.6,1.7,1.7,1.6,1.75,1.9],seed:9,beam:4},mind:{bow:[.035,-.03],poly:[[-.34,0],[-.8,.34],[-1.24,.62],[-.62,.88],[0,1.12],[.62,.88],[1.24,.62],[.8,.34],[.34,0]],c:[0,.56],fold:[1.95,1.85,1.8,1.7,1.7,1.8,1.85,1.95],seed:13,beam:5}},l1={bow:[.055,-.095],poly:[[-.52,0],[-.74,.34],[-.46,.74],[.1,1.06],[.5,.7],[.7,.3],[.54,0]],c:[.02,.5],fold:[2.15,1.95,1.7,1.75,1.95,2.15],seed:17},Ja={D:{t4:{f:1500,hy:712,eye:.62,z:5.6},push:{f:1560,hy:722,eye:.62,z:5},end:{f:1600,hy:690,eye:.24,z:4.9},size:[3.3,6.7],sizeB:[3.9,7.5],third:{x:800,y:476,px:346},slit:[2.7,8.3],mon:{x:566,y:446,px:392,d:11},hold:{x:816,y:470,px:300,d:12,ry:-.3},art:{x:720,y:478,px:404},last:{x:720,px:440,ry:-.2}},M:{t4:{f:1e3,hy:594,eye:.9,z:5.6},push:{f:1040,hy:594,eye:.9,z:5.2},end:{f:1e3,hy:632,eye:.17,z:5.6},size:[2.45,8.6],sizeB:[2.6,9.2],third:{x:206,y:446,px:304},slit:[2.26,10.2],mon:{x:150,y:482,px:344,d:11},hold:{x:268,y:398,px:250,d:12,ry:-.3},art:{x:195,y:420,px:318},last:{x:195,px:312,ry:-.18}}},tm=(i,[e,t],n,s=em[i].beam)=>{let r={...n?l1:em[i],beam:s};return{...r,poly:r.poly.map(([a,o])=>[a*e,o*t]),c:[r.c[0]*e,r.c[1]*t]}};import{N as Li,acts as Th,calm as In,gather as u1,say as nm,set as Qs,title as im,ui as fn,verdict as h1}from"/kv-reveal/shelf.js";import{tear as d1}from"/kv-reveal/order.js";import{buzz as qr,play as pn}from"/kv-reveal/sound.js";var f1=()=>{let i=new On(new Uint8Array(4),1,1);return i.needsUpdate=!0,i},mm=performance.now(),ts=new URLSearchParams(location.search),Vh=ts.has("clock");var nr=[{dpr:2,refl:.6,taps:16,msaa:4,mesh:1,rays:36},{dpr:1.5,refl:.45,taps:9,msaa:4,mesh:.62,rays:24},{dpr:1.1,refl:.35,taps:6,msaa:2,mesh:.62,rays:16}],wn={high:0,mid:1,low:2}[ts.get("tier")]??(matchMedia("(pointer: coarse)").matches&&(navigator.hardwareConcurrency||8)<=6?1:0),er=Ht.find(i=>i.art)??null,ro=()=>window.fall(D.phase==="tear"?D.auto?0:void 0:D.phase==="all"?Ht.length:D.i),Ut=new mc({antialias:!1,powerPreference:"high-performance"});Ut.autoClear=!0;document.body.prepend(Ut.domElement);Ut.domElement.setAttribute("aria-hidden","true");Ut.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),ro()});var p1=new Br(Ut),[m1,g1,x1,v1,_1,y1,OE,M1,S1,b1,Nc,w1,E1]=await Promise.all([vc("sky"),vc("floor"),vc(`pack${Ac}`),_c("day"),_c("dusk"),_c("night"),_s("public/data/press-aux.webp",!1),_s(`public/data/pack-color${Ac}.webp`),_s(`public/data/pack-rm${Ac}.webp`,!1),_s(wh(Ht[0].id)),er?np(er.art):f1(),_s("public/data/card-back.webp"),_s("public/data/card-back-n.webp",!1),document.fonts.ready]),sm=performance.now(),fi=er?.live?await Yp(Ut,er.live,{size:[Nc.image.width,Nc.image.height],px:wn?640:960,moves:In?null:er.moves,msaa:nr[wn].msaa}).catch(()=>null):null,Gh=fi?.texture??Nc,ja=0,Ah=i=>p1.fromEquirectangular(i).texture,so={day:Ah(v1),dusk:Ah(_1),night:Ah(y1)},Wh={sky:yc(Ut,m1,{size:[bc[2],bc[3]]}),floor:yc(Ut,g1,{size:[Es[2],Es[3]]}),pack:yc(Ut,x1,{size:[Ks,Ii]})},Xr=(...i)=>({value:new U(...i)}),Di=(...i)=>({value:new Je(...i)}),mt=(i=0)=>({value:i}),Ft={eA:{value:so.day},eB:{value:so.dusk},eK:mt(),uMir:mt(1),eYaw:mt(),uGlow:mt(),uEye:Xr(),uLine:{value:Array.from({length:4},()=>new Je)},uGold:Xr(...Zn.core),uGreen:Xr(...Zn.edge.map(i=>i*1.15+.01)),uDark:mt()},rt={uFlat:mt(),uFold:mt(1),uWaveT:mt(-1),uWaveX:mt(),uWaveA:mt(.1),uPush:mt(),uLift:Di(0,0,5,.16),uCen:Di(0,4,4,4),tSky:{value:Wh.sky},tRad:{value:null},skyBox:Di(...bc),uBoxR:Di(Ji[0],Ji[1],.5,0),uRough:mt(.32),uDim:mt(1),uDayL:mt(),uKnee:mt(),uTime:mt(),uMon:Di(0,4,8,8),tMon:{value:Gh},uCrease:Di(),uCreaseH:mt(),uRibPx:mt(11),uPx:mt(2),uFront:mt(),uCrum:mt(),uOpenK:mt(),uLit:mt(),uShade:mt(),uHole:mt(),uLeak:mt(),uTint:Di(1,1,1,0),uHolo:mt(),uHue:mt(),tHole:{value:null},uHoleB:Di(0,0,1,1),uSpot:Di(0,0,-12,0)},Dh=()=>Math.max(0,innerHeight-fn.acts.getBoundingClientRect().bottom-14),gm=()=>{let i=Qp(innerWidth,innerHeight,Dh(),innerHeight-Dh()-fn.title.getBoundingClientRect().top);i.scene=i.tall?Ja.M:Ja.D,i.rw=i.tall?390:1440;let e=i.view(i.t1);return i.zc1=e.z-Bt*e.f/(i.cardPx*i.s),i},we=gm(),ns=new ci,xm=new lt({side:wt,uniforms:{...Ft,...rt},vertexShader:up,fragmentShader:wc(bs,Ss,!1)}),ir=new ht(new Nt,xm),$r=new ht(ir.geometry,xm);ir.frustumCulled=$r.frustumCulled=!1;ns.add(ir,$r);var mn={uTime:rt.uTime,uEye:Ft.uEye,uMode:mt(),uDay:mt(),uOpen:mt(1),uSun:Di(0,1,1,1),uFam:{value:0},uMir:Ft.uMir,uCore:Xr(...Zn.core),uEdge:Xr(...Zn.edge),uDeep:Xr(...Zn.deep)},Uc=new ht(new tn(260,110),new lt({side:wt,uniforms:mn,vertexShader:"varying vec3 vW; uniform float uMir; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; w.y*=uMir; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:sp(Ss)}));Uc.position.set(0,30,sn-30);Uc.renderOrder=5;Uc.frustumCulled=!1;ns.add(Uc);var T1={transparent:!0,depthWrite:!1,side:wt,blending:Bn,blendSrc:An,blendDst:Fn,blendSrcAlpha:gs,blendDstAlpha:Fn},ar=vp(Ft,rt),gt=wp(Gh,mn),sr=Mp(mn),Sn=Ep(Ft,Zn,wn?150:260);gt.scene.add(sr.mesh,sr.puff);ns.add(ar.mesh,gt.mirror,Sn.mesh);ar.mesh.visible=!1;var qh={uHalf:mt(4),uAmt:mt(),uAt:{value:new _e},uTime:rt.uTime,uMir:Ft.uMir,uCore:mn.uCore,uEdge:mn.uEdge},Jr=new ht(new tn(40,9).translate(0,4.4,0),new lt({...T1,uniforms:qh,vertexShader:rp,fragmentShader:ap(Ss)}));Jr.renderOrder=7;Jr.frustumCulled=!1;Jr.position.z=sn-1.1;ns.add(Jr);var Yt=lp(Ft,{map:M1,rm:S1,relief:Wh.pack}),pi=Ht.map((i,e)=>yp(Ft,e?null:b1,[w1,E1],{fin:i.fin}));ns.add(Yt.group,...pi.map(i=>i.group));pi.forEach((i,e)=>{if(i&&!Ht[e].art)return;let t=Ht[e],n=i.P;n.tMon.value=Gh,n.tSil.value=Sp(Nc.image,t.from)});var A1=Ht.map((i,e)=>e?_s(wh(i.id)).then(t=>{pi[e].paint(t),Ut.initTexture(t),i.ok=!0}):(i.ok=!0,null)),rm={type:nn,magFilter:Tt,minFilter:yn,generateMipmaps:!0},Ic,eo,Lc,Kt=cp(Ft,{refl:null,depth:null,relief:Wh.floor});ns.add(Kt.mesh);var tr=new lt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},o:{value:new _e},n:{value:32},k:mt(),uTime:rt.uTime},vertexShader:Ms,fragmentShader:"precision highp float; uniform sampler2D t; uniform vec2 o; uniform int n; uniform float k,uTime; varying vec2 u; void main(){ vec3 c=vec3(0.); if(k>.001){ vec2 d=(o-u)*.82; float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))),w=1.,W=0.; for(int i=0;i<36;i++){ if(i>=n) break; float s=(float(i)+j)/float(n); vec4 q=textureLod(t,u+d*s,2.5); float v=1.-4.*q.a*(1.-q.a); c+=min(q.rgb,vec3(2.5))*q.a*w*v; W+=w*v; w*=pow(.10,1./float(n)); } c/=max(W,.05); float a=atan(u.y-o.y,(u.x-o.x)*1.6); c*=k*(.86+.16*sin(a*13.+uTime*.3)*sin(a*5.-uTime*.2)); } gl_FragColor=vec4(c,1.); }"}),di=new lt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},y:{value:null},e:mt(1),b:mt(.2),w:mt(0),l:mt(0),g:mt(.13)},vertexShader:Ms,fragmentShader:`precision highp float; uniform sampler2D t,y; uniform float e,b,w,l,g; varying vec2 u; ${ip} vec3 br(float l){ return max(textureLod(t,u,l).rgb-.95,0.)*.5; }
  void main(){ vec3 c=textureLod(t,u,0.).rgb; c+=texture2D(y,u).rgb+(br(3.)+br(4.5)+br(6.))/3.*b; c=neutral(c*e); c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c)); c=c+.26*c*(1.-c)*(c-.5)*2.-.012*(1.-c); c*=(1.-w*smoothstep(.80,1.,u.y))*(1.-l*smoothstep(g+.04,g,u.y)); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(c+(n-.5)/255.*1.5,1.); }`}),bn=new hn;bn.matrixAutoUpdate=!0;var to=.25,no=90;Kt.P.nf.value.set(to,no);var vm=(i,e=0,t=0,n=0)=>{bn.position.set(e,i.eye+t,i.z),bn.rotation.set(0,n,0),bn.updateMatrixWorld(!0);let s=bn.projectionMatrix.elements;s.fill(0),s[0]=2*i.f/we.W,s[5]=2*i.f/we.H,s[9]=-(1-2*i.hy/we.H),s[10]=-(no+to)/(no-to),s[11]=-1,s[14]=-2*no*to/(no-to),bn.projectionMatrixInverse.copy(bn.projectionMatrix).invert(),Ft.uEye.value.copy(bn.position),Kn=i},Kn,Nh=(i,e,t)=>Object.fromEntries(Object.keys(i).map(n=>[n,Te(i[n],e[n],t)])),Fc=(i,e,t,n,s=new U)=>s.set((e-we.W/2)*n/i.f,i.eye+(i.hy-t)*n/i.f,i.z-n),gi=i=>{let e=i.clone().applyMatrix4(bn.matrixWorldInverse);return[we.W/2+e.x*Kn.f/-e.z,Kn.hy-e.y*Kn.f/-e.z]},R1=()=>{let i=nr[wn],e=Math.min(+ts.get("dpr")||devicePixelRatio,i.dpr),t=Math.round(we.W*e),n=Math.round(we.H*e),s=Math.round(t*i.refl),r=Math.round(n*i.refl);for(let a of[Ic,eo,Lc])a?.depthTexture?.dispose(),a?.dispose();Ut.setPixelRatio(e),Ut.setSize(we.W,we.H),Ic=new Dt(t,n,{...rm,samples:i.msaa}),eo=new Dt(s,r,{...rm,depthTexture:new ui(s,r,Yn)}),Lc=new Dt(t>>2,n>>2,{type:nn,magFilter:Tt,minFilter:Tt,depthBuffer:!1}),Kt.P.t.value=eo.texture,Kt.P.d.value=eo.depthTexture,Kt.P.r.value.set(t,n),Kt.P.uTaps.value=i.taps,tr.uniforms.t.value=di.uniforms.t.value=Ic.texture,tr.uniforms.n.value=i.rays,di.uniforms.y.value=Lc.texture,rt.uPx.value=e,window.tier=wn,window.size=[t,n,e]},Cc=null,Pc=null,am="",Fh="",Xh=i=>{let e=Ht[i];if(!e||e.tier<2)return;C1(i);let t=`${i}${we.tall}${nr[wn].mesh}`;if(t===Fh)return;Fh=t;let n=mp(we.shape);ar.set(gp({...we.shape,edge:n})),Pc?.dispose(),Pc=hp(Ut,n.line,wn?448:640),rt.tHole.value=Pc.texture,rt.uHoleB.value.set(...Pc.box),Cc?.dispose(),Cc=dp(Ut,{...we.shape,size:wn?1024:1536}),rt.tRad.value=Cc.texture,rt.uBoxR.value.w=Cc.at[1]},C1=i=>{let e=Ht[i];we.scene=rr(i).scene(we.tall?Ja.M:Ja.D),we.shape=tm(e.fam,we.scene.size,e.tier<3||e.grade.slit,e.beam),ar.cut({...we.shape,size:we.scene.size})},Oc=()=>{di.uniforms.g.value=(Dh()+106)/we.H;let i=`${we.tall}${nr[wn].mesh}`;i!==am&&(am=i,rt.uRibPx.value=we.tall?7:11,ir.geometry.dispose(),$r.geometry.dispose(),ir.geometry=_h(we.rips,nr[wn].mesh),$r.geometry=_h(we.rips,.38)),R1(),Fh="",Xh(D.i)},Rh=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2;var Lt=(i,e,t)=>Math.min(1,Math.max(0,(i-e)/(t-e))),Rs=i=>.5-.5*Math.cos(Math.PI*i),Fi={l:yh(1),r:yh(-1)},D={phase:"tear",t:0,time:0,pl:0,pr:0,dl:0,dr:0,drag:null,tug:0,tugV:0,t1:0,tn:0,i:0,side:"l",off:null,all:0,beat:null},Ch=new U,Ph=new ut,ii=new U,Ih=new U,Jt=Ks,es=.588,Ui=new U,om=new en,P1=new U(0,1,0),Lh={forward:[.8,1.38],fall:[.7,1.38],pack:[.46,1.24]},I1=()=>Math.min(1,(D.pl+D.pr)/Jt),Bc=()=>we.pack.f*we.s/(we.pack.z-we.packZ),mi=()=>D.phase==="tear",Uh=[{on:!0}],L1=[],rr=i=>L1[i]??=Np({L:()=>we,S:rt,U:Ft,B:mn,FU:qh,PM:di,RM:tr,E:so,gr:Kt,mist:Jr,skies:Uh,rift:ar,being:gt,flakes:sr,card:pi[i],mon:Ht[i],lens:vm,spot:(e,t,n,s,r)=>Fc({...e},t,n,s,r),project:gi,mixV:Nh,contact:(...e)=>Gr(...e),calm:In,st:D,alive:fi,dpr:()=>Math.max(devicePixelRatio,we.tall?3:1)}),Zr=(i=D.i)=>Ht[i].tier>1,Ps=()=>(D.phase==="open"?D.t1:D.phase==="next"?D.tn:-9)-$p(!D.i,Ht[D.i].tier),zc=(i=D.i)=>Zr(i)?rr(i).end:js[Ht[i].tier].end,D1=()=>Zr()?rr(D.i).named:js[Ht[D.i].tier].name,ao=()=>(D.phase==="open"||D.phase==="next")&&Ps()>zc(),Oh=.42,Bh=new Set,hi=(i,e,t)=>{e&&!Bh.has(i)&&(Bh.add(i),D.mute||t())};Oc();addEventListener("resize",()=>{innerWidth&&innerHeight&&(we=gm(),Oc())});var Yr=!1,oo=()=>{if(!Yr){window.asked=!0;return}mi()&&!D.auto&&(In?(D.pl=Jt-D.pr,_m()):D.auto=.001)},_m=()=>{d1(),D.phase="open",D.t1=0,D.drag=null,Fi.l.release(),Fi.r.release(),pn("rip"),qr(18);let i=gi(Ui.copy(Yt.group.position));Sn.burst(Yt.group.position.x,Yt.group.position.y+es-.02,we.packZ+.06,.62)},ym=async()=>{if(!ao()||D.i===Ht.length-1||D.wait)return;let i=D.i+1;pn("tap"),Ht[i].ok||(D.wait=!0,fn.acts.firstChild?.setAttribute("aria-busy","true"),await A1[i].catch(ro),D.wait=!1),D.was={i:D.i,t:Ps()},D.phase="next",D.i=i,D.tn=Zr(i-1)&&!In?-Oh:0,D.tn===0&&(Xh(i),pn("rise"))},lm=()=>{if(mi()||D.phase==="all"||D.leaving)return;D.leaving=!0,pn("tap");let i=D.i+(Ps()>(Zr()?rr(D.i).T.burst+.4:js[Ht[D.i].tier].flip[1])?1:0),e=Zr()&&Ps()>0,t=()=>{D.phase="all",D.all=0};e?setTimeout(t,380):t(),u1({seen:i,onTurn:n=>{n.tier>1&&Sn.burst(0,1.1,.4,.3+.12*n.tier)},onBest:n=>{D.beat={t:0,k:n.tier/4},bm(Ht.find(s=>s.u===n.u)),kh=null,Sn.burst(0,1,.6,.4+.15*n.tier),qr([30,40,12])}})},Yh=()=>{let i=Ps();if(D.phase==="tear"||D.phase==="all"||ao()||i<.05)return;let e=zc()-i+.001;D.mute=!0,D.phase==="open"?D.t1+=e:D.tn+=e;let t=Ht[D.i];for(let n of["hold","turn","burst","land","show","mote"])Bh.add(n+D.i);D.mute=!1,pn("show",t.tier,t.grade?.key)};fn.open.onclick=oo;var Ni=fi?.moves.star?Object.assign(document.createElement("button"),{type:"button",className:"foe t",innerHTML:"<span>Toque para atacar</span>"}):null,N1=["blades","star","kick"],cm=0;Ni&&(Ni.setAttribute("aria-label",`Fazer ${er.name} atacar`),Ni.dataset.on="false",Ni.inert=!0,fn.title.before(Ni),Ni.onclick=()=>{if(D.move)return;let i=N1[cm++%3];D.move={name:i,t:D.time,id:cm},Ni.dataset.used="true",i!=="star"&&pn(i),qr(12)});var F1=(i,e)=>{if(!Ni)return;let t=i===er&&ao()&&!e&&!D.off&&!D.leaving&&D.phase!=="all"&&Ps()>zc()+.5;if(Qs(Ni,t),!t)return;let n=gi(gt.flat.position),s=gt.flat.scale.y*Kn.f/(Kn.z-gt.flat.position.z),r=s*.62,a=Math.max(54,n[1]-s*.4);Ni.style.cssText=`left:${(n[0]-r/2).toFixed(1)}px;top:${a.toFixed(1)}px;width:${r.toFixed(1)}px;height:${(n[1]+s*.4-a).toFixed(1)}px`};addEventListener("pointerdown",i=>{if(!(!Yr||i.target.closest("button,a,dialog,.sum"))){if(!mi())return Yh();if(In){Mm(i.clientX,i.clientY)&&oo();return}D.drag={x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY,side:null,id:i.pointerId}}});addEventListener("pointermove",i=>{D.px=i.clientX/innerWidth-.5,D.py=i.clientY/innerHeight-.5;let e=D.drag;if(!(!e||i.pointerId!==e.id)&&(e.x=i.clientX,e.y=i.clientY,!e.side&&Math.abs(e.x-e.x0)>5&&(e.side=e.x>e.x0?"l":"r",e.base=e.side==="l"?D.dl:D.dr,(e.side==="l"?D.pl:D.pr)>.02))){let n=gi(Ui.copy(Fi[e.side].x[Xt-1]).applyMatrix4(Yt.group.matrixWorld));e.ox=n[0]-e.x0,e.oy=n[1]-e.y}});var zh=()=>{D.drag=null},Mm=(i,e)=>{let t=Bc(),n=gi(Ui.copy(Yt.group.position));return Math.abs(i-n[0])<Jt*t*.5+28&&Math.abs(e-n[1])<Ii*t*.55};addEventListener("pointerup",i=>{let e=D.drag;e&&!e.side&&mi()&&Math.abs(i.clientY-e.y0)<8&&Mm(i.clientX,i.clientY)?(zh(),"tap"in document.documentElement.dataset||oo()):(zh(),e?.side&&mi()&&Math.max(D.dl,D.dr)>Jt*.5&&(D.auto=.4))});addEventListener("pointercancel",zh);var Sm=i=>Math.max(0,i-.15*Jt*Math.sin(Math.PI*Math.min(1,i/(.95*Jt)))),U1=i=>{let e=D.pl+D.pr,t=Bc();if(D.auto){D.auto+=i;let r=D.pl>=D.pr?1:-1,a=gi(Ui.set(Yt.group.position.x,Yt.group.position.y+es,we.packZ))[1],o=we.sx(we.packX)-r*Jt/2*t;D.drag={side:r>0?"l":"r",base:0,x0:o,x:o+r*Jt*t*Rs(Math.min(1,D.auto/.85)),y:a-26*Math.sin(Math.PI*Math.min(1,D.auto/.85))}}let n=D.drag,s=0;if(n?.side){let r=n.side==="l"?1:-1,a=Math.max(0,n.base+(n.x-n.x0)*r/t);r>0?D.dl=Math.max(D.dl,a):D.dr=Math.max(D.dr,a);let o=Sm(a),l=1-Math.exp(-i*16);r>0?D.pl+=Math.max(0,o-D.pl)*l:D.pr+=Math.max(0,o-D.pr)*l,s=r}if(n||(D.dl=Math.max(0,um(D.pl)),D.dr=Math.max(0,um(D.pr))),D.tugV+=((s*.045-D.tug)*90-D.tugV*11)*i,D.tug+=D.tugV*i,i>0){let r=Math.min(1,Math.max(0,(D.pl+D.pr-e)/i/1.6));D.v=Te(D.v??0,r,.4),D.v>.02&&pn("tear",D.v,i)}if(D.pl+D.pr>=Jt*.93){D.side=n?.side??"l";let r=Jt-D.pl-D.pr;D.side==="l"?D.pl+=r:D.pr+=r,_m()}},um=i=>{let e=0,t=Jt;for(let n=0;n<20;n++){let s=(e+t)/2;Sm(s)<i?e=s:t=s}return e},O1=i=>{let e=Bc(),t=(we.W/2-14)/e,n=1.15/(we.pack.z-we.packZ),s=D.drag,r=Yt.P.uFront.value,a=-Ii/2+.02;D.phase!=="tear"&&!Fi.l.loose&&(Fi.l.release(),Fi.r.release());let o=D.phase!=="tear",l=Math.max(1,Math.min(4,Math.round(i*240)));for(let[c,u,p,d]of[["l",1,D.pl,0],["r",-1,D.pr,Xt]]){if(p<=.004)continue;let h=Fi[c],f=u>0?-Jt/2+p:Jt/2-p,v=null;if(!o&&s?.side===c){Ph.copy(Yt.group.matrixWorld).invert(),Ih.copy(bn.position).applyMatrix4(Ph);let m=Math.exp(-Math.abs(s.x-s.x0)/70);Ch.set((s.x+(s.ox??0)*m-we.W/2)/Kn.f,(Kn.hy-s.y-(s.oy??0)*m)/Kn.f,-1).transformDirection(Ph);let x=.1;for(let R=0;R<4;R++){let y=(x-Ih.z)/Ch.z;ii.copy(Ih).addScaledVector(Ch,y);let g=ii.x-f,w=ii.y-es,F=.42*p;x=Math.sqrt(Math.max(4e-4,F*F-g*g-w*w))}let M=ii.x-f,b=ii.y-es,E=Math.hypot(M,b,ii.z);if(E>p*.97){let R=p*.97/E;ii.set(f+M*R,es+b*R,ii.z*R)}{let R=t*(1-Math.max(0,ii.z)*n);ii.x=Math.min(R,Math.max(-R,ii.x))}v=ii}if(i>0)for(let m=0;m<l;m++)h.step(i/l,{front:f,y:es,length:p,finger:v,floor:a,bound:o?t-.02:t,shift:Yt.group.position.x,near:n,wind:0});for(let m=0;m<Xt;m++)Yt.rope[d+m].copy(h.x[m])}r.set(D.pl,D.pr),Yt.P.uWide.value[0].copy(Fi.l.wide),Yt.P.uWide.value[1].copy(Fi.r.wide),Yt.P.uLoose.value=+o},hm=(i,e,t,n,s=-.03)=>{i.rotation.set(s,n,0),i.position.set(e,Bt/2*Math.cos(s)+Qi/2,t)},Gr=(i,e,t,n,s)=>{Kt.P.uC.value[i].set(e.position.x,e.position.z,t,e.rotation.y),Kt.P.uCh.value[i].set(Math.max(0,n),s,0,0)},bm=i=>{Ft.uGold.value.set(...i.core),Ft.uGreen.value.set(...i.edge.map(e=>e*1.15+.01)),mn.uCore.value.set(...i.core),mn.uEdge.value.set(...i.edge),mn.uDeep.value.set(...i.deep),Sn.P.uA.value.set(...i.spark??Zn.spark)},kh=null,B1=i=>{kh!==i&&(kh=i,bm(i))},$h=i=>{D.time+=i,gt.move=null,gt.turned=0;{let Z=1-Math.exp(-i*7);gt.look.x+=((D.px||0)-gt.look.x)*Z,gt.look.y+=((D.py||0)-gt.look.y)*Z}rt.uTime.value=Sn.P.uClock.value=D.time;let e=D.time,t=In?100:1;if(mi())U1(i);else if(D.phase==="open")D.t1+=i*t;else if(D.phase==="next"){let Z=D.tn;D.tn+=i*t,Z<0&&D.tn>=0&&(Xh(D.i),pn("rise"))}else D.all+=i;Sn.P.uT.value>=0&&(Sn.P.uT.value+=i,Sn.P.uT.value>4&&(Sn.P.uT.value=-1)),D.beat&&(D.beat.t+=i,D.beat.t>3&&(D.beat=null));let n=D.phase==="next"&&D.tn<0,s=n?D.was.i:D.i,r=Ht[s],a=pi[s],o=n?D.was.t+Oh+D.tn:Ps(),l=r.tier>1,c=r.tier,u=s===0&&(D.phase==="tear"||D.phase==="open"),p=D.phase==="all",d=D.phase==="tear"?0:D.phase==="open"?D.t1:99,h=D.phase==="next"&&!n?D.tn:99,f=l&&!p?Math.max(0,o):0,v=I1(),m=Lt(d,.05,1.25),x=In?0:1,M=D.phase==="tear"?.42*v:Math.max(.42,Te(.42,1,Rs(m))),b=we.view(we.pack),E=we.view(we.rise),R=we.view(we.t1),y=Rh(Lt(d,0,.56)),g=Rs(Lt(d,.7,1.44)),w=Nh(Nh(b,E,D.phase==="tear"?.1*st(.6,1,v):Te(.1,1,y)),R,g);vm(w),Ft.eA.value=so.day,Ft.eB.value=so.dusk,Ft.eK.value=st(.02,.96,M),B1(f>.55?r:Zn);let F=st(.1,1,M),P=Fc(R,we.sx(we.cardX),0,R.z-we.zc1,Ui).x*4;Ft.uDark.value=F,rt.uDim.value=Te(1,.7,F),rt.uDayL.value=.36*(1-st(0,.8,M)),rt.uKnee.value=0,rt.uRough.value=Te(.34,.3,F),Kt.P.uFloor.value=Te(1,.86,F),Kt.P.uSpread.value=Te(.2,.05,F),Kt.P.uFar.value=0,Kt.P.uFog.value.w=0,rt.uFlat.value=0,rt.uFold.value=1,rt.uLift.value.set(M*we.lift+.02,P,5,.16),Ft.uGlow.value=0,rt.uPush.value=rt.uCrum.value=rt.uOpenK.value=rt.uLit.value=rt.uShade.value=rt.uHole.value=rt.uLeak.value=rt.uTint.value.w=rt.uHolo.value=rt.uCreaseH.value=rt.uCrease.value.w=0,mn.uDay.value=st(0,.72,M),mn.uOpen.value=1,mn.uSun.value.set(P,1,.7,.55),qh.uAmt.value=0,Jr.visible=!1,Ft.eYaw.value=0,rt.uWaveT.value=-1,Kt.P.uWave.value.z=-1,tr.uniforms.k.value=0,mn.uFam.value=Zn.beam,mn.uMode.value=.9*st(.1,.9,v),mn.uSun.value.w=.55+.35*Math.sin(e*.7)*.3;let N=Yt.group,H=(we.sx(we.packX)-we.W/2)*(we.pack.z-we.packZ)/(we.pack.f*we.s),O=ws*Ii,k=Rh(Lt(d,...Lh.pack)),G=Kn.z-we.packZ,Y=k*(we.W/Kn.f*G*.5+H+Jt*.8+1.5);N.visible=d<1.86,N.visible&&(N.position.set(H+D.tug*.3-Y,Ii/2+.012,we.packZ),N.rotation.set(.055*st(.5,1,v),.55*k+D.tug*1.6+.26*(1-st(0,.55,v))+.08*Math.sin(e*.55)*(1-v)*x*(D.drag?.3:1),-D.tug*.35),N.updateMatrixWorld(!0),Yt.P.uMouth.value=Te(.35*v,1,Lt(d,0,.25)),Yt.P.uWhole.value=st(0,.3,d),O1(i));{let Z=(D.phase==="tear"?st(.02,.5,v):1-Lt(d,.5,1.2))*(.85+.15*Mn(e*6,3)),ee=N.position.y+es-.03,xe=we.packZ+.05,C=N.position.x-Jt/2;Ft.uLine.value[0].set(C,ee,xe,D.pl>.01?1:0),Ft.uLine.value[1].set(C+Math.max(.03,D.pl),ee,xe+.03,.05),Ft.uLine.value[2].set(C+Jt,ee,xe,D.pr>.01?1:0),Ft.uLine.value[3].set(C+Jt-Math.max(.03,D.pr),ee,xe+.03,.05),Ft.uGlow.value=N.visible?1.5*Z:0}Gr(0,N,Jt*.48,0,N.visible?.9:0),Kt.P.uCh.value[1].y=Kt.P.uCh.value[2].y=Kt.P.uCh.value[3].y=0;let A=(Z,ee)=>hm(Z,(we.sx(we.cardX)-we.W/2)*(R.z-we.zc1)/R.f,we.zc1,ee);pi.forEach(Z=>{Z.group.visible=!1});let V=a.group,W=a.P,$=l?0:Zp(o,c);if(W.uLip.value.y=0,W.uLevel.value=1,W.uSheen.value=-9,W.uStudio.value=W.uRim.value=0,W.uHeat.value=.25+(c===1?1.3*Math.sin(Math.PI*Lt(o,0,.9)):.5*Math.sin(Math.PI*Lt(o,0,.4))),l||(W.uFinK.value=1,W.uSweep.value=0),V.scale.setScalar(1),u){let Z=.085*st(.56,.94,v),ee=Rh(Lt(d,0,.56)),xe=.028+Z,C=O+Bt/2+.055,ce=we.zc1;if(V.visible=v>.3,V.scale.setScalar(Te(.955,1,st(.56,.9,d))),W.uLip.value.set(N.position.y+(ws-.5)*Ii-.004,D.phase==="tear"?1:1-Lt(d,.42,.56)),V.visible){let me=(we.sx(we.cardX)-we.W/2)*(R.z-ce)/R.f,de=Rs(Lt(d,...Lh.forward)),he=Lt(d,...Lh.fall)**1.75,Ie=d-1.38,Qe=Ie>0?Math.exp(-Ie*7)*Math.sin(Ie*26)*.035*x:0,Ce=Te(.622+xe,C+.012,D.phase==="tear"?0:ee),Ue=D.phase==="tear"?1:1-Rs(Lt(d,.56,.86));hm(V,0,0,0);let Ee=V.position.y;V.position.set(Te(H,me,de),Te(Ce,Ee,he),Te(we.packZ,ce,de)),V.rotation.set(-.03*he+Qe,Math.PI*(1-$)+we.cardRy*de,0),Ue>0&&(Ui.set(0,Ce-Ii/2-.012,-.0026).applyQuaternion(N.quaternion).add(N.position),V.position.lerp(Ui,Ue),om.setFromAxisAngle(P1,Math.PI).premultiply(N.quaternion),V.quaternion.slerp(om,Ue))}W.uSheen.value=d<1.4?Te(-.4,1.7,Lt(d,.75,1.5)):-9,Gr(1,V,kn*.48,Math.max(0,V.position.y-Bt/2),d>.5?.9*Lt(d,.7,1.4):0)}else if(!p&&(V.visible=!0,A(V,we.cardRy),h<99)){if(D.was&&Ht[D.was.i].tier<2){let xe=pi[D.was.i];A(xe.group,we.cardRy),jp(we,xe,R,we.zc1,h),Gr(0,xe.group,kn*.48,0,.9*(1-Lt(h,.2,.5)))}let Z={x:V.position.x,y:V.position.y,z:V.position.z,ry:we.cardRy};V.visible=h>Rc.fly[0]-.05;let ee=Jp(H1,a,h,{V:R,end:Z,midX:P,f:$,amp:x});Gr(1,V,kn*.48*(.6+.4*ee.k),ee.y,.9*Lt(ee.k,.4,1))}if(!l&&!p&&o>0){let Z=js[c],ee=o-Z.land,xe=Kp(o,c)*x;V.position.y+=xe,V.rotation.x+=ee>0?Math.exp(-ee*9)*Math.sin(ee*28)*.03*x:0,c&&o<Z.flip[1]&&(V.rotation.z+=.012*Mn(e*14,4)*Lt(o,0,.5)*x),o>Z.end&&(V.rotation.y+=(D.px||0)*.18*x*Lt(o,Z.end,Z.end+.4)),xe>.002&&Gr(1,V,kn*.48,xe,.9),W.uSheen.value=Te(-.4,1.7,Lt(o,Z.flip[1]-.05,Z.flip[1]+.85)),r.shine&&(W.uSweep.value=Te(-.25,.75,Lt(o,Z.flip[1]-.1,Z.flip[1]+1.1)));let C=c?Rs(Lt(o,.05,.9)):.35*Rs(Lt(o,0,.5));rt.uLift.value.x=Te(rt.uLift.value.x,we.tall?Ka.M:Ka.D,C*.8),mn.uOpen.value=1+.6*C,c&&(rt.uCrease.value.set(P+1.2,.1,26*C,1.15*C),rt.uCreaseH.value=C,rt.uDim.value=Te(rt.uDim.value,.6,C),mn.uSun.value.w=.55+.7*Math.exp(-Math.max(0,o-.9)*2)*C)}if(p){let Z=st(0,.6,D.all),ee=D.beat?Math.exp(-D.beat.t*2)*st(0,.06,D.beat.t)*D.beat.k:0;rt.uLift.value.x=Te(we.lift,we.tall?Ka.M:Ka.D,Z)*(1+.5*ee),rt.uDim.value=.6,mn.uOpen.value=1.3+2.4*ee,D.beat&&!In&&(rt.uWaveT.value=D.beat.t,rt.uWaveX.value=0,rt.uWaveA.value=.5*D.beat.k)}if(di.uniforms.e.value=Te(.96,1.02,F),di.uniforms.b.value=.13,di.uniforms.w.value=.34*F,di.uniforms.l.value=we.tall?.42*Rs(Lt(o,.1,.8))*(p?0:1):0,l&&!p&&rr(s)(f,{V1:R,midX:P,amp:x,time:e}),l&&f>0&&!p||(ar.mesh.visible=gt.flat.visible=gt.mirror.visible=sr.mesh.visible=sr.puff.visible=!1,rt.uSpot.value.w=Kt.P.uSpot.value.w=0),D.off){let Z=D.off;Z.t+=i;let ee=In?1:Lt(Z.t,.05,.62),xe=ee*ee*(1.4-.4*ee),C=gi(V.position),ce=fn.purse.getBoundingClientRect(),me=Kn.z-V.position.z;gt.P.uIn.value*=1-ee,V.visible=ee<1,Fc(Kn,Te(C[0],ce.left+ce.width/2,xe),Te(C[1],ce.top+ce.height/2,xe)-60*we.s*Math.sin(Math.PI*ee),me,V.position),V.scale.multiplyScalar(1-.94*xe),V.rotation.y+=9*xe,V.rotation.z+=.5*xe;for(let de of[1,2])Kt.P.uCh.value[de].y*=1-Lt(Z.t,0,.2)}n?di.uniforms.e.value*=1-st(-Oh,-.04,D.tn):D.phase==="next"&&D.was&&Ht[D.was.i].tier>1&&(di.uniforms.e.value*=st(0,.4,D.tn)),Sn.P.uAir.value=Te(.45*v,1,Lt(d,0,1)),Sn.P.uAt.value.set(P/4,we.tall?.9:.7,we.zc1),Sn.mesh.visible=!In,!p&&!n&&D.phase!=="tear"&&z1(r,o,c,l,V),k1(r,o,v,d,n),F1(r,n)},z1=(i,e,t,n,s)=>{let r=D.i,a=n?rr(r).T:null,o=n?{flip:[a.burst,0],land:a.land,end:rr(r).end}:js[t];if(D.phase==="open"&&hi("rise",D.t1>.02,()=>pn("rise")),hi(`hold${r}`,e>0,()=>pn("hold",t,o.flip[0],i.grade?.key,a?.press[0])),n||hi(`turn${r}`,e>o.flip[0],()=>pn("turn",t)),n&&hi(`burst${r}`,e>a.burst,()=>{pn("burst",t,i.grade?.key),qr(t>3?[40,30,90]:30)}),hi(`mote${r}`,e>(n?a.burst+.06:o.flip[0]+.24),()=>Sn.burst(s.position.x,s.position.y,s.position.z-.08,i.grade?.motes??[.22,.42,.6][t])),hi(`show${r}`,e>(n?a.burst+.5:o.flip[0]+.3),()=>pn("show",t,i.grade?.key)),hi(`land${r}`,e>o.land,()=>{pn("land",t,i.grade?.key),i.grade?.again&&Sn.burst(s.position.x,s.position.y+.1,s.position.z-.08,1),t>3&&qr([30,40,12])}),gt.move?.name==="star"){let l=`${r}.${D.move?.id??0}`,c=gt.move.t;hi(`throw${l}`,c>.1,()=>pn("throw")),hi(`pass${l}`,c>Ts.pass-.12,()=>{pn("pass"),qr([14,20,40])}),hi(`catch${l}`,c>1.52,()=>pn("catch"))}a?.peak&&hi(`peak${r}`,e>a.peak,()=>{pn("burst",2),Sn.burst(s.position.x,s.position.y,s.position.z+.1,1)})},k1=(i,e,t,n,s)=>{let r=mi()&&!D.drag&&!D.auto&&t<.93;if(Qs(fn.hint,Yr&&r&&!In),Qs(fn.open,Yr&&r||!Yr),Qs(fn.leave,!0),Qs(fn.sound,!0),fn.bar.classList.toggle("dark",t>.35||!mi()),mi()||D.phase==="all"||D.leaving)return;if(Li>1&&!s){let p=`${D.i+1} de ${Li}`;fn.count.textContent!==p&&(fn.count.textContent=p),Qs(fn.count,!0)}let a=!s&&e>D1(),o=ao()&&!D.wait,l=D.i===Li-1,c=["Virar todas",lm,"day"];if(a&&D.named!==D.i?(D.named=D.i,im(i)):!a&&fn.title.dataset.on==="true"&&!D.sold&&im(null),o&&Li===1){D.sold||(D.sold=!0,nm(`${i.name}, ${i.rarity}.`),h1(i,{gone:()=>{D.off={t:0},Sn.burst(pi[0].group.position.x,pi[0].group.position.y,pi[0].group.position.z+.1,.6)}}));return}if(o)return D.told!==D.i&&(D.told=D.i,nm(`Carta ${D.i+1} de ${Li}: ${i.name}, ${i.rarity}, vale ${fn.title.querySelector("strong")?.textContent??""}.`)),l?Th("last",[[`Ver as ${Li} cartas`,lm]]):Th(`next${D.i}`,[["Pr\xF3xima carta",ym],c]);let u=Zr()&&e>.05;Th(u?`skip${D.i}`:Li>1&&n>.6?"run":"none",u?[["Pular",Yh,"day"],...Li>1?[c]:[]]:Li>1&&n>.6?[c]:[])},H1={L:()=>we,spot:(i,e,t,n,s)=>Fc(i,e,t,n,s),project:gi},Kr=()=>{if(fi){if(!gt.flat.visible)ja=0;else if(!In||!ja){let e=performance.now()/1e3;ja||=e,fi.draw(In?fi.rest:e-ja,In?0:Te(gt.look.x*.95+.16*Math.sin((e-ja)*.6),gt.yaw,gt.turned),gt.move,In?0:gt.look.y*.3*(1-gt.turned))}}Kt.mesh.visible=!1,ir.visible=!1,$r.visible=Uh[0].on,Ft.uMir.value=-1,Ut.setRenderTarget(eo),Ut.render(ns,bn),Ft.uMir.value=1,Kt.mesh.visible=!0,ir.visible=Uh[0].on,$r.visible=!1;let i=gt.mirror.visible;if(gt.mirror.visible=!1,Ut.setRenderTarget(Ic),Ut.render(ns,bn),(tr.uniforms.k.value>.001||!Kr.c)&&(ys(Ut,tr,Lc),Kr.c=tr.uniforms.k.value<=.001),ys(Ut,di,null),gt.mirror.visible=i,gt.flat.visible||sr.mesh.visible||sr.puff.visible){Ut.autoClear=!1;let e=fi&&gt.move&&gt.flat.visible;e&&(gt.flat.visible=!1),Ut.render(gt.scene,bn),e&&(gt.flat.visible=!0,fi.wide(bn,gt.flat.matrixWorld,gt.move,gt.P.uIn.value)),Ut.autoClear=!0}};pi.forEach(i=>{i.group.visible=!0});ar.mesh.visible=gt.mirror.visible=Yt.group.visible=!0;await Ut.compileAsync(ns,bn);await Ut.compileAsync(gt.scene,bn);$h(0);if(fi?.moves.star){let i={name:"star",t:Ts.pass};fi.draw(0,0,i),fi.wide(bn,gt.flat.matrixWorld,i,0)}Kr();var io=0,Hh=0,Qa=0,Wr=[],dm=[],Cs=Ut.getContext(),wm=new Uint8Array(4),Dc=+ts.get("n")||0,fm=0;addEventListener("visibilitychange",()=>{io=0});var V1=i=>{if(Qa=Qa*.92+i*.08,!ts.has("lock")&&Hh>20&&Qa>21&&wn<nr.length){if(wn===nr.length-1){Qa>34&&mi()&&ro();return}wn++,Qa=12,Hh=0;let e=performance.now();Oc(),(window.drops??=[]).push([wn,Math.round(e-mm),Math.round(performance.now()-e)])}},Em=i=>{let e=performance.now(),t=io?i-io:16,n=Math.min(.05,t/1e3);if(io&&Wr.push(t),io=i,$h(n),Kr(),Dc&&Cs.readPixels(0,0,1,1,Cs.RGBA,Cs.UNSIGNED_BYTE,wm),dm.push(performance.now()-e),Hh++,ts.has("fixed")||(t<200?(fm=0,V1(t)):!ts.has("lock")&&D.phase!=="all"&&!(Li===1&&ao())&&++fm>2&&ro()),Dc&&Wr.length>=Dc){let s=c=>[...c].sort((u,p)=>u-p),r=s(Wr),a=s(dm),o=(c,u)=>+c[Math.floor(c.length*u)].toFixed(1),l=Cs.getExtension("WEBGL_debug_renderer_info");window.stats={fps:+(1e3/(Wr.reduce((c,u)=>c+u)/Wr.length)).toFixed(1),p95:o(r,.95),p99:o(r,.99),work50:o(a,.5),work95:o(a,.95),size:window.size,tier:wn,gpu:Cs.getParameter(l.UNMASKED_RENDERER_WEBGL)},document.title="done";return}requestAnimationFrame(Em)},pm=()=>{let i=1e9;for(let e=0;e<3;e++){let t=performance.now();Kr(),Cs.readPixels(0,0,1,1,Cs.RGBA,Cs.UNSIGNED_BYTE,wm),e&&(i=Math.min(i,performance.now()-t))}return i};!Vh&&!Dc&&!ts.has("fixed")&&!ts.has("lock")&&pm()>40&&(wn<2&&(wn=2,Oc()),pm()>45&&(ro(),await new Promise(()=>{})));Yr=!0;fn.open.removeAttribute("aria-busy");!In&&!Vh&&c1(()=>{if(!mi())return!1;if(D.drag||D.auto)return null;let i=Yt.group.position,e=n=>[...gi(Ui.set(i.x+n*Jt*.485,i.y+es,we.packZ))].slice(0,2),t=D.pr>D.pl?-1:1;return{l:e(-1),r:e(1),done:Math.max(D.pl,D.pr)/Jt,dir:t}});Qs(fn.open,!0);window.asked&&oo();Vh||requestAnimationFrame(Em);window.grip=()=>{let i=gi(Ui.set(Yt.group.position.x,Yt.group.position.y+es,we.packZ));return{x:i[0],y:i[1],w:Jt*Bc(),end:gi(Ui.copy(Fi[D.pl>=D.pr?"l":"r"].x[Xt-1]).applyMatrix4(Yt.group.matrixWorld))}};Object.assign(window,{st:D,list:Ht,due:Ps,over:zc,goTear:oo,goNext:ym,skip:Yh,advance:i=>{$h(i),Kr()},frames:()=>Wr.splice(0),boot:{load:Math.round(sm-mm),init:Math.round(performance.now()-sm)}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
