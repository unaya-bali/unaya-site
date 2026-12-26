(()=>{var nd=Object.defineProperty;var Yl=(i,t)=>{for(var e in t)nd(i,e,{get:t[e],enumerable:!0})};var vu=0,Nc=1,yu=2;var hs=1,Mu=2,$s=3,di=0,cn=1,on=2,us=0,Ks=1,Dc=2,Uc=3,Fc=4,Su=5;var fs=100,bu=101,Tu=102,wu=103,Au=104,Eu=200,Cu=201,Ru=202,Pu=203,Oc=204,Bc=205,Iu=206,Lu=207,Nu=208,Du=209,Uu=210,Fu=211,Ou=212,Bu=213,zu=214,ia=0,sa=1,ra=2,Fs=3,oa=4,aa=5,la=6,ca=7,zc=0,ku=1,Gu=2,pi=0,kc=1,Gc=2,Vc=3,Hc=4,Wc=5,Xc=6,Qr=7;var qc=300,Ci=301,Xi=302,jr=303,to=304,ha=1e3,ii=1001,ua=1002,Xe=1003,Ha=1004;var Yc=1005;var ln=1006,Vu=1007;var ds=1008;var An=1009,Zc=1010,Jc=1011,Qs=1012,Wa=1013,Zn=1014,bn=1015,Jn=1016,Xa=1017,qa=1018,ps=1020,$c=35902,Kc=35899,Qc=1021,jc=1022,$n=1023,ri=1026,mi=1027,Ya=1028,Za=1029,qi=1030,Ja=1031;var $a=1033,eo=33776,no=33777,io=33778,so=33779,Ka=35840,Qa=35841,ja=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37488,rl=37489,ro=37490,ol=37491,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,fl=37813,dl=37814,pl=37815,ml=37816,gl=37817,xl=37818,_l=37819,vl=37820,yl=37821,Ml=36492,Sl=36494,bl=36495,Tl=36283,wl=36284,oo=36285,Al=36286;var Mr=2300,fa=2301,ea=2302,Sc=2303,bc=2400,Tc=2401,wc=2402;var Hu=3200;var El=0,Wu=1,Ri="",Ze="srgb",Sr="srgb-linear",br="linear",Le="srgb";var na=7680;var Xu=519,qu=512,Yu=513,Zu=514,th=515,Ju=516,$u=517,eh=518,nh=519,Ku=35044,ih=35048;var sh="300 es",On=2e3,Os=2001;function id(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var sd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sd.Float16Array=Float16Array);function rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qu(){let i=Tr("canvas");return i.style.display="block",i}var Nh={},Bs=null;function rh(...i){let t="THREE."+i.shift();Bs?Bs("log",t,...i):console.log(t,...i)}function ju(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=ju(i);let t="THREE."+i.shift();if(Bs)Bs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=ju(i);let t="THREE."+i.shift();if(Bs)Bs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function si(...i){let t=i.join(" ");t in Nh||(Nh[t]=!0,ce(...i))}function tf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ef={[ia]:ia,[ra]:la,[oa]:oa,[Fs]:aa,[sa]:sa,[la]:ra,[ca]:ca,[aa]:Fs},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,da=180/Math.PI;function js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function od(i,t){return(i%t+t)%t}function Jl(i,t,e){return(1-e)*i+e*t}function Cl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ld(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],M=r[o+3];if(u!==M||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*M;m<0&&(f=-f,d=-d,p=-p,M=-M,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+M*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+M*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new U,Dh=new wn,me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],M=s[0],m=s[3],g=s[6],v=s[1],T=s[4],S=s[7],R=s[2],w=s[5],x=s[8];return r[0]=o*M+a*v+l*R,r[3]=o*m+a*T+l*w,r[6]=o*g+a*S+l*x,r[1]=c*M+h*v+u*R,r[4]=c*m+h*T+u*w,r[7]=c*g+h*S+u*x,r[2]=f*M+d*v+p*R,r[5]=f*m+d*T+p*w,r[8]=f*g+d*S+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new me,Uh=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:t,whitePoint:n,transfer:br,toXYZ:Uh,fromXYZ:Fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Uh,fromXYZ:Fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Ae=cd();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ms,pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=Tr("canvas")),Ms.width=t.width,Ms.height=t.height;let s=Ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hd=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ql(s[o].image)):r.push(Ql(s[o]))}else r=Ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var ud=0,jl=new U,Sn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=ln,o=ds,a=$n,l=An,c=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=js(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=qc;Sn.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(d+1)/2,R=(g+1)/2,w=(h+f)/4,x=(u+M)/4,b=(p+m)/4;return T>S&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=x/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-M)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wr=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,M,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,M,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,M=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-M*c,e[9]=-a*l,e[2]=M-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,M=c*u;e[0]=f+M*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=M+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,M=c*u;e[0]=f-M*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=M-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,M=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+M,e[1]=l*u,e[5]=M*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,M=a*c;e[0]=l*h,e[4]=M-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-M*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,M=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+M,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,dd)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ni.crossVectors(n,Rn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ni.crossVectors(n,Rn)),Ni.normalize(),bo.crossVectors(Rn,Ni),s[0]=Ni.x,s[4]=bo.x,s[8]=Rn.x,s[1]=Ni.y,s[5]=bo.y,s[9]=Rn.y,s[2]=Ni.z,s[6]=bo.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],M=n[6],m=n[10],g=n[14],v=n[3],T=n[7],S=n[11],R=n[15],w=s[0],x=s[4],b=s[8],N=s[12],E=s[1],O=s[5],G=s[9],A=s[13],F=s[2],z=s[6],J=s[10],q=s[14],K=s[3],V=s[7],st=s[11],ut=s[15];return r[0]=o*w+a*E+l*F+c*K,r[4]=o*x+a*O+l*z+c*V,r[8]=o*b+a*G+l*J+c*st,r[12]=o*N+a*A+l*q+c*ut,r[1]=h*w+u*E+f*F+d*K,r[5]=h*x+u*O+f*z+d*V,r[9]=h*b+u*G+f*J+d*st,r[13]=h*N+u*A+f*q+d*ut,r[2]=p*w+M*E+m*F+g*K,r[6]=p*x+M*O+m*z+g*V,r[10]=p*b+M*G+m*J+g*st,r[14]=p*N+M*A+m*q+g*ut,r[3]=v*w+T*E+S*F+R*K,r[7]=v*x+T*O+S*z+R*V,r[11]=v*b+T*G+S*J+R*st,r[15]=v*N+T*A+S*q+R*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],M=t[7],m=t[11],g=t[15],v=l*d-c*f,T=a*d-c*u,S=a*f-l*u,R=o*d-c*h,w=o*f-l*h,x=o*u-a*h;return e*(M*v-m*T+g*S)-n*(p*v-m*R+g*w)+s*(p*T-M*R+g*x)-r*(p*S-M*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],M=t[13],m=t[14],g=t[15],v=e*a-n*o,T=e*l-s*o,S=e*c-r*o,R=n*l-s*a,w=n*c-r*a,x=s*c-r*l,b=h*M-u*p,N=h*m-f*p,E=h*g-d*p,O=u*m-f*M,G=u*g-d*M,A=f*g-d*m,F=v*A-T*G+S*O+R*E-w*N+x*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return t[0]=(a*A-l*G+c*O)*z,t[1]=(s*G-n*A-r*O)*z,t[2]=(M*x-m*w+g*R)*z,t[3]=(f*w-u*x-d*R)*z,t[4]=(l*E-o*A-c*N)*z,t[5]=(e*A-s*E+r*N)*z,t[6]=(m*S-p*x-g*T)*z,t[7]=(h*x-f*S+d*T)*z,t[8]=(o*G-a*E+c*b)*z,t[9]=(n*E-e*G-r*b)*z,t[10]=(p*w-M*S+g*v)*z,t[11]=(u*S-h*w-d*v)*z,t[12]=(a*N-o*O-l*b)*z,t[13]=(e*O-n*N+s*b)*z,t[14]=(M*T-p*R-m*v)*z,t[15]=(h*R-u*T+f*v)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,M=o*h,m=o*u,g=a*u,v=l*c,T=l*h,S=l*u,R=n.x,w=n.y,x=n.z;return s[0]=(1-(M+g))*R,s[1]=(d+S)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(f+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+T)*x,s[9]=(m-v)*x,s[10]=(1-(f+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vn.copy(this);let c=1/o,h=1/a,u=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=On,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,M;if(l)p=r/(o-r),M=o*r/(o-r);else if(a===On)p=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Os)p=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=On,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,M;if(l)p=1/(o-r),M=o/(o-r);else if(a===On)p=-2/(o-r),M=-(o+r)/(o-r);else if(a===Os)p=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new U,Vn=new ve,fd=new U(0,0,0),dd=new U(1,1,1),Ni=new U,bo=new U,Rn=new U,Oh=new ve,Bh=new wn,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pd=0,zh=new U,bs=new wn,vi=new ve,To=new U,ur=new U,md=new U,gd=new wn,kh=new U(1,0,0),Gh=new U(0,1,0),Vh=new U(0,0,1),Hh={type:"added"},xd={type:"removed"},Ts={type:"childadded",child:null},tc={type:"childremoved",child:null},ec=!0,nc=!0,mn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Bn,n=new wn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new me}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=ec,this.matrixWorldAutoUpdate=nc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Vh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?To.copy(t):To.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(ur,To,this.up):vi.lookAt(To,ur,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(vi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xd),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ec}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ec=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc=t}};mn.DEFAULT_UP=new U(0,1,0);var In=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_d={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_d)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=od(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ic(o,r,t+1/3),this.g=ic(o,r,t),this.b=ic(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Ae.workingToColorSpace(pn.copy(this),t),Math.round(be(pn.r*255,0,255))*65536+Math.round(be(pn.g*255,0,255))*256+Math.round(be(pn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ze){Ae.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ji),Hn.s===0&&(Hn.h=ji.h),ji.s===0&&(ji.h=Hn.h);let n=Jl(Hn.h,ji.h,e),s=Jl(Hn.s,ji.s,e),r=Jl(Hn.l,ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new _e;_e.NAMES=nf;var Er=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new _e(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new U,yi=new U,sc=new U,Mi=new U,ws=new U,As=new U,Wh=new U,rc=new U,oc=new U,ac=new U,lc=new Fe,cc=new Fe,hc=new Fe,Rr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),yi.subVectors(n,e),sc.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(yi),l=Wn.dot(sc),c=yi.dot(yi),h=yi.dot(sc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,n),hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lc,r.x),o.addScaledVector(cc,r.y),o.addScaledVector(hc,r.z),o}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),yi.subVectors(t,e),Wn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Wn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),As.subVectors(r,n),rc.subVectors(t,n);let l=ws.dot(rc),c=As.dot(rc);if(l<=0&&c<=0)return e.copy(n);oc.subVectors(t,s);let h=ws.dot(oc),u=As.dot(oc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ws,o);ac.subVectors(t,r);let d=ws.dot(ac),p=As.dot(ac);if(p>=0&&d<=p)return e.copy(r);let M=d*c-l*p;if(M<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(As,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Wh.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Wh,a);let g=1/(m+M+f);return o=M*g,a=f*g,e.copy(n).addScaledVector(ws,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fr),Ao.subVectors(this.max,fr),Es.subVectors(t.a,fr),Cs.subVectors(t.b,fr),Rs.subVectors(t.c,fr),!uc(vd,Es,Cs,Rs,Ao)))return!1;Di.subVectors(Cs,Es),Ui.subVectors(Rs,Cs),ts.subVectors(Es,Rs);let e=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-ts.z,ts.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,ts.z,0,-ts.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-ts.y,ts.x,0];return uc(e,Es,Cs,Rs,Ao)?(Eo.crossVectors(Di,Ui),e=[Eo.x,Eo.y,Eo.z],uc(e,Es,Cs,Rs,Ao)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new U,new U,new U,new U,new U,new U,new U,new U],Xn=new U,wo=new ai,Es=new U,Cs=new U,Rs=new U,Di=new U,Ui=new U,ts=new U,fr=new U,Ao=new U,Eo=new U,es=new U,vd=[1,0,0,0,1,0,0,0,1];function uc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $e=new U,Co=new bt,yd=0,Je=class extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ad(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ld(t,this.array)}};var Gs=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vs=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Md=new ai,dr=new U,fc=new U,li=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(fc)),this.expandByPoint(dr.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sd=0,Fn=new ve,dc=new mn,Ps=new U,Pn=new ai,pr=new ai,ei=new U,Ro=new U,Po=new U,Ne=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(id(t)?Vs:Gs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ro.addVectors(this.boundingBox.min,Pn.min),Po.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Ro),this.boundingBox.expandByPoint(Po)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ro.addVectors(Pn.min,pr.min),Po.addVectors(Pn.max,pr.max),Pn.expandByPoint(Ro),Pn.expandByPoint(Po)):(Pn.expandByPoint(pr.min),Pn.expandByPoint(pr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ei.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),ei.add(Ps)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new U,l[N]=new U;let h=new U,u=new U,f=new U,d=new bt,p=new bt,M=new bt,m=new U,g=new U;function v(N,E,O){c[N]=c[E]=c[O]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,O),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,E),M.fromBufferAttribute(r,O),u.sub(h),f.sub(h),p.sub(d),M.sub(d);let G=1/(p.x*M.y-M.x*p.y);isFinite(G)&&(m.copy(u).multiplyScalar(M.y).addScaledVector(f,-p.y).multiplyScalar(G),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-M.x).multiplyScalar(G),a[N].add(m),a[E].add(m),a[O].add(m),l[N].add(g),l[E].add(g),l[O].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let N=0,E=T.length;N<E;++N){let O=T[N],G=O.start,A=O.count;for(let F=G,z=Math.min(t.count,G+A);F<z;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new U,R=new U,w=new U,x=new U;function b(N){w.fromBufferAttribute(s,N),x.copy(w);let E=a[N];S.copy(E),S.sub(w.multiplyScalar(w.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),R.crossVectors(x,E);let G=R.dot(l[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,G)}for(let N=0,E=n.count;N<E;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),M=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Je(f,h,u)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pc=new U,bd=new U,Td=new me,qn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pc.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Td.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wd=0,ci=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Ks,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new U,mc=new U,Io=new U,Lo=new U,Hs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mc.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Lo.copy(this.origin).sub(mc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Lo.dot(this.direction),l=-Lo.dot(Io),c=Lo.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let M=1/h;u*=M,f*=M,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mc).addScaledVector(Io,f),d}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,M=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,T=n.z-o.z,S=Math.abs(l),R=Math.abs(c),w=Math.abs(h),x,b,N,E,O,G,A,F,z,J,q,K;if(S>=R&&S>=w?(N=l,G=u,z=p,K=g,l>=0?(x=c,b=h,E=f,O=d,A=M,F=m,J=v,q=T):(x=h,b=c,E=d,O=f,A=m,F=M,J=T,q=v)):R>=w?(N=c,G=f,z=M,K=v,c>=0?(x=h,b=l,E=d,O=u,A=m,F=p,J=T,q=g):(x=l,b=h,E=u,O=d,A=p,F=m,J=g,q=T)):(N=h,G=d,z=m,K=T,h>=0?(x=l,b=c,E=u,O=f,A=p,F=M,J=g,q=v):(x=c,b=l,E=f,O=u,A=M,F=p,J=v,q=g)),N===0)return null;let V=x/N,st=b/N,ut=1/N,At=E-V*G,Nt=O-st*G,Z=A-V*z,gt=F-st*z,Ut=J-V*K,qt=q-st*K,Lt=Ut*gt-qt*Z,ie=At*qt-Nt*Ut,De=Z*Nt-gt*At;if(s){if(Lt<0||ie<0||De<0)return null}else if((Lt<0||ie<0||De<0)&&(Lt>0||ie>0||De>0))return null;let Qt=Lt+ie+De;if(Qt===0)return null;let le=ut*(Lt*G+ie*z+De*K);return(Qt>0?le<0:le>0)?null:this.at(le/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xh=new ve,ns=new Hs,No=new li,qh=new U,Do=new U,Uo=new U,Fo=new U,Yh=new U,Zh=new U,Jh=new U,Oo=new bt,Bo=new bt,zo=new bt,gc=new Fe,ko=new Fe,$h=new U,Go=new U,Re=class extends mn{constructor(t=new Ne,e=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ko.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(gc.fromBufferAttribute(o[c],e),a?ko.addScaledVector(gc,u):ko.addScaledVector(gc.sub(n),u))}n.add(ko)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(No.containsPoint(ns.origin)===!1&&(ns.intersectSphere(No,qh)===null||ns.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,M=f.length;p<M;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,R=T;S<R;S+=3){let w=a.getX(S),x=a.getX(S+1),b=a.getX(S+2);s=Vo(this,g,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let m=p,g=M;m<g;m+=3){let v=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=Vo(this,o,t,n,c,h,u,v,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,M=f.length;p<M;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,R=T;S<R;S+=3){let w=S,x=S+1,b=S+2;s=Vo(this,g,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=p,g=M;m<g;m+=3){let v=m,T=m+1,S=m+2;s=Vo(this,o,t,n,c,h,u,v,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ad(i,t,e,n,s,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===di,a),l===null)return null;Go.copy(a),Go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Do),i.getVertexAttribute("position",l,Uo),i.getVertexAttribute("position",c,Fo);let h=Ad(i,t,e,n,Do,Uo,Fo,$h);if(h){let u=new U;Rr.getBarycoord($h,Do,Uo,Fo,u),s&&(i.getVertexAttribute("uv",a,Oo),i.getVertexAttribute("uv",l,Bo),i.getVertexAttribute("uv",c,zo),h.uv=new bt().addScaledVector(Oo,u.x).addScaledVector(Bo,u.y).addScaledVector(zo,u.z)),r&&(i.getVertexAttribute("uv1",a,Oo),i.getVertexAttribute("uv1",l,Bo),i.getVertexAttribute("uv1",c,zo),h.uv1=new bt().addScaledVector(Oo,u.x).addScaledVector(Bo,u.y).addScaledVector(zo,u.z)),o&&(i.getVertexAttribute("normal",a,Yh),i.getVertexAttribute("normal",l,Zh),i.getVertexAttribute("normal",c,Jh),h.normal=new U().addScaledVector(Yh,u.x).addScaledVector(Zh,u.y).addScaledVector(Jh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Rr.getNormal(Do,Uo,Fo,f.normal),h.face=f,h.barycoord=u}return h}var os=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Xe,h=Xe,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new ve,Kh=new ve,Ho=[],Qh=new ai,Ed=new ve,mr=new Re,gr=new li,Ws=class extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ed)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Qh.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),gr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Kh.multiplyMatrices(n,Is),mr.matrixWorld=Kh,mr.raycast(t,Ho);for(let o=0,a=Ho.length;o<a;o++){let l=Ho[o];l.instanceId=r,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,Ya,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new li,Cd=new bt(.5,.5),Wo=new U,Oi=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],M=r[9],m=r[10],g=r[11],v=r[12],T=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,g-p,R-v).normalize(),s[1].setComponents(c+o,d+h,g+p,R+v).normalize(),s[2].setComponents(c+a,d+u,g+M,R+T).normalize(),s[3].setComponents(c-a,d-u,g-M,R-T).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,g-m,R-S).normalize();else if(s[4].setComponents(c-l,d-f,g-m,R-S).normalize(),e===On)s[5].setComponents(c+l,d+f,g+m,R+S).normalize();else if(e===Os)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Cd.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new ve,xa=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(jh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _a=class extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},va=new U,ya=new U,tu=new ve,xr=new Hs,Xo=new li,xc=new U,eu=new U,Ma=class extends mn{constructor(t=new Ne,e=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)va.fromBufferAttribute(e,s-1),ya.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=va.distanceTo(ya);t.setAttribute("lineDistance",new fe(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;tu.copy(s).invert(),xr.copy(t.ray).applyMatrix4(tu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let M=d,m=p-1;M<m;M+=c){let g=h.getX(M),v=h.getX(M+1),T=qo(this,t,xr,l,g,v,M);T&&e.push(T)}if(this.isLineLoop){let M=h.getX(p-1),m=h.getX(d),g=qo(this,t,xr,l,M,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let M=d,m=p-1;M<m;M+=c){let g=qo(this,t,xr,l,M,M+1,M);g&&e.push(g)}if(this.isLineLoop){let M=qo(this,t,xr,l,p-1,d,p-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(va.fromBufferAttribute(a,s),ya.fromBufferAttribute(a,r),e.distanceSqToSegment(va,ya,xc,eu)>n)return;xc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xc);if(!(c<t.near||c>t.far))return{distance:c,point:eu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var nu=new U,iu=new U,Pr=class extends Ma{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nu.fromBufferAttribute(e,s),iu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nu.distanceTo(iu);t.setAttribute("lineDistance",new fe(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sa=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},su=new ve,Ac=new Hs,Yo=new li,Zo=new U,Ir=class extends mn{constructor(t=new Ne,e=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;su.copy(s).invert(),Ac.copy(t.ray).applyMatrix4(su);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,M=d;p<M;p++){let m=c.getX(p);Zo.fromBufferAttribute(u,m),ru(Zo,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,M=d;p<M;p++)Zo.fromBufferAttribute(u,p),ru(Zo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ru(i,t,e,n,s,r,o){let a=Ac.distanceSqToPoint(i);if(a<e){let l=new U;Ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Lr=class extends Sn{constructor(t=[],e=Ci,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zn=class extends Sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends Sn{constructor(t,e,n=Zn,s,r,o,a=Xe,l=Xe,c,h=ri,u=1){if(h!==ri&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nr=class extends wi{constructor(t,e=Zn,n=Ci,s,r,o=Xe,a=Xe,l,c=ri){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dr=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gn=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function p(M,m,g,v,T,S,R,w,x,b,N){let E=S/x,O=R/b,G=S/2,A=R/2,F=w/2,z=x+1,J=b+1,q=0,K=0,V=new U;for(let st=0;st<J;st++){let ut=st*O-A;for(let At=0;At<z;At++){let Nt=At*E-G;V[M]=Nt*v,V[m]=ut*T,V[g]=F,c.push(V.x,V.y,V.z),V[M]=0,V[m]=0,V[g]=w>0?1:-1,h.push(V.x,V.y,V.z),u.push(At/x),u.push(1-st/b),q+=1}}for(let st=0;st<b;st++)for(let ut=0;ut<x;ut++){let At=f+ut+z*st,Nt=f+ut+z*(st+1),Z=f+(ut+1)+z*(st+1),gt=f+(ut+1)+z*st;l.push(At,Nt,gt),l.push(Nt,Z,gt),K+=6}a.addGroup(d,K,N),d+=K,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ai=class i extends Ne{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,M=s+1,m=new U,g=new U;for(let v=0;v<=p;v++){let T=0,S=0,R=0,w=0;if(v<=n){let N=v/n,E=N*Math.PI/2;S=-h-t*Math.cos(E),R=t*Math.sin(E),w=-t*Math.cos(E),T=N*u}else if(v<=n+r){let N=(v-n)/r;S=-h+N*e,R=t,w=0,T=u+N*f}else{let N=(v-n-r)/n,E=N*Math.PI/2;S=h+t*Math.sin(E),R=t*Math.cos(E),w=t*Math.sin(E),T=u+f+N*u}let x=Math.max(0,Math.min(1,T/d)),b=0;v===0?b=-.5/s:v===p&&(b=.5/s);for(let N=0;N<=s;N++){let E=N/s,O=E*Math.PI*2,G=Math.sin(O),A=Math.cos(O);g.x=-R*A,g.y=S,g.z=R*G,a.push(g.x,g.y,g.z),m.set(-R*A,w,R*G),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+b,x)}if(v>0){let N=(v-1)*M;for(let E=0;E<s;E++){let O=N+E,G=N+E+1,A=v*M+E,F=v*M+E+1;o.push(O,G,A),o.push(G,F,A)}}}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ur=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yn=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,M=[],m=n/2,g=0;v(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function v(){let S=new U,R=new U,w=0,x=(e-t)/n;for(let b=0;b<=r;b++){let N=[],E=b/r,O=E*(e-t)+t;for(let G=0;G<=s;G++){let A=G/s,F=A*l+a,z=Math.sin(F),J=Math.cos(F);R.x=O*z,R.y=-E*n+m,R.z=O*J,u.push(R.x,R.y,R.z),S.set(z,x,J).normalize(),f.push(S.x,S.y,S.z),d.push(A,1-E),N.push(p++)}M.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let E=M[N][b],O=M[N+1][b],G=M[N+1][b+1],A=M[N][b+1];(t>0||N!==0)&&(h.push(E,O,A),w+=3),(e>0||N!==r-1)&&(h.push(O,G,A),w+=3)}c.addGroup(g,w,0),g+=w}function T(S){let R=p,w=new bt,x=new U,b=0,N=S===!0?t:e,E=S===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),p++;let O=p;for(let G=0;G<=s;G++){let F=G/s*l+a,z=Math.cos(F),J=Math.sin(F);x.x=N*J,x.y=m*E,x.z=N*z,u.push(x.x,x.y,x.z),f.push(0,E,0),w.x=z*.5+.5,w.y=J*.5*E+.5,d.push(w.x,w.y),p++}for(let G=0;G<s;G++){let A=R+G,F=O+G;S===!0?h.push(F,F+1,A):h.push(F+1,F,A),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kn=class i extends Yn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},as=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new U,S=new U,R=new U;for(let w=0;w<e.length;w+=3)d(e[w+0],T),d(e[w+1],S),d(e[w+2],R),l(T,S,R,v)}function l(v,T,S,R){let w=R+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let N=v.clone().lerp(S,b/w),E=T.clone().lerp(S,b/w),O=w-b;for(let G=0;G<=O;G++)G===0&&b===w?x[b][G]=N:x[b][G]=N.clone().lerp(E,G/O)}for(let b=0;b<w;b++)for(let N=0;N<2*(w-b)-1;N++){let E=Math.floor(N/2);N%2===0?(f(x[b][E+1]),f(x[b+1][E]),f(x[b][E])):(f(x[b][E+1]),f(x[b+1][E+1]),f(x[b+1][E]))}}function c(v){let T=new U;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(v),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let v=new U;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let S=m(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;o.push(S,1-R)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let T=o[v+0],S=o[v+2],R=o[v+4],w=Math.max(T,S,R),x=Math.min(T,S,R);w>.9&&x<.1&&(T<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,T){let S=v*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function p(){let v=new U,T=new U,S=new U,R=new U,w=new bt,x=new bt,b=new bt;for(let N=0,E=0;N<r.length;N+=9,E+=6){v.set(r[N+0],r[N+1],r[N+2]),T.set(r[N+3],r[N+4],r[N+5]),S.set(r[N+6],r[N+7],r[N+8]),w.set(o[E+0],o[E+1]),x.set(o[E+2],o[E+3]),b.set(o[E+4],o[E+5]),R.copy(v).add(T).add(S).divideScalar(3);let O=m(R);M(w,E+0,v,O),M(x,E+2,T,O),M(b,E+4,S,O)}}function M(v,T,S,R){R<0&&v.x===1&&(o[T]=v.x-1),S.x===0&&S.z===0&&(o[T]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Fr=class i extends as{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new ve;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ba=class extends Xs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ou=new U,au=new U,_c=new ah,vc=new ah,yc=new ah,Bi=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(au.subVectors(s[0],s[1]).add(s[0]),c=au);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ou),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),p<1e-4&&(p=M),m<1e-4&&(m=M),_c.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,M,m),vc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,M,m),yc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,M,m)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),vc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),yc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(_c.calc(l),vc.calc(l),yc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Rd(i,t){let e=1-i;return e*e*t}function Pd(i,t){return 2*(1-i)*i*t}function Id(i,t){return i*i*t}function vr(i,t,e,n){return Rd(i,t)+Pd(i,e)+Id(i,n)}function Ld(i,t){let e=1-i;return e*e*e*t}function Nd(i,t){let e=1-i;return 3*e*e*i*t}function Dd(i,t){return 3*(1-i)*i*i*t}function Ud(i,t){return i*i*i*t}function yr(i,t,e,n,s){return Ld(i,t)+Nd(i,e)+Dd(i,n)+Ud(i,s)}var Or=class extends Nn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends Nn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y),yr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends Nn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends Nn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Nn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,s.x,r.x,o.x),vr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zi=class extends Nn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,s.x,r.x,o.x),vr(t,s.y,r.y,o.y),vr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(lu(a,l.x,c.x,h.x,u.x),lu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:ba,CatmullRomCurve3:Bi,CubicBezierCurve:Or,CubicBezierCurve3:Ta,EllipseCurve:Xs,LineCurve:Br,LineCurve3:wa,QuadraticBezierCurve:zr,QuadraticBezierCurve3:zi,SplineCurve:kr}),Ea=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Aa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Gr=class extends Ea{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Br(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zr(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Or(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Xs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qs=class extends Gr{constructor(t){super(t),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Gr().fromJSON(s))}return this}};function Fd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Gd(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Vr(r,o,e,a,l,c,0),o}function sf(i,t,e,n,s){let r;if(s===Qd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=cu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=cu(o/n|0,i[o],i[o+1],r);return r&&Ys(r,r.next)&&(Wr(r),r=r.next),r}function ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ys(e,e.next)||We(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bd(i,n,s,r):Od(i)){t.push(l.i,i.i,c.i),Wr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zd(ls(i),t),Vr(i,t,e,n,s,r,2)):o===2&&kd(i,t,e,n,s,r):Vr(ls(i),t,e,n,s,r,1);break}}}function Od(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&_r(s,a,r,l,o,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),M=Math.max(a,l,c),m=Math.max(h,u,f),g=Ec(d,p,t,e,n),v=Ec(M,m,t,e,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=g&&S&&S.z<=v;){if(T.x>=d&&T.x<=M&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&_r(a,h,l,u,c,f,T.x,T.y)&&We(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=d&&S.x<=M&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&_r(a,h,l,u,c,f,S.x,S.y)&&We(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=M&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&_r(a,h,l,u,c,f,T.x,T.y)&&We(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=M&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&_r(a,h,l,u,c,f,S.x,S.y)&&We(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function zd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ys(n,s)&&of(n,e,e.next,s)&&Hr(n,s)&&Hr(s,n)&&(t.push(n.i,e.i,s.i),Wr(e),Wr(e.next),e=i=s),e=e.next}while(e!==i);return ls(e)}function kd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jd(o,a)){let l=af(o,a);o=ls(o,o.next),l=ls(l,l.next),Vr(o,t,e,n,s,r,0),Vr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=sf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zd(c))}s.sort(Vd);for(let r=0;r<s.length;r++)e=Hd(s[r],e);return e}function Vd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hd(i,t){let e=Wd(i,t);if(!e)return t;let n=af(e,i);return ls(n,n.next),ls(e,e.next)}function Wd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ys(i,e))return e;do{if(Ys(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Hr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Xd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Xd(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function qd(i,t,e,n){let s=i;do s.z===0&&(s.z=Ec(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yd(s)}function Yd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ec(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function _r(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&rf(i,t,e,n,s,r,o,a)}function Jd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$d(i,t)&&(Hr(i,t)&&Hr(t,i)&&Kd(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Ys(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ys(i,t){return i.x===t.x&&i.y===t.y}function of(i,t,e,n){let s=$o(We(i,t,e)),r=$o(We(i,t,n)),o=$o(We(e,n,i)),a=$o(We(e,n,t));return!!(s!==r&&o!==a||s===0&&Jo(i,e,t)||r===0&&Jo(i,n,t)||o===0&&Jo(e,i,n)||a===0&&Jo(e,t,n))}function Jo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $o(i){return i>0?1:i<0?-1:0}function $d(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hr(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Kd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function af(i,t){let e=Cc(i.i,i.x,i.y),n=Cc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cu(i,t,e,n){let s=Cc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rc=class{static triangulate(t,e,n=2){return Fd(t,e,n)}},ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hu(t),uu(n,t);let o=t.length;e.forEach(hu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,uu(n,e[l]);let a=Rc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function hu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xr=class i extends Ne{constructor(t=new qs([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:jd,T,S=!1,R,w,x,b;if(g){T=g.getSpacedPoints(h),S=!0,f=!1;let at=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,at),w=new U,x=new U,b=new U}f||(m=0,d=0,p=0,M=0);let N=a.extractPoints(c),E=N.shape,O=N.holes;!ss.isClockWise(E)&&(E=E.reverse());for(let at=0,Rt=O.length;at<Rt;at++){let St=O[at];ss.isClockWise(St)&&(O[at]=St.reverse())}function A(at){let St=10000000000000001e-36,Xt=at[0];for(let vt=1;vt<=at.length;vt++){let pe=vt%at.length,ee=at[pe],Me=ee.x-Xt.x,Tt=ee.y-Xt.y,kt=Me*Me+Tt*Tt,P=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(Xt.x),Math.abs(Xt.y)),Wt=St*P*P;if(kt<=Wt){at.splice(pe,1),vt--;continue}Xt=ee}}A(E),O.forEach(A);let F=O.length,z=E;for(let at=0;at<F;at++){let Rt=O[at];E=E.concat(Rt)}function J(at,Rt,St){return Rt||he("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(Rt,St)}let q=E.length;function K(at,Rt,St){let Xt,vt,pe,ee=at.x-Rt.x,Me=at.y-Rt.y,Tt=St.x-at.x,kt=St.y-at.y,P=ee*ee+Me*Me,Wt=ee*kt-Me*Tt;if(Math.abs(Wt)>Number.EPSILON){let Ft=Math.sqrt(P),jt=Math.sqrt(Tt*Tt+kt*kt),ft=Rt.x-Me/Ft,re=Rt.y+ee/Ft,Vt=St.x-kt/jt,te=St.y+Tt/jt,C=((Vt-ft)*kt-(te-re)*Tt)/(ee*kt-Me*Tt);Xt=ft+ee*C-at.x,vt=re+Me*C-at.y;let y=Xt*Xt+vt*vt;if(y<=2)return new bt(Xt,vt);pe=Math.sqrt(y/2)}else{let Ft=!1;ee>Number.EPSILON?Tt>Number.EPSILON&&(Ft=!0):ee<-Number.EPSILON?Tt<-Number.EPSILON&&(Ft=!0):Math.sign(Me)===Math.sign(kt)&&(Ft=!0),Ft?(Xt=-Me,vt=ee,pe=Math.sqrt(P)):(Xt=ee,vt=Me,pe=Math.sqrt(P/2))}return new bt(Xt/pe,vt/pe)}let V=[];for(let at=0,Rt=z.length,St=Rt-1,Xt=at+1;at<Rt;at++,St++,Xt++)St===Rt&&(St=0),Xt===Rt&&(Xt=0),V[at]=K(z[at],z[St],z[Xt]);let st=[],ut,At=V.concat();for(let at=0,Rt=F;at<Rt;at++){let St=O[at];ut=[];for(let Xt=0,vt=St.length,pe=vt-1,ee=Xt+1;Xt<vt;Xt++,pe++,ee++)pe===vt&&(pe=0),ee===vt&&(ee=0),ut[Xt]=K(St[Xt],St[pe],St[ee]);st.push(ut),At=At.concat(ut)}let Nt;if(m===0)Nt=ss.triangulateShape(z,O);else{let at=[],Rt=[];for(let St=0;St<m;St++){let Xt=St/m,vt=d*Math.cos(Xt*Math.PI/2),pe=p*Math.sin(Xt*Math.PI/2)+M;for(let ee=0,Me=z.length;ee<Me;ee++){let Tt=J(z[ee],V[ee],pe);ie(Tt.x,Tt.y,-vt),Xt===0&&at.push(Tt)}for(let ee=0,Me=F;ee<Me;ee++){let Tt=O[ee];ut=st[ee];let kt=[];for(let P=0,Wt=Tt.length;P<Wt;P++){let Ft=J(Tt[P],ut[P],pe);ie(Ft.x,Ft.y,-vt),Xt===0&&kt.push(Ft)}Xt===0&&Rt.push(kt)}}Nt=ss.triangulateShape(at,Rt)}let Z=Nt.length,gt=p+M;for(let at=0;at<q;at++){let Rt=f?J(E[at],At[at],gt):E[at];S?(x.copy(R.normals[0]).multiplyScalar(Rt.x),w.copy(R.binormals[0]).multiplyScalar(Rt.y),b.copy(T[0]).add(x).add(w),ie(b.x,b.y,b.z)):ie(Rt.x,Rt.y,0)}for(let at=1;at<=h;at++)for(let Rt=0;Rt<q;Rt++){let St=f?J(E[Rt],At[Rt],gt):E[Rt];S?(x.copy(R.normals[at]).multiplyScalar(St.x),w.copy(R.binormals[at]).multiplyScalar(St.y),b.copy(T[at]).add(x).add(w),ie(b.x,b.y,b.z)):ie(St.x,St.y,u/h*at)}for(let at=m-1;at>=0;at--){let Rt=at/m,St=d*Math.cos(Rt*Math.PI/2),Xt=p*Math.sin(Rt*Math.PI/2)+M;for(let vt=0,pe=z.length;vt<pe;vt++){let ee=J(z[vt],V[vt],Xt);ie(ee.x,ee.y,u+St)}for(let vt=0,pe=O.length;vt<pe;vt++){let ee=O[vt];ut=st[vt];for(let Me=0,Tt=ee.length;Me<Tt;Me++){let kt=J(ee[Me],ut[Me],Xt);S?ie(kt.x,kt.y+T[h-1].y,T[h-1].x+St):ie(kt.x,kt.y,u+St)}}}Ut(),qt();function Ut(){let at=s.length/3;if(f){let Rt=0,St=q*Rt;for(let Xt=0;Xt<Z;Xt++){let vt=Nt[Xt];De(vt[2]+St,vt[1]+St,vt[0]+St)}Rt=h+m*2,St=q*Rt;for(let Xt=0;Xt<Z;Xt++){let vt=Nt[Xt];De(vt[0]+St,vt[1]+St,vt[2]+St)}}else{for(let Rt=0;Rt<Z;Rt++){let St=Nt[Rt];De(St[2],St[1],St[0])}for(let Rt=0;Rt<Z;Rt++){let St=Nt[Rt];De(St[0]+q*h,St[1]+q*h,St[2]+q*h)}}n.addGroup(at,s.length/3-at,0)}function qt(){let at=s.length/3,Rt=0;Lt(z,Rt),Rt+=z.length;for(let St=0,Xt=O.length;St<Xt;St++){let vt=O[St];Lt(vt,Rt),Rt+=vt.length}n.addGroup(at,s.length/3-at,1)}function Lt(at,Rt){let St=at.length;for(;--St>=0;){let Xt=St,vt=St-1;vt<0&&(vt=at.length-1);for(let pe=0,ee=h+m*2;pe<ee;pe++){let Me=q*pe,Tt=q*(pe+1),kt=Rt+Xt+Me,P=Rt+vt+Me,Wt=Rt+vt+Tt,Ft=Rt+Xt+Tt;Qt(kt,P,Wt,Ft)}}}function ie(at,Rt,St){l.push(at),l.push(Rt),l.push(St)}function De(at,Rt,St){le(at),le(Rt),le(St);let Xt=s.length/3,vt=v.generateTopUV(n,s,Xt-3,Xt-2,Xt-1);Te(vt[0]),Te(vt[1]),Te(vt[2])}function Qt(at,Rt,St,Xt){le(at),le(Rt),le(Xt),le(Rt),le(St),le(Xt);let vt=s.length/3,pe=v.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);Te(pe[0]),Te(pe[1]),Te(pe[3]),Te(pe[1]),Te(pe[2]),Te(pe[3])}function le(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function Te(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Aa[s.type]().fromJSON(s)),new i(n,t.options)}},jd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],M=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-u),new bt(f,1-p),new bt(M,1-g)]:[new bt(a,1-l),new bt(h,1-u),new bt(d,1-p),new bt(m,1-g)]}};function tp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ki=class i extends as{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var qr=class i extends as{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ke=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],M=[],m=[];for(let g=0;g<h;g++){let v=g*f-o;for(let T=0;T<c;T++){let S=T*u-r;p.push(S,-v,0),M.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,S=v+c*(g+1),R=v+1+c*(g+1),w=v+1+c*g;d.push(T,S,w),d.push(S,R,w)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(M,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ui=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],M=[],m=[];for(let g=0;g<=n;g++){let v=[],T=g/n,S=o+T*a,R=t*Math.cos(S),w=Math.sqrt(t*t-R*R),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let N=b/e,E=s+N*r;u.x=-w*Math.cos(E),u.y=R,u.z=w*Math.sin(E),p.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),m.push(N+x,1-T),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let T=h[g][v+1],S=h[g][v],R=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&d.push(T,S,w),(g!==n-1||l<Math.PI)&&d.push(S,R,w)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(M,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ei=class i extends as{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Gi=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let M=0;M<=n;M++){let m=o+M/n*a;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let g=(s+1)*M+m-1,v=(s+1)*(M-1)+m-1,T=(s+1)*(M-1)+m,S=(s+1)*M+m;l.push(g,v,S),l.push(v,T,S)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var fi=class i extends Ne{constructor(t=new zi(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new bt,h=new U,u=[],f=[],d=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function M(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),v(),g()}function m(T){h=t.getPointAt(T/e,h);let S=o.normals[T],R=o.binormals[T];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,b=Math.sin(x),N=-Math.cos(x);l.x=N*S.x+b*R.x,l.y=N*S.y+b*R.y,l.z=N*S.z+b*R.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=e;T++)for(let S=1;S<=s;S++){let R=(s+1)*(T-1)+(S-1),w=(s+1)*T+(S-1),x=(s+1)*T+S,b=(s+1)*(T-1)+S;p.push(R,w,b),p.push(w,x,b)}}function v(){for(let T=0;T<=e;T++)for(let S=0;S<=s;S++)c.x=T/e,c.y=S/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fu(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=ms(i[e]);for(let s in n)t[s]=n[s]}return t}function fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ep(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var lf={clone:ms,merge:xn},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qe=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ra=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ls(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends Vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tc:r=t,a=2*e-n;break;case wc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:o=t,l=2*n-e;break;case wc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),M=p*p,m=M*p,g=-f*m+2*f*M-f*p,v=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*M+.5*p,S=d*m-d*M;for(let R=0;R!==a;++R)r[R]=g*o[h+R]+v*o[c+R]+T*o[l+R]+S*o[u+R];return r}},La=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Na=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends Vi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),M=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*M+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let M=o[c+p],m=o[l+p],g=d*f+p*2,v=u[g],T=u[g+1],S=t*f+p*2,R=h[S],w=h[S+1],x=rp(n,e,v,R,s);r[p]=cf(x,M,T,w,m)}return r}};function cf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=cf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=sp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ko(t.settings)&&(n.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case fa:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ko(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ko(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){he("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&rd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let M=e[u+p];if(M!==e[f+p]||M!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=fa;var Hi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Mr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="color";var Fa=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="number";var Oa=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yr=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Mr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="vector";var za=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new za,ka=class{constructor(t){this.manager=t!==void 0?t:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Jr=class extends Zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mc=new ve,mu=new U,gu=new U,Ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Os||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qo=new U,jo=new wn,ni=new U,$r=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qo,jo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,jo,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Qo,jo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,jo,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new U,xu=new bt,_u=new bt,Mn=class extends $r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,xu,_u),e.subVectors(_u,xu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kr=class extends $r{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pc=class extends Ga{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cs=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ns=-90,Ds=1,Js=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Ns,Ds,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Ns,Ds,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Ns,Ds,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Ns,Ds,t,e);a.layers=this.layers,this.add(a);let l=new Mn(Ns,Ds,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Ns,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Va=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",op=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",ap="[^"+ch.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",hh),cp=/(WCOD+)?/.source.replace("WCOD",ap),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),fp=new RegExp("^"+lp+cp+hp+up+"$"),dp=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],Ic=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(n)||ta.includes(e.objectIndex)||ta.includes(s)||ta.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Ic;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bx=new Float32Array(1);var Lc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function uh(i,t,e,n){let s=pp(n);switch(e){case Qc:return i*t;case Ya:return i*t/s.components*s.byteLength;case Za:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case jc:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case $a:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case tl:return Math.max(i,16)*Math.max(t,8)/4;case Ka:case ja:return Math.max(i,8)*Math.max(t,8)/2;case el:case nl:case sl:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:case ro:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ml:case Sl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oo:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pp(i){switch(i){case An:case Zc:return{byteLength:1,components:1};case Qs:case Jc:case Jn:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Zn:case Wa:case bn:return{byteLength:4,components:1};case $c:case Kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sp(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let M=f[d],m=f[p];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,M=f.length;p<M;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pm=`#ifdef USE_ANISOTROPY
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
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
#endif`,ym=`uniform sampler2D dfgLUT;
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
}`,Mm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform float backgroundBlurriness;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,J0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,j0=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:bp,alphahash_pars_fragment:Tp,alphamap_fragment:wp,alphamap_pars_fragment:Ap,alphatest_fragment:Ep,alphatest_pars_fragment:Cp,aomap_fragment:Rp,aomap_pars_fragment:Pp,batching_pars_vertex:Ip,batching_vertex:Lp,begin_vertex:Np,beginnormal_vertex:Dp,bsdfs:Up,iridescence_fragment:Fp,bumpmap_pars_fragment:Op,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Hp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Zp,displacementmap_vertex:Jp,emissivemap_fragment:$p,emissivemap_pars_fragment:Kp,colorspace_fragment:Qp,colorspace_pars_fragment:jp,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:om,fog_fragment:am,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:fm,lights_pars_begin:dm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:xm,lights_phong_pars_fragment:_m,lights_physical_fragment:vm,lights_physical_pars_fragment:ym,lights_fragment_begin:Mm,lights_fragment_maps:Sm,lights_fragment_end:bm,lightprobes_pars_fragment:Tm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Cm,map_fragment:Rm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:Bm,morphtarget_vertex:zm,normal_fragment_begin:km,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Hm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Jm,opaque_fragment:$m,packing:Km,premultiplied_alpha_fragment:Qm,project_vertex:jm,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:o0,shadowmask_pars_fragment:a0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:f0,specularmap_pars_fragment:d0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:x0,uv_pars_fragment:_0,uv_pars_vertex:v0,uv_vertex:y0,worldpos_vertex:M0,background_vert:S0,background_frag:b0,backgroundCube_vert:T0,backgroundCube_frag:w0,cube_vert:A0,cube_frag:E0,depth_vert:C0,depth_frag:R0,distance_vert:P0,distance_frag:I0,equirect_vert:L0,equirect_frag:N0,linedashed_vert:D0,linedashed_frag:U0,meshbasic_vert:F0,meshbasic_frag:O0,meshlambert_vert:B0,meshlambert_frag:z0,meshmatcap_vert:k0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:H0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:q0,meshphysical_frag:Y0,meshtoon_vert:Z0,meshtoon_frag:J0,points_vert:$0,points_frag:K0,shadow_vert:Q0,shadow_frag:j0,sprite_vert:tg,sprite_frag:eg},co=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:us});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=ln),new Js(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Js(1,10,null),this._boxMesh=new Re(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ci||t.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,t,e){return new co(i,{minFilter:ds,generateMipmaps:t,type:Jn,colorSpace:Sr,depthBuffer:e})}function er(i,t,e){return new rn({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:cn,blending:us,depthTest:!1,depthWrite:!1})}function uf(i){return er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ff(i){return er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ng=256,df=256,ig=512,ph=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Cl(6/r),16),ng),a=Math.min(2*o,df),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ll(o,!1,!1),n.texture.minFilter=ln);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ci||t.mapping===Xi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Cl(s),df),ig);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sg(){return er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},xi={basic:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:xn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:xn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:xn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:xn([Gt.points,Gt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:xn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:xn([Gt.common,Gt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:xn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:xn([Gt.sprite,Gt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:xn([Gt.common,Gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:xn([Gt.lights,Gt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};xi.physical={uniforms:xn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Rl={r:0,b:0,g:0},rg=new ve,Nf=new me;Nf.set(-1,0,0,0,1,0,0,0,1);function og(i,t,e,n,s,r){let o=new _e(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function M(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Ci||x===Xi||x===jr||x===to)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let b=R.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let N=w.image;if(!(N&&(w.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new ph(i)),x.renderTarget=p.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(R){let w=!1,x=M(R);x===null?T(o,a):x&&x.isColor&&(T(x,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,w){let x=M(w);x&&x.isCubeTexture?(c===void 0&&(c=new Re(new gn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:ms(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,N,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nf),c.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Le,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Re(new Ke(2,2),new rn({name:"BackgroundMaterial",uniforms:ms(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,w){R.getRGB(Rl,lh(i)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(R,w=1){o.set(R),a=w,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,T(o,a)},render:g,addToRenderList:v,dispose:S}}function ag(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(O,G,A,F,z){let J=!1,q=u(O,F,A,G);r!==q&&(r=q,c(r.object)),J=d(O,F,A,z),J&&p(O,F,A,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,S(O,G,A,F),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,G,A,F){let z=F.wireframe===!0,J=n[G.id];J===void 0&&(J={},n[G.id]=J);let q=O.isInstancedMesh===!0?O.id:0,K=J[q];K===void 0&&(K={},J[q]=K);let V=K[A.id];V===void 0&&(V={},K[A.id]=V);let st=V[z];return st===void 0&&(st=f(l()),V[z]=st),st}function f(O){let G=[],A=[],F=[];for(let z=0;z<e;z++)G[z]=0,A[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:A,attributeDivisors:F,object:O,attributes:{},index:null}}function d(O,G,A,F){let z=r.attributes,J=G.attributes,q=0,K=A.getAttributes();for(let V in K)if(K[V].location>=0){let ut=z[V],At=J[V];if(At===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(At=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(At=O.instanceColor)),ut===void 0||ut.attribute!==At||At&&ut.data!==At.data)return!0;q++}return r.attributesNum!==q||r.index!==F}function p(O,G,A,F){let z={},J=G.attributes,q=0,K=A.getAttributes();for(let V in K)if(K[V].location>=0){let ut=J[V];ut===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(ut=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(ut=O.instanceColor));let At={};At.attribute=ut,ut&&ut.data&&(At.data=ut.data),z[V]=At,q++}r.attributes=z,r.attributesNum=q,r.index=F}function M(){let O=r.newAttributes;for(let G=0,A=O.length;G<A;G++)O[G]=0}function m(O){g(O,0)}function g(O,G){let A=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;A[O]=1,F[O]===0&&(i.enableVertexAttribArray(O),F[O]=1),z[O]!==G&&(i.vertexAttribDivisor(O,G),z[O]=G)}function v(){let O=r.newAttributes,G=r.enabledAttributes;for(let A=0,F=G.length;A<F;A++)G[A]!==O[A]&&(i.disableVertexAttribArray(A),G[A]=0)}function T(O,G,A,F,z,J,q){q===!0?i.vertexAttribIPointer(O,G,A,z,J):i.vertexAttribPointer(O,G,A,F,z,J)}function S(O,G,A,F){M();let z=F.attributes,J=A.getAttributes(),q=G.defaultAttributeValues;for(let K in J){let V=J[K];if(V.location>=0){let st=z[K];if(st===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(st=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(st=O.instanceColor)),st!==void 0){let ut=st.normalized,At=st.itemSize,Nt=t.get(st);if(Nt===void 0)continue;let Z=Nt.buffer,gt=Nt.type,Ut=Nt.bytesPerElement,qt=gt===i.INT||gt===i.UNSIGNED_INT||st.gpuType===Wa;if(st.isInterleavedBufferAttribute){let Lt=st.data,ie=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,De=st.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let Qt=0;Qt<V.locationSize;Qt++)g(V.location+Qt,Lt.meshPerAttribute);O.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let Qt=0;Qt<V.locationSize;Qt++)m(V.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Qt=0;Qt<V.locationSize;Qt++)T(V.location+Qt,At/V.locationSize,gt,ut,ie*Ut,(De+At/V.locationSize*Qt)*Ut,qt)}else{if(st.isInstancedBufferAttribute){for(let Lt=0;Lt<V.locationSize;Lt++)g(V.location+Lt,st.meshPerAttribute);O.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Lt=0;Lt<V.locationSize;Lt++)m(V.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Lt=0;Lt<V.locationSize;Lt++)T(V.location+Lt,At/V.locationSize,gt,ut,At*Ut,At/V.locationSize*Lt*Ut,qt)}}else if(q!==void 0){let ut=q[K];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(V.location,ut);break;case 3:i.vertexAttrib3fv(V.location,ut);break;case 4:i.vertexAttrib4fv(V.location,ut);break;default:i.vertexAttrib1fv(V.location,ut)}}}}v()}function R(){N();for(let O in n){let G=n[O];for(let A in G){let F=G[A];for(let z in F){let J=F[z];for(let q in J)h(J[q].object),delete J[q];delete F[z]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let G=n[O.id];for(let A in G){let F=G[A];for(let z in F){let J=F[z];for(let q in J)h(J[q].object),delete J[q];delete F[z]}}delete n[O.id]}function x(O){for(let G in n){let A=n[G];for(let F in A){let z=A[F];if(z[O.id]===void 0)continue;let J=z[O.id];for(let q in J)h(J[q].object),delete J[q];delete z[O.id]}}}function b(O){for(let G in n){let A=n[G],F=O.isInstancedMesh===!0?O.id:0,z=A[F];if(z!==void 0){for(let J in z){let q=z[J];for(let K in q)h(q[K].object),delete q[K];delete z[J]}delete A[F],Object.keys(A).length===0&&delete n[G]}}}function N(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:m,disableUnusedAttributes:v}}function lg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==$n&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==An&&x!==bn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:R,samples:w}}function hg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qn,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,T=v*4,S=g.clippingState||null;l.value=S,S=h(p,f,T,d);for(let R=0;R!==T;++R)S[R]=e[R];g.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=l.value,p!==!0||m===null){let g=d+M*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=d;T!==M;++T,S+=4)o.copy(u[T]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var pf=256,ug=3,fg=20,Df=256,Uf=16,dg=3,pg=new U,mg=new _e,Nl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=pg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(mg));let m=new Js(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pf,Cl(t))}_fromTexture(t,e){t.mapping===Ci||t.mapping===Xi?this._setSize(t.image.length===0?pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-ug;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gg(),this._integrationMaterial=xg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-dg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_g());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function gg(){return er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function xg(){return er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function _g(){return er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fg}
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
	`)}function vg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===jr||d===to)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let M=new co(p.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===jr||d===to,M=d===Ci||d===Xi;if(p||M){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Nl(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new Nl(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===jr?f.mapping=Ci:d===to&&(f.mapping=Xi),f}function l(f){let d=0,p=6;for(let M=0;M<p;M++)f[M]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function Mg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let M=r.get(p);M&&(t.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(p){let M=p.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function u(p){let M=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=M!==null?M.count:m.count-1,T=m.count>=65535?Vs:Gs,S=new T(Math.ceil(v/3)*6,1),R=S.array;if(M!==null){let x=M.array;g=M.version;for(let b=0,N=0;b<v;b+=3){let E=x[b+0],O=x[b+1],G=x[b+2];R[N++]=E,R[N++]=O,R[N++]=O,R[N++]=G,R[N++]=G,R[N++]=E}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){let N=x+0,E=x+1,O=x+2;R[b++]=N,R[b++]=E,R[b++]=E,R[b++]=O,R[b++]=O,R[b++]=N}}S.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,S)}function f(p){let M=r.get(p);if(M){let m=p.index;m!==null&&M.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let M=s[p].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Sg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let M=0;for(let m=0;m<d;m++)M+=f[m];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tg(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let N=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),M===!0&&(T=3);let S=a.attributes.position.count*T,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*R*4*u),x=new wr(w,S,R,u);x.type=bn,x.needsUpdate=!0;let b=T*4;for(let E=0;E<u;E++){let O=m[E],G=g[E],A=v[E],F=S*R*4*E;for(let z=0;z<O.count;z++){let J=z*b;d===!0&&(s.fromBufferAttribute(O,z),w[F+J+0]=s.x,w[F+J+1]=s.y,w[F+J+2]=s.z,w[F+J+3]=0),p===!0&&(s.fromBufferAttribute(G,z),w[F+J+4]=s.x,w[F+J+5]=s.y,w[F+J+6]=s.z,w[F+J+7]=0),M===!0&&(s.fromBufferAttribute(A,z),w[F+J+8]=s.x,w[F+J+9]=s.y,w[F+J+10]=s.z,w[F+J+11]=A.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new bt(S,R)},n.set(a,f),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ag={[kc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[Qr]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function Eg(i,t,e,n,s,r){let o=new Ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ne;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let u=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Re(h,u),d=new Kr(-1,1,1,-1,0,1),p=null,M=null,m=!1,g,v=null,T=[],S=!1,R=performance.now();this.setSize=function(w,x){o.setSize(w,x),a!==null&&a.setSize(w,x),l!==null&&l.setSize(w,x);for(let b=0;b<T.length;b++){let N=T[b];N.setSize&&N.setSize(w,x)}},this.setEffects=function(w){T=w,S=T.length>0&&T[0].isRenderPass===!0;let x=o.width,b=o.height;T.length>0&&a===null&&(a=new Ln(x,b,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(x,b,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&T.some(E=>E.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&c===null&&(c=new wi(x,b),r===!0&&(c.format=mi,c.type=ps)),o.dispose(),o.depthTexture=N?c:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let E=0;E<T.length;E++){let O=T[E];O.setSize&&O.setSize(x,b),N&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===pi&&T.length===0)return!1;if(v=x,x!==null){let b=x.width,N=x.height;(o.width!==b||o.height!==N)&&this.setSize(b,N)}return S===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=pi,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),b=(x-R)/1e3;R=x;let N=o,E=a;for(let O=0;O<T.length;O++){let G=T[O];G.enabled!==!1&&(G.render(w,E,N,b),G.needsSwap!==!1&&(N=E,E=E===a?l:a))}if(p!==w.outputColorSpace||M!==w.toneMapping){p=w.outputColorSpace,M=w.toneMapping,u.defines={},Ae.getTransfer(p)===Le&&(u.defines.SRGB_TRANSFER="");let O=Ag[M];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(v),w.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ff=new Sn,Of=new wi(1,1),Bf=new Nr(1),zf=new wr,kf=new ga,Gf=new Lr,mf=[],gf=[],xf=new Float32Array(16),_f=new Float32Array(9),vf=new Float32Array(4);function nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),nn(e,n)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),nn(e,n)}}function Dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),nn(e,n)}}function Ug(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Fl(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(Of):r=Ff,e.setTexture2D(t||r,s)}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kf,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(Bf):r=Gf,e.setTextureCube(t||r,s)}function qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zf,s)}function Yg(i){switch(i){case 5126:return Cg;case 35664:return Rg;case 35665:return Pg;case 35666:return Ig;case 35674:return Lg;case 35675:return Ng;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}function Zg(i,t){i.uniform1fv(this.addr,t)}function Jg(i,t){let e=nr(t,this.size,2);i.uniform2fv(this.addr,e)}function $g(i,t){let e=nr(t,this.size,3);i.uniform3fv(this.addr,e)}function Kg(i,t){let e=nr(t,this.size,4);i.uniform4fv(this.addr,e)}function Qg(i,t){let e=nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jg(i,t){let e=nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function t1(i,t){let e=nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function e1(i,t){i.uniform1iv(this.addr,t)}function n1(i,t){i.uniform2iv(this.addr,t)}function i1(i,t){i.uniform3iv(this.addr,t)}function s1(i,t){i.uniform4iv(this.addr,t)}function r1(i,t){i.uniform1uiv(this.addr,t)}function o1(i,t){i.uniform2uiv(this.addr,t)}function a1(i,t){i.uniform3uiv(this.addr,t)}function l1(i,t){i.uniform4uiv(this.addr,t)}function c1(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fl(Of):o=Ff;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function h1(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kf,r[o])}function u1(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fl(Bf):o=Gf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function f1(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zf,r[o])}function d1(i){switch(i){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return jg;case 35676:return t1;case 5124:case 35670:return e1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return o1;case 36295:return a1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}var mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yg(e.type)}},gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d1(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function yf(i,t){i.seq.push(t),i.map[t.id]=t}function p1(i,t,e){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),o=fh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yf(e,c===void 0?new mh(a,i,t):new gh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new xh(a),yf(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);p1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Mf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var m1=37297,g1=0;function x1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Sf=new me;function _1(i){Ae._getMatrix(Sf,Ae.workingColorSpace,i);let t=`mat3( ${Sf.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+x1(i.getShaderSource(t),a)}else return r}function v1(i,t){let e=_1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y1={[kc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[Hc]:"ACESFilmic",[Xc]:"AgX",[Qr]:"Neutral",[Wc]:"Custom"};function M1(i,t){let e=y1[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new U;function S1(){Ae.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function T1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lo(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(A1,E1)}function E1(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _h(e)}var C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(C1,R1)}function R1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var P1={[hs]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function I1(i){return P1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L1={[Xi]:"ENVMAP_MODE_REFRACTION"};function N1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D1={[zc]:"ENVMAP_BLENDING_MULTIPLY",[ku]:"ENVMAP_BLENDING_MIX",[Gu]:"ENVMAP_BLENDING_ADD"};function U1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":D1[i.combine]||"ENVMAP_BLENDING_NONE"}function F1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=I1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N1(e),u=U1(e),f=b1(e),d=T1(r),p=s.createProgram(),M,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(lo).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(lo).join(`
`),m.length>0&&(m+=`
`)):(M=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),m=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ye.tonemapping_pars_fragment:"",e.toneMapping!==pi?M1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,v1("linearToOutputTexel",e.outputColorSpace),S1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=_h(o),o=Tf(o,e),o=wf(o,e),a=_h(a),a=Tf(a,e),a=wf(a,e),o=Af(o),a=Af(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+M+o,T=g+m+a,S=Mf(s,s.VERTEX_SHADER,v),R=Mf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(E){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(S)||"",A=s.getShaderInfoLog(R)||"",F=O.trim(),z=G.trim(),J=A.trim(),q=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,R);else{let V=bf(s,S,"vertex"),st=bf(s,R,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+V+`
`+st)}else F!==""?ce("WebGLProgram: Program Info Log:",F):(z===""||J==="")&&(K=!1);K&&(E.diagnostics={runnable:q,programLog:F,vertexShader:{log:z,prefix:M},fragmentShader:{log:J,prefix:m}})}s.deleteShader(S),s.deleteShader(R),x=new tr(s,p),b=w1(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,m1)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}var O1=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yh(t),e.set(t,n)),n}},yh=class{constructor(t){this.id=O1++,this.code=t,this.usedTimes=0}};function B1(i){return i===qi||i===ro||i===oo}function z1(i,t,e,n,s,r){let o=new Ar,a=new vh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,N,E,O,G){let A=E.fog,F=O.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||z,J),K=f[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&ce("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let st=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ut=st!==void 0?st.length:0,At=0;F.morphAttributes.position!==void 0&&(At=1),F.morphAttributes.normal!==void 0&&(At=2),F.morphAttributes.color!==void 0&&(At=3);let Nt,Z,gt,Ut;if(K){let It=xi[K];Nt=It.vertexShader,Z=It.fragmentShader}else{Nt=x.vertexShader,Z=x.fragmentShader;let It=a.getVertexShaderStage(x),xe=a.getFragmentShaderStage(x);a.update(x,It,xe),gt=It.id,Ut=xe.id}let qt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),ie=O.isInstancedMesh===!0,De=O.isBatchedMesh===!0,Qt=!!x.map,le=!!x.matcap,Te=!!q,at=Te&&q.isPMREMTexture===!0,Rt=!!x.aoMap,St=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,pe=!!x.displacementMap,ee=!!x.emissiveMap,Me=!!x.metalnessMap,Tt=!!x.roughnessMap,kt=x.anisotropy>0,P=x.clearcoat>0,Wt=x.diffuseRoughness>0,Ft=x.dispersion>0,jt=x.retroreflectivity>0,ft=x.iridescence>0,re=x.sheen>0,Vt=x.transmission>0,te=kt&&!!x.anisotropyMap,C=P&&!!x.clearcoatMap,y=P&&!!x.clearcoatNormalMap,Y=P&&!!x.clearcoatRoughnessMap,pt=Wt&&!!x.diffuseRoughnessMap,it=ft&&!!x.iridescenceMap,yt=ft&&!!x.iridescenceThicknessMap,wt=re&&!!x.sheenColorMap,tt=re&&!!x.sheenRoughnessMap,Q=!!x.specularMap,Pt=!!x.specularColorMap,Yt=!!x.specularIntensityMap,L=Vt&&!!x.transmissionMap,j=Vt&&!!x.thicknessMap,mt=!!x.gradientMap,Mt=!!x.alphaMap,Ot=x.alphaTest>0,Et=!!x.alphaHash,oe=!!x.extensions,dt=pi;x.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let ge=at?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,$t={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Nt,fragmentShader:Z,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:Ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:De,batchingColor:De&&O._colorsTexture!==null,instancing:ie,instancingColor:ie&&O.instanceColor!==null,instancingMorph:ie&&O.morphTexture!==null,outputColorSpace:qt===null?i.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Qt,matcap:le,envMap:Te,envMapMode:Te&&q.mapping,envMapPMREM:at,envMapMaxLod:at?ge.length-1:null,envMapSize:at?ge[0].width:null,aoMap:Rt,lightMap:St,bumpMap:Xt,normalMap:vt,displacementMap:pe,emissiveMap:ee,normalMapObjectSpace:vt&&x.normalMapType===Wu,normalMapTangentSpace:vt&&x.normalMapType===El,packedNormalMap:vt&&x.normalMapType===El&&B1(x.normalMap.format),metalnessMap:Me,roughnessMap:Tt,anisotropy:kt,anisotropyMap:te,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:Y,diffuseRoughness:Wt,diffuseRoughnessMap:pt,dispersion:Ft,retroreflection:jt,iridescence:ft,iridescenceMap:it,iridescenceThicknessMap:yt,sheen:re,sheenColorMap:wt,sheenRoughnessMap:tt,specularMap:Q,specularColorMap:Pt,specularIntensityMap:Yt,transmission:Vt,transmissionMap:L,thicknessMap:j,gradientMap:mt,opaque:x.transparent===!1&&x.blending===Ks&&x.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Ot,alphaHash:Et,combine:x.combine,mapUv:Qt&&d(x.map.channel),aoMapUv:Rt&&d(x.aoMap.channel),lightMapUv:St&&d(x.lightMap.channel),bumpMapUv:Xt&&d(x.bumpMap.channel),normalMapUv:vt&&d(x.normalMap.channel),displacementMapUv:pe&&d(x.displacementMap.channel),emissiveMapUv:ee&&d(x.emissiveMap.channel),metalnessMapUv:Me&&d(x.metalnessMap.channel),roughnessMapUv:Tt&&d(x.roughnessMap.channel),anisotropyMapUv:te&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:Pt&&d(x.specularColorMap.channel),specularIntensityMapUv:Yt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:Mt&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(vt||kt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Qt||Mt),fog:!!A,useFog:x.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Lt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:At,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Qt&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===Le,decodeVideoTextureEmissive:ee&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===Le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===on,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function M(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)b.push(N),b.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let b=f[x.type],N;if(b){let E=xi[b];N=lf.clone(E.uniforms)}else N=x.uniforms;return N}function T(x,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new F1(i,b,x,s),c.push(N),h.set(b,N)),N}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:w}}function k1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function G1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,M,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=M,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,d,p,M,m,g,v){v.reversedDepth===!0&&(m=-m);let T=a(f,d,p,M,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,M,m,g){let v=a(f,d,p,M,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||G1),n.length>1&&n.sort(d||Cf),s.length>1&&s.sort(d||Cf)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function V1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Rf,i.set(n,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function H1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new _e};break;case"SpotLight":e={position:new U,direction:new U,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function W1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var X1=0;function q1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y1(i){let t=new H1,e=W1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new ve,o=new ve;function a(c){let h=0,u=0,f=0,d=0,p=0,M=0,m=0,g=0,v=0,T=0,S=0,R=0,w=0,x=0,b=0,N=0;c.sort(q1);for(let O=0,G=c.length;O<G;O++){let A=c[O],F=A.color,z=A.intensity,J=A.distance,q=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===qi?q=A.shadow.map.texture:q=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=F.r*z,u+=F.g*z,f+=F.b*z;else if(A.isSunLight){let K=t.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,st=e.get(A);st.shadowIntensity=V.intensity,st.shadowBias=V.bias,st.shadowNormalBias=V.normalBias,st.shadowRadius=V.radius,st.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=st,n.sunShadowMap[p]=q;let ut=V.getViewportCount();for(let At=0;At<ut;At++)n.sunShadowMatrix[M+At]=V.getMatrix(At),n.sunShadowCascade[M+At]=V._cascadeData[At];M+=ut,p++}n.sun[d]=K,d++}else if(A.isDirectionalLight){let K=t.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,st=e.get(A);st.shadowIntensity=V.intensity,st.shadowBias=V.bias,st.shadowNormalBias=V.normalBias,st.shadowRadius=V.radius,st.shadowMapSize=V.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=A.shadow.matrix,R++}n.directional[m]=K,m++}else if(A.isSpotLight){let K=t.get(A);K.position.setFromMatrixPosition(A.matrixWorld),K.color.copy(F).multiplyScalar(z),K.distance=J,K.coneCos=Math.cos(A.angle),K.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),K.decay=A.decay,n.spot[v]=K;let V=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,V.updateMatrices(A),A.castShadow&&N++),n.spotLightMatrix[v]=V.matrix,A.castShadow){let st=e.get(A);st.shadowIntensity=V.intensity,st.shadowBias=V.bias,st.shadowNormalBias=V.normalBias,st.shadowRadius=V.radius,st.shadowMapSize=V.mapSize,n.spotShadow[v]=st,n.spotShadowMap[v]=q,x++}v++}else if(A.isRectAreaLight){let K=t.get(A);K.color.copy(F).multiplyScalar(z),K.halfWidth.set(A.width*.5,0,0),K.halfHeight.set(0,A.height*.5,0),n.rectArea[T]=K,T++}else if(A.isPointLight){let K=t.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),K.distance=A.distance,K.decay=A.decay,A.castShadow){let V=A.shadow,st=e.get(A);st.shadowIntensity=V.intensity,st.shadowBias=V.bias,st.shadowNormalBias=V.normalBias,st.shadowRadius=V.radius,st.shadowMapSize=V.mapSize,st.shadowCameraNear=V.camera.near,st.shadowCameraFar=V.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=A.shadow.matrix,w++}n.point[g]=K,g++}else if(A.isHemisphereLight){let K=t.get(A);K.skyColor.copy(A.color).multiplyScalar(z),K.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[S]=K,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==T||E.hemiLength!==S||E.numSunShadows!==p||E.numDirectionalShadows!==R||E.numPointShadows!==w||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,E.sunLength=d,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=T,E.hemiLength=S,E.numSunShadows=p,E.numDirectionalShadows=R,E.numPointShadows=w,E.numSpotShadows=x,E.numSpotMaps=b,n.version=X1++)}function l(c,h){let u=0,f=0,d=0,p=0,M=0,m=0,g=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let S=c[v];if(S.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(S.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),M++}else if(S.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Pf(i){let t=new Y1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Z1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pf(i),t.set(s,[a])):r>=o.length?(a=new Pf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$1=`uniform sampler2D shadow_pass;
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
}`,K1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Q1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],If=new ve,ao=new U,dh=new U;function j1(i,t,e){let n=new Oi,s=new bt,r=new bt,o=new Fe,a=new Ra,l=new Pa,c={},h=e.maxTextureSize,u={[di]:cn,[cn]:di,[on]:on},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:J1,fragmentShader:$1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Re(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let g=this.type;this.render=function(w,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Mu&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let N=i.getRenderTarget(),E=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),G=i.state;G.setBlending(us),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let A=g!==this.type;A&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=w.length;F<z;F++){let J=w[F],q=J.shadow;if(q===void 0){ce("WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let K=q.getFrameExtents();s.multiply(K),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,q.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=V,q.map===null||A===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===$s){if(J.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Ln(s.x,s.y,{format:qi,type:Jn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),q.map.texture.name=J.name+".shadowMap",q.map.depthTexture=new wi(s.x,s.y,bn),q.map.depthTexture.name=J.name+".shadowMapDepth",q.map.depthTexture.format=ri,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Xe,q.map.depthTexture.magFilter=Xe}else J.isPointLight?(q.map=new co(s.x),q.map.depthTexture=new Nr(s.x,Zn)):(q.map=new Ln(s.x,s.y),q.map.depthTexture=new wi(s.x,s.y,Zn)),q.map.depthTexture.name=J.name+".shadowMap",q.map.depthTexture.format=ri,this.type===hs?(q.map.depthTexture.compareFunction=V?eh:th,q.map.depthTexture.minFilter=ln,q.map.depthTexture.magFilter=ln):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Xe,q.map.depthTexture.magFilter=Xe);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let st=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();J.isPointLight!==!0&&q.updateMatrices(J,b);let ut=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let At=0;At<st;At++){let Nt=q.getCamera(At);if(J.isPointLight){let Z=q.camera,gt=q.matrix,Ut=J.distance||Z.far;Ut!==Z.far&&(Z.far=Ut,Z.updateProjectionMatrix()),ao.setFromMatrixPosition(J.matrixWorld),Z.position.copy(ao),dh.copy(Z.position),dh.add(K1[At]),Z.up.copy(Q1[At]),Z.lookAt(dh),Z.updateMatrixWorld(),gt.makeTranslation(-ao.x,-ao.y,-ao.z),If.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),q._frustum.setFromProjectionMatrix(If,Z.coordinateSystem,Z.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,At),i.clear();else{At===0&&(i.setRenderTarget(q.map),i.clear());let Z=q.getViewport(At);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),G.viewport(o)}n=q.getFrustum(At),S(x,b,Nt,J,ut,this.type)}q.isPointLightShadow!==!0&&this.type===$s&&v(q,b),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,E,O)};function v(w,x){let b=t.update(M);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ln(s.x,s.y,{format:qi,type:Jn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,M,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,d,M,null)}function T(w,x,b,N){let E=null,O=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)E=O;else if(E=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=E.uuid,A=x.uuid,F=c[G];F===void 0&&(F={},c[G]=F);let z=F[A];z===void 0&&(z=E.clone(),F[A]=z,x.addEventListener("dispose",R)),E=z}if(E.visible=x.visible,E.wireframe=x.wireframe,N===$s?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let G=i.properties.get(E);G.light=b}return E}function S(w,x,b,N,E,O){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===$s)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let F=t.update(w),z=w.material;if(Array.isArray(z)){let J=F.groups;for(let q=0,K=J.length;q<K;q++){let V=J[q],st=z[V.materialIndex];if(st&&st.visible){let ut=T(w,st,N,O);w.onBeforeShadow(i,w,x,b,F,ut,V),i.renderBufferDirect(b,null,F,ut,w,V),w.onAfterShadow(i,w,x,b,F,ut,V)}}}else if(z.visible){let J=T(w,z,N,O);w.onBeforeShadow(i,w,x,b,F,J,null),i.renderBufferDirect(b,null,F,J,w,null),w.onAfterShadow(i,w,x,b,F,J,null)}}let A=w.children;for(let F=0,z=A.length;F<z;F++)S(A[F],x,b,N,E,O)}function R(w){w.target.removeEventListener("dispose",R);for(let b in c){let N=c[b],E=w.target.uuid;E in N&&(N[E].dispose(),delete N[E])}}}function tx(i,t){function e(){let L=!1,j=new Fe,mt=null,Mt=new Fe(0,0,0,0);return{setMask:function(Ot){mt!==Ot&&!L&&(i.colorMask(Ot,Ot,Ot,Ot),mt=Ot)},setLocked:function(Ot){L=Ot},setClear:function(Ot,Et,oe,dt,ge){ge===!0&&(Ot*=dt,Et*=dt,oe*=dt),j.set(Ot,Et,oe,dt),Mt.equals(j)===!1&&(i.clearColor(Ot,Et,oe,dt),Mt.copy(j))},reset:function(){L=!1,mt=null,Mt.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,mt=null,Mt=null,Ot=null;return{setReversed:function(Et){if(j!==Et){let oe=t.get("EXT_clip_control");Et?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),j=Et;let dt=Ot;Ot=null,this.setClear(dt)}},getReversed:function(){return j},setTest:function(Et){Et?Lt(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(Et){mt!==Et&&!L&&(i.depthMask(Et),mt=Et)},setFunc:function(Et){if(j&&(Et=ef[Et]),Mt!==Et){switch(Et){case ia:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case ra:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case la:i.depthFunc(i.GREATER);break;case ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Et}},setLocked:function(Et){L=Et},setClear:function(Et){Ot!==Et&&(Ot=Et,j&&(Et=1-Et),i.clearDepth(Et))},reset:function(){L=!1,mt=null,Mt=null,Ot=null,j=!1}}}function s(){let L=!1,j=null,mt=null,Mt=null,Ot=null,Et=null,oe=null,dt=null,ge=null;return{setTest:function($t){L||($t?Lt(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function($t){j!==$t&&!L&&(i.stencilMask($t),j=$t)},setFunc:function($t,It,xe){(mt!==$t||Mt!==It||Ot!==xe)&&(i.stencilFunc($t,It,xe),mt=$t,Mt=It,Ot=xe)},setOp:function($t,It,xe){(Et!==$t||oe!==It||dt!==xe)&&(i.stencilOp($t,It,xe),Et=$t,oe=It,dt=xe)},setLocked:function($t){L=$t},setClear:function($t){ge!==$t&&(i.clearStencil($t),ge=$t)},reset:function(){L=!1,j=null,mt=null,Mt=null,Ot=null,Et=null,oe=null,dt=null,ge=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],M=null,m=!1,g=null,v=null,T=null,S=null,R=null,w=null,x=null,b=new _e(0,0,0),N=0,E=!1,O=null,G=null,A=null,F=null,z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,K=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=K>=2);let st=null,ut={},At=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Z=new Fe().fromArray(At),gt=new Fe().fromArray(Nt);function Ut(L,j,mt,Mt){let Ot=new Uint8Array(4),Et=i.createTexture();i.bindTexture(L,Et),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<mt;oe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(j+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Et}let qt={};qt[i.TEXTURE_2D]=Ut(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=Ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[i.TEXTURE_2D_ARRAY]=Ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=Ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Lt(i.DEPTH_TEST),o.setFunc(Fs),vt(!1),pe(Nc),Lt(i.CULL_FACE),St(us);function Lt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ie(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function De(L,j){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[L]===j?!1:(i.bindFramebuffer(L,j),f[L]=j,!0)}function Qt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function le(L,j){let mt=p,Mt=!1;if(L){mt=d.get(j),mt===void 0&&(mt=[],d.set(j,mt));let Ot=L.textures;if(mt.length!==Ot.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,oe=Ot.length;Et<oe;Et++)mt[Et]=i.COLOR_ATTACHMENT0+Et;mt.length=Ot.length,Mt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(mt)}function Te(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let at={[fs]:i.FUNC_ADD,[bu]:i.FUNC_SUBTRACT,[Tu]:i.FUNC_REVERSE_SUBTRACT};at[wu]=i.MIN,at[Au]=i.MAX;let Rt={[Eu]:i.ZERO,[Cu]:i.ONE,[Ru]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Nu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Pu]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Lu]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function St(L,j,mt,Mt,Ot,Et,oe,dt,ge,$t){if(L===us){m===!0&&(ie(i.BLEND),m=!1);return}if(m===!1&&(Lt(i.BLEND),m=!0),L!==Su){if(L!==g||$t!==E){if((v!==fs||R!==fs)&&(i.blendEquation(i.FUNC_ADD),v=fs,R=fs),$t)switch(L){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",L);break}else switch(L){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",L);break}T=null,S=null,w=null,x=null,b.set(0,0,0),N=0,g=L,E=$t}return}Ot=Ot||j,Et=Et||mt,oe=oe||Mt,(j!==v||Ot!==R)&&(i.blendEquationSeparate(at[j],at[Ot]),v=j,R=Ot),(mt!==T||Mt!==S||Et!==w||oe!==x)&&(i.blendFuncSeparate(Rt[mt],Rt[Mt],Rt[Et],Rt[oe]),T=mt,S=Mt,w=Et,x=oe),(dt.equals(b)===!1||ge!==N)&&(i.blendColor(dt.r,dt.g,dt.b,ge),b.copy(dt),N=ge),g=L,E=!1}function Xt(L,j){L.side===on?ie(i.CULL_FACE):Lt(i.CULL_FACE);let mt=L.side===cn;j&&(mt=!mt),vt(mt),L.blending===Ks&&L.transparent===!1?St(us):St(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Mt=L.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Me(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(L){O!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),O=L)}function pe(L){L!==vu?(Lt(i.CULL_FACE),L!==G&&(L===Nc?i.cullFace(i.BACK):L===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),G=L}function ee(L){L!==A&&(q&&i.lineWidth(L),A=L)}function Me(L,j,mt){L?(Lt(i.POLYGON_OFFSET_FILL),(F!==j||z!==mt)&&(F=j,z=mt,o.getReversed()&&(j=-j,mt=-mt),i.polygonOffset(j,mt))):ie(i.POLYGON_OFFSET_FILL)}function Tt(L){L?Lt(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function kt(L){L===void 0&&(L=i.TEXTURE0+J-1),st!==L&&(i.activeTexture(L),st=L)}function P(L,j,mt){mt===void 0&&(st===null?mt=i.TEXTURE0+J-1:mt=st);let Mt=ut[mt];Mt===void 0&&(Mt={type:void 0,texture:void 0},ut[mt]=Mt),(Mt.type!==L||Mt.texture!==j)&&(st!==mt&&(i.activeTexture(mt),st=mt),i.bindTexture(L,j||qt[L]),Mt.type=L,Mt.texture=j)}function Wt(){let L=ut[st];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ft(){try{i.compressedTexImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function ft(){try{i.texSubImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function re(){try{i.texSubImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){he("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){he("WebGLState:",L)}}function Y(){try{i.texImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function pt(){try{i.texImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function it(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function yt(L,j){u[L]!==j&&(i.pixelStorei(L,j),u[L]=j)}function wt(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function tt(L){gt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),gt.copy(L))}function Q(L,j){let mt=c.get(j);mt===void 0&&(mt=new WeakMap,c.set(j,mt));let Mt=mt.get(L);Mt===void 0&&(Mt=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,Mt,Mt),mt.set(L,Mt))}function Pt(L,j,mt){let Ot=c.get(j).get(L);l[Ot]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,mt),l[Ot]=mt)}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},st=null,ut={},f={},l={},d=new WeakMap,p=[],M=null,m=!1,g=null,v=null,T=null,S=null,R=null,w=null,x=null,b=new _e(0,0,0),N=0,E=!1,O=null,G=null,A=null,F=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Lt,disable:ie,bindFramebuffer:De,getBoundFramebuffer:Qt,drawBuffers:le,useProgram:Te,setBlending:St,setMaterial:Xt,setFlipSided:vt,setCullFace:pe,setLineWidth:ee,setPolygonOffset:Me,setScissorTest:Tt,activeTexture:kt,bindTexture:P,unbindTexture:Wt,compressedTexImage2D:Ft,compressedTexImage3D:jt,texImage2D:Y,texImage3D:pt,pixelStorei:yt,getParameter:it,updateUBOMapping:Q,uniformBlockBinding:Pt,texStorage2D:C,texStorage3D:y,texSubImage2D:ft,texSubImage3D:re,compressedTexSubImage2D:Vt,compressedTexSubImage3D:te,scissor:wt,viewport:tt,reset:Yt}}function ex(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,M=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return m?new OffscreenCanvas(C,y):Tr("canvas")}function v(C,y,Y){let pt=1,it=te(C);if((it.width>Y||it.height>Y)&&(pt=Y/Math.max(it.width,it.height)),pt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let yt=Math.floor(pt*it.width),wt=Math.floor(pt*it.height);f===void 0&&(f=g(yt,wt));let tt=y?g(yt,wt):f;return tt.width=yt,tt.height=wt,tt.getContext("2d").drawImage(C,0,0,yt,wt),ce("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+yt+"x"+wt+")."),tt}else return"data"in C&&ce("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function T(C){return C.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,y,Y,pt,it,yt=!1){if(C!==null){if(i[C]!==void 0)return i[C];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let wt;pt&&(wt=t.get("EXT_texture_norm16"),wt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=y;if(y===i.RED&&(Y===i.FLOAT&&(tt=i.R32F),Y===i.HALF_FLOAT&&(tt=i.R16F),Y===i.UNSIGNED_BYTE&&(tt=i.R8),Y===i.UNSIGNED_SHORT&&wt&&(tt=wt.R16_EXT),Y===i.SHORT&&wt&&(tt=wt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.R8UI),Y===i.UNSIGNED_SHORT&&(tt=i.R16UI),Y===i.UNSIGNED_INT&&(tt=i.R32UI),Y===i.BYTE&&(tt=i.R8I),Y===i.SHORT&&(tt=i.R16I),Y===i.INT&&(tt=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(tt=i.RG32F),Y===i.HALF_FLOAT&&(tt=i.RG16F),Y===i.UNSIGNED_BYTE&&(tt=i.RG8),Y===i.UNSIGNED_SHORT&&wt&&(tt=wt.RG16_EXT),Y===i.SHORT&&wt&&(tt=wt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RG16UI),Y===i.UNSIGNED_INT&&(tt=i.RG32UI),Y===i.BYTE&&(tt=i.RG8I),Y===i.SHORT&&(tt=i.RG16I),Y===i.INT&&(tt=i.RG32I)),y===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),Y===i.UNSIGNED_INT&&(tt=i.RGB32UI),Y===i.BYTE&&(tt=i.RGB8I),Y===i.SHORT&&(tt=i.RGB16I),Y===i.INT&&(tt=i.RGB32I)),y===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(tt=i.RGBA32UI),Y===i.BYTE&&(tt=i.RGBA8I),Y===i.SHORT&&(tt=i.RGBA16I),Y===i.INT&&(tt=i.RGBA32I)),y===i.RGB&&(Y===i.UNSIGNED_SHORT&&wt&&(tt=wt.RGB16_EXT),Y===i.SHORT&&wt&&(tt=wt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),y===i.RGBA){let Q=yt?br:Ae.getTransfer(it);Y===i.FLOAT&&(tt=i.RGBA32F),Y===i.HALF_FLOAT&&(tt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(tt=Q===Le?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&wt&&(tt=wt.RGBA16_EXT),Y===i.SHORT&&wt&&(tt=wt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(C,y){let Y;return C?y===null||y===Zn||y===ps?Y=i.DEPTH24_STENCIL8:y===bn?Y=i.DEPTH32F_STENCIL8:y===Qs&&(Y=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Zn||y===ps?Y=i.DEPTH_COMPONENT24:y===bn?Y=i.DEPTH_COMPONENT32F:y===Qs&&(Y=i.DEPTH_COMPONENT16),Y}function b(C,y){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xe&&C.minFilter!==ln?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function N(C){let y=new WeakRef(C);n.get(C).__ref=y,p.add(y),M.register(C,y,y)}function E(C){let y=n.get(C).__ref;y!==void 0&&(p.delete(y),M.unregister(y))}function O(C){A(C.target)}function G(C){F(C.target)}function A(C){C.removeEventListener("dispose",O),E(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",G),E(C),K(C)}function z(){for(let C of p){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):A(y))}p.clear(),u.clear()}function J(C){let y=n.get(C);if(y.__webglInit===void 0)return;let Y=C.source,pt=d.get(Y);if(pt){let it=pt[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&q(C),Object.keys(pt).length===0&&d.delete(Y)}n.remove(C)}function q(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let Y=C.source,pt=d.get(Y);delete pt[y.__cacheKey],o.memory.textures--}function K(C){let y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&A(Y),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let yt=0;yt<y.__webglFramebuffer[it].length;yt++)i.deleteFramebuffer(y.__webglFramebuffer[it][yt]);else i.deleteFramebuffer(y.__webglFramebuffer[it]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)i.deleteFramebuffer(y.__webglFramebuffer[it]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let it=0;it<y.__webglColorRenderbuffer.length;it++)y.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[it]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let pt=C.textures;for(let it=0,yt=pt.length;it<yt;it++){let wt=n.get(pt[it]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(pt[it])}n.remove(C)}let V=0;function st(){V=0}function ut(){return V}function At(C){V=C}function Nt(){let C=V;return C>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function Z(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function gt(C,y){let Y=n.get(C);if(C.isVideoTexture&&re(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let pt=C.image;if(pt===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{St(Y,C,y);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function Ut(C,y){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){St(Y,C,y);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function qt(C,y){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){St(Y,C,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function Lt(C,y){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){Xt(Y,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}let ie={[ha]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},De={[Xe]:i.NEAREST,[Ha]:i.NEAREST_MIPMAP_NEAREST,[Yc]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Vu]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},Qt={[qu]:i.NEVER,[nh]:i.ALWAYS,[Yu]:i.LESS,[th]:i.LEQUAL,[Zu]:i.EQUAL,[eh]:i.GEQUAL,[Ju]:i.GREATER,[$u]:i.NOTEQUAL};function le(C,y){let Y=y.magFilter,pt=y.minFilter;if(y.type===bn&&y.format!==ri&&y.format!==mi&&t.has("OES_texture_float_linear")===!1&&((Y!==Xe||pt!==Xe&&pt!==Ha)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Xe,pt=pt!==Xe&&pt!==ln&&y.mipmaps.length>0?Ha:Xe),i.texParameteri(C,i.TEXTURE_WRAP_S,ie[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ie[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ie[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,De[Y]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,De[pt]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Qt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xe||y.minFilter!==Yc&&y.minFilter!==ds||y.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Te(C,y){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",O),N(y));let pt=y.source,it=d.get(pt);it===void 0&&(it={},d.set(pt,it));let yt=Z(y);if(yt!==C.__cacheKey){it[yt]===void 0&&(it[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),it[yt].usedTimes++;let wt=it[C.__cacheKey];wt!==void 0&&(it[C.__cacheKey].usedTimes--,wt.usedTimes===0&&q(y)),C.__cacheKey=yt,C.__webglTexture=it[yt].texture}return Y}function at(C,y,Y){return Math.floor(Math.floor(C/Y)/y)}function Rt(C,y,Y,pt){let yt=C.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Y,pt,y.data);else{yt.sort((Yt,L)=>Yt.start-L.start);let wt=0;for(let Yt=1;Yt<yt.length;Yt++){let L=yt[wt],j=yt[Yt],mt=L.start+L.count,Mt=at(j.start,y.width,4),Ot=at(L.start,y.width,4);j.start<=mt+1&&Mt===Ot&&at(j.start+j.count-1,y.width,4)===Mt?L.count=Math.max(L.count,j.start+j.count-L.start):(++wt,yt[wt]=j)}yt.length=wt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Yt=0,L=yt.length;Yt<L;Yt++){let j=yt[Yt],mt=Math.floor(j.start/4),Mt=Math.ceil(j.count/4),Ot=mt%y.width,Et=Math.floor(mt/y.width),oe=Mt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,Ot,Et,oe,dt,Y,pt,y.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function St(C,y,Y){let pt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(pt=i.TEXTURE_3D);let it=Te(C,y),yt=y.source;e.bindTexture(pt,C.__webglTexture,i.TEXTURE0+Y);let wt=n.get(yt);if(yt.version!==wt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let dt=Ae.getPrimaries(Ae.workingColorSpace),ge=y.colorSpace===Ri?null:Ae.getPrimaries(y.colorSpace),$t=y.colorSpace===Ri||dt===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,s.maxTextureSize);Q=Vt(y,Q);let Pt=r.convert(y.format,y.colorSpace),Yt=r.convert(y.type),L=w(y.internalFormat,Pt,Yt,y.normalized,y.colorSpace,y.isVideoTexture);le(pt,y);let j,mt=y.mipmaps,Mt=y.isVideoTexture!==!0,Ot=wt.__version===void 0||it===!0,Et=yt.dataReady,oe=b(y,Q);if(y.isDepthTexture)L=x(y.format===mi,y.type),Ot&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,Pt,Yt,null));else if(y.isDataTexture)if(mt.length>0){Mt&&Ot&&e.texStorage2D(i.TEXTURE_2D,oe,L,mt[0].width,mt[0].height);for(let dt=0,ge=mt.length;dt<ge;dt++)j=mt[dt],Mt?Et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,Pt,Yt,j.data):e.texImage2D(i.TEXTURE_2D,dt,L,j.width,j.height,0,Pt,Yt,j.data);y.generateMipmaps=!1}else Mt?(Ot&&e.texStorage2D(i.TEXTURE_2D,oe,L,Q.width,Q.height),Et&&Rt(y,Q,Pt,Yt)):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,Pt,Yt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Mt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,L,mt[0].width,mt[0].height,Q.depth);for(let dt=0,ge=mt.length;dt<ge;dt++)if(j=mt[dt],y.format!==$n)if(Pt!==null)if(Mt){if(Et)if(y.layerUpdates.size>0){let $t=uh(j.width,j.height,y.format,y.type);for(let It of y.layerUpdates){let xe=j.data.subarray(It*$t/j.data.BYTES_PER_ELEMENT,(It+1)*$t/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,It,j.width,j.height,1,Pt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,Q.depth,Pt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,L,j.width,j.height,Q.depth,0,j.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,Q.depth,Pt,Yt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,L,j.width,j.height,Q.depth,0,Pt,Yt,j.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Mt&&Ot&&e.texStorage2D(i.TEXTURE_2D,oe,L,mt[0].width,mt[0].height);for(let dt=0,ge=mt.length;dt<ge;dt++)j=mt[dt],y.format!==$n?Pt!==null?Mt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,Pt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,L,j.width,j.height,0,j.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,Pt,Yt,j.data):e.texImage2D(i.TEXTURE_2D,dt,L,j.width,j.height,0,Pt,Yt,j.data)}else if(y.isDataArrayTexture)if(Mt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,L,Q.width,Q.height,Q.depth),Et)if(y.layerUpdates.size>0){let dt=uh(Q.width,Q.height,y.format,y.type);for(let ge of y.layerUpdates){let $t=Q.data.subarray(ge*dt/Q.data.BYTES_PER_ELEMENT,(ge+1)*dt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,Q.width,Q.height,1,Pt,Yt,$t)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Pt,Yt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,Pt,Yt,Q.data);else if(y.isData3DTexture)Mt?(Ot&&e.texStorage3D(i.TEXTURE_3D,oe,L,Q.width,Q.height,Q.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Pt,Yt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,Pt,Yt,Q.data);else if(y.isFramebufferTexture){if(Ot)if(Mt)e.texStorage2D(i.TEXTURE_2D,oe,L,Q.width,Q.height);else{let dt=Q.width,ge=Q.height;for(let $t=0;$t<oe;$t++)e.texImage2D(i.TEXTURE_2D,$t,L,dt,ge,0,Pt,Yt,null),dt>>=1,ge>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==dt){dt.appendChild(Q),u.add(y),dt.onpaint=xe=>{let Ve=xe.changedElements;for(let Cn of u)Ve.includes(Cn.image)&&(Cn.needsUpdate=!0)},dt.requestPaint();return}let ge;try{ge=dt.getElementImageDefaultSize(Q)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;dt.requestPaint();return}let $t=Math.ceil(ge.width),It=Math.ceil(ge.height);if($t===0||It===0)return;(Ot||C.__width!==$t||C.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,It,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=$t,C.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:$t,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(Mt&&Ot){let dt=te(mt[0]);e.texStorage2D(i.TEXTURE_2D,oe,L,dt.width,dt.height)}for(let dt=0,ge=mt.length;dt<ge;dt++)j=mt[dt],Mt?Et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Pt,Yt,j):e.texImage2D(i.TEXTURE_2D,dt,L,Pt,Yt,j);y.generateMipmaps=!1}else if(Mt){if(Ot){let dt=te(Q);e.texStorage2D(i.TEXTURE_2D,oe,L,dt.width,dt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Yt,Q)}else e.texImage2D(i.TEXTURE_2D,0,L,Pt,Yt,Q);T(y)&&y.mipmapsAutoUpdate===!0&&S(pt),wt.__version=yt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Xt(C,y,Y){if(y.image.length!==6)return;let pt=Te(C,y),it=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let yt=n.get(it);if(it.version!==yt.__version||pt===!0){e.activeTexture(i.TEXTURE0+Y);let wt=Ae.getPrimaries(Ae.workingColorSpace),tt=y.colorSpace===Ri?null:Ae.getPrimaries(y.colorSpace),Q=y.colorSpace===Ri||wt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Pt=y.isCompressedTexture||y.image[0].isCompressedTexture,Yt=y.image[0]&&y.image[0].isDataTexture,L=[];for(let It=0;It<6;It++)!Pt&&!Yt?L[It]=v(y.image[It],!0,s.maxCubemapSize):L[It]=Yt?y.image[It].image:y.image[It],L[It]=Vt(y,L[It]);let j=L[0],mt=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),Ot=w(y.internalFormat,mt,Mt,y.normalized,y.colorSpace),Et=y.isVideoTexture!==!0,oe=yt.__version===void 0||pt===!0,dt=it.dataReady,ge=b(y,j);le(i.TEXTURE_CUBE_MAP,y);let $t;if(y.isDepthTexture){if(Ot=x(y.format===mi,y.type),oe)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ot,j.width,j.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ot,j.width,j.height,0,mt,Mt,null)}else if(Pt){Et&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ot,j.width,j.height);for(let It=0;It<6;It++){$t=L[It].mipmaps;for(let xe=0;xe<$t.length;xe++){let Ve=$t[xe];y.format!==$n?mt!==null?Et?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,xe,0,0,Ve.width,Ve.height,mt,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,xe,Ot,Ve.width,Ve.height,0,Ve.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,xe,0,0,Ve.width,Ve.height,mt,Mt,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,xe,Ot,Ve.width,Ve.height,0,mt,Mt,Ve.data)}}}else{if($t=y.mipmaps,Et&&oe){$t.length>0&&ge++;let It=te(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ot,It.width,It.height)}for(let It=0;It<6;It++)if(Yt){Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,L[It].width,L[It].height,mt,Mt,L[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ot,L[It].width,L[It].height,0,mt,Mt,L[It].data);for(let xe=0;xe<$t.length;xe++){let Cn=$t[xe].image[It].image;Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,xe+1,0,0,Cn.width,Cn.height,mt,Mt,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,xe+1,Ot,Cn.width,Cn.height,0,mt,Mt,Cn.data)}}else{Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,mt,Mt,L[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ot,mt,Mt,L[It]);for(let xe=0;xe<$t.length;xe++){let Ve=$t[xe];Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,xe+1,0,0,mt,Mt,Ve.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,xe+1,Ot,mt,Mt,Ve.image[It])}}}T(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),yt.__version=it.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function vt(C,y,Y,pt,it,yt){let wt=r.convert(Y.format,Y.colorSpace),tt=r.convert(Y.type),Q=w(Y.internalFormat,wt,tt,Y.normalized,Y.colorSpace),Pt=n.get(y),Yt=n.get(Y);if(Yt.__renderTarget=y,!Pt.__hasExternalTextures){let L=Math.max(1,y.width>>yt),j=Math.max(1,y.height>>yt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,yt,Q,L,j,y.depth,0,wt,tt,null):e.texImage2D(it,yt,Q,L,j,0,wt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ft(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,it,Yt.__webglTexture,0,jt(y)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,it,Yt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(C,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let pt=y.depthTexture,it=pt&&pt.isDepthTexture?pt.type:null,yt=x(y.stencilBuffer,it),wt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(y),yt,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(y),yt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,yt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,C)}else{let pt=y.textures;for(let it=0;it<pt.length;it++){let yt=pt[it],wt=r.convert(yt.format,yt.colorSpace),tt=r.convert(yt.type),Q=w(yt.internalFormat,wt,tt,yt.normalized,yt.colorSpace);ft(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(y),Q,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(y),Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(C,y,Y){let pt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(y.depthTexture);it.__renderTarget=y;let yt=pt?y.depthTexture.image[0]:y.depthTexture.image;(!it.__webglTexture||yt.width!==y.width||yt.height!==y.height)&&(yt.width=y.width,yt.height=y.height,y.depthTexture.needsUpdate=!0),pt?Lt(y.depthTexture,0):gt(y.depthTexture,0);let wt=it.__webglTexture,tt=jt(y),Q=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Pt=y.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ri)ft(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,Q,wt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,Q,wt,0);else if(y.depthTexture.format===mi)ft(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,Q,wt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,Q,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(C){let y=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let pt=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),pt){let it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,pt.removeEventListener("dispose",it)};pt.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=pt}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(Y)for(let pt=0;pt<6;pt++)ee(y.__webglFramebuffer[pt],C,pt);else C.texture.mipmaps.length>0?ee(y.__webglFramebuffer[0],C,0):ee(y.__webglFramebuffer,C,0);else if(Y){y.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[pt]),y.__webglDepthbuffer[pt]===void 0)y.__webglDepthbuffer[pt]=i.createRenderbuffer(),pe(y.__webglDepthbuffer[pt],C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=y.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,yt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),pe(y.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(C,y,Y){let pt=n.get(C);y!==void 0&&vt(pt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Me(C)}function kt(C){let y=C.texture,Y=n.get(C),pt=n.get(y);C.addEventListener("dispose",G),N(C);let it=C.textures,yt=C.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=y.version,o.memory.textures++),yt){Y.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0){Y.__webglFramebuffer[tt]=[];for(let Q=0;Q<y.mipmaps.length;Q++)Y.__webglFramebuffer[tt][Q]=i.createFramebuffer()}else Y.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let tt=0;tt<y.mipmaps.length;tt++)Y.__webglFramebuffer[tt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(wt)for(let tt=0,Q=it.length;tt<Q;tt++){let Pt=n.get(it[tt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ft(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let Q=it[tt];Y.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[tt]);let Pt=r.convert(Q.format,Q.colorSpace),Yt=r.convert(Q.type),L=w(Q.internalFormat,Pt,Yt,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),j=jt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),le(i.TEXTURE_CUBE_MAP,y);for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)vt(Y.__webglFramebuffer[tt][Q],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Q);else vt(Y.__webglFramebuffer[tt],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);T(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let tt=0,Q=it.length;tt<Q;tt++){let Pt=it[tt],Yt=n.get(Pt),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Yt.__webglTexture),le(L,Pt),vt(Y.__webglFramebuffer,C,Pt,i.COLOR_ATTACHMENT0+tt,L,0),T(Pt)&&S(L)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,pt.__webglTexture),le(tt,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)vt(Y.__webglFramebuffer[Q],C,y,i.COLOR_ATTACHMENT0,tt,Q);else vt(Y.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,tt,0);T(y)?S(tt):y.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Me(C)}function P(C){let y=C.textures;for(let Y=0,pt=y.length;Y<pt;Y++){let it=y[Y];if(T(it)&&it.mipmapsAutoUpdate===!0){let yt=R(C),wt=n.get(it).__webglTexture;e.bindTexture(yt,wt),S(yt),e.unbindTexture()}}}let Wt=[];function Ft(C){if(C.samples>0){if(ft(C)===!1){let y=C.textures,Y=C.width,pt=C.height,it=i.COLOR_BUFFER_BIT,yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(C),tt=y.length>1;if(tt)for(let Pt=0;Pt<y.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Pt=0;Pt<y.length;Pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Pt]);let Yt=n.get(y[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,Y,pt,0,0,Y,pt,it,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+Pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Wt.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let Pt=0;Pt<y.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Pt]);let Yt=n.get(y[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function jt(C){return Math.min(s.maxSamples,C.samples)}function ft(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function re(C){let y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Vt(C,y){let Y=C.colorSpace,pt=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Sr&&Y!==Ri&&(Ae.getTransfer(Y)===Le?(pt!==$n||it!==An)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",Y)),y}function te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=st,this.getTextureUnits=ut,this.setTextureUnits=At,this.setTexture2D=gt,this.setTexture2DArray=Ut,this.setTexture3D=qt,this.setTextureCube=Lt,this.rebindTextures=Tt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ft,this.dispose=z}function nx(i,t){function e(n,s=Ri){let r,o=Ae.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===jc)return i.RGB;if(n===$n)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===Ya)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Qa||n===ja||n===tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===ro||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===nl)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return r.COMPRESSED_R11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Sl||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===wl||n===oo||n===Al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,M=typeof XRWebGLBinding<"u",m=new Mh,g={},v=e.getContextAttributes(),T=null,S=null,R=[],w=[],x=new bt,b=null,N=null,E=new Mn;E.viewport=new Fe;let O=new Mn;O.viewport=new Fe;let G=[E,O],A=new Va,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let gt=R[Z];return gt===void 0&&(gt=new ks,R[Z]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Z){let gt=R[Z];return gt===void 0&&(gt=new ks,R[Z]=gt),gt.getGripSpace()},this.getHand=function(Z){let gt=R[Z];return gt===void 0&&(gt=new ks,R[Z]=gt),gt.getHandSpace()};function J(Z){let gt=w.indexOf(Z.inputSource);if(gt===-1)return;let Ut=R[gt];Ut!==void 0&&(Ut.update(Z.inputSource,Z.frame,c||o),Ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<R.length;Z++){let gt=w[Z];gt!==null&&(w[Z]=null,R[Z].disconnect(gt))}F=null,z=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,S=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),N!==null){let Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",q),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,qt=null,Lt=null;v.depth&&(Lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=v.stencil?mi:ri,qt=v.stencil?ps:Zn);let ie={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ie),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Ln(f.textureWidth,f.textureHeight,{format:$n,type:An,depthTexture:new wi(f.textureWidth,f.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Ln(d.framebufferWidth,d.framebufferHeight,{format:$n,type:An,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let gt=0;gt<Z.removed.length;gt++){let Ut=Z.removed[gt],qt=w.indexOf(Ut);qt>=0&&(w[qt]=null,R[qt].disconnect(Ut))}for(let gt=0;gt<Z.added.length;gt++){let Ut=Z.added[gt],qt=w.indexOf(Ut);if(qt===-1){for(let ie=0;ie<R.length;ie++)if(ie>=w.length){w.push(Ut),qt=ie;break}else if(w[ie]===null){w[ie]=Ut,qt=ie;break}if(qt===-1)break}let Lt=R[qt];Lt&&Lt.connect(Ut)}}function V(Z,gt){gt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(gt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let gt=Z.near,Ut=Z.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Ut=m.depthFar)),A.near=O.near=E.near=gt,A.far=O.far=E.far=Ut,(F!==A.near||z!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,z=A.far),A.layers.mask=Z.layers.mask|6,E.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let qt=Z.parent,Lt=A.cameras;V(A,qt);for(let ie=0;ie<Lt.length;ie++)V(Lt[ie],qt);A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),st(Z,A,qt)};function st(Z,gt,Ut){Ut===null?Z.matrix.copy(gt.matrixWorld):(Z.matrix.copy(Ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(gt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(gt.projectionMatrix),Z.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=da*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(Z){return g[Z]};let ut=null;function At(Z,gt){if(h=gt.getViewerPose(c||o),p=gt,h!==null){let Ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let qt=!1;Ut.length!==A.cameras.length&&(A.cameras.length=0,qt=!0);for(let Qt=0;Qt<Ut.length;Qt++){let le=Ut[Qt],Te=null;if(d!==null)Te=d.getViewport(le);else{let Rt=u.getViewSubImage(f,le);Te=Rt.viewport,Qt===0&&(t.setRenderTargetTextures(S,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(S))}let at=G[Qt];at===void 0&&(at=new Mn,at.layers.enable(Qt),at.viewport=new Fe,G[Qt]=at),at.matrix.fromArray(le.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(le.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Te.x,Te.y,Te.width,Te.height),Qt===0&&(A.matrix.copy(at.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),qt===!0&&A.cameras.push(at)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Qt=u.getDepthInformation(Ut[0]);Qt&&Qt.isValid&&Qt.texture&&m.init(Qt,s.renderState)}if(Lt&&Lt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Qt=0;Qt<Ut.length;Qt++){let le=Ut[Qt].camera;if(le){let Te=g[le];Te||(Te=new Dr,g[le]=Te);let at=u.getCameraImage(le);Te.sourceTexture=at}}}}for(let Ut=0;Ut<R.length;Ut++){let qt=w[Ut],Lt=R[Ut];qt!==null&&Lt!==void 0&&Lt.update(qt,gt,c||o)}ut&&ut(Z,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Nt=new Lf;Nt.setAnimationLoop(At),this.setAnimationLoop=function(Z){ut=Z},this.dispose=function(){}}},rx=new ve,Vf=new me;Vf.set(-1,0,0,0,1,0,0,0,1);function ox(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),T=v.envMap,S=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ax(i,t,e,n){let s={},r={};function o(v,T){let S=T.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,T){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(v,R);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let T=i.createBuffer(),S=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],S=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,x=S.length;w<x;w++){let b=S[w];if(Array.isArray(b))for(let N=0,E=b.length;N<E;N++)h(b[N],w,N,R);else h(b,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,S,R){if(f(v,T,S,R)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let N=0;N<x.length;N++){let E=x[N],O=M(E,!0);u(E,v.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function f(v,T,S,R){let w=v.value,x=T+"_"+S;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let b=R[x],N=!1;for(let E=0;E<w.length;E++)d(w[E],b,E)===!0&&(N=!0);return N}return d(w,R,x)}function d(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{let R=T[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let T=v.uniforms,S=0,R=16;for(let x=0,b=T.length;x<b;x++){let N=Array.isArray(T[x])?T[x]:[T[x]];for(let E=0,O=N.length;E<O;E++){let G=N[E],A=Array.isArray(G.value)?G.value:[G.value],F=Array.isArray(T[x])||Array.isArray(G.value),z=S;for(let q=0,K=A.length;q<K;q++){let V=A[q],st=M(V,F),ut=S%R,At=ut%st.boundary,Nt=ut+At;S+=At,Nt!==0&&R-Nt<st.storage&&(S+=R-Nt),q===0&&(z=S),S+=st.storage}let J=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new J((S-z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=z}}let w=S%R;return w>0&&(S+=R-w),v.__size=S,v.__cache={},this}function M(v,T){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function cx(){return gi===null&&(gi=new os(lx,16,16,qi,Jn),gi.name="DFG_LUT",gi.minFilter=ln,gi.magFilter=ln,gi.wrapS=ii,gi.wrapT=ii,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Dl=class{constructor(t={}){let{canvas:e=Qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=An}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let M=d,m=new Set([$a,Ja,Za]),g=new Set([An,Zn,Qs,ps,Xa,qa]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,x=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,O=!1,G=null,A=null,F=null,z=null;this._outputColorSpace=Ze;let J=0,q=0,K=null,V=-1,st=null,ut=new Fe,At=new Fe,Nt=null,Z=new _e(0),gt=0,Ut=e.width,qt=e.height,Lt=1,ie=null,De=null,Qt=new Fe(0,0,Ut,qt),le=new Fe(0,0,Ut,qt),Te=!1,at=new Oi,Rt=new xa,St=!1,Xt=!1,vt=new ve,pe=new U,ee=new Fe,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function kt(){return K===null?Lt:1}let P=n;function Wt(_,D){return e.getContext(_,D)}let Ft,jt,ft,re,Vt,te,C,y,Y,pt,it,yt,wt,tt,Q,Pt,Yt,L,j,mt,Mt,Ot,Et;try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",It,!1),P===null){let D="webgl2";if(P=Wt(D,_),P===null)throw Wt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(_){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",It,!1),he("WebGLRenderer: "+_.message),_}function oe(){Ft=new yg(P),Ft.init(),Mt=new nx(P,Ft),jt=new cg(P,Ft,t,Mt),ft=new tx(P,Ft),jt.reversedDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),A=P.createFramebuffer(),F=P.createFramebuffer(),z=P.createFramebuffer(),re=new bg(P),Vt=new k1,te=new ex(P,Ft,ft,Vt,jt,Mt,re),C=new vg(E),y=new Sp(P),Ot=new ag(P,y),Y=new Mg(P,y,re,Ot),pt=new wg(P,Y,y,Ot,re),L=new Tg(P,jt,te),Q=new hg(Vt),it=new z1(E,C,Ft,jt,Ot,Q),yt=new ox(E,Vt),wt=new V1,tt=new Z1(Ft),Yt=new og(E,C,ft,pt,p,l),Pt=new j1(E,pt,jt),Et=new ax(P,re,jt,ft),j=new lg(P,Ft,re),mt=new Sg(P,Ft,re),re.programs=it.programs,E.capabilities=jt,E.extensions=Ft,E.properties=Vt,E.renderLists=wt,E.shadowMap=Pt,E.state=ft,E.info=re}M!==An&&(N=new Eg(M,e.width,e.height,a,s,r));let dt=new Sh(E,P);this.xr=dt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=Ft.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ft.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(_){_===void 0||_===Lt||(Lt=_,this.setSize(Ut,qt,!1))},this.getSize=function(_){return _.set(Ut,qt)},this.setSize=function(_,D,X=!0){if(dt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=_,qt=D,e.width=Math.floor(_*Lt),e.height=Math.floor(D*Lt),X===!0&&(e.style.width=_+"px",e.style.height=D+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(Ut*Lt,qt*Lt).floor()},this.setDrawingBufferSize=function(_,D,X){Ut=_,qt=D,Lt=X,e.width=Math.floor(_*X),e.height=Math.floor(D*X),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(M===An){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ut)},this.getViewport=function(_){return _.copy(Qt)},this.setViewport=function(_,D,X,H){_.isVector4?Qt.set(_.x,_.y,_.z,_.w):Qt.set(_,D,X,H),ft.viewport(ut.copy(Qt).multiplyScalar(kt()).round())},this.getScissor=function(_){return _.copy(le)},this.setScissor=function(_,D,X,H){_.isVector4?le.set(_.x,_.y,_.z,_.w):le.set(_,D,X,H),ft.scissor(At.copy(le).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(_){ft.setScissorTest(Te=_)},this.setOpaqueSort=function(_){ie=_},this.setTransparentSort=function(_){De=_},this.getClearColor=function(_){return _.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,X=!0){let H=0;if(_){let W=!1;if(K!==null){let Ct=K.texture.format;W=m.has(Ct)}if(W){let Ct=K.texture.type,Zt=g.has(Ct),Bt=Yt.getClearColor(),Ht=Yt.getClearAlpha(),ae=Bt.r,ue=Bt.g,we=Bt.b;Zt?(v[0]=ae,v[1]=ue,v[2]=we,v[3]=Ht,P.clearBufferuiv(P.COLOR,0,v)):(T[0]=ae,T[1]=ue,T[2]=we,T[3]=Ht,P.clearBufferiv(P.COLOR,0,T))}else H|=P.COLOR_BUFFER_BIT}D&&(H|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),G=_},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",It,!1),N!==null&&N.dispose(),Yt.dispose(),wt.dispose(),tt.dispose(),te.dispose(),Vt.dispose(),C.dispose(),pt.dispose(),Y.dispose(),Ot.dispose(),Et.dispose(),it.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",B),dt.removeEventListener("sessionend",k),I.stop()};function ge(_){_.preventDefault(),rh("WebGLRenderer: Context Lost."),O=!0}function $t(){rh("WebGLRenderer: Context Restored."),O=!1;let _=re.autoReset,D=Pt.enabled,X=Pt.autoUpdate,H=Pt.needsUpdate,W=Pt.type;oe(),re.autoReset=_,Pt.enabled=D,Pt.autoUpdate=X,Pt.needsUpdate=H,Pt.type=W}function It(_){he("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function xe(_){let D=_.target;D.removeEventListener("dispose",xe),Ve(D)}function Ve(_){Cn(_),Vt.remove(_)}function Cn(_){let D=Vt.get(_).programs;D!==void 0&&(D.forEach(function(X){it.releaseProgram(X)}),(_.isShaderMaterial||_.isNodeMaterial)&&it.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,X,H,W,Ct){D===null&&(D=Me);let Zt=W.isMesh&&W.matrixWorld.determinantAffine()<0,Bt=xt(_,D,X,H,W);ft.setMaterial(H,Zt);let Ht=X.index,ae=1;if(H.wireframe===!0){if(Ht=Y.getWireframeAttribute(X),Ht===void 0)return;ae=2}let ue=X.drawRange,we=X.attributes.position,ne=ue.start*ae,Se=(ue.start+ue.count)*ae;Ct!==null&&(ne=Math.max(ne,Ct.start*ae),Se=Math.min(Se,(Ct.start+Ct.count)*ae)),Ht!==null?(ne=Math.max(ne,0),Se=Math.min(Se,Ht.count)):we!=null&&(ne=Math.max(ne,0),Se=Math.min(Se,we.count));let qe=Se-ne;if(qe<0||qe===1/0)return;Ot.setup(W,H,Bt,X,Ht);let ze,Ue=j;if(Ht!==null&&(ze=y.get(Ht),Ue=mt,Ue.setIndex(ze)),W.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*kt()),Ue.setMode(P.LINES)):Ue.setMode(P.TRIANGLES);else if(W.isLine){let un=H.linewidth;un===void 0&&(un=1),ft.setLineWidth(un*kt()),W.isLineSegments?Ue.setMode(P.LINES):W.isLineLoop?Ue.setMode(P.LINE_LOOP):Ue.setMode(P.LINE_STRIP)}else W.isPoints?Ue.setMode(P.POINTS):W.isSprite&&Ue.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))Ue.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let un=W._multiDrawStarts,Kt=W._multiDrawCounts,yn=W._multiDrawCount,Ie=Ht?y.get(Ht).bytesPerElement:1,Ki=Vt.get(H).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)Ki.setValue(P,"_gl_DrawID",fn),Ue.render(un[fn]/Ie,Kt[fn])}else if(W.isInstancedMesh)Ue.renderInstances(ne,qe,W.count);else if(X.isInstancedBufferGeometry){let un=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Kt=Math.min(X.instanceCount,un);Ue.renderInstances(ne,qe,Kt)}else Ue.render(ne,qe)};function $i(_,D,X,H){G!==null&&_.isNodeMaterial&&G.setObject(H,_),St===!0&&Q.setState(_,X,!1),_.transparent===!0&&_.side===on&&_.forceSinglePass===!1?(_.side=cn,_.needsUpdate=!0,nt(_,D,H),_.side=di,_.needsUpdate=!0,nt(_,D,H),_.side=on):nt(_,D,H)}this.compile=function(_,D,X=null){X===null&&(X=_),G!==null&&G.renderStart(_,D,X),w=tt.get(X),w.init(D),b.push(w),X.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),_!==X&&_.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),G!==null&&G.updateLights(w.state.lightsArray),Xt=this.localClippingEnabled,St=Q.init(this.clippingPlanes,Xt),St===!0&&Q.setGlobalState(this.clippingPlanes,D),G!==null&&Pt.render(w.state.shadowsArray,X,D);let H=new Set;return _.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ct=W.material;if(Ct)if(Array.isArray(Ct))for(let Zt=0;Zt<Ct.length;Zt++){let Bt=Ct[Zt];$i(Bt,X,D,W),H.add(Bt)}else $i(Ct,X,D,W),H.add(Ct)}),w=b.pop(),G!==null&&G.renderEnd(),H},this.compileAsync=function(_,D,X=null){let H=this.compile(_,D,X);return new Promise(W=>{function Ct(){if(H.forEach(function(Zt){let Ht=Vt.get(Zt).currentProgram;(Ht===void 0||Ht.isReady())&&H.delete(Zt)}),H.size===0){W(_);return}setTimeout(Ct,10)}Ft.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let hr=null;function ql(_){hr&&hr(_)}function B(){I.stop()}function k(){I.start()}let I=new Lf;I.setAnimationLoop(ql),typeof self<"u"&&I.setContext(self),this.setAnimationLoop=function(_){hr=_,dt.setAnimationLoop(_),_===null?I.stop():I.start()},dt.addEventListener("sessionstart",B),dt.addEventListener("sessionend",k),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;G!==null&&G.renderStart(_,D);let X=dt.enabled===!0&&dt.isPresenting===!0,H=N!==null&&(K===null||X)&&N.begin(E,K);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(D),D=dt.getCamera()),_.isScene===!0&&_.onBeforeRender(E,_,D,K),w=tt.get(_,b.length),w.init(D),w.state.textureUnits=te.getTextureUnits(),b.push(w),vt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Rt.setFromArrayCamera(D):at.setFromProjectionMatrix(vt,On,D.reversedDepth),Xt=this.localClippingEnabled,St=Q.init(this.clippingPlanes,Xt),R=wt.get(_,x.length),R.init(),x.push(R),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Zt=E.xr.getDepthSensingMesh();Zt!==null&&rt(Zt,D,-1/0,E.sortObjects)}rt(_,D,0,E.sortObjects),R.finish(),G!==null&&G.updateLights(w.state.lightsArray),E.sortObjects===!0&&R.sort(ie,De),Tt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Tt&&Yt.addToRenderList(R,_),this.info.autoReset===!0&&this.info.reset(),St===!0&&Q.beginShadows();let W=w.state.shadowsArray;if(Pt.render(W,_,D),St===!0&&Q.endShadows(),(H&&N.hasRenderPass())===!1){let Zt=R.opaque,Bt=R.transmissive;if(w.setupLights(),D.isArrayCamera){let Ht=D.cameras;if(Bt.length>0)for(let ae=0,ue=Ht.length;ae<ue;ae++){let we=Ht[ae];ct(Zt,Bt,_,we)}Tt&&Yt.render(_);for(let ae=0,ue=Ht.length;ae<ue;ae++){let we=Ht[ae];$(R,_,we,we.viewport)}}else Bt.length>0&&ct(Zt,Bt,_,D),Tt&&Yt.render(_),$(R,_,D)}K!==null&&q===0&&(te.updateMultisampleRenderTarget(K),te.updateRenderTargetMipmap(K)),H&&N.end(E),_.isScene===!0&&_.onAfterRender(E,_,D),Ot.resetDefaultState(),V=-1,st=null,b.pop(),b.length>0?(w=b[b.length-1],te.setTextureUnits(w.state.textureUnits),St===!0&&Q.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,G!==null&&G.renderEnd()};function rt(_,D,X,H){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)X=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)w.pushLight(_),_.castShadow&&w.pushShadow(_);else if(_.isSprite){let Zt=D.isArrayCamera?Rt:at;if(!_.frustumCulled||_.intersectsFrustum(Zt)){H&&ee.setFromMatrixPosition(_.matrixWorld).applyMatrix4(vt);let Bt=pt.update(_),Ht=_.material;Ht.visible&&R.push(_,Bt,Ht,X,ee.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let Zt=D.isArrayCamera?Rt:at;if(!_.frustumCulled||_.intersectsFrustum(Zt)){let Bt=pt.update(_),Ht=_.material;if(H&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ee.copy(_.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),ee.copy(Bt.boundingSphere.center)),ee.applyMatrix4(_.matrixWorld).applyMatrix4(vt)),Array.isArray(Ht)){let ae=Bt.groups;for(let ue=0,we=ae.length;ue<we;ue++){let ne=ae[ue],Se=Ht[ne.materialIndex];Se&&Se.visible&&R.push(_,Bt,Se,X,ee.z,ne,D)}}else Ht.visible&&R.push(_,Bt,Ht,X,ee.z,null,D)}}}let Ct=_.children;for(let Zt=0,Bt=Ct.length;Zt<Bt;Zt++)rt(Ct[Zt],D,X,H)}function $(_,D,X,H){let{opaque:W,transmissive:Ct,transparent:Zt}=_;w.setupLightsView(X),St===!0&&Q.setGlobalState(E.clippingPlanes,X),H&&ft.viewport(ut.copy(H)),W.length>0&&Dt(W,D,X),Ct.length>0&&Dt(Ct,D,X),Zt.length>0&&Dt(Zt,D,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ct(_,D,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let ne=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new Ln(1,1,{generateMipmaps:!0,type:ne?Jn:An,minFilter:ds,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Ct=w.state.transmissionRenderTarget[H.id],Zt=H.viewport||ut;Ct.setSize(Zt.z*E.transmissionResolutionScale,Zt.w*E.transmissionResolutionScale);let Bt=E.getRenderTarget(),Ht=E.getActiveCubeFace(),ae=E.getActiveMipmapLevel();E.setRenderTarget(Ct),E.getClearColor(Z),gt=E.getClearAlpha(),gt<1&&E.setClearColor(16777215,.5),E.clear(),Tt&&Yt.render(X);let ue=E.toneMapping;E.toneMapping=pi;let we=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),St===!0&&Q.setGlobalState(E.clippingPlanes,H),Dt(_,X,H),te.updateMultisampleRenderTarget(Ct),te.updateRenderTargetMipmap(Ct),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Se=0,qe=D.length;Se<qe;Se++){let ze=D[Se],{object:Ue,geometry:un,material:Kt,group:yn}=ze;if(Kt.side===on&&Ue.layers.test(H.layers)){let Ie=Kt.side;Kt.side=cn,Kt.needsUpdate=!0,zt(Ue,X,H,un,Kt,yn),Kt.side=Ie,Kt.needsUpdate=!0,ne=!0}}ne===!0&&(te.updateMultisampleRenderTarget(Ct),te.updateRenderTargetMipmap(Ct))}E.setRenderTarget(Bt,Ht,ae),E.setClearColor(Z,gt),we!==void 0&&(H.viewport=we),E.toneMapping=ue}function Dt(_,D,X){let H=D.isScene===!0?D.overrideMaterial:null;for(let W=0,Ct=_.length;W<Ct;W++){let Zt=_[W],{object:Bt,geometry:Ht,group:ae}=Zt,ue=Zt.material;ue.allowOverride===!0&&H!==null&&(ue=H),Bt.layers.test(X.layers)&&zt(Bt,D,X,Ht,ue,ae)}}function zt(_,D,X,H,W,Ct){G!==null&&W.isNodeMaterial&&G.setObject(_,W),_.onBeforeRender(E,D,X,H,W,Ct),_.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),W.onBeforeRender(E,D,X,H,_,Ct),W.transparent===!0&&W.side===on&&W.forceSinglePass===!1?(W.side=cn,W.needsUpdate=!0,E.renderBufferDirect(X,D,H,W,_,Ct),W.side=di,W.needsUpdate=!0,E.renderBufferDirect(X,D,H,W,_,Ct),W.side=on):E.renderBufferDirect(X,D,H,W,_,Ct),_.onAfterRender(E,D,X,H,W,Ct)}function ot(_){let D=0;for(let X of _)X.texture!==null&&D++;return D}function nt(_,D,X){D.isScene!==!0&&(D=Me);let H=Vt.get(_),W=w.state.lights,Ct=w.state.shadowsArray,Zt=W.state.version,Bt=it.getParameters(_,W.state,Ct,D,X,w.state.lightProbeGridArray),Ht=it.getProgramCacheKey(Bt),ae=H.programs;H.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let ue=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;H.envMap=C.get(_.envMap||H.environment,ue),H.envMapRotation=H.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,ae===void 0&&(_.addEventListener("dispose",xe),ae=new Map,H.programs=ae,H.programVariants=new Map);let we=ae.get(Ht);if(we!==void 0){if(H.currentProgram===we&&H.lightsStateVersion===Zt)return lt(_,Bt),we}else Bt.uniforms=it.getUniforms(_),G!==null&&_.isNodeMaterial&&G.build(_,X,Bt),_.onBeforeCompile(Bt,E),we=it.acquireProgram(Bt,Ht),ae.set(Ht,we),H.uniforms=Bt.uniforms;let ne=H.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ne.clippingPlanes=Q.uniform),lt(_,Bt),H.needsLights=se(_),H.lightsStateVersion=Zt,H.needsLights&&(ne.ambientLightColor.value=W.state.ambient,ne.sunLights.value=W.state.sun,ne.sunLightShadows.value=W.state.sunShadow,ne.directionalLights.value=W.state.directional,ne.directionalLightShadows.value=W.state.directionalShadow,ne.spotLights.value=W.state.spot,ne.spotLightShadows.value=W.state.spotShadow,ne.rectAreaLights.value=W.state.rectArea,ne.ltc_1.value=W.state.rectAreaLTC1,ne.ltc_2.value=W.state.rectAreaLTC2,ne.pointLights.value=W.state.point,ne.pointLightShadows.value=W.state.pointShadow,ne.hemisphereLights.value=W.state.hemi,ne.sunShadowMatrix.value=W.state.sunShadowMatrix,ne.sunShadowCascade.value=W.state.sunShadowCascade,ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ne.spotLightMatrix.value=W.state.spotLightMatrix,ne.spotLightMap.value=W.state.spotLightMap,ne.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=ot(w.state.lightProbeGridArray),H.currentProgram=we,H.uniformsList=null,we}function Jt(_,D,X,H,W){let Ct=Vt.get(_),Zt=Ct.currentProgram.id+","+H+","+W,Bt=Ct.programVariants.get(Zt);return Bt===void 0?(Bt=nt(_,D,X),Ct.programVariants.set(Zt,Bt)):(Ct.currentProgram=Bt,Ct.uniformsList=null,Ct.outputColorSpace=H,Ct.toneMapping=W),Bt}function ht(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=tr.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function lt(_,D){let X=Vt.get(_);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function xt(_,D,X,H,W){D.isScene!==!0&&(D=Me),te.resetTextureUnits();let Ct=D.fog,Zt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,Bt=K===null?E.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ae.workingColorSpace,Ht=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ae=C.get(H.envMap||Zt,Ht),ue=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,we=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ne=!!X.morphAttributes.position,Se=!!X.morphAttributes.normal,qe=!!X.morphAttributes.color,ze=pi;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ze=E.toneMapping);let Ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,un=Ue!==void 0?Ue.length:0,Kt=Vt.get(H),yn=w.state.lights;if(St===!0&&(Xt===!0||_!==st)){let ke=_===st&&H.id===V;Q.setState(H,_,ke)}let Ie=!1,Ki=!1;H.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==yn.state.version||W.isBatchedMesh&&Kt.batching===!1||!W.isBatchedMesh&&Kt.batching===!0||W.isBatchedMesh&&Kt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Kt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Kt.instancing===!1||!W.isInstancedMesh&&Kt.instancing===!0||W.isSkinnedMesh&&Kt.skinning===!1||!W.isSkinnedMesh&&Kt.skinning===!0||W.isInstancedMesh&&Kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Kt.instancingMorph===!1&&W.morphTexture!==null||Kt.envMap!==ae||H.fog===!0&&Kt.fog!==Ct||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Q.numPlanes||Kt.numIntersection!==Q.numIntersection)||Kt.vertexAlphas!==ue||Kt.vertexTangents!==we||Kt.morphTargets!==ne||Kt.morphNormals!==Se||Kt.morphColors!==qe||Kt.morphTargetsCount!==un||Kt.numLightProbeGrids!==ot(w.state.lightProbeGridArray)?Ie=!0:(Kt.outputColorSpace!==Bt||Kt.toneMapping!==ze)&&(Ki=!0):(Ie=!0,Kt.__version=H.version);let fn=Kt.currentProgram;(Ie===!0||Ki===!0)&&(fn=Ki===!0?Jt(H,D,W,Bt,ze):nt(H,D,W),G&&H.isNodeMaterial&&G.onUpdateProgram(H,fn,Kt));let So=!1,Li=!1,Qi=!1,Ce=fn.getUniforms(),sn=Kt.uniforms;if(ft.useProgram(fn.program)&&(So=!0,Li=!0,Qi=!0),H.id!==V&&(V=H.id,Li=!0),So||st!==_){ft.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Ce.setValue(P,"projectionMatrix",_.projectionMatrix),Ce.setValue(P,"viewMatrix",_.matrixWorldInverse);let tn=Ce.map.cameraPosition;tn!==void 0&&tn.setValue(P,pe.setFromMatrixPosition(_.matrixWorld)),jt.logarithmicDepthBuffer&&Ce.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ce.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),st!==_&&(st=_,Li=!0,Qi=!0)}if(Kt.needsLights&&(yn.state.sunShadowMap.length>0&&Ce.setValue(P,"sunShadowMap",yn.state.sunShadowMap,te),yn.state.directionalShadowMap.length>0&&Ce.setValue(P,"directionalShadowMap",yn.state.directionalShadowMap,te),yn.state.spotShadowMap.length>0&&Ce.setValue(P,"spotShadowMap",yn.state.spotShadowMap,te),yn.state.pointShadowMap.length>0&&Ce.setValue(P,"pointShadowMap",yn.state.pointShadowMap,te)),W.isSkinnedMesh){Ce.setOptional(P,W,"bindMatrix"),Ce.setOptional(P,W,"bindMatrixInverse");let ke=W.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Ce.setValue(P,"boneTexture",ke.boneTexture,te))}W.isBatchedMesh&&(Ce.setOptional(P,W,"batchingTexture"),Ce.setValue(P,"batchingTexture",W._matricesTexture,te),Ce.setOptional(P,W,"batchingIdTexture"),Ce.setValue(P,"batchingIdTexture",W._indirectTexture,te),Ce.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&Ce.setValue(P,"batchingColorTexture",W._colorsTexture,te));let Gn=X.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&L.update(W,X,fn),(Li||Kt.receiveShadow!==W.receiveShadow)&&(Kt.receiveShadow=W.receiveShadow,Ce.setValue(P,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(sn.envMapIntensity.value=D.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=cx()),Li){if(Ce.setValue(P,"toneMappingExposure",E.toneMappingExposure),Kt.needsLights&&et(sn,Qi),Ct&&H.fog===!0&&yt.refreshFogUniforms(sn,Ct),yt.refreshMaterialUniforms(sn,H,Lt,qt,w.state.transmissionRenderTarget[_.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let ke=S,tn=0;for(let ti of w.state.lightProbeGridArray)ti.texture!==null&&(ke.textures[tn]=ti.texture,ke.min[tn]=ti.boundingBox.min,ke.max[tn]=ti.boundingBox.max,ke.resolution[tn]=ti.resolution,ke.intensity[tn]=ti.intensity,tn++);for(let ti in ke)ke[ti].length=tn;sn.probesSH.value=ke.textures,sn.probesMin.value=ke.min,sn.probesMax.value=ke.max,sn.probesResolution.value=ke.resolution,sn.probesIntensity.value=ke.intensity}tr.upload(P,ht(Kt),sn,te)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(tr.upload(P,ht(Kt),sn,te),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ce.setValue(P,"center",W.center),Ce.setValue(P,"modelViewMatrix",W.modelViewMatrix),Ce.setValue(P,"normalMatrix",W.normalMatrix),Ce.setValue(P,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let ke=H.uniformsGroups;for(let tn=0,ti=ke.length;tn<ti;tn++){let Lh=ke[tn];Et.update(Lh,fn),Et.bind(Lh,fn)}}return fn}function et(_,D){_.ambientLightColor.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function se(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(_,D,X){let H=Vt.get(_);H.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Vt.get(_.texture).__webglTexture=D,Vt.get(_.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let X=Vt.get(_);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,X=0){K=_,J=D,q=X;let H=null,W=!1,Ct=!1;if(_){let Bt=Vt.get(_);if(Bt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(P.FRAMEBUFFER,Bt.__webglFramebuffer),ut.copy(_.viewport),At.copy(_.scissor),Nt=_.scissorTest,ft.viewport(ut),ft.scissor(At),ft.setScissorTest(Nt),V=-1;return}else if(Bt.__webglFramebuffer===void 0)te.setupRenderTarget(_);else if(Bt.__hasExternalTextures)te.rebindTextures(_,Vt.get(_.texture).__webglTexture,Vt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ue=_.depthTexture;if(Bt.__boundDepthTexture!==ue){if(ue!==null&&Vt.has(ue)&&(_.width!==ue.image.width||_.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(_)}}let Ht=_.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ct=!0);let ae=Vt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ae[D])?H=ae[D][X]:H=ae[D],W=!0):_.samples>0&&te.useMultisampledRTT(_)===!1?H=Vt.get(_).__webglMultisampledFramebuffer:Array.isArray(ae)?H=ae[X]:H=ae,ut.copy(_.viewport),At.copy(_.scissor),Nt=_.scissorTest}else ut.copy(Qt).multiplyScalar(Lt).round(),At.copy(le).multiplyScalar(Lt).round(),Nt=Te;if(X!==0&&(H=A),ft.bindFramebuffer(P.FRAMEBUFFER,H)&&ft.drawBuffers(_,H),ft.viewport(ut),ft.scissor(At),ft.setScissorTest(Nt),W){let Bt=Vt.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,Bt.__webglTexture,X)}else if(Ct){let Bt=D;for(let Ht=0;Ht<_.textures.length;Ht++){let ae=Vt.get(_.textures[Ht]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ht,ae.__webglTexture,X,Bt)}}else if(_!==null&&X!==0){let Bt=Vt.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Bt.__webglTexture,X)}V=-1};function _t(_){let D=Vt.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=jt.textureFormatReadable(_.format),D.__typeReadable=jt.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,X,H,W,Ct,Zt,Bt=0){if(!(_&&_.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Vt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Zt!==void 0&&(Ht=Ht[Zt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht){let ae=ft.getBoundFramebuffer(P.READ_FRAMEBUFFER);ft.bindFramebuffer(P.READ_FRAMEBUFFER,Ht);try{let ue=_.textures[Bt],we=ue.format,ne=ue.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Bt);let Se=_t(ue);if(Se.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-H&&X>=0&&X<=_.height-W&&P.readPixels(D,X,H,W,Mt.convert(we),Mt.convert(ne),Ct)}finally{ft.bindFramebuffer(P.READ_FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(_,D,X,H,W,Ct,Zt,Bt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Vt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Zt!==void 0&&(Ht=Ht[Zt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht)if(D>=0&&D<=_.width-H&&X>=0&&X<=_.height-W){let ae=ft.getBoundFramebuffer(P.READ_FRAMEBUFFER);ft.bindFramebuffer(P.READ_FRAMEBUFFER,Ht);let ue=_.textures[Bt],we=ue.format,ne=ue.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Bt);let Se=_t(ue);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.bufferData(P.PIXEL_PACK_BUFFER,Ct.byteLength,P.STREAM_READ),P.readPixels(D,X,H,W,Mt.convert(we),Mt.convert(ne),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(P.READ_FRAMEBUFFER,ae);let ze=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tf(P,ze,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ct),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(qe),P.deleteSync(ze),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,X=0){let H=Math.pow(2,-X),W=Math.floor(_.image.width*H),Ct=Math.floor(_.image.height*H),Zt=D!==null?D.x:0,Bt=D!==null?D.y:0;te.setTexture2D(_,0),ft.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Zt,Bt,W,Ct),ft.unbindTexture()},this.copyTextureToTexture=function(_,D,X=null,H=null,W=0,Ct=0){let Zt,Bt,Ht,ae,ue,we,ne,Se,qe,ze=_.isCompressedTexture?_.mipmaps[Ct]:_.image;if(X!==null)Zt=X.max.x-X.min.x,Bt=X.max.y-X.min.y,Ht=X.isBox3?X.max.z-X.min.z:1,ae=X.min.x,ue=X.min.y,we=X.isBox3?X.min.z:0;else{let Ce=Math.pow(2,-W);Zt=Math.floor(_.width*Ce),Bt=Math.floor(_.height*Ce),_.isDataArrayTexture?Ht=ze.depth:_.isData3DTexture?Ht=Math.floor(ze.depth*Ce):Ht=1,ae=0,ue=0,we=0}H!==null?(ne=H.x,Se=H.y,qe=H.z):(ne=0,Se=0,qe=0);let Ue=Mt.convert(D.format),un=Mt.convert(D.type),Kt;D.isData3DTexture?(te.setTexture3D(D,0),Kt=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(te.setTexture2DArray(D,0),Kt=P.TEXTURE_2D_ARRAY):(te.setTexture2D(D,0),Kt=P.TEXTURE_2D),ft.activeTexture(P.TEXTURE0),ft.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),ft.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ft.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);let yn=ft.getParameter(P.UNPACK_ROW_LENGTH),Ie=ft.getParameter(P.UNPACK_IMAGE_HEIGHT),Ki=ft.getParameter(P.UNPACK_SKIP_PIXELS),fn=ft.getParameter(P.UNPACK_SKIP_ROWS),So=ft.getParameter(P.UNPACK_SKIP_IMAGES);ft.pixelStorei(P.UNPACK_ROW_LENGTH,ze.width),ft.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ze.height),ft.pixelStorei(P.UNPACK_SKIP_PIXELS,ae),ft.pixelStorei(P.UNPACK_SKIP_ROWS,ue),ft.pixelStorei(P.UNPACK_SKIP_IMAGES,we);let Li=_.isDataArrayTexture||_.isData3DTexture,Qi=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let Ce=Vt.get(_),sn=Vt.get(D),Gn=Vt.get(Ce.__renderTarget),ke=Vt.get(sn.__renderTarget);ft.bindFramebuffer(P.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let tn=0;tn<Ht;tn++)Li&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.get(_).__webglTexture,W,we+tn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.get(D).__webglTexture,Ct,qe+tn)),P.blitFramebuffer(ae,ue,ae+Zt,ue+Bt,ne,Se,ne+Zt,Se+Bt,P.DEPTH_BUFFER_BIT,P.NEAREST);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||_.isRenderTargetTexture||Vt.has(_)){let Ce=Vt.get(_),sn=Vt.get(D);ft.bindFramebuffer(P.READ_FRAMEBUFFER,F),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,z);for(let Gn=0;Gn<Ht;Gn++)Li?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ce.__webglTexture,W,we+Gn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ce.__webglTexture,W),Qi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,sn.__webglTexture,Ct,qe+Gn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,sn.__webglTexture,Ct),W!==0?P.blitFramebuffer(ae,ue,ae+Zt,ue+Bt,ne,Se,ne+Zt,Se+Bt,P.COLOR_BUFFER_BIT,P.NEAREST):Qi?P.copyTexSubImage3D(Kt,Ct,ne,Se,qe+Gn,ae,ue,Zt,Bt):P.copyTexSubImage2D(Kt,Ct,ne,Se,ae,ue,Zt,Bt);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qi?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(Kt,Ct,ne,Se,qe,Zt,Bt,Ht,Ue,un,ze.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(Kt,Ct,ne,Se,qe,ze.width,ze.height,Ht,Ue,ze.data):P.texSubImage3D(Kt,Ct,ne,Se,qe,Zt,Bt,Ht,Ue,un,ze):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ct,ne,Se,Zt,Bt,Ue,un,ze.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ct,ne,Se,ze.width,ze.height,Ue,ze.data):P.texSubImage2D(P.TEXTURE_2D,Ct,ne,Se,Zt,Bt,Ue,un,ze);ft.pixelStorei(P.UNPACK_ROW_LENGTH,yn),ft.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ie),ft.pixelStorei(P.UNPACK_SKIP_PIXELS,Ki),ft.pixelStorei(P.UNPACK_SKIP_ROWS,fn),ft.pixelStorei(P.UNPACK_SKIP_IMAGES,So),Ct===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&P.generateMipmap(Kt),ft.unbindTexture()},this.initRenderTarget=function(_){Vt.get(_).__webglFramebuffer===void 0&&te.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?te.setTextureCube(_,0):_.isData3DTexture?te.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?te.setTexture2DArray(_,0):te.setTexture2D(_,0),ft.unbindTexture()},this.resetState=function(){J=0,q=0,K=null,ft.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};function gs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Wf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let M=0;M<o[h].length;++M)d.push(o[h][M][f]);let p=Wf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Wf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?bn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Je(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let M=h.getComponent(f,p);a.setComponent(f+u,p,M)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var hx=new Float64Array(1),Ny=new Int32Array(hx.buffer);var bh={};Yl(bh,{ALLEE:()=>fx,BATI:()=>dx,COTES:()=>px,LIEUX:()=>mx,ROUTE:()=>ux});var ux="498.6,-486.3 500.2,-467.5 516.8,-404.4 551.1,-279.2 567.3,-219.9 569,-215.5 578.7,-191.7 598.3,-150.3 545.9,-124 555.8,-81.3 540,-59.6 531,-53.5 514,-47.5 500.3,-47.6 487.1,-52.9 470.8,-52.7 418,-37.9 395.6,-30.9 335.6,-14.3 328.4,-11.9 320.1,-10 286.8,-6.7 271.2,-3.6 250.5,2.8 226.9,7.6 199.5,12.8 187.1,17.7 182.3,21.6 179.1,27.1 167.7,69 166,74.3 163.1,79.5 158.3,83.4 150.8,85.7 141.4,86.3 113.7,87.7 85.1,88.8 77.9,88.2 73.8,86.8 70.6,84.1 63.7,76 60,72.5 54.7,70.7 39.1,69.8 27.7,69.2",fx="28,69 -12,-42 -18,-58 -22,-68",dx="-13,18,12,5,170 -8,28,17,9,169 93,100,6,6,179 83,107,25,10,4 512,-17,10,7,178 514,-10,6,7,179 514,-1,9,9,179 499,7,7,6,3 508,13,8,8,179 499,14,9,6,2 467,-21,11,7,90 478,-26,14,9,88 480,-12,9,10,179 467,-9,9,7,88 466,2,11,10,89 481,0,9,8,89 482,10,8,5,179 436,-18,12,10,179 448,-17,8,7,176 450,-10,9,6,0 438,-8,9,7,179 470,17,10,9,177 446,9,16,7,180 448,18,6,13,90 122,93,7,8,0 533,-538,19,38,90 567,-498,29,16,85 540,15,13,13,62 612,-236,7,6,174 600,-241,9,10,173 542,-356,10,13,76 550,-341,13,15,167 564,-344,8,16,172 569,-321,23,11,79 553,-319,23,11,78 557,-358,10,8,170 546,-368,9,6,0 559,-370,6,5,84 544,-385,7,5,0 549,-378,8,6,177 580,-356,6,5,0 586,-346,6,6,174 590,-328,6,4,167 581,-324,7,5,171 598,-321,7,6,82 588,-312,14,7,179 606,-284,5,5,2 603,-292,11,5,178 597,-300,11,10,175 565,-296,17,9,178 570,-282,21,15,177 573,-270,10,5,2 601,-268,15,7,178 585,-242,7,4,179 584,-259,19,7,85 575,-249,9,6,179 573,-241,5,7,85 582,-231,17,9,177 606,-226,11,8,179 596,-222,6,7,0 587,-222,8,5,179 620,-207,3,3,2 615,-208,4,4,175 616,-200,7,4,87 636,-218,7,5,86 638,-208,7,9,178 620,-190,5,7,0 614,-191,5,3,176 600,-195,6,3,1 609,-196,7,3,178 591,-211,6,11,87 590,-202,7,9,87 591,-194,9,4,0 594,-187,7,5,89 605,-189,9,5,178 616,-180,7,9,88 603,-179,13,7,179 575,-184,5,3,58 481,-388,11,5,177 474,-379,12,7,175 516,-363,6,4,166 508,-363,5,6,166 512,-354,6,3,84 501,-356,9,11,170 491,-358,5,4,84 478,-356,7,6,178 485,-350,9,4,1 490,-345,12,3,179 473,-349,9,5,178 491,-337,12,9,0 499,-330,7,5,178 494,-322,9,6,179 514,-345,9,8,85 524,-346,6,9,171 519,-336,11,4,177 526,-329,10,7,171 517,-329,8,6,81 509,-323,16,6,77 536,-306,7,4,83 530,-306,5,7,1 523,-306,5,7,176 514,-306,8,7,82 536,-291,11,7,175 526,-299,9,5,179 497,-300,8,5,178 505,-291,11,8,2 494,-290,8,4,178 501,-283,9,5,178 507,-274,11,10,179 530,-275,19,14,176 538,-248,11,6,0 526,-244,7,4,87 553,-228,4,4,11 546,-232,8,6,0 538,-233,6,7,87 553,-222,8,6,0 541,-221,12,6,2 517,-262,7,10,2 517,-251,8,8,2 508,-258,9,6,179 508,-252,8,3,178 504,-244,11,7,178 511,-224,6,7,86 503,-223,7,5,89 496,-224,4,7,1 509,-212,5,5,177 502,-210,6,5,86 523,-207,7,6,149 514,-207,7,4,144 506,-201,6,5,148 513,-189,6,5,148 516,-185,6,5,148 545,-206,10,6,63 523,-196,10,8,152 499,-169,10,7,164 500,-138,8,4,86 486,-137,5,3,177 508,-149,15,7,159 513,-140,17,8,159 479,-135,6,5,179 493,-135,7,11,178 485,-123,17,10,178 496,-111,6,11,87 500,-92,7,6,179 511,-100,5,3,83 505,-103,5,6,179 496,-103,9,6,0 491,-97,16,4,0 493,-91,7,6,0 512,-78,7,4,85 509,-87,8,9,178 500,-76,7,15,89 556,-194,17,5,146 569,-180,9,5,151 562,-186,16,6,157 584,-164,5,11,154 575,-149,8,5,66 568,-159,12,12,67 585,-152,8,6,153 568,-170,14,6,149 553,-168,7,7,148 539,-160,16,6,149 546,-154,16,5,152 552,-149,6,6,62 544,-145,10,7,155 547,-135,7,6,62 554,-140,9,7,150 582,-127,14,6,64 557,-119,9,6,157 571,-128,7,6,155 638,-115,7,6,163 631,-131,7,8,72 622,-128,8,6,72 587,-135,7,5,159 597,-125,11,8,161 630,-109,8,7,162 638,-95,11,10,170 623,-74,5,6,172 613,-74,11,9,167 573,-66,7,4,153 585,-67,14,11,157 581,-90,14,7,157 614,-65,16,6,171 477,-365,9,8,178 564,-409,10,8,82 570,-398,9,7,171 579,-444,6,5,165 556,-441,7,4,172 535,-435,5,5,165 557,-433,7,4,84 565,-426,9,7,169 544,-422,12,11,172 522,-427,10,5,74 520,-414,7,7,166 559,-450,10,9,77 548,-462,7,5,76 535,-465,6,4,175 525,-463,7,8,83 525,-455,5,5,177 536,-449,10,10,171 510,-459,6,6,83 515,-448,8,8,87 560,-519,6,5,178 520,-504,4,5,1 534,-509,12,19,89 517,-524,10,5,12 501,-527,7,6,86 515,-513,13,9,179 511,-500,10,9,92 482,-530,11,6,171 473,-525,10,6,80 470,-509,13,8,170 449,-513,8,7,176 451,-503,6,6,171 454,-487,7,5,72 456,-479,7,6,73 446,-476,7,10,76 432,-474,8,7,166 452,-468,7,13,77 437,-464,9,8,170 495,-451,16,7,78 487,-451,7,8,166 477,-448,8,7,78 472,-455,7,6,166 463,-449,11,7,78 468,-435,6,11,165 458,-431,14,10,76 496,-418,11,7,168 483,-414,12,8,168 547,-261,14,8,77 586,-296,8,9,87 571,-365,6,13,168 560,-393,11,8,170 498,-398,18,8,168",px="556,-81 558,-68 557,-60 554,-51 537,-22 526,3 521,21|438,-29 457,-33 486,-35 516,-35 518,-34 520,-33 521,-30 519,-8|457,-33 458,1 458,22 462,26 490,26|594,-50 597,-54 635,-60 624,-95 598,-150|564,-472 547,-470 533,-470 522,-472 514,-472 507,-470 500,-467 433,-446 421,-444|546,-124 506,-185 494,-205 491,-210 489,-216 483,-271 480,-293 473,-313 433,-446|598,-150 624,-160 628,-166 630,-173 632,-187 631,-199 630,-207 626,-213 621,-222 618,-232 614,-281 578,-420 564,-472|-128,102 -107,97 -58,82 -41,71 -29,68 28,69|39,70 35,91 34,96 27,130 24,141|517,-404 548,-412 578,-420|141,86 139,112 139,120 142,139 145,146 150,155|499,-486 495,-530 497,-538 503,-544 516,-555 535,-555|514,-472 510,-478 506,-481 499,-486|428,14 425,2 418,-23 418,-38|486,-35 490,26|471,-106 475,-98 478,-91 487,-53",mx=[[511,-477,"resto"],[541,-479,"pizza"],[524,-313,"villas"],[593,-180,"villas"],[544,-265,"homestay"],[521,-177,"homestay"],[544,-357,"villas"],[510,-72,"hotel"],[532,-320,"cafe"],[570,-282,"villas"]];var Th={};Yl(Th,{ALLEE:()=>xx,BATI:()=>_x,COTES:()=>yx,LIEUX:()=>Mx,LOIN:()=>vx,ROUTE:()=>gx});var gx="298,963 263,909 224,847 218,838 211,828 204,817 195,800 185,775 181,762 177,746 173,730 169,715 166,702 164,696 160,674 158,665 154,648 152,639 147,612 146,609 140,584 138,574 135,562 133,555 130,544 125,525 123,516 118,500 114,486 111,475 103,446 96,424 91,407 89,401 82,378 74,353 69,332 61,293 61,287 56,230 55,207 48,171 43,146 40,135 38,129 35,123 25,102 10,75 -15,32",xx="-15,32 -25,16 -34,1 -39,-5 -47,-8 -62,-6 -81,2",_x="301,920,18,8,141 282,915,16,15,141 262,881,13,10,141 253,868,12,8,141 211,866,9,8,56 248,860,10,10,141 206,854,7,5,146 196,854,9,5,146 237,851,6,7,141 265,848,20,8,144 192,846,12,6,146 181,837,6,6,56 189,833,8,7,146 229,833,13,7,146 176,828,7,6,155 243,827,12,12,56 185,826,6,4,155 226,821,10,25,66 183,812,16,6,155 174,802,8,8,155 164,795,8,7,155 172,792,7,7,155 154,773,12,13,71 165,769,9,8,161 162,760,9,7,161 144,750,13,6,161 153,747,5,4,70 159,745,8,8,161 146,741,8,7,161 154,737,8,8,161 143,728,8,7,71 152,727,7,7,161 140,721,6,5,70 162,717,14,8,71 184,715,11,7,82 144,713,5,4,161 151,711,7,6,161 139,705,8,6,166 149,701,10,7,166 179,701,12,7,173 146,694,6,4,166 147,689,8,3,166 177,686,6,8,175 185,684,8,8,175 136,683,7,4,166 145,683,7,7,166 154,682,8,7,76 169,678,9,5,85 176,676,8,7,85 184,676,7,6,175 141,671,7,7,76 184,671,5,3,175 173,668,7,5,84 180,667,6,5,85 189,666,6,6,85 140,660,11,7,166 170,654,7,7,80 182,653,9,8,80 132,653,7,7,166 139,651,7,5,166 121,648,11,9,72 170,647,4,5,80 180,645,6,7,170 135,642,8,10,166 165,641,10,8,170 177,638,7,6,80 118,637,5,5,162 183,636,5,5,170 164,628,6,7,170 173,626,8,8,170 139,624,7,8,162 156,621,14,4,80 163,621,7,7,170 172,620,5,3,169 181,617,9,8,80 161,614,4,6,81 123,612,8,9,78 160,609,7,5,170 168,608,6,6,80 177,605,6,5,170 123,604,7,7,168 116,603,5,3,78 108,602,7,5,168 161,598,6,6,164 121,595,8,4,168 168,595,7,9,165 113,595,5,5,168 152,593,6,7,165 132,591,8,7,78 122,591,9,2,168 158,589,5,4,164 105,588,6,5,78 166,586,7,9,165 150,585,7,7,164 117,585,12,8,168 175,583,8,7,165 165,579,5,4,165 149,577,5,4,164 174,576,7,6,165 117,575,6,5,168 163,573,6,5,74 155,573,5,3,165 170,570,7,6,165 151,565,8,7,165 122,564,11,5,168 161,562,9,8,165 149,559,4,3,164 143,559,5,7,165 100,558,9,6,166 149,554,5,3,165 112,554,11,7,166 159,551,7,6,74 148,549,5,3,165 140,548,9,8,75 99,548,11,7,76 158,546,5,3,164 148,543,7,5,165 156,541,6,5,165 96,538,9,7,166 108,537,9,10,166 143,535,8,6,165 119,534,10,8,76 151,529,10,9,75 133,528,10,8,75 103,524,9,9,76 129,519,6,6,164 135,518,4,4,75 139,517,4,4,166 96,516,4,6,166 105,514,8,5,167 147,514,4,6,74 104,508,6,5,166 136,508,7,6,165 145,506,8,6,164 89,502,11,8,166 99,499,7,7,166 134,499,7,6,164 125,497,17,6,75 144,496,9,7,164 88,493,8,6,166 97,490,7,4,166 132,487,6,5,165 85,487,5,6,77 94,485,6,5,77 103,482,11,7,166 81,478,9,8,76 130,475,8,8,165 91,475,9,8,167 138,473,8,6,75 131,468,6,5,165 80,467,7,8,76 138,465,5,4,165 89,464,9,8,76 129,463,5,3,165 118,461,13,7,75 125,458,6,6,75 135,455,6,4,75 140,453,5,5,75 120,449,7,5,165 131,446,9,7,75 77,445,7,14,74 111,440,8,7,75 68,438,9,6,164 129,437,7,5,165 119,436,6,6,164 78,436,8,8,74 89,432,8,7,73 68,429,10,7,163 79,424,8,5,163 67,421,9,6,163 112,419,7,7,75 105,418,4,4,164 120,418,5,4,75 77,416,8,6,163 64,415,8,5,163 110,412,6,6,74 101,411,8,7,75 74,410,6,4,163 84,409,8,8,163 108,406,7,5,165 116,403,8,6,165 70,403,7,10,73 60,402,7,6,73 105,397,8,8,165 64,396,5,3,73 57,395,6,4,163 70,394,7,8,73 114,394,8,8,165 55,390,9,4,162 62,390,6,2,73 78,390,4,3,163 94,389,6,16,165 102,388,7,6,75 67,387,8,5,163 110,385,8,9,164 76,384,6,4,163 99,380,7,7,165 60,379,12,9,163 107,377,7,5,164 51,370,6,6,73 98,369,9,9,75 45,369,8,3,73 59,368,8,7,73 97,361,6,4,164 68,361,7,7,163 87,360,6,19,164 96,356,6,3,164 93,352,5,3,164 46,351,18,20,73 102,349,5,4,164 88,344,8,5,75 95,343,7,8,75 52,338,8,6,163 86,336,6,2,164 33,335,12,8,163 79,335,5,10,164 95,332,7,3,165 45,332,11,8,163 85,331,6,6,164 33,325,8,7,163 42,323,8,7,163 87,317,9,7,74 94,315,7,5,74 39,310,9,7,163 77,307,7,6,165 86,307,7,8,165 93,306,7,5,75 49,305,8,5,163 71,302,4,4,74 91,295,6,6,164 73,295,6,5,165 82,292,7,6,165 33,287,14,6,168 34,279,8,7,78 48,278,12,6,168 32,260,11,13,168 78,251,11,8,173 91,251,10,10,173 77,243,4,5,83 82,241,5,4,83 89,238,8,10,173 70,235,10,9,173 38,231,10,10,168 27,230,8,6,78 86,230,10,6,173 25,221,8,7,168 77,221,9,8,83 34,220,9,7,78 66,213,9,6,83 46,212,13,8,78 78,212,5,5,173 86,209,7,7,173 27,200,11,7,84 20,199,8,4,84 34,197,7,7,174 76,193,9,16,76 18,189,10,6,84 34,188,7,6,174 64,186,9,9,166 78,184,8,4,166 67,181,7,7,165 24,180,5,7,84 75,178,8,6,165 69,171,7,6,75 26,168,13,8,174 59,168,9,6,75 66,162,7,7,166 26,159,8,7,174 66,156,4,4,165 59,155,7,7,76 24,150,8,8,174 57,144,6,9,165 7,144,8,6,84 14,144,7,5,84 22,142,7,7,174 65,142,9,8,76 13,136,6,5,79 6,136,5,6,79 54,134,11,8,165 21,134,8,6,169 65,132,8,6,166 13,130,7,4,169 20,128,5,3,169 2,127,7,6,169 49,127,5,6,165 56,126,5,6,76 11,125,6,5,169 19,123,6,5,169 64,122,8,4,166 72,119,6,6,165 4,118,8,6,80 52,117,6,9,165 12,115,8,8,169 59,114,8,6,75 43,114,9,4,75 2,109,8,7,169 10,107,7,5,170 59,101,6,2,165 46,100,7,5,166 54,97,6,6,166 0,95,28,14,154 31,91,5,4,158 39,90,6,7,67 51,89,8,7,76 -20,87,11,8,155 29,85,5,5,158 36,82,7,6,158 -8,79,11,9,155 51,79,6,7,68 -20,78,9,7,155 -27,74,6,3,155 42,74,7,7,68 49,72,6,5,159 -17,68,7,4,155 -5,66,8,7,155 -18,61,7,13,65 16,54,6,7,159 25,53,7,6,159 -20,52,10,6,155 -43,50,8,6,155 13,49,4,6,69 6,49,4,4,159 10,44,5,5,159 -32,44,11,6,155 23,43,9,8,159 -46,42,7,5,65 6,38,7,6,159 -41,37,5,5,155 15,36,6,4,159 -32,35,7,10,65 22,33,4,3,160 -62,29,7,8,155 -72,27,11,8,65 -54,25,8,8,155 -45,21,9,7,155 -50,13,8,9,155 -65,10,11,11,65 -51,3,14,8,155",vx="0002000000 0009000000 0600800000 0a00420000 00000d0010 0000041440 0000040091 0000000403 0000080402 0000000200 0000000600 0000040800 0000020020 0000020000 0000000000 0000010000 0000000000 0000000000 0000004000 0000006000 0000a00000 0000c03000 0000400000 0000c00000 0000400000 0000400000 0000000000 0000000000 0000000000 0000040000 0001100000 0004004000 0000100000 0000000000 0000000000 0008000000 000c000000 000c000000 0000000000 0000000000 0800000000 0003000000 0083000000 0002400000 0000400000 0000000000 0000800000 0000000000 0000400200 0002800400 0001400400 0001402a00 0001001000 0081000100 0000000400 0000200000 0000004800 0000004d10 0000004300 0000000001 0000000302 4018008000 8000204080 0200600000 0300000400 0000040000 0000000000 0000000000 0000000000 0000000000 0000000400 0000000000 0008010000 0004082000 000e040000 0000000000",yx="298,963 316,991|298,963 294,967 286,973|218,838 215,840 201,849|171,747 154,752|133,713 138,731|158,569 163,592|179,776 148,784|185,775 179,776|92,426 47,441|99,532 105,549|88,537 96,554|125,525 93,534 85,540|89,401 40,418|91,407 128,395|114,486 173,474|123,516 158,509|130,544 175,534|138,574 196,559|146,609 179,600|152,639 194,631|158,665 209,660|224,847 229,843 237,839 246,838 270,824 279,817|211,828 174,849 174,853 181,863|166,702 142,709 130,715|140,584 92,596|147,612 138,614 93,628|118,500 75,513|111,475 106,477 71,488|103,446 23,471|195,800 164,813 135,829|56,230 63,229 101,222 109,222|48,171 21,174 -5,180|74,353 42,364|82,378 26,395|10,75 33,61 62,49|55,207 110,195|61,287 81,284 132,273|160,674 139,679|318,864 263,909|263,909 224,939|177,746 171,747|-11,128 -21,95 5,79 10,75|-25,16 -63,35 -64,37 -51,56|164,696 210,692 224,682|133,555 93,568|24,305 61,293",Mx=[[282,915,"mini"]];var wh={};Yl(wh,{ALLEE:()=>bx,BATI:()=>Tx,COTES:()=>Ax,LIEUX:()=>Ex,LOIN:()=>wx,ROUTE:()=>Sx});var Sx="236,-361 224,-414 209,-483 199,-537 188,-553 184,-557 173,-570 154,-590 143,-597 123,-605 112,-609 67,-624 20,-634 11,-588 9,-585 7,-583 4,-581 -20,-577 -78,-569 -64,-517 -28,-378 -24,-329 -21,-319 -16,-311 -12,-304 -11,-296 -10,-284 -12,-270 -14,-263 -17,-258 -43,-248 -18,-192 -6,-157 -4,-151 -2,-143 -11,-143 -13,-140 -12,-104 -9,-64",bx="-9,-64 0,61 -2,90 -6,105",Tx="18,82,10,7,91 9,80,7,10,1 -16,76,17,10,89 14,70,7,6,93 22,68,10,7,91 6,68,10,8,93 -11,53,8,6,0 6,52,7,7,92 15,50,7,6,179 5,44,7,4,179 -10,44,6,8,179 15,43,6,6,176 -12,36,8,6,178 5,36,11,7,87 15,34,8,7,177 15,28,5,8,88 -12,28,7,6,88 4,26,5,7,84 14,22,6,5,175 26,22,6,4,89 -12,21,5,5,173 4,18,7,6,0 27,12,7,6,1 11,-10,7,6,178 -14,-16,9,10,178 11,-17,7,5,177 1,-25,10,8,86 12,-27,9,6,2 -15,-29,13,8,89 -16,-40,5,7,91 4,-42,20,10,88 -30,-45,14,10,179 -15,-47,7,6,1 -16,-58,8,5,0 -31,-60,15,9,180 -18,-65,7,8,89 -2,-69,6,6,173 9,-70,7,7,178 -17,-73,11,7,179 -32,-74,16,9,0 -2,-78,7,7,179 8,-79,8,7,3 -19,-83,9,8,91 -1,-85,7,5,0 7,-91,8,12,179 -2,-92,6,5,177 -20,-97,12,8,88 -2,-99,6,5,176 6,-100,7,4,177 -4,-106,8,6,87 5,-108,10,7,88 -20,-112,8,5,3 -4,-117,8,8,85 5,-119,6,4,178 -20,-122,10,6,88 -32,-126,10,9,3 20,-130,10,9,177 -21,-142,7,7,1 -21,-151,8,6,175 7,-161,7,7,175 -28,-162,16,6,171 -19,-171,6,5,82 -29,-172,11,9,167 4,-174,12,10,83 -4,-193,10,11,80 -12,-206,7,9,73 -4,-212,7,6,163 -44,-223,11,8,161 -60,-224,6,14,154 -19,-226,8,6,71 -11,-229,7,8,73 -55,-233,7,5,160 -67,-246,5,8,155 -57,-249,6,8,63 -73,-256,12,12,67 -58,-262,11,5,64 -39,-277,13,7,179 -26,-278,7,9,88 -37,-286,9,5,178 -22,-287,5,7,0 -42,-292,6,3,2 -33,-294,3,7,88 -26,-297,4,7,177 -3,-305,9,7,89 -51,-309,11,6,177 -5,-315,7,5,86 -46,-319,6,7,0 -35,-324,8,11,90 -30,-333,6,7,85 -42,-338,10,9,84 -58,-356,19,7,85 214,-359,8,11,87 224,-365,6,5,179 -41,-365,15,7,178 212,-370,6,20,84 -35,-381,5,5,2 204,-386,9,6,179 -18,-388,8,6,89 -39,-389,11,5,178 -56,-394,9,8,177 206,-396,19,11,178 -45,-397,11,10,175 -21,-407,9,9,87 -54,-410,14,7,179 -43,-418,6,7,173 -25,-418,9,10,89 -61,-422,6,5,170 -52,-425,4,6,77 -14,-440,8,7,177 -30,-443,11,7,179 -56,-444,6,6,174 -25,-451,6,5,87 -62,-453,6,5,179 -36,-454,5,8,77 239,-457,9,8,178 -70,-462,13,6,78 243,-467,6,5,90 -83,-467,6,5,84 237,-467,6,5,176 194,-487,7,9,91 -82,-491,11,8,170 -72,-495,9,7,171 -46,-496,7,5,172 186,-498,8,12,169 200,-500,12,6,81 -34,-500,7,4,85 -78,-506,8,10,173 180,-508,10,6,166 191,-511,7,7,76 -30,-512,9,5,176 -54,-514,7,7,76 -45,-518,7,6,172 174,-522,10,6,71 183,-522,6,5,77 -77,-523,9,7,169 -55,-529,7,6,78 -85,-530,7,4,84 169,-531,7,5,158 187,-533,7,7,68 -86,-538,7,4,172 177,-539,7,6,71 -62,-541,5,6,75 -52,-541,12,7,87 224,-543,24,16,89 -34,-545,7,6,80 -83,-547,10,9,77 181,-548,9,5,67 -34,-555,10,10,173 168,-558,7,6,151 -94,-559,7,5,76 -107,-562,6,4,175 162,-571,7,4,149 197,-583,11,4,81 172,-586,8,5,45 -31,-590,7,8,179 84,-591,11,10,0 123,-591,13,9,99 -74,-595,16,29,175 -4,-598,14,8,175 166,-599,7,5,9 178,-600,9,10,177 -42,-603,8,5,88 83,-604,14,12,0 152,-607,7,5,21 -6,-608,14,8,178 171,-608,5,3,171 -17,-609,9,5,83 140,-610,8,4,21 145,-619,12,9,113 -10,-621,19,12,7 150,-627,6,4,25 105,-627,10,8,15 93,-630,9,8,103 83,-630,5,4,101 128,-633,9,9,109 121,-636,6,3,115",wx="0cde300001 8e76100008 0c74201081 811000000b 0ee0001001 8de0006001 8de0004000 8080002000 42e0004000 02e1206004 b3a020000d e3e02040a1 83f02000a1 cfe02000c0 4f00600000 cb00200008 0200200002 0000000006 0081000009 0c00000000 0e80000008 0400000008 02c0000408 0fe0000c08 0960000004 07e0000044 4ac1000000 7e51000001 5c30000001 cee10000d0 c5b1000001 d9a0000048 4590000202 6590000004 ed50000081 dcc0008082 5e10008140 5b70000000 0e60020000 0120060000 0224000010 2404000000 3e3e020000 9112080020 0f10140060 c8100c0080 d000060c40 0800000020 a912000000 cfc3000000 c014004000 0000000000 83f2000000 0140000000 0720000000 0400000000",Ax="17,89 -2,90|-47,92 -44,87 -42,63|-42,63 17,59|17,59 20,57 22,52 21,0 18,-65 10,-144 -2,-143|-9,-64 18,-65|-43,19 -48,-148 -45,-152 -6,-157|-78,-569 -94,-567 -128,-569 -135,-567|-33,-646 20,-634|236,-361 242,-350 263,-345|166,-609 170,-612 178,-615|199,-537 214,-560 227,-595|-20,-577 -24,-619 -25,-645|105,-466 209,-483|67,-624 73,-558|-8,61 -7,79 -13,102|47,-568 9,-585|123,-605 136,-625 137,-631|-96,-221 -43,-248 -63,-289|112,-609 114,-613 118,-623|143,-597 150,-613|154,-590 166,-609|-94,-509 -64,-517|207,-500 224,-502 228,-481 233,-477 268,-476|184,-557 159,-547|236,-359 202,-346|224,-414 198,-409",Ex=[[191,-533,"cafe"],[224,-543,"resto"],[177,-572,"cafe"],[197,-583,"homestay"],[-10,-621,"makan"],[-74,-595,"pizza"],[-107,-562,"resto"],[-72,-379,"villas"]];var Cx={suma:{...bh,dl:[-.339,-.941],pied:[3.9,2],rue:"JL. PANTAI BALANGAN",fleche:"\u2190  SUMA",pan:[60,72.5],sol:[250,150]},yuga:{...Th,village:1,dl:[-.53,-.848],pied:[-20,24],rue:"JL. PANTAI NYANYI",fleche:"\u2190  YUGA",pan:[25,102],sol:[100,-400],loin0:[-180,960]},"rumah-jambu":{...wh,dense:1,droite:1,dl:[.0718,.9974],pied:[-4.4,0],rue:"JL. PANTAI BALANGAN",fleche:"RUMAH JAMBU  \u2192",pan:[-12,-100],sol:[50,260],loin0:[-240,120]}},Oe=Math.PI;var ho=(i,t,e)=>new U(i,t,e),Ol=i=>i.split(" ").map(t=>t.split(",").map(Number));function Xf({U:i,plie:t,pieces:e,hash:n,DECL:s,BRUIT:r,CIELF:o,PLI:a,ROAD:l},c){let{ROUTE:h,ALLEE:u,BATI:f,COTES:d,LIEUX:p,LOIN:M,dl:m,pied:g,village:v,dense:T,droite:S,sol:R,loin0:w,rue:x,fleche:b,pan:N}=Cx[c],E=(Tt,kt,P)=>Math.max(kt,Math.min(P,Tt)),O=Ol(u),G=S?[m[1],-m[0]]:[-m[1],m[0]],A=[g[0]+G[0]*8.6,g[1]+G[1]*8.6],F=Ol(h),z=[g[0]-m[0]*7,g[1]-m[1]*7],J=(Tt,kt)=>{let P=[Tt[0]];for(let Wt=1;Wt<Tt.length;Wt++){let Ft=Tt[Wt-1],jt=Tt[Wt],ft=Math.max(1,Math.round(Math.hypot(jt[0]-Ft[0],jt[1]-Ft[1])/kt));for(let re=1;re<=ft;re++)P.push([Ft[0]+(jt[0]-Ft[0])*re/ft,Ft[1]+(jt[1]-Ft[1])*re/ft])}return P},q=(Tt,kt,P)=>{for(let Wt=0;Wt<kt;Wt++)Tt=Tt.map((Ft,jt)=>jt<1||jt>Tt.length-2||P&&P(Ft)?Ft:[(Tt[jt-1][0]+2*Ft[0]+Tt[jt+1][0])/4,(Tt[jt-1][1]+2*Ft[1]+Tt[jt+1][1])/4]);return Tt},K=(Tt,kt)=>{let P=J(q(J(Tt,1),kt),1),Wt=[0];for(let re=1;re<P.length;re++)Wt.push(Wt[re-1]+Math.hypot(P[re][0]-P[re-1][0],P[re][1]-P[re-1][1]));let Ft=Math.floor(Wt.at(-1)),jt=[];for(let re=0,Vt=0;re<=Ft;re++){for(;Vt<Wt.length-2&&Wt[Vt+1]<re;)Vt++;let te=(re-Wt[Vt])/(Wt[Vt+1]-Wt[Vt]||1);jt.push([P[Vt][0]+(P[Vt+1][0]-P[Vt][0])*te,P[Vt][1]+(P[Vt+1][1]-P[Vt][1])*te])}let ft=jt.map((re,Vt)=>{let te=jt[Math.max(0,Vt-1)],C=jt[Math.min(Ft,Vt+1)];return Math.atan2(C[0]-te[0],C[1]-te[1])});for(let re=1;re<ft.length;re++){for(;ft[re]-ft[re-1]>Oe;)ft[re]-=2*Oe;for(;ft[re]-ft[re-1]<-Oe;)ft[re]+=2*Oe}return{p:jt,th:ft,n:Ft}},V=K([...F,...O.slice(1)],26),st=[g[0]-m[0]*4,g[1]-m[1]*4],ut=K([...F,z,[st[0]+G[0]*1.2,st[1]+G[1]*1.2],[g[0]+G[0]*3.4,g[1]+G[1]*3.4],[A[0]-G[0]*1.2,A[1]-G[1]*1.2]],26),At=6,Nt=(Tt,kt)=>{kt=E(kt+At,0,Tt.n-.001);let P=Math.floor(kt),Wt=kt-P;return{x:Tt.p[P][0]+(Tt.p[P+1][0]-Tt.p[P][0])*Wt,y:Tt.p[P][1]+(Tt.p[P+1][1]-Tt.p[P][1])*Wt,t:Tt.th[P]+(Tt.th[P+1]-Tt.th[P])*Wt}},Z=ut.n-At-6,gt=ut.th.map((Tt,kt)=>{let P=0,Wt=0;for(let Ft=-5;Ft<=13;Ft++){let jt=E(kt+Ft,0,ut.n),ft=1-Math.abs(Ft-4)/11;P+=ut.th[jt]*ft,Wt+=ft}return P/Wt}),Ut=Tt=>{Tt=E(Tt+At,0,ut.n-.001);let kt=Math.floor(Tt);return gt[kt]+(gt[kt+1]-gt[kt])*(Tt-kt)},qt=ut.th.map((Tt,kt)=>Math.abs(ut.th[Math.min(ut.n,kt+3)]-ut.th[Math.max(0,kt-3)])/6),Lt=qt.map((Tt,kt)=>{let P=99;for(let Wt=0;Wt<16;Wt++){let Ft=qt[Math.min(ut.n,kt+Wt)];P=Math.min(P,1.25/Math.max(.001,Ft)+Wt*.5)}return Math.max(8.5,P)}),ie=Tt=>Lt[E(Math.round(Tt+At),0,ut.n)],De=Tt=>{for(let kt=-8;kt<8;kt++)if(qt[E(Math.round(Tt+At+kt),0,ut.n)]>.03)return!0;return!1},Qt=new In,le=[],Te=[],at=[],Rt=!1,St=null,Xt=()=>{if(Rt)return;Rt=!0;let Tt=(B,k,I,rt)=>{let $=rt[0]-I[0],ct=rt[1]-I[1],Dt=E(((B-I[0])*$+(k-I[1])*ct)/($*$+ct*ct||1),0,1);return Math.hypot(B-I[0]-Dt*$,k-I[1]-Dt*ct)},kt=(B,k)=>{let I=1e9,rt=0;for(let $=0;$<=V.n;$+=2){let ct=Math.hypot(V.p[$][0]-B,V.p[$][1]-k);ct<I&&(I=ct,rt=$)}return{d:I,i:rt,p:V.p[rt]}},P=d.split("|").map(Ol),Wt=(B,k)=>{let I=1e9;for(let rt of P)for(let $=1;$<rt.length;$++)I=Math.min(I,Tt(B,k,rt[$-1],rt[$]));return I},Ft=Ol(f).map(([B,k,I,rt,$,ct],Dt)=>({x:B,y:k,w:I,d:rt,a:$*Oe/180,n:ct,i:Dt}));M&&M.split(" ").forEach((B,k)=>[...B].forEach((I,rt)=>{let $=parseInt(I,16);for(let ct=0;ct<4;ct++)$>>ct&1&&Ft.push({x:w[0]+7.5+rt*60+ct*15,y:w[1]-7.5-k*15,w:7+3*n(rt,k+ct),d:6+2*n(k,rt+ct),a:1.3+.2*n(k,ct),i:Ft.length,loin:1})}));for(let B of Ft){let k=kt(B.x,B.y),I=(B.x-k.p[0])/(k.d||1),rt=(B.y-k.p[1])/(k.d||1),$=Math.cos(B.a),ct=Math.sin(B.a),Dt=Math.abs(I*$+rt*ct)*B.w/2+Math.abs(-I*ct+rt*$)*B.d/2,zt=5.3-(k.d-Dt);zt>0&&(B.x+=I*zt,B.y+=rt*zt,k=kt(B.x,B.y)),B.q=k,B.f=k.d-Dt;let ot=k.p[0]-B.x,nt=k.p[1]-B.y,Jt=-9;for(let ht=0;ht<4;ht++){let lt=B.a+ht*Oe/2,xt=Math.sin(lt)*ot-Math.cos(lt)*nt;xt>Jt&&(Jt=xt,B.yaw=lt,B.W=ht%2?B.d:B.w,B.D=ht%2?B.w:B.d)}B.k=Math.floor(k.i/90)}for(let[B,k,I]of p){let rt=Ft.filter($=>!$.t).sort(($,ct)=>Math.hypot($.x-B,$.y-k)-Math.hypot(ct.x-B,ct.y-k))[0];rt&&(rt.t=I)}if(c==="suma"){let B=Ft.find(k=>k.x>575&&k.x<590&&Math.abs(k.y+127)<4);B&&(B.t="mini")}let jt=(B,k,I,rt)=>{for(let $ of Ft){rt&&!$.bq?I=.15:rt&&(I=1.9);let ct=Math.cos($.a),Dt=Math.sin($.a),zt=B-$.x,ot=k-$.y;if(Math.abs(zt*ct+ot*Dt)<$.w/2+I&&Math.abs(-zt*Dt+ot*ct)<$.d/2+I)return!1}return Math.hypot(B-A[0]-G[0]*4,k-A[1]-G[1]*4)>12+I&&Math.hypot(B-g[0]+G[0]*7,k-g[1]+G[1]*7)>7+I},ft=t(new Qe({vertexColors:!0,roughness:.86}),{key:"mur",vdecl:`attribute float lum;varying float vLum;varying vec3 vP,vN;
`,fdecl:r+`varying float vLum;varying vec3 vP,vN;
`,begin:"vLum=lum;vP=position;vN=normal;",color:`
    {vec3 nn=normalize(vN);vec2 tg=normalize(vec2(-nn.z,nn.x)+1e-5);float ho=dot(vP.xz,tg),fy=fwidth(vP.y),fh=fwidth(ho);
    if(vLum<-.5&&vLum>-1.5){float r=fract(vP.y*4.6),c=fract(ho*3.6+.5*step(1.,mod(vP.y*4.6,2.)));float k=clamp(1.-fy*7.,0.,1.);diffuseColor.rgb*=mix(1.,.62+.5*smoothstep(0.,.5,r),k)*mix(1.,.84+.16*smoothstep(.0,.25,min(c,1.-c)),clamp(1.-fh*5.,0.,1.))*(.8+.4*ns(vP.xz*.8+vP.y));}
    else if(vLum<-1.5&&vLum>-2.5){if(abs(nn.y)>.5)ho=vP.x;float r=(abs(nn.y)>.5?vP.z*.8:vP.y)*5.,c=ho*2.4+.5*step(1.,mod(r,2.));vec2 j=min(fract(vec2(c,r)),1.-fract(vec2(c,r)));float k=clamp(1.-max(fy,fwidth(vP.z)*step(.5,abs(nn.y)))*7.,0.,1.);diffuseColor.rgb*=mix(.93,.72+.3*smoothstep(.02,.09,min(j.x*1.8,j.y)),k)*(.82+.32*ns(floor(vec2(c,r))+.5));}
    else if(vLum<-2.5){float k=clamp(1.-fh*12.,0.,1.);diffuseColor.rgb*=mix(.88,.7+.36*smoothstep(0.,.5,abs(fract(ho*7.)-.5)*2.),k);}
    else diffuseColor.rgb*=.86+.2*ns(vP.xz*1.3+vP.y*1.7)-.16*smoothstep(.5,0.,vP.y)*ns(vP.xz*5.)*step(abs(nn.y),.5);}`,sortie:"outgoingLight+=diffuseColor.rgb*max(0.,vLum)*(.3+2.3*uNuit);"}),re={warung:["WARUNG","#c8202b","#fff","MASAKAN BALI"],makan:["WARUNG MAKAN","#f3c321","#8d1717","NASI CAMPUR"],resto:["RESTAURANT","#2f3a34","#f3e3c2","GRILL \xB7 SEAFOOD"],pizza:["PIZZA","#b3202a","#fff","WOOD FIRED"],cafe:["COFFEE","#f5efe4","#3b2a20","BREAKFAST \xB7 JUICE"],mini:["MINI MART","#1f7a4d","#fff","24 JAM"],homestay:["HOMESTAY","#3f6f8a","#fff","ROOM \xB7 AC \xB7 WIFI"],villas:["VILLAS","#f7f2ea","#5c4634","BALI"],hotel:["HOTEL","#6b3f2b","#f7e9cf","RECEPTION"],laundry:["LAUNDRY","#2a8fc4","#fff","1 KG \xB7 1 DAY"],moto:["RENT SCOOTER","#f08a24","#fff","DAY \xB7 WEEK \xB7 MONTH"],surf:["SURF","#10707a","#ffe9a8","BOARD RENTAL"],tambal:["TAMBAL BAN","#fff","#b3202a","BENGKEL MOTOR"],rue:[x,"#0f6b3c","#fff",""],sumaP:[b,"#4d2c46","#f3dcc8",""],toko:["TOKO","#e7ddcb","#234d7c","SEMBAKO"]},Vt=Object.keys(re),te=document.createElement("canvas");te.width=1024,te.height=1024;let C=new zn(te);C.colorSpace=Ze,C.anisotropy=8;let y=()=>{let B=te.getContext("2d");Vt.forEach((k,I)=>{let[rt,$,ct,Dt]=re[k],zt=I%2*512,ot=(I>>1)*128;B.fillStyle=$,B.fillRect(zt,ot,512,128),B.fillStyle=ct,B.textAlign="center",B.textBaseline="middle";let nt=74;do B.font=`600 ${nt}px Jost,sans-serif`;while(B.measureText(rt).width>470&&--nt);B.fillText(rt,zt+256,ot+(Dt?50:66)),Dt&&(B.font="500 27px Jost,sans-serif",B.fillText(Dt,zt+256,ot+103))}),C.needsUpdate=!0};y(),document.fonts&&document.fonts.load("600 40px Jost").then(y).catch(()=>0);let Y=t(new Qe({map:C,roughness:.6,side:on}),{key:"ens",sortie:"outgoingLight+=diffuseColor.rgb*(.12+.85*uNuit);"}),pt=(B,k,I,rt)=>{let $=Vt.indexOf(B),ct=new Ke(k,I),Dt=ct.attributes.uv;for(let zt=0;zt<4;zt++)Dt.setXY(zt,($%2+.01+Dt.getX(zt)*.98)/2,1-(($>>1)+1-(.02+Dt.getY(zt)*.96))/8);return ct.applyMatrix4(rt)},it=Math.ceil(V.n/90)+1;for(let B=0;B<it;B++)le.push({m:[],e:[]});let yt=(B,k,I,rt=0)=>new ve().makeRotationY(I).setPosition(B,rt,-k),wt=(B,k,I)=>le[E(B,0,it-1)].m.push(k.fin().applyMatrix4(I)),tt=(B,k,I,rt,$,ct,Dt,zt,ot=0)=>le[E(B,0,it-1)].e.push(pt(k,I,rt,$.clone().multiply(new ve().makeRotationY(ot).setPosition(ct,Dt,zt)))),Q=(B,k,I,rt,$,ct,Dt=-1,zt="#8e4a34")=>{let ot=k/2,nt=I/2,Jt=Math.max(0,ot-nt),ht=Math.max(0,nt-ot),lt=new Ne,xt=[-ot,rt,nt],et=[ot,rt,nt],se=[ot,rt,-nt],_t=[-ot,rt,-nt],_=[-Jt,rt+$,ht],D=[Jt,rt+$,k>I?0:-ht],X=k>I?[-Jt,rt+$,0]:_,H=D,W=[];k>I?W.push(xt,et,H,xt,H,X,se,_t,X,se,X,H,et,se,H,_t,xt,X):W.push(xt,et,X,et,se,H,et,H,X,se,_t,H,_t,xt,X,_t,X,H),W.push(xt,se,et,xt,_t,se),lt.setAttribute("position",new fe(W.flat(),3)),lt.computeVertexNormals(),B.add(lt,ct,[0,0,0],[0,0,0],1,Dt);let Ct=k>I?2*Jt:2*ht;B.box(k>I?Ct+.3:.22,.16,k>I?.22:Ct+.3,zt,[0,rt+$,0])},Pt=(B,k,I,rt,$=0)=>{let ct=Math.cos($),Dt=Math.sin($),zt=(ot,nt,Jt)=>[k+ot*ct+Jt*Dt,nt,I-ot*Dt+Jt*ct];for(let ot of[-.6,.62])B.add(new Yn(.27,.27,.1,9),"#1f1a20",zt(0,.27,ot),[0,$,Oe/2]);B.add(new gn(.26,.34,1),rt,zt(0,.55,.15),[0,$,0]),B.add(new gn(.24,.1,.7),"#2c242c",zt(0,.78,.22),[0,$,0]),B.add(new gn(.3,.62,.12),rt,zt(0,.72,-.5),[-.25,$,0]),B.add(new gn(.62,.05,.06),"#40343d",zt(0,1.05,-.45),[0,$,0])},Yt=(B,k,I,rt)=>{let $=["#e6b64f","#3f8f9a","#c8503c","#f2efe8","#6b4a83"][rt%5];for(let ct of[-1,1])B.cyl(.07,.06,.8,["#33414f","#5a4634"][rt%2],[k+ct*.1,.4,I],[0,0,0],0,6);B.add(new Ai(.19,.4,2,7),$,[k,1.1,I],[0,0,0],[1,1,.7]),B.sph(.12,.14,.13,"#a56c4d",[k,1.58,I]),rt%3===0?B.cone(.32,.2,"#d9bd7c",[k,1.74,I],[0,0,0],9):B.sph(.135,.11,.14,"#231a22",[k,1.63,I-.02])},L=(B,k,I,rt,$)=>{let ct=e();ct.box(1.7,.7,4.1,$,[0,.72,0]),ct.box(1.55,.68,2.7,"#26313a",[0,1.38,.25]),ct.box(1.5,.06,2.5,$,[0,1.75,.25]);for(let Dt of[-1,1]){for(let zt of[-1.25,1.3])ct.cyl(.33,.33,.2,"#1f1a20",[Dt*.8,.33,zt],[0,0,Oe/2],0,10);ct.box(.35,.16,.05,"#fff2c8",[Dt*.55,.82,-2.06],[0,0,0],.8),ct.box(.3,.2,.05,"#c22",[Dt*.6,.85,2.06],[0,0,0],.8)}B.add(ct.fin(),"#fff",[k,0,I],[0,rt,0])},j=["#f3ece0","#efe3cf","#e9e4dc","#d9c7a6","#f6f2ea","#c9c4bd","#e3cfae","#dfe3d6"],mt=["#b4573a","#a84e36","#c26a45","#96503c"],Mt=["warung","makan","laundry","moto","toko","surf","tambal"],Ot=0;for(let B of Ft){let k=e(),I=n(B.i,1),rt=n(B.i,2),$=B.W,ct=B.D,Dt=yt(B.x,B.y,B.yaw),zt=$*ct<32,ot=B.f<13,nt=B.t||(ot&&!zt&&I<(v?.42:.5)?Mt[Ot++%Mt.length]:0),Jt=B.n||(zt||B.loin?1:v?rt<.22?2:1:nt&&nt!=="hotel"?rt<.3?2:1:rt<.45?2:1),ht=Jt*3.1+.2,lt=j[Math.floor(I*97)%j.length],xt=nt&&!["villas","homestay","hotel"].includes(nt),et=ct/2;B.bq=xt&&B.f<9,k.box($,ht,ct,I>.9?"#a9a49e":lt,[0,ht/2,0],[0,0,0],I>.9?-2:0),k.box($+.12,.35,ct+.12,"#8d8389",[0,.17,0]),Jt>1&&k.box($+.3,.18,ct+.3,"#d8cfc2",[0,3.25,0]),rt>.82&&!zt?(k.box($+.1,.7,ct+.1,lt,[0,ht+.3,0]),k.box($+.3,.1,ct+.3,"#8a8077",[0,ht+.68,0]),k.cyl(.55,.55,1.1,I>.5?"#e87a2a":"#2a6fb5",[$*.28,ht+1.3,-ct*.2],[0,0,0],0,10),k.box(1,.5,1,"#77706b",[$*.28,ht+.75,-ct*.2])):zt&&I>.45?k.add(new gn($+.9,.07,ct+1.1),I>.7?"#8f9aa0":"#a35a43",[0,ht+.22,0],[.09,0,0],1,-3):Q(k,$+1.3,ct+1.3,ht-.02,Math.min($,ct)*.32+.5,I>.93?"#a5824e":mt[B.i%4]);let se=Math.max(1,Math.floor($/2.6));for(let _t=0;_t<Jt;_t++)for(let _=0;_<se&&!(xt&&!_t);_++){let D=(_+.5-se/2)*($/se),X=_t*3.1+1.65,H=n(B.i+_t*7,_)<.55,W=!_t&&_===Math.floor(se/2);k.box(W?1.15:1.35,W?2.2:1.3,.1,"#7b5637",[D,W?1.3:X,et+.02]),k.box(W?.95:1.15,W?2:1.1,.1,W?"#96683f":H?"#ffcf85":"#3d4f5b",[D,W?1.3:X,et+.05],[0,0,0],W?0:H?.9:0)}for(let _t of[-1,1])for(let _=0;_<Math.max(1,Math.floor(ct/4));_++){let D=(_+.5-Math.max(1,Math.floor(ct/4))/2)*3.6,X=(Jt-1)*3.1+1.7;k.box(.1,1.2,1.2,n(B.i,_+20)<.4?"#ffcf85":"#3d4f5b",[_t*($/2+.02),X,D],[0,0,0],n(B.i,_+20)<.4?.8:0)}if(Jt>1&&I>.4){k.box($*.8,.14,1.3,"#d8cfc2",[0,3.25,et+.6]),k.box($*.8,.06,.06,"#5c4634",[0,4.2,et+1.2]);for(let _t=0;_t<=8;_t++)k.box(.05,.95,.05,"#5c4634",[(_t/8-.5)*$*.79,3.75,et+1.2])}if(nt){let _t=Math.min($*.85,nt==="mini"?7:4.6);tt(B.k,nt,_t,_t/4,Dt,0,xt?3.15:Math.min(ht-.4,3.2),et+(xt?1.32:.16))}if(xt){if(nt==="mini"){k.box($*.92,2.5,.08,"#dff1ee",[0,1.5,et+.04],[0,0,0],.55);for(let _t=0;_t<=5;_t++)k.box(.08,2.5,.12,"#1f7a4d",[(_t/5-.5)*$*.92,1.5,et+.06]);for(let _t=0;_t<9;_t++)k.box(.7,.5,.04,["#d8432f","#f3c321","#2a8fc4","#5fae3a"][_t%4],[(_t/8-.5)*$*.8,.65+_t%2*.75,et+.1],[0,0,0],.3);k.box($+.2,.5,1.5,"#1f7a4d",[0,3.15,et+.55])}else{let _t=Math.min($*.86,5);k.box(_t,2.3,.06,"#4a3a33",[0,1.4,et+.03]),k.box(_t*.9,.1,.05,"#ffdf9f",[0,2.35,et+.07],[0,0,0],2),rt>.65&&k.box(_t*.48,2.3,.06,"#7f97a5",[_t*.25,1.4,et+.06],[0,0,0],-3),k.add(new gn(_t+.8,.06,1.9),["#c8503c","#3f8f9a","#8f9aa0","#d9a13a"][B.i%4],[0,2.72,et+.95],[.16,0,0],1,-3);for(let _ of[-1,1])k.cyl(.04,.04,2.6,"#6d4b31",[_*(_t/2+.25),1.3,et+1.75],[0,0,0],0,6);k.box(_t*.5,.95,.5,"#b98a55",[-_t*.22,.48,et+.7]);for(let _=0;_<7;_++)k.cyl(.05,.05,.24,["#d8432f","#f3c321","#5fae3a","#fff"][_%4],[-_t*.42+_*_t*.065,1.07,et+.7],[0,0,0],.2,6);if(["warung","makan","resto","pizza","cafe"].includes(nt))for(let _=0;_<2;_++){let D=_t*(.12+_*.3),X=et+1.1;k.box(.7,.05,.7,"#a87c50",[D,.72,X]),k.cyl(.05,.05,.7,"#6d4b31",[D,.36,X],[0,0,0],0,5);for(let H of[-1,1])k.box(.34,.42,.34,_?"#2a8fc4":"#d8432f",[D+H*.6,.21,X])}if(nt==="toko"||nt==="warung"){k.box(1.1,1,.3,"#7b5637",[_t/2+.1,.5,et+1.3]);for(let _=0;_<6;_++)k.cyl(.06,.06,.3,_%2?"#f0c23c":"#7fc1e8",[_t/2-.35+_*.18,1.15,et+1.3],[0,0,0],.3,6)}if(nt==="surf")for(let _=0;_<4;_++)k.sph(.24,1,.05,["#fbf6ee","#f3c321","#3f8f9a","#e0703f"][_],[-_t/2+.4+_*.55,1.05,et+1.5],[-.15,0,0]);if(nt==="laundry")for(let _=0;_<6;_++)k.box(.42,.6,.03,["#fff","#7fc1e8","#f3c9d4","#f3c321"][_%4],[-_t/2+.4+_*.5,1.9,et+1.6]);if((nt==="moto"||nt==="tambal")&&B.f>6.4)for(let _=0;_<4;_++)Pt(k,-1.4+_*.85,et+2,["#d2503c","#2f9aa3","#f7f2ee","#26313a"][_],.3)}B.f>6.6&&(Pt(k,$*.3,et+2.1,["#2f9aa3","#d2503c","#40343d"][B.i%3],.5),Yt(k,-$*.2,et+1.5,B.i))}else if(nt)for(let _t of[-1,1])k.sph(.16,.2,.16,"#ffd894",[_t*1.3,2.3,et+.25],[0,0,0],2);wt(B.k,k,Dt)}let Et=(B,k)=>{let I=V.p[B],rt=V.th[B];return[I[0]+Math.cos(rt)*k,I[1]-Math.sin(rt)*k]},oe=V.n-26;for(let B=3;B<oe;B+=6)for(let k of[-1,1]){let I=Math.floor(B/36),rt=n(I,k*3+5),$=k*(4.35+.5*n(I,k)),[ct,Dt]=Et(B,$),zt=Oe/2-V.th[B],ot=Math.floor(B/90);if(!jt(ct,Dt,2.4,v||T)||Wt(ct,Dt)<(v||T?4.6:5.2)||kt(ct,Dt).d<3.6||Math.abs(V.th[Math.min(V.n,B+4)]-V.th[B-3])>.25)continue;let nt=e(),Jt=yt(ct,Dt,zt),ht=n(B,k),lt=k;if(v&&(rt<.8||ht>.6)&&!jt(...Et(B,$+k*13),9)){let et=rt<.42?"#b5583c":rt<.6?"#8d8683":"#e9e1d2",se=rt<.6?-2:0;if(nt.box(6.05,1.75,.3,et,[0,.88,0],[0,0,0],se),nt.box(6.1,.16,.46,"#8a827c",[0,1.8,0]),nt.box(6.1,.35,.4,"#77706b",[0,.17,0]),nt.box(.5,2.1,.5,"#8a827c",[-3,1.05,0],[0,0,0],-2),nt.cone(.2,.4,"#77706b",[-3,2.3,0],[0,0,0],4),ht<.17){for(let _t of[-1,1])nt.box(.75,2.9,.85,"#b5583c",[_t*1.05,1.45,0],[0,0,0],-2),nt.box(.5,1.9,.95,"#9a928c",[_t*1.05,1.5,0]),nt.box(.95,.22,1.05,"#8a827c",[_t*1.05,2.5,0]),nt.sph(.12,.15,.12,"#ffd894",[_t*1.05,2.25,-k*.55],[0,0,0],1.8);nt.box(3.1,.35,1.05,"#8a827c",[0,3.05,0]),Q(nt,3.7,1.9,3.2,1.05,"#a84e36"),nt.box(1.3,2.35,.16,"#7a431f",[0,1.25,0]);for(let _t of[-1,1])for(let _ of[.75,1.75])nt.box(.44,.75,.2,"#c08a3a",[_t*.31,_,0]);nt.box(1.9,.16,1.4,"#9a928c",[0,.08,-k*.5])}else ht<.36&&(nt.box(.8,.3,.8,"#8b8088",[1,1.95,k*.9]),nt.box(.4,1.5,.4,"#a2979f",[1,2,k*.9]),Q(nt,1.1,1.1,2.8,.7,"#4d3c2c",0,"#4d3c2c"))}else if(!(v&&rt<.8)){if(rt<.3){if(nt.box(6.05,1.9,.2,["#f3ece0","#e3d6c2","#f6f2ea"][I%3],[0,.95,0]),nt.box(6.1,.12,.36,"#a5553c",[0,1.95,0],[0,0,0],-1),nt.box(.42,2.25,.42,"#d8cfc2",[-3,1.12,0]),ht<.4){nt.box(2.4,1.75,.26,"#6d4b31",[0,.9,0],[0,0,0],-3);for(let et of[-1,1])nt.box(.5,2.6,.5,"#9d9299",[et*1.45,1.3,0],[0,0,0],-2),nt.sph(.13,.16,.13,"#ffd894",[et*1.45,2.75,0],[0,0,0],2)}}else if(rt<.52)nt.box(6.05,1.7,.18,"#a39e98",[0,.85,0],[0,0,0],-2),nt.box(.3,1.85,.3,"#8a857f",[-3,.92,0]),ht<.3&&nt.box(1.6,.9,.03,["#d8432f","#2a8fc4","#f3c321"][B%3],[.5,1,-k*.12]);else if(rt<.66){for(let et=0;et<12;et++)nt.cyl(.05,.055,1.5+.2*n(B,et),"#c3a25e",[-2.8+et*.5,.78,0],[0,0,.03*(n(et,B)-.5)],0,5);nt.box(6,.07,.08,"#a8864a",[0,.5,.06]),nt.box(6,.07,.08,"#a8864a",[0,1.2,.06])}else if(ht<.16)L(nt,0,k*.9,Oe/2*(k>0?1:-1),["#f2f1ee","#c9ccd0","#40474e"][B%3]);else if(ht<.3){for(let et=0;et<26;et++)nt.box(.42,.2,.22,"#a39e98",[et%7*.45-1.4+.2*(Math.floor(et/7)%2),.1+.21*Math.floor(et/7),k*.8]);nt.sph(1.3,.6,1,"#b9a27c",[2.1,.05,k*1.2])}}let xt=le[ot].m.length;if(!nt.nb||nt.nb())try{if(nt.vide())continue;wt(ot,nt,Jt)}catch{le[ot].m.length=xt}if(ht>.55&&rt<.66){let[et,se]=Et(B,$+k*1.5);jt(et,se,.6)&&at.push({n:"bush",x:et,y:se,h:rt<.3?.9:.4,r:ht*6,s:.95})}}{let B=null;for(let k=8;k<oe+10;k+=36){let I=k,rt=-3.3;for(let xt=0;xt<7;xt++){let[et,se]=Et(I,rt);if(Wt(et,se)>3.4&&jt(et,se,.1))break;I+=3}let[$,ct]=Et(I,rt),Dt=Math.floor(I/90),zt=Oe/2-V.th[I],ot=e(),nt=yt($,ct,zt);ot.cyl(.11,.17,8.6,"#b3aea6",[0,4.3,0],[0,0,0],0,9),ot.box(.1,.1,1.9,"#5d5a57",[0,8.1,0]),ot.box(.1,.1,1.2,"#5d5a57",[0,7.2,0]);for(let xt of[-.8,-.3,.3,.8])ot.cyl(.05,.07,.16,"#f3efe8",[0,8.23,xt],[0,0,0],0,6);ot.box(.3,.3,.3,"#e9e2d6",[0,1.5,.18]),ot.box(.24,.7,.02,k%3?"#f3c321":"#d8432f",[0,2.2,.17]),Math.round(k/36)%5===2&&(ot.cyl(.38,.38,1,"#6f7a80",[0,6.1,.55],[0,0,0],0,12),ot.box(.5,.1,1.2,"#5d5a57",[0,5.5,.4])),Math.round(k/36)%2&&(ot.cap([0,7.4,0],[0,7.7,1.7],.045,"#77736e"),ot.box(.22,.08,.5,"#fff1c8",[0,7.66,1.8],[0,0,0],2.6)),ot.tor(.3,.05,"#1c1a1d",[.05,6.6,-.15],[0,Oe/2,0]),wt(Dt,ot,nt);let Jt=[[8.3,-.8],[8.3,-.3],[8.3,.3],[8.3,.8],[7.25,-.45],[7.2,.5],[6.7,.1],[6.55,-.1],[6.4,.12]].map(([xt,et])=>ho(0,xt,et).applyMatrix4(nt)),ht=e();B&&Jt.forEach((xt,et)=>{let se=B[et],_t=se.clone().lerp(xt,.5);_t.y-=(et<4?.55:.9+.22*(et-4))*(.8+.4*n(k,et));let _=new zi(se,_t.setY(_t.y*2-(se.y+xt.y)/2),xt);ht.add(new fi(_,7,et<4?.016:.028,3),"#1c1a1d")});let lt=Ft.filter(xt=>xt.f<14&&Math.hypot(xt.x-$,xt.y-ct)<22).slice(0,3);for(let xt of lt){let et=Jt[6],se=ho(xt.x,3.2*(xt.n||1)+.2,-xt.y),_t=et.clone().lerp(se,.5);_t.y-=.5,ht.add(new fi(new zi(et,_t,se),5,.016,3),"#1c1a1d")}(B||lt.length)&&le[E(Dt,0,it-1)].m.push(ht.fin()),B=Jt}}let dt=(B,k,I,rt,$,ct)=>{let[Dt,zt]=Et(B,k),ot=yt(Dt,zt,-V.th[B]),nt=Math.floor(B/90),Jt=e();for(let ht of[-1,1])Jt.cyl(.035,.035,$,"#8a8a8a",[ht*rt*.4,$/2,-.04],[0,0,0],0,6);wt(nt,Jt,ot),tt(nt,I,rt,rt/4,ot,0,$,0)};dt(26,-3.7,"rue",2.2,2.6);{let B=V.n;for(;B>0&&Math.hypot(V.p[B][0]-N[0],V.p[B][1]-N[1])>3;)B--;dt(B,3.8,"sumaP",2,2.3)}for(let B=0;B<V.n;B+=5)for(let k of[-1,1])for(let I=0;I<3;I++){let rt=n(B+I*31,k*7+I),$=k*(I===0?5.6+rt*7:I===1?12+rt*18:30+rt*38),[ct,Dt]=Et(B,$),zt=n(B,k+I*5);if(zt<(v?[.62,.58,.55]:[.45,.4,.3])[I]||kt(ct,Dt).d<Math.min(5,Math.abs($))||!jt(ct,Dt,I?1.8:1.3)||Wt(ct,Dt)<4)continue;let nt=n(B,I*3+k+40),Jt=I===0?nt<.4?"bush":nt<.72?"palm":"arbre":nt<(v?.72:T?.55:.42)?"palm":"arbre";at.push({n:Jt,x:ct,y:Dt,h:0,r:rt*6.28,s:Jt==="bush"?.9+.5*zt:.75+.5*zt})}for(let B=48;B<oe;B+=62){let k=Math.round(B/62)%2?1:-1,[I,rt]=Et(B,k*3.5);Math.hypot(I-N[0],rt-N[1])>14&&jt(I,rt,.2)&&Wt(I,rt)>3.4&&at.push({n:Math.round(B/62)%3?"penjor":"flag",x:I,y:rt,h:0,r:-V.th[B]+(k>0?Oe:0),s:.9});let[$,ct]=Et(B+24,-k*4.6);jt($,ct,.7)&&Wt($,ct)>4&&at.push({n:"shrine",x:$,y:ct,h:0,r:-V.th[B],s:.85})}if(c==="yuga"){let B=Math.atan2(-G[0],G[1]),k=yt(A[0],A[1],B),I=e(),rt=Math.floor(kt(...A).i/90),$="#f6f3ee",ct="#a5662f",Dt="#7d4a22",zt="#3d3634";I.box(9.6,3.1,.4,$,[6.2,1.55,-.2]),I.box(8.6,2.9,.4,$,[-6.6,1.45,-.2]),I.box(9.7,.08,.5,"#dfd9cf",[6.2,3.12,-.2]),I.box(8.7,.08,.5,"#dfd9cf",[-6.6,2.92,-.2]),I.box(3.7,3.6,.46,"#efe4d6",[-.45,1.8,-.2]),I.box(2.1,2.75,.12,Dt,[-.45,1.42,.06]);for(let lt of[-1,1]){I.box(.92,2.5,.08,ct,[-.45+lt*.48,1.34,.1]);for(let[xt,et]of[[.55,.5],[2.25,.42]])I.box(.66,et,.04,"#bb7a3c",[-.45+lt*.48,xt,.15]);for(let xt=0;xt<9;xt++){let et=1.05+xt*.09;I.sph(.13*Math.sin((xt+1)/10*Oe)+.03,.05,.03,xt%2?"#c98a48":"#8a5226",[-.45+lt*.4,et,.16])}for(let xt=0;xt<7;xt++)I.sph(.06,.05,.03,"#c98a48",[-.45+lt*(.16+xt*.12),2.66,.14]);I.box(.05,.5,.07,"#5d3617",[-.45+lt*.07,1.4,.18])}Q(I,5.6,3.4,3.62,1.2,zt,-1,zt),I.box(5.5,.2,.14,ct,[-.45+.45,3.6,1.62]);for(let lt of[-1,1])I.box(.14,.2,3.3,ct,[lt*2.72,3.6,0]),I.box(.2,1,.2,ct,[-.45+lt*1.75,3.2,.3]);for(let lt=0;lt<9;lt++)I.box(.09,.12,1.7,ct,[-2.3+lt*.57,3.62,.8]);I.box(4.6,.04,1.3,"#ffdca0",[0,3.58,.8],[0,0,0],1.5),I.sph(.09,.09,.13,"#fff3d0",[-.9,3.35,.35],[0,0,0],2.6);for(let lt of[-7.4,-4.4,4.1,8.6])I.cyl(.1,.1,.55,"#1d1c1f",[lt,1.95,.2],[0,0,0],0,14);{let lt=document.createElement("canvas");lt.width=lt.height=64;let xt=lt.getContext("2d"),et=xt.createRadialGradient(32,60,2,32,40,40);et.addColorStop(0,"rgba(255,236,190,.95)"),et.addColorStop(.5,"rgba(255,220,150,.35)"),et.addColorStop(1,"rgba(255,210,130,0)"),xt.fillStyle=et,xt.fillRect(0,0,64,64);let se=[];for(let _ of[-7.4,-4.4,4.1,8.6])for(let D of[1,-1])se.push(new Ke(1.15,.95).rotateZ(D>0?0:Oe).translate(_,1.95+D*.74,.03));let _t=new Re(gs(se).applyMatrix4(k),t(new rs({map:new zn(lt),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),{key:"halo",sortie:"diffuseColor.a*=.25+.75*uNuit;"}));Qt.add(_t)}let ot=(lt,xt,et,se)=>{for(let _t=0;_t<et;_t++){let _=.8+.9*n(_t,lt),D=(n(_t,lt+1)-.5)*.5;for(let[X,H]of[[1,"#c9c45a"],[.62,"#3f6b3a"]])I.add(new kn(.1*X,_*(X<1?.97:1),4),H,[lt+(n(_t,lt+2)-.5)*se,.75+_/2,xt+(n(_t,7)-.5)*.25+(X<1?.012:0)],[.1*(n(_t,5)-.5),n(_t,6),D],[1,1,.35])}};for(let[lt,xt]of[[5.6,2.3],[-6.1,1.7]]){I.box(xt,.8,.62,"#f3f1ec",[lt,.42,.62]),I.box(xt-.14,.05,.48,"#3b2f28",[lt,.81,.62]),ot(lt,.62,13,xt-.4);for(let et=0;et<9;et++)I.sph(.12,.1,.12,et%3?"#4b9247":"#7a3b46",[lt+(et/8-.5)*(xt-.4),.88,.75])}for(let lt of[1.55,-2.6])I.cyl(.31,.27,.85,"#efece6",[lt,.47,.6],[0,0,0],0,18),I.cyl(.25,.25,.04,"#d9d2c4",[lt,.9,.6],[0,0,0],0,14),ot(lt,.6,7,.26);for(let[lt,xt,et,se,_t]of[[6,-11,12,8,2.8],[-9,-9,8,7,2.3],[-3,-21,16,8,3]]){let _=e();_.box(et-1.6,3.2,se-1.6,$,[0,1.6,0]),Q(_,et,se,3.1,_t,"#6a625d",-1,"#4a4340");let D=_.fin();D.translate(lt,0,xt),I.L(D)}I.box(24,.05,8.4,"#9a948d",[0,.035,4.6],[0,0,0],-2),wt(rt,I,k);let nt=document.createElement("canvas");nt.width=384,nt.height=384;let Jt=new zn(nt);Jt.colorSpace=Ze,Jt.anisotropy=8;let ht=()=>{let lt=nt.getContext("2d");lt.clearRect(0,0,384,384),lt.strokeStyle=lt.fillStyle="#7d6c55",lt.lineWidth=9,lt.lineCap="round",lt.beginPath(),lt.arc(192,172,46,Oe,0),lt.moveTo(112,172),lt.lineTo(272,172),lt.stroke();for(let xt=0;xt<9;xt++){let et=Oe+Oe*(xt+.5)/9,se=xt%2?98:112;lt.beginPath(),lt.moveTo(192+62*Math.cos(et),172+62*Math.sin(et)),lt.lineTo(192+se*Math.cos(et),172+se*Math.sin(et)),lt.stroke()}lt.textAlign="center",lt.font='600 104px "Cormorant Garamond",Georgia,serif',lt.fillText("YUGA",192,270),lt.font='600 70px "Cormorant Garamond",Georgia,serif',lt.fillText("NYANYI",192,340),Jt.needsUpdate=!0};ht(),document.fonts&&document.fonts.load('600 40px "Cormorant Garamond"').then(ht).catch(()=>0),Qt.add(new Re(new Ke(1.7,1.7).applyMatrix4(k.clone().multiply(new ve().setPosition(2.75,2.1,.02))),t(new Qe({map:Jt,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4}),{key:"logoS"})));for(let[lt,xt,et,se]of[[8.5,-3.5,"palm",.85],[10.5,-5,"palm",1],[-5,-5,"palm",.8],[2,-16,"palm",1.2],[-12,-14,"palm",1.25],[13,-14,"palm",1.2]]){let _t=ho(lt,0,xt).applyMatrix4(k);at.push({n:et,x:_t.x,y:-_t.z,h:0,r:lt,s:se})}}if(c==="rumah-jambu"){let B=Math.atan2(-G[0],G[1]),k=yt(A[0],A[1],B),I=e(),rt=Math.floor(kt(...A).i/90),$="#8b8a88",ct="#a5a4a1",Dt="#7d2f17";I.box(7.4,1.55,.3,$,[-4.3,.78,0]),I.box(7.4,.07,.36,ct,[-4.3,1.57,0]),I.box(4.6,2.5,.3,$,[4.9,1.25,0]),I.box(4.7,.08,.38,ct,[4.9,2.52,0]);for(let ot of[-.25,2.35])I.box(.72,2.95,.72,$,[ot,1.48,0]);I.box(4,.24,1.15,ct,[1.05,3.05,.05]),I.box(1.9,2.75,.1,Dt,[1.05,1.42,.05]);for(let ot of[-1,1]){for(let[nt,Jt]of[[.65,.85],[1.7,.85],[2.42,.4]])I.box(.68,Jt,.04,"#9a4322",[1.05+ot*.46,nt,.11]),I.box(.5,Jt-.18,.04,"#b05a30",[1.05+ot*.46,nt,.13]);I.sph(.045,.045,.045,"#d9b45a",[1.05+ot*.09,1.3,.17])}I.box(2.3,.14,.9,"#77757a",[1.05,.07,.4]),I.box(.34,.46,.04,"#2f2d2f",[-.25,1.98,.36]),I.sph(.17,.17,.02,"#2f2d2f",[-.25,2.2,.365]),I.sph(.1,.05,.06,"#b98a4a",[-.25,1.8,.4]),I.sph(.035,.035,.03,"#ee4a83",[-.2,1.86,.42]),I.box(.8,.34,.8,"#f2a81d",[-.25,1.5,0]),I.box(.79,.32,.79,"#f1eee8",[-.25,1.18,0]);for(let[ot,nt,Jt]of[[-.25,2.52,.4],[-4.2,.55,.2],[2.35,2.3,.4]])I.box(.3,.17,.1,"#1d1c1f",[ot,nt,Jt]),I.box(.24,.03,.08,"#ffdf9f",[ot,nt+.1,Jt],[0,0,0],2.6),I.box(.24,.03,.08,"#ffdf9f",[ot,nt-.1,Jt],[0,0,0],2.6);I.box(2.7,.82,.14,"#e6d9ae",[-4.2,1.12,.2]);for(let[ot,nt]of[[-5.15,1.32],[-3.15,1.38]])I.sph(.12,.07,.01,"#c9a86a",[ot,nt,.272]);let zt=(ot,nt,Jt,ht,lt,xt,et)=>{let se=e();Q(se,Jt,ht,lt,xt,et?"#d9682f":"#a08a6c",et?-1:0,et?"#c2552a":"#8a7558");let _t=se.fin();_t.translate(ot,0,nt),I.L(_t);for(let[_,D,X,H]of[[ot,nt+ht/2,Jt,0],[ot-Jt/2,nt,ht,Oe/2],[ot+Jt/2,nt,ht,Oe/2]])for(let W=0;W<X*5;W++){let Ct=(W+.5)/(X*5)-.5,Zt=.6+.16*n(W,ot+H);I.add(new Yn(.1,.2,Zt,4),["#a8977d","#8f7f68","#bdac90","#9c8a70"][W%4],[_+Math.cos(H)*Ct*X,lt-Zt/2+.16,D-Math.sin(H)*Ct*X],[Oe,H,.12*(n(W,3)-.5)],[1,1,.5])}};I.box(7,2.7,.25,"#a4553c",[-5,1.35,-8.6],[0,0,0],-2),I.box(9,3,.25,"#f4f0e9",[4.5,1.5,-10]),I.box(2.6,2.3,.1,"#ffcf85",[4,1.25,-9.85],[0,0,0],1.1);for(let ot of[-8.4,-5,-1.7])I.box(.28,2.7,.28,"#e9e4dc",[ot,1.35,-4.6]);for(let ot of[.4,8.6])I.box(.28,2.8,.28,"#e9e4dc",[ot,1.4,-6]);I.box(4.6,1,.8,"#9a9894",[-5,.5,-6]);for(let ot of[-6.3,-4.6])I.sph(.36,.42,.36,"#c89a5a",[ot,2.05,-6],[0,0,0],.9);zt(-5,-6.6,8.4,5,2.75,1.9,1),zt(4.6,-8,9.4,5,2.95,1.9,0),I.box(12,5.6,.3,"#efece6",[5,2.8,-13]),I.cap([-1.4,0,-2.6],[-1.2,3,-2.8],.07,"#6d5641");for(let ot=0;ot<210;ot++){let nt=n(ot)*6.28,Jt=n(ot,1),ht=.35+.75*Math.sin(Oe*Math.min(1,Jt+.15));I.add(new Ei(.15),ot%4?["#d61f8c","#ee3fa6","#c2157a"][ot%3]:"#4b9247",[-1.2+ht*Math.cos(nt),1.7+2.2*Jt,-2.6+ht*.8*Math.sin(nt)],[ot,ot*2,0])}for(let ot=0;ot<46;ot++){let nt=-7.8+n(ot)*6.6,Jt=1.15+.95*n(ot,1);I.add(new ui(1,6,4),["#4f9c3c","#6fb545","#3b8238","#86c24f"][ot%4],[nt,Jt,-.75-.7*n(ot,2)],[.5*(n(ot,3)-.3),n(ot,4)*6,.9*(n(ot,5)-.5)],[.3,.4,.03])}{let ot=document.createElement("canvas");ot.width=512,ot.height=160;let nt=new zn(ot);nt.colorSpace=Ze,nt.anisotropy=8;let Jt=()=>{let et=ot.getContext("2d");et.clearRect(0,0,512,160),et.strokeStyle=et.fillStyle="#5f3418",et.lineWidth=6,et.lineJoin="round",et.stroke(new Path2D("M24 92L52 66L80 92M34 86V112H46V98H58V112H70V86")),et.font='italic 600 68px "Cormorant Garamond",Georgia,serif',et.textBaseline="middle",et.fillText("Rumah Jambu",92,84),nt.needsUpdate=!0};Jt(),document.fonts&&document.fonts.load('600 40px "Cormorant Garamond"').then(Jt).catch(()=>0),Qt.add(new Re(new Ke(2.5,.78).applyMatrix4(k.clone().multiply(new ve().setPosition(-4.2,1.1,.28))),t(new Qe({map:nt,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-4}),{key:"logoS"})));let ht=document.createElement("canvas");ht.width=ht.height=64;let lt=ht.getContext("2d");lt.fillStyle="#f7f2ee",lt.font="600 46px Georgia,serif",lt.textAlign="center",lt.textBaseline="middle",lt.fillText("23",32,34);let xt=new zn(ht);xt.colorSpace=Ze,Qt.add(new Re(new Ke(.5,.5).applyMatrix4(k.clone().multiply(new ve().setPosition(3.3,1.9,.16))),t(new Qe({map:xt,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4}),{key:"logoS"})))}I.box(20,.05,8.2,"#a09b94",[0,.035,4.4],[0,0,0],-2),wt(rt,I,k);for(let[ot,nt,Jt,ht]of[[9.5,-4,"palm",.8],[-9.5,-11,"arbre",.9],[10,-15,"palm",1.1],[-3,-16,"palm",1.1]]){let lt=ho(ot,0,nt).applyMatrix4(k);at.push({n:Jt,x:lt.x,y:-lt.z,h:0,r:ot,s:ht})}}if(c==="suma"){let B=Math.atan2(-G[0],G[1]),k=yt(A[0],A[1],B),I=e(),rt=it-1,$="#f7f3ec";I.box(5.2,3.1,.5,$,[-6.4,1.55,-.3]),I.box(5.3,.3,.8,"#cfc9c0",[-6.4,3.1,-.3],[.06,0,0],-3),I.box(9.2,3.7,.55,$,[.8,1.85,-.25]),I.box(9.3,.12,.65,"#ece5da",[.8,3.72,-.25]),I.box(5,3.2,.5,$,[7.9,1.6,-.4]);for(let ht of[-1,1]){I.box(.95,3,.06,"#cdbfa9",[-1+ht*1.55,1.6,.04]);for(let lt=0;lt<9;lt++)for(let xt=0;xt<3;xt++)I.box(.26,.26,.04,"#8b7a63",[-1+ht*1.55+(xt-1)*.31,.3+lt*.325,.06],[0,0,Oe/4]),I.box(.13,.13,.05,"#f3ece0",[-1+ht*1.55+(xt-1)*.31,.3+lt*.325,.07],[0,0,Oe/4])}let ct=(ht,lt,xt,et,se)=>{let _t=new qs;_t.moveTo(-ht,0),_t.lineTo(ht,0),_t.lineTo(ht,lt-ht),_t.absarc(0,lt-ht,ht,0,Oe,!1),_t.lineTo(-ht,0),I.add(new Xr(_t,{depth:se,bevelEnabled:!1,curveSegments:18}),et,[-1,.12,xt])};ct(.92,2.75,.02,"#7a431f",.08),ct(.82,2.64,.09,"#b06a35",.06),I.box(.03,2.6,.02,"#6d3b1b",[-1,1.4,.16]);for(let ht of[-1,1]){for(let[lt,xt]of[[.6,.7],[1.45,.7],[2.15,.4]])I.box(.56,xt,.03,"#985625",[-1+ht*.4,lt+.05,.16]),I.box(.44,xt-.12,.03,"#bd7740",[-1+ht*.4,lt+.05,.175]);I.sph(.03,.03,.03,"#2b2320",[-1+ht*.08,1.25,.2])}I.box(.09,.4,.09,"#2b2a2c",[-2.75,2,.12]),I.box(.07,.32,.03,"#ffe2a8",[-2.75,2,.18],[0,0,0],2.6),I.add(new Gi(1.35,.035,8,40,Oe*1.12),"#ffe0a0",[3.3,1.75,.06],[0,0,-.18],1,2.8),I.box(3,.12,1,"#efe8dc",[-1,.06,.5]);for(let[ht,lt]of[[-8.8,-3.7],[1.2,5.2],[5.6,10]]){I.box(lt-ht,.28,.7,$,[(ht+lt)/2,.14,.45]);for(let xt=ht+.15,et=0;xt<lt;xt+=.17,et++){let se=.5+.55*n(et,ht);for(let _t=0;_t<3;_t++)I.add(new kn(.07,se,4),["#4b9247","#6fae3f","#2f7a33","#86b84a"][(et+_t)%4],[xt,.28+se/2,.45+.2*(n(et,_t)-.5)],[.35*(n(_t,et)-.4),0,.7*(n(et,_t+9)-.5)],[1,1,.4]);et%5===0&&I.sph(.06,.1,.06,"#f08a24",[xt,.75,.6])}}I.cyl(.34,.24,.7,"#ebe3d6",[.95,.35,.75],[0,0,0],0,14),I.cap([.95,.6,.75],[1.05,1.7,.55],.035,"#6d5641");for(let ht=0;ht<90;ht++){let lt=n(ht)*6.28,xt=n(ht,1),et=.5*Math.sqrt(1-Math.pow(xt*2-1,2))+.1;I.add(new Ei(.09),["#e2397d","#f3639c","#ff86b4","#4b9247"][ht%4],[1.05+et*Math.cos(lt),1.3+1.3*xt,.55+et*.7*Math.sin(lt)],[ht,ht*2,0])}I.box(12,3.4,5,$,[-5,1.7,-17]),I.box(12.6,.5,5.8,"#f3ece0",[-5,3.5,-17]);for(let ht=0;ht<4;ht++)I.cyl(.16,.16,3.4,"#b57a48",[3+ht*2.6,1.7,-11.5],[0,0,0],0,8);{let ht=e();Q(ht,10,8,3.2,3.1,"#6b5236",0,"#5a442c");let lt=ht.fin();lt.translate(7,0,-15),I.L(lt)}I.box(26,.05,8.4,"#a9a29a",[0,.035,4.5],[0,0,0],-2),I.box(26,.1,.35,"#d8d2c8",[0,.06,8.6]),wt(rt,I,k);let Dt=document.createElement("canvas");Dt.width=512,Dt.height=192;let zt=Dt.getContext("2d");zt.strokeStyle="#2b2a2c",zt.lineWidth=15,zt.lineCap="butt",zt.lineJoin="round";let ot=ht=>zt.stroke(new Path2D(ht));ot("M118 58Q104 44 84 44Q56 44 56 68Q56 90 86 96Q120 102 120 126Q120 150 88 150Q64 150 50 134"),ot("M160 40V112Q160 150 196 150Q232 150 232 112V40"),ot("M272 154V80Q272 42 300 42Q328 42 328 80V154M328 80Q328 42 356 42Q384 42 384 80V154"),ot("M412 154L450 42L488 154M426 118H474");let nt=new zn(Dt);nt.colorSpace=Ze,nt.anisotropy=8;let Jt=new Re(new Ke(1.9,.71).applyMatrix4(k.clone().multiply(new ve().setPosition(3.3,1.95,.06))),t(new Qe({map:nt,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4}),{key:"logoS"}));Qt.add(Jt);for(let[ht,lt,xt,et]of[[-7,-4,"palm",1],[8,-5,"palm",.9],[1.6,-5.5,"palm",1.1],[-3,-10,"arbre",1.1],[10.5,-9,"arbre",1.2],[-11,-8,"arbre",1]]){let se=ho(ht,0,lt).applyMatrix4(k);at.push({n:xt,x:se.x,y:-se.z,h:0,r:ht,s:et})}}let ge=(B,k,I,rt,$,ct=0,Dt=1)=>{let zt=[],ot=[],nt=[];for(let ht=0;ht<B.length;ht++)for(let lt=0;lt<=Dt;lt++){let xt=I+(rt-I)*lt/Dt;if(zt.push(B[ht][0]+Math.cos(k[ht])*xt,$,-(B[ht][1]-Math.sin(k[ht])*xt)),ot.push(xt,0,-(ht+ct)),ht&&lt){let et=ht*(Dt+1)+lt,se=et-Dt-1;nt.push(se-1,se,et-1,se,et,et-1)}}let Jt=new Ne;return Jt.setAttribute("position",new fe(zt,3)),Jt.setAttribute("aw",new fe(ot,3)),Jt.setIndex(nt),Jt.setAttribute("normal",new fe(zt.map((ht,lt)=>lt%3===1?1:0),3)),Jt},$t=(B,k,I,rt)=>{let $=new Re(B,t(new Qe({roughness:k.r||.95,polygonOffset:!0,polygonOffsetFactor:-I,polygonOffsetUnits:-I*8}),{key:rt,vdecl:`attribute vec3 aw;varying vec3 vW,vM;
`,fdecl:r+o+`uniform vec2 uPhare;uniform float uVert;uniform sampler2D uRiz;float eau=0.;varying vec3 vW,vM;
`,begin:"vW=aw;vM=position;",color:k.c,sortie:k.s||""}));return $.receiveShadow=!0,$.renderOrder=I-8,Qt.add($),$},It=160,xe=250,Ve=new Uint8Array(It*xe*4),Cn=(B,k)=>{let I=Math.round((B+260)/5),rt=Math.round((k+220)/5);return v&&I>=0&&rt>=0&&I<It&&rt<xe&&Ve[(rt*It+I)*4]>0};if(v){let B=new Map;for(let k of Ft)for(let I=-4;I<=4;I++)for(let rt=-4;rt<=4;rt++){let $=Math.round((k.x+260)/5)+I,ct=Math.round((k.y+220)/5)+rt;Math.hypot(I*5,rt*5)<6+Math.max(k.w,k.d)/2&&B.set(ct*It+$,1)}for(let k=0;k<=V.n;k+=3)for(let I=-2;I<=2;I++)for(let rt=-2;rt<=2;rt++)B.set((Math.round((V.p[k][1]+220)/5)+rt)*It+Math.round((V.p[k][0]+260)/5)+I,1);for(let k=0;k<It*xe;k++){let I=k%It*5-260,rt=Math.floor(k/It)*5-220;Ve[k*4]=B.has(k)||Math.hypot(I-A[0]-G[0]*10,rt-A[1]-G[1]*10)<24?0:255}}i.uRiz??={value:null};let $i=new os(Ve,It,xe);$i.magFilter=$i.minFilter=ln,$i.needsUpdate=!0,St=$i;{let B=new Ke(2600,2600,1,1).rotateX(-Oe/2).translate(R[0],-.02,R[1]);B.setAttribute("aw",B.attributes.position.clone()),$t(B,{c:`float a=ns(vM.xz*.09),b=ns(vM.xz*.7),e=ns(vM.xz*4.);vec3 co=mix(vec3(.12,.17,.045),vec3(.25,.22,.085),smoothstep(.3,.7,a*.6+b*.4));co=mix(co,vec3(.3,.22,.13),smoothstep(.6,.8,ns(vM.xz*.23+9.)*.7+b*.3));if(uVert>.5)co=mix(vec3(.075,.17,.035),vec3(.15,.22,.07),b);co*=.75+.4*e;
    vec2 ru=(vec2(vM.x,-vM.z)+vec2(262.5,222.5))/vec2(800.,1250.);float rz=uVert*(ru.x>0.&&ru.y>0.&&ru.x<1.&&ru.y<1.?texture2D(uRiz,ru).r:step(.95,uVert));rz=smoothstep(.4,.6,rz+.25*(b-.5));vec2 q=vec2(vM.x*.94+vM.z*.34,vM.z*.94-vM.x*.34)+3.*vec2(sin(vM.z*.05),sin(vM.x*.06));vec2 ce=floor(q/vec2(26.,11.));q=fract(q/vec2(26.,11.));vec2 bd=min(q,1.-q)*vec2(26.,11.);float ty=h2(ce+3.),fl=clamp(1.-fwidth(vM.z)*1.2,0.,1.);vec3 ri=mix(vec3(.15,.46,.04),vec3(.38,.6,.07),ty)*(.8+.35*mix(.5,e,fl));ri*=.9+.2*mix(.5,step(.5,fract(q.y*22.)),clamp(1.-fwidth(q.y*22.)*1.5,0.,1.));eau=step(.8,ty)*rz*smoothstep(.5,.8,min(bd.x,bd.y));ri=mix(vec3(.17,.2,.06),ri,smoothstep(.35,.6,min(bd.x,bd.y)));co=mix(co,ri,rz);diffuseColor.rgb=co;`,s:"if(eau>0.){vec3 vd=normalize(vViewPosition);outgoingLight=mix(outgoingLight,refl(.25+.5*vd.y)*.8+uSunC*pow(max(0.,dot(reflect(-vd,normalize(normal)),normalize((viewMatrix*vec4(uSun,0.)).xyz))),40.)*.7,eau*.6);}"},0,"terre")}$t(ge(V.p,V.th,-5.6,5.6,0,-At,6),{c:"float a=abs(vW.x),e=ns(vM.xz*3.1),b=ns(vM.xz*.6);float fi=clamp(1.-fwidth(vM.z)*1.5,0.,1.);if(a>3.6+1.7*mix(.5,b,fi)+.4*mix(.5,e,fi))discard;vec3 co=mix(vec3(.36,.285,.195),vec3(.24,.19,.12),b);if(uVert>.5)co=mix(co,vec3(.12,.2,.05),smoothstep(3.1,4.4,a+1.4*(b-.5)));diffuseColor.rgb=co*(.72+.45*e);"},1,"bas");{let B=P.map(k=>{let I=K(k,5);return ge(I.p,I.th,-2.1,2.1,.004)});$t(gs(B),{c:"float a=abs(vW.x),e=ns(vM.xz*2.3),f=ns(vM.xz*18.);float fi=clamp(1.-fwidth(vM.z)*2.,0.,1.);e=mix(.5,e,fi);f=mix(.5,f,fi);if(a>1.95-.35*e)discard;vec3 co=vec3(.2,.185,.19)*(.8+.4*e)*(.86+.28*f);diffuseColor.rgb=mix(co,vec3(.45,.37,.28),smoothstep(1.3,1.8,a+.4*e));"},2,"chemins")}$t(ge(V.p,V.th,-l,l,.012,-At,6),{r:.7,c:`float dz=-vW.z,fw=fwidth(vW.x)*1.2+.004,fz=fwidth(dz)+.02;float n1=ns(vW.xz*vec2(1.1,.5)),n2=ns(vW.xz*22.);vec3 co=vec3(.135,.125,.14)*(.78+.5*n1)*(.86+.28*n2);co=mix(co,vec3(.075,.068,.082),smoothstep(.62,.64,ns(vec2(vW.x*.9+4.,dz*.12)))*.6);co*=1.-.18*smoothstep(.35,0.,abs(abs(vW.x)-1.5));
    #define BA(x0,w) (1.-smoothstep(w-fw,w+fw,abs(vW.x-(x0))))
    float us=.45+.55*smoothstep(.25,.55,ns(vW.xz*7.));float ti=smoothstep(.5-fz*.2,.5+fz*.2,abs(fract(dz/7.)-.5)*2.);co=mix(co,vec3(.8,.77,.72),max(BA(-2.22,.045),BA(2.22,.045))*us*.7);co=mix(co,vec3(.82,.79,.74),BA(-.75,.04)*ti*us*.7);co=mix(co,vec3(.9,.6,.16),BA(.75,.05)*ti*us*.85);
    co=mix(co,vec3(.5,.41,.3),smoothstep(.2,-.02,2.45-abs(vW.x)+.3*(n1-.6)));diffuseColor.rgb=co;`,s:"float ph=smoothstep(2.3,0.,abs(vW.x-uPhare.x)/(.35+.1*max(0.,-(vW.z-uPhare.y))))*smoothstep(0.,-3.,vW.z-uPhare.y)*smoothstep(-26.,-5.,vW.z-uPhare.y);outgoingLight+=diffuseColor.rgb*vec3(1.,.8,.5)*ph*(uNuit*4.6+uPluie*2.2);float fq=smoothstep(.45,.62,ns(vW.xz*vec2(.9,.4)+5.))*uPluie;outgoingLight=mix(outgoingLight,refl(.35+.3*n1)*.55,fq*.75);vec3 vd=normalize(vViewPosition);outgoingLight+=uSunC*pow(max(0.,dot(reflect(-vd,normalize(normal)),normalize((viewMatrix*vec4(uSun,0.)).xyz))),14.)*(.12+.2*n2);"},3,"bitume");let hr=new rn({side:on,uniforms:i,vertexShader:s+`attribute vec4 ia;varying float vy,vz,vr;void main(){float c=cos(ia.w*40.),s=sin(ia.w*40.),k=.35+.6*fract(ia.w*7.);vec3 p=vec3(position.x*c-position.z*s,position.y,position.x*s+position.z*c)*vec3(1.5,1.,1.5)*k;p.x+=position.y*position.y*.12*sin(uT*1.9+ia.x*.35+ia.z*.2)*k;vy=position.y;vr=fract(ia.w*3.7);vec4 mvPosition=modelViewMatrix*vec4(ia.xyz+p,1.);vz=-mvPosition.z;${a}gl_Position=projectionMatrix*mvPosition;}`,fragmentShader:s+`uniform float uVert;varying float vy,vz,vr;void main(){vec3 c=mix(mix(vec3(.16,.2,.05),vec3(.07,.2,.03),uVert),mix(mix(vec3(.42,.46,.14),vec3(.72,.62,.3),vr),mix(vec3(.25,.55,.1),vec3(.62,.8,.25),vr),uVert),smoothstep(0.,.9,vy));c=c*(uTop*.55+uHor*.45)*1.15+c*uSunC*(.25+.7*vy*vy);c=mix(c,uHor,smoothstep(uFog.x,uFog.y,vz));gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),ql=(()=>{let B=[];for(let k=0;k<5;k++){let I=k*1.26,rt=Math.cos(I),$=Math.sin(I),ct=.03,Dt=(zt,ot)=>[rt*(.05+.34*zt*zt)-$*ct*ot*(1-zt*.9),(.7+.1*k)*zt,$*(.05+.34*zt*zt)+rt*ct*ot*(1-zt*.9)];for(let[zt,ot]of[[0,.5],[.5,1]])B.push(...Dt(zt,-1),...Dt(zt,1),...Dt(ot,-1)),ot<1&&B.push(...Dt(zt,1),...Dt(ot,1),...Dt(ot,-1))}return new fe(B,3)})();for(let B=0;B<it;B++){let k=new In;if(le[B].m.length){let $=le[B].m.map(Dt=>{Dt=Dt.index?Dt.toNonIndexed():Dt;for(let zt of Object.keys(Dt.attributes))["position","normal","color","lum"].includes(zt)||Dt.deleteAttribute(zt);return Dt}),ct=new Re(gs($),ft);ct.castShadow=ct.receiveShadow=!0,k.add(ct)}le[B].e.length&&k.add(new Re(gs(le[B].e),Y));let I=[];for(let $=0;$<(v?2600:1500);$++){let ct=E(Math.floor(B*90+n($,B)*90),0,V.n),Dt=n($,B+3)<.5?-1:1,zt=Dt*(3.1+Math.pow(n($,B+7),v?1.3:1.8)*(v?34:16)),[ot,nt]=Et(ct,zt);ct>oe+6||!jt(ot,nt,.15)||Wt(ot,nt)<2.1||kt(ot,nt).d<2.9||v&&Math.abs(zt)>8&&!Cn(ot,nt)||I.push(ot,0,-nt,n($,B+11))}if(I.length){let $=new cs;$.setAttribute("position",ql),$.setAttribute("ia",new hi(new Float32Array(I),4)),$.instanceCount=I.length/4;let ct=new Re($,hr);ct.frustumCulled=!1,k.add(ct),Te.push(ct)}let rt=V.p[E(B*90+45,0,V.n)];k.userData={x:rt[0],y:rt[1]},le[B].g=k,Qt.add(k)}},vt={t:0,x:0,y:0,px:0,d:0},pe=(Tt,kt,P)=>{i.uVert.value=v?1:T?.8:0,St&&(i.uRiz.value=St);let Wt=Nt(ut,Tt),Ft=Ut(Tt);Object.assign(vt,{t:Ft,x:Wt.x+Math.cos(Wt.t)*kt,y:Wt.y-Math.sin(Wt.t)*kt,px:kt,d:-Tt,dt:Ft-Wt.t}),Qt.rotation.y=Ft;let jt=Math.cos(Ft),ft=Math.sin(Ft),re=vt.x,Vt=-vt.y;Qt.position.set(kt-(re*jt+Vt*ft),P||0,-Tt-(-re*ft+Vt*jt));for(let te of le)te.g.visible=Math.hypot(te.g.userData.x-Wt.x,te.g.userData.y-Wt.y)<215;return vt},ee=(Tt,kt)=>{let P=Math.cos(vt.t),Wt=Math.sin(vt.t),Ft=Tt-vt.x,jt=-(kt-vt.y);return[vt.px+Ft*P+jt*Wt,vt.d-Ft*Wt+jt*P]};return{G:Qt,len:Z,vmax:ie,virage:De,place:pe,versCadre:ee,surRoute:(Tt,kt)=>{let P=Nt(ut,kt),[Wt,Ft]=ee(P.x+Math.cos(P.t)*Tt,P.y-Math.sin(P.t)*Tt);return[Wt,Ft,vt.t-P.t]},deco:at,cadre:vt,herbes:Te,chem:ut,vis:V,batir:Xt,nom:c}}var de=(i,t,e)=>new U(i,t,e),vn=i=>new _e(i),Be=Math.PI,Ah=1.5,qf=2.45,or=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Bl=(i,t,e)=>(e=or((e-i)/(t-i)),e*e*(3-2*e)),zl=(i,t,e)=>vn(i).lerp(vn(t),e),He=(i,t=0)=>{let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)},kl=[[0,"#1f86cf","#ffdca0","#ffedc4",3.3,"#8a9a6a"],[.4,"#3f78c2","#ffbc74","#ffd79a",3.1,"#8a8060"],[.7,"#54489a","#ff9a62","#ffa66b",2.6,"#6b5a72"],[.9,"#2e2a72","#f07a62","#ff9166",1.5,"#473f72"],[1,"#141338","#7a4076","#b9688c",.7,"#2c2a58"]],Rx=i=>{let t=0;for(;t<kl.length-2&&i>kl[t+1][0];)t++;let e=kl[t],n=kl[t+1],s=or((i-e[0])/(n[0]-e[0]));return{top:zl(e[1],n[1],s),hor:zl(e[2],n[2],s),sun:zl(e[3],n[3],s),f:e[4]+(n[4]-e[4])*s,gr:zl(e[5],n[5],s)}},$f=[{ter:1,fal:0,sol:["#5c9a35","#7dbb45"],herbe:["#4f9a2c","#b9dc58"],h:.85,deco:["palm","hut","palm","flag","shrine","palm","penjor"]},{ter:0,fal:1,sol:["#a9964a","#c9b661"],herbe:["#a08a3a","#e8d684"],h:.5,deco:["palm","bush","shrine","palm","bush","penjor","flag"]},{ter:0,fal:1,sol:["#3f7d3c","#5d9d47"],herbe:["#37802f","#93c956"],h:.62,deco:["palm","bush","arbre","shrine","penjor","arbre","palm","bush"]}],Pe={uT:{value:0},uDist:{value:0},uBend:{value:new bt(0,6e-4)},uB:{value:new bt(1,0)},uSun:{value:de(0,.3,-1)},uSunC:{value:vn("#fff")},uTop:{value:vn("#58a")},uHor:{value:vn("#fda")},uFog:{value:new bt(45,185)},uNuit:{value:0},uPluie:{value:0},uA:{value:vn("#5c9a35")},uB2:{value:vn("#7dbb45")},uH1:{value:vn("#fff")},uH2:{value:vn("#fff")},uHh:{value:1},uFlash:{value:0},uFin:{value:900},uCap:{value:0},uVr:{value:0},uPhare:{value:new bt},uVert:{value:0},uRiz:{value:null}},Kn=`uniform float uT,uDist,uNuit,uPluie,uHh,uFlash,uFin,uCap,uVr;uniform vec2 uBend,uB,uFog;uniform vec3 uSun,uSunC,uTop,uHor,uA,uB2,uH1,uH2;
`,go="{float q=max(0.,-mvPosition.z-7.);mvPosition.xy+=vec2(uBend.x,-uBend.y)*q*q;}",Gl=`
float ea(vec2 p){return max(0.,abs(p.x)-3.4);}
float kt(vec2 p){return max(0.,(ea(p)+1.3*sin(p.y*.045+sign(p.x))+.7*sin(p.y*.11))/5.);}
float HH(vec2 p){float s=sign(p.x),a=ea(p);
 if(uB.x>.5){float k=kt(p);return -.05+(floor(k)+smoothstep(.8,.96,fract(k)))*1.05*smoothstep(0.,2.,a)-.42*smoothstep(0.,.7,a);}
 float h=smoothstep(0.,15.,a)*(2.1+1.5*sin(p.y*.05+s*2.)+.8*sin(p.y*.023+a*.2))-.05;
 if(uB.y>.5&&s>0.){float e=1.9+.7*sin(p.y*.06);h=mix(-.05+.12*smoothstep(0.,e,a),-9.,smoothstep(e,e+2.4,a));}
 return h;}`;var Yi=$f[0];function Ii(i,t={}){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Pe),e.vertexShader=Kn+(t.vdecl||"")+e.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.normal||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.begin||"")).replace("#include <project_vertex>",`#include <project_vertex>
`+go+"gl_Position=projectionMatrix*mvPosition;"),e.fragmentShader=Kn+(t.fdecl||"")+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(t.color||"")).replace("#include <opaque_fragment>",(t.sortie||"")+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t.key||"pli",i}var Px="{float pv=instanceMatrix[3][0]*1.7+instanceMatrix[3][2]*.3;float hv=max(0.,position.y-VH)*VK;transformed.x+=hv*hv*(sin(uT*1.6+pv)+.5*sin(uT*3.7+pv*2.+position.z));transformed.z+=hv*hv*.6*sin(uT*2.1+pv+position.x);}";function je(){let i=[],t={add(e,n,s=[0,0,0],r=[0,0,0],o=[1,1,1],a=0){e=e.index?e.toNonIndexed():e;for(let f of Object.keys(e.attributes))f!=="position"&&f!=="normal"&&e.deleteAttribute(f);typeof o=="number"&&(o=[o,o,o]),e.applyMatrix4(new ve().compose(de(...s),new wn().setFromEuler(new Bn(...r)),de(...o)));let l=e.attributes.position.count,c=new Float32Array(l*3),h=new Float32Array(l),u=vn(n);for(let f=0;f<l;f++)c.set([u.r,u.g,u.b],f*3),h[f]=a;return e.setAttribute("color",new Je(c,3)),e.setAttribute("lum",new Je(h,1)),i.push(e),t},box:(e,n,s,r,o,a,l)=>t.add(new gn(e,n,s),r,o,a,1,l),sph:(e,n,s,r,o,a,l)=>t.add(new ui(1,Math.max(e,n,s)<.06?7:Math.max(e,n,s)<.12?10:16,Math.max(e,n,s)<.06?5:Math.max(e,n,s)<.12?7:11),r,o,a,[e,n,s],l),cyl:(e,n,s,r,o,a,l,c=12)=>t.add(new Yn(e,n,s,c),r,o,a,1,l),cone:(e,n,s,r,o,a=14)=>t.add(new kn(e,n,a),s,r,o),tor:(e,n,s,r,o,a=Be*2)=>t.add(new Gi(e,n,8,22,a),s,r,o),cap(e,n,s,r,o=[1,1,1]){let a=de(...e),l=de(...n),c=l.clone().sub(a),h=new Ai(s,c.length(),s<.03?1:3,s<.03?5:s<.07?8:12);return h.scale(...o),h.applyQuaternion(new wn().setFromUnitVectors(de(0,1,0),c.normalize())),t.add(h,r,a.add(l).multiplyScalar(.5).toArray())},L:e=>(i.push(e),t),vide:()=>!i.length,fin:()=>gs(i)};return t}var Yf={vdecl:`attribute float lum;varying float vLum;
`,fdecl:`varying float vLum;
`},_n=(i=.75,t=0,e,n)=>Ii(new Qe({vertexColors:!0,roughness:i,metalness:t,side:e?on:di}),{key:"std"+(n||"")+i,vdecl:Yf.vdecl,fdecl:Yf.fdecl,begin:"vLum=lum;"+(e?Px.replace("VH",e[0]).replace("VK",e[1]):""),sortie:"outgoingLight+=diffuseColor.rgb*vLum*(.35+2.4*uNuit);"+(e?"outgoingLight+=diffuseColor.rgb*uSunC*.16*max(0.,dot(normalize(vViewPosition),vec3(0.,0.,1.)));":"")}),Ee={};function Ix(){let i=je();{let t=new Bi([de(0,-.3,0),de(.12,2.4,0),de(.5,5,.1),de(1.1,7.3,.1)]);i.add(new fi(t,6,.16,5),"#8a6d4e");for(let e=0;e<11;e++){let n=[],r=2.9+e%3*.35,o=e>7?1.35:.75-e%2*.35,a=e*2.399,l=h=>[h*r*(1-.14*h),o*h*1.9-2.5*h*h,0];for(let h=0;h<5;h++){let u=h/5,f=(h+1)/5,d=.06+.5*Math.sin(Be*Math.min(1,u*.92+.12)),p=l(u),M=l(f),m=l(u+.75/5);for(let g of[1,-1])n.push(...p,...M,m[0]+.22,m[1]-.3*d-.06,g*d)}let c=new Ne;c.setAttribute("position",new fe(n,3)),c.computeVertexNormals(),i.add(c,["#3f8f35","#58a83e","#2f7a33","#79bb48"][e%4],[1.1,7.3,.1],[0,a,0])}}Ee.palm2=[i.fin(),Ee.palm[1]],i=je(),i.cap([0,0,0],[.2,2.8,0],.26,"#6d5641");for(let t=0;t<9;t++)i.add(new ki(1.02,1),["#2f7436","#3f8b3c","#4f9c44","#2a6733"][t%4],[2*Math.cos(t*2.4)*(.3+.07*t),4+.95*He(t)+(t<4?.9:0),1.5*Math.sin(t*2.4)],[0,t,0],1+.5*He(t,3));Ee.arbre2=[i.fin(),Ee.arbre[1]],i=je();for(let t=0;t<9;t++)i.add(new ki(1,1),t%3?["#3b7d3f","#2f6a36"][t%2]:"#d8437f",[.95*Math.cos(t*2.4),.45+.5*He(t),.55*Math.sin(t*2.4)],[t,t,0],.5+.25*He(t,2));Ee.bush2=[i.fin(),Ee.bush[1]]}function Lx(){let i;i=je();{let s=new Bi([de(0,-.3,0),de(.12,2.4,0),de(.5,5,.1),de(1.1,7.3,.1)]);i.add(new fi(s,14,.16,8),"#9a7a58");for(let r=1;r<15;r++){let o=s.getPoint(r/15);i.cyl(.178-.003*r,.16,.07,"#7d6143",o.toArray(),[0,0,0],0,8)}for(let r=0;r<13;r++){let o=[],l=2.9+r%3*.35,c=r>8?1.35:.75-r%2*.35,h=r*2.399,u=d=>[d*l*(1-.14*d),c*d*1.9-2.5*d*d,0];for(let d=0;d<13;d++){let p=d/13,M=(d+1)/13,m=.06+.52*Math.sin(Be*Math.min(1,p*.92+.1)),g=u(p),v=u(M),T=u(p+.75/13);for(let S of[1,-1])o.push(...g,...v,T[0]+.22,T[1]-.3*m-.06,S*m)}let f=new Ne;f.setAttribute("position",new fe(o,3)),f.computeVertexNormals(),i.add(f,["#3f8f35","#58a83e","#2f7a33","#79bb48"][r%4],[1.1,7.3,.1],[0,h,0])}for(let r=0;r<5;r++)i.sph(.17,.19,.17,r%2?"#8a5a30":"#a9793c",[1.1+.24*Math.cos(r*1.3),7.08,.1+.24*Math.sin(r*1.3)])}Ee.palm=[i.fin(),_n(.7,0,["1.5",".075"],"palm")],i=je(),i.cap([0,0,0],[.2,2.6,0],.28,"#6d5641"),i.cap([.2,2.4,0],[1.1,3.8,.2],.15,"#6d5641"),i.cap([.1,2.2,0],[-1,3.7,0],.16,"#5d4937");for(let s=0;s<11;s++){let r=new ki(1,2),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=.86+.28*He(Math.round(o.getX(a)*50),Math.round(o.getY(a)*50)+s);o.setXYZ(a,o.getX(a)*l,o.getY(a)*l,o.getZ(a)*l)}i.add(r,["#2f7436","#3f8b3c","#4f9c44","#2a6733"][s%4],[2*Math.cos(s*2.4)*(.3+.07*s),4+.95*He(s)+(s<4?.9:0),1.5*Math.sin(s*2.4)],[0,s,0],1+.5*He(s,3))}Ee.arbre=[i.fin(),_n(.8,0,["2.",".05"],"arbre")],i=je();for(let s=0;s<9;s++)i.add(new ki(1,2),["#3b7d3f","#2f6a36","#4b9247"][s%3],[.95*Math.cos(s*2.4),.45+.5*He(s),.55*Math.sin(s*2.4)],[s,s,0],.5+.25*He(s,2));for(let s=0;s<170;s++){let r=s%9,o=.5+.25*He(r,2),a=He(s)*6.28,l=He(s,1)*1.15-.15,c=Math.sqrt(Math.max(0,1-l*l));i.add(new Ei(.075+.04*He(s,6)),["#e2397d","#f3639c","#ff86b4","#c92a78"][s%4],[.95*Math.cos(r*2.4)+o*c*Math.cos(a),.45+.5*He(r)+o*l,.55*Math.sin(r*2.4)+o*c*Math.sin(a)],[s,s*2,0])}Ee.bush=[i.fin(),_n(.75,0,[".2",".13"],"bush")],Ix();let t=(s,r,o,a,l,c=["#b8935c","#9c7947"])=>{for(let h=0;h<4;h++){let u=1-h*.2;s.add(new Yn(.34*u,.74*u,l*.34,4,1),c[h%2],[0,a+h*l*.235,0],[0,Be/4,0],[r*(1-.07*h),1,o*(1-.07*h)])}s.box(r*.3,.16,.2,"#7a5b34",[0,a+l*.86,0])};i=je(),i.box(3,.35,2.5,"#8d8389",[0,.17,0]),i.box(2.6,.14,2.1,"#a87c50",[0,.72,0]);for(let s of[-1.15,1.15])for(let r of[-.9,.9])i.cyl(.07,.08,2,"#6d4b31",[s,1.35,r]);t(i,2.7,2.3,2.45,1.75),i.box(.9,.12,.6,"#c2543f",[-.5,.85,0]),i.sph(.17,.22,.17,"#ffd58a",[.75,1.95,.6],[0,0,0],1.4),Ee.hut=[i.fin(),_n(.85)],i=je(),i.box(1,.35,1,"#8b8088",[0,.17,0]),i.box(.76,.32,.76,"#a2979f",[0,.5,0]),i.box(.52,.9,.52,"#8f858c",[0,1.1,0]);for(let s=0;s<5;s++)for(let r=0;r<5;r++)for(let o of[0,1,2])i.box(o?.012:.11,.1,o?.11:.012,(s+r)%2?"#1e1a22":"#f6f2ee",o?[o===1?.29:-.29,.84+r*.1,-.22+s*.11]:[-.22+s*.11,.84+r*.1,.29]);i.box(.92,.14,.92,"#a2979f",[0,1.62,0]),i.box(.5,.42,.5,"#c5a15a",[0,1.9,0]),t(i,.72,.72,2.18,.85,["#5c4634","#6e543e"]),i.cone(.07,.34,"#e0a83c",[0,2.98,0]);for(let s=0;s<5;s++)i.sph(.06,.05,.06,["#f3c33c","#e0567e","#fff"][s%3],[-.24+s*.12,1.73,.38]);i.cyl(.02,.02,2.7,"#7a5b34",[.7,1.35,.1]),i.cone(.62,.34,"#f0c54a",[.7,2.75,.1],[0,0,0],18),i.cyl(.62,.6,.14,"#fff4d0",[.7,2.55,.1],[0,0,0],.1,18),i.sph(.09,.13,.09,"#ffcf7a",[-.32,1.85,.4],[0,0,0],2.2),Ee.shrine=[i.fin(),_n(.85)],i=je();{let s=new Bi([de(0,0,0),de(.05,3,0),de(.25,5.6,0),de(1,7.3,0),de(1.95,7.2,0),de(2.2,6.3,0)]);i.add(new fi(s,24,.06,6),"#d6b255");for(let r=1;r<17;r++){let o=s.getPoint(r/18);for(let a of[1,-1])i.add(new kn(.12,.62,4),r%2?"#f1dc8c":"#fbf0c4",[o.x+a*.2,o.y-.2,.02],[0,0,a*.75],[1,1,.2])}i.add(new qr(.26),"#fbf0c4",[2.2,5.95,0],[0,0,0],[1,1.5,.4]),i.sph(.11,.11,.11,"#e0567e",[2.2,6,.1]);for(let r=0;r<4;r++)i.box(.045,1,.012,r%2?"#f1dc8c":"#fff6d8",[2.05+r*.1,5.2,0])}Ee.penjor=[i.fin(),_n(.7,0,["1.",".09"],"penjor")],i=je(),i.cyl(.035,.05,5.6,"#cdb37a",[0,2.8,0]);{let s=new Ke(1,1,8,22),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,l=r.getY(o)+.5;r.setXYZ(o,a*(.2+.95*Math.pow(1-l,.8)),1+l*4.55,0)}s.computeVertexNormals(),i.add(s,"#e6503f")}Ee.flag=[i.fin(),Ii(new Qe({vertexColors:!0,roughness:.8,side:on}),{key:"drap",vdecl:`varying vec3 vP;
`,fdecl:`varying vec3 vP;
`,begin:"vP=vec3(position.xy,mod(instanceMatrix[3][2],3.));if(position.x>.06){float q=position.x;transformed.z+=q*.42*sin(position.y*2.2-uT*5.+q*3.);transformed.x*=.86+.1*sin(uT*3.+position.y);}",color:"if(vP.x>.06){vec3 c=vP.z<1.?vec3(.85,.12,.1):vP.z<2.?vec3(.95,.62,.08):vec3(.08,.42,.4);float b=step(.86,fract(vP.y*1.1));diffuseColor.rgb=mix(c,vec3(1.,.93,.72),b);}",sortie:"outgoingLight+=diffuseColor.rgb*uSunC*.22;"})];let e=(s,r,o)=>{let a=je();a.sph(.27,.27,.56,s.moto,[0,.62,.38]),a.sph(.2,.19,.4,s.moto2,[0,.5,.42]),a.box(.44,.05,.62,"#322833",[0,.3,-.18]),a.add(new Ai(.17,.5,6,14),"#3a2a35",[0,.86,.3],[Be/2,0,0],[1.1,1,.5]),a.add(new Yn(.27,.22,.62,18,1,!1,Be*.5,Be),s.moto,[0,.62,-.42],[.18,0,0],[1,1,.55]),a.box(.03,.6,.03,"#e9dcc9",[0,.64,-.36],[.18,0,0]),a.tor(.2,.085,"#1f1a20",[0,.27,.62],[0,Be/2,0]),a.cyl(.12,.12,.1,"#b9b2b8",[0,.27,.62],[0,0,Be/2]),a.cyl(.05,.065,.5,"#cfc9cf",[.25,.3,.5],[Be/2-.1,0,0]),a.sph(.19,.08,.05,"#ff3a22",[0,.69,.91],[-.2,0,0],2.4);for(let l of[-1,1])a.sph(.045,.045,.04,"#ffb14a",[l*.25,.68,.83],[0,0,0],.8);a.box(.26,.13,.02,"#f7f2ee",[0,.47,.93],[-.12,0,0]),a.box(.17,.04,.01,"#5a4b56",[0,.47,.945],[-.12,0,0]),a.tor(.17,.018,"#d9d3d8",[0,.84,.82],[1.2,0,0],Be),a.sph(.2,.15,.18,s.short,[0,.98,.22]);for(let l of[-1,1])a.cap([l*.12,.97,.14],[l*.23,.88,-.24],.1,s.short),a.cap([l*.23,.86,-.26],[l*.2,.42,-.2],.066,s.peau),a.sph(.065,.05,.13,"#f1e7db",[l*.2,.36,-.26]);if(a.cap([0,1.1,.2],[0,1.4,.08],.175,s.haut,[1.18,1,.9]),a.cap([-.14,1.46,.07],[.14,1.46,.07],.09,s.haut),a.cyl(.06,.07,.14,s.peau,[0,1.58,.05]),a.sph(.178,.178,.19,s.casque,[0,1.76,.02]),a.tor(.178,.017,s.bande,[0,1.73,.02],[Be/2,0,0]),a.box(.035,.19,.012,s.bande,[0,1.81,.196],[-.35,0,0]),r){let l=new ui(1,20,24);a.add(l,"#fbf6ee",[-.44,1.02,.34],[-.32,.1,.06],[.045,1.02,.25]),a.add(new ui(1,12,20),"#e0703f",[-.449,1.02,.345],[-.32,.1,.06],[.046,1,.045]),a.add(new kn(.09,.2,4),"#3f8f9a",[-.5,.28,.66],[1.9,0,1.2],[1,1,.2])}else a.add(new gn(.42,.34,.36),"#3f8f9a",[0,1.02,.66]);if(o){n(a,s,[0,0,0]);for(let l of[-1,1])a.cap([l*.22,1.44,.06],[l*.38,1.2,-.12],.07,s.haut),a.cap([l*.38,1.2,-.12],[l*.31,1.09,-.42],.052,s.peau)}return a},n=(s,r,o)=>{let a=(l,c,h)=>[l-o[0],c-o[1],h-o[2]];s.cyl(.022,.022,.68,"#c9c3c9",a(0,1.07,-.44),[0,0,Be/2]),s.sph(.17,.12,.13,r.moto,a(0,1.05,-.5));for(let l of[-1,1])s.cyl(.034,.034,.13,"#241c22",a(l*.31,1.07,-.44),[0,0,Be/2]),s.cap(a(l*.24,1.08,-.46),a(l*.36,1.3,-.48),.01,"#c9c3c9"),s.sph(.082,.062,.025,"#e8e2e6",a(l*.37,1.34,-.48)),s.sph(.07,.052,.02,"#8fc3d8",a(l*.37,1.34,-.462),[0,0,0],.25);return s.sph(.085,.085,.05,"#fff2c8",a(0,1.03,-.62),[0,0,0],2.4),s.tor(.2,.085,"#1f1a20",a(0,.27,-.72),[0,Be/2,0]),s.sph(.1,.14,.27,r.moto,a(0,.44,-.72)),s};Ee.moi={moto:"#d2503c",moto2:"#f3e6d6",short:"#33689a",haut:"#fdf8f1",peau:"#c58a63",casque:"#d9a184",bande:"#4d2c46"},Ee.lui={moto:"#2f9aa3",moto2:"#e8e0d4",short:"#584a5e",haut:"#f2b23c",peau:"#a56c4d",casque:"#f7f2ee",bande:"#c2543f"},Ee.pilote=e,Ee.guidon=n,Ee.bike=[e(Ee.lui,!1,!0).fin().rotateY(Be).scale(1.12,1.12,1.12),_n(.42)],i=je();{let s="#c98a50",r="#f0d3a8",o="#231a22";i.cap([0,.5,-.34],[0,.52,.22],.19,s,[1,1,1]),i.sph(.15,.16,.3,r,[0,.43,-.02]);for(let a of[-1,1])for(let l of[-.42,.24])i.cap([a*.11,.45,l],[a*.12,.09,l+.03],.052,s),i.sph(.062,.045,.085,r,[a*.12,.045,l+.06]);i.cap([0,.58,.26],[0,.76,.4],.115,s),i.sph(.185,.175,.18,s,[0,.86,.44]),i.sph(.095,.08,.13,r,[0,.8,.59]),i.sph(.045,.035,.03,o,[0,.835,.715]);for(let a of[-1,1])i.sph(.034,.042,.02,o,[a*.078,.9,.603]),i.sph(.011,.013,.008,"#fff",[a*.07,.915,.62]),i.cone(.075,.2,"#8a5632",[a*.125,1.06,.4],[-.1,0,-a*.25],7);i.sph(.045,.012,.06,"#e8768a",[0,.73,.66],[.5,0,0]),i.tor(.128,.022,"#d2392f",[0,.69,.345],[Be/2-.7,0,0])}Ee.dog=[i.fin().scale(1.12,1.12,1.12),_n(.8)],i=je(),i.cap([0,0,0],[0,.3,-.16],.038,"#c98a50"),i.sph(.045,.07,.045,"#f0d3a8",[0,.33,-.175]),Ee.queue=[i.fin().scale(1.12,1.12,1.12),_n(.8)],i=je();{let s="#c4552f",r="#e8934a";i.sph(.2,.19,.27,s,[0,.37,0]),i.sph(.15,.14,.16,r,[0,.43,.15]),i.cap([0,.46,.17],[0,.66,.24],.075,r),i.sph(.1,.1,.1,r,[0,.73,.25]),i.cone(.035,.12,"#f3b63c",[0,.72,.37],[Be/2,0,0],8);for(let o=0;o<4;o++)i.sph(.022,.055,.04,"#e0252a",[0,.84-.012*Math.abs(o-1.2),.3-o*.045]);i.sph(.026,.045,.022,"#e0252a",[0,.645,.335]);for(let o of[-1,1]){i.sph(.018,.02,.012,"#1f1720",[o*.07,.755,.32]),i.sph(.055,.13,.19,"#97401f",[o*.19,.38,-.03],[.2,0,0]),i.cap([o*.07,.2,0],[o*.07,.03,.03],.014,"#eda33a");for(let a of[-1,0,1])i.cap([o*.07,.02,.03],[o*.07+a*.04,.012,.11],.01,"#eda33a")}for(let o=0;o<6;o++)i.sph(.022,.2,.055,["#1f5b4d","#7a2c24","#2c7a66"][o%3],[(o-2.5)*.045,.6,-.3-.02*(o%2)],[-.55-.1*(o%3),0,-(o-2.5)*.12])}Ee.hen=[i.fin().scale(1.15,1.15,1.15),_n(.7)],i=je();{let s="#8b7664",r="#d8c3ab",o="#e6b99c";i.cap([0,.3,0],[0,.58,.02],.2,s),i.sph(.145,.22,.1,r,[0,.43,.14]),i.sph(.215,.205,.19,s,[0,.93,.04]);for(let a of[-1,1])i.sph(.105,.095,.06,o,[a*.068,.965,.185]),i.sph(.07,.085,.03,o,[a*.215,.95,.04]),i.sph(.03,.037,.016,"#231a22",[a*.068,.965,.242]),i.sph(.01,.011,.006,"#fff",[a*.06,.98,.257]),i.cap([a*.19,.66,.04],[a*.32,.42,.16],.06,s),i.cap([a*.32,.42,.16],[a*.24,.22,.28],.05,s),i.sph(.055,.05,.06,o,[a*.24,.19,.31]),i.cap([a*.15,.22,.04],[a*.27,.3,.22],.08,s),i.sph(.065,.04,.12,o,[a*.22,.05,.26]),i.cap([a*.27,.28,.22],[a*.22,.08,.2],.05,s);i.sph(.115,.085,.085,o,[0,.855,.2]),i.sph(.05,.018,.012,"#7c4a3c",[0,.845,.283]),i.cone(.07,.17,"#5f4d40",[0,1.17,.02],[0,0,0],7),i.add(new Gi(.33,.032,7,18,Be*1.15),s,[.27,.42,-.12],[0,0,-.6])}Ee.monkey=[i.fin().scale(1.05,1.05,1.05),_n(.85)],i=je();for(let s=0;s<4;s++)i.add(new kn(.2,.52,3),s%2?"#8fbf4d":"#a9d162",[.2*Math.cos(s*Be/2+.785),.04,.2*Math.sin(s*Be/2+.785)],[Be/2,0,-s*Be/2+.785],[1,1,.16]);i.box(.56,.07,.56,"#7cae42",[0,.06,0]),i.box(.48,.03,.48,"#cde58a",[0,.1,0]);for(let s=0;s<17;s++){let r=s*2.399,o=.055*Math.sqrt(s);i.add(new Fr(.062),["#fff8ee","#ffc933","#ee4a83","#7a78dc","#ff7a3d"][s%5],[o*Math.cos(r),.15,o*Math.sin(r)],[s,s,0],[1,.7,1])}i.cap([.12,.14,0],[.24,.52,.03],.009,"#a5572f"),i.sph(.018,.018,.018,"#ff7a33",[.245,.54,.03],[0,0,0],3),Ee.canang=[i.fin().scale(1.25,1.25,1.25),_n(.7)],i=je(),i.sph(.25,.27,.25,"#5fae3a",[0,.3,0]),i.cyl(.165,.19,.05,"#fffaf0",[0,.53,0],[0,0,0],.15,20),i.cyl(.13,.13,.02,"#dff1f4",[0,.55,0],[0,0,0],.3,20),i.cyl(.014,.014,.36,"#ff5b8f",[.05,.7,0],[0,0,-.35],.2,8),i.add(new kn(.17,.09,10),"#ffb02e",[-.1,.7,0],[0,0,.5],1,.2),Ee.nut=[i.fin().scale(1.15,1.15,1.15),_n(.35)];{let s=new Ur(1,30,0),r=s.attributes.position;for(let o=1;o<r.count;o++){let a=Math.atan2(r.getY(o),r.getX(o)),l=.8+.13*Math.sin(a*3+1)+.09*Math.sin(a*5);r.setXY(o,Math.cos(a)*l*.72,Math.sin(a)*l*.5)}s.rotateX(-Be/2),s.translate(0,.02,0),Ee.hole=[s,Ii(new Qe({roughness:1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{key:"trou",vdecl:`varying vec3 vP;
`,fdecl:`varying vec3 vP;
`,begin:"vP=position;",color:"float r=length(vP.xz/vec2(.72,.5));diffuseColor.rgb=mix(vec3(.035,.026,.03),vec3(.3,.24,.2),smoothstep(.62,.78,r));",sortie:"float eau=1.-smoothstep(.52,.6,r+.03*sin(vP.x*14.));vec3 rf=mix(uTop,uHor,.35+.3*sin(vP.x*9.+uT*2.));outgoingLight=mix(outgoingLight,rf*.8+uSunC*.5*smoothstep(.93,1.,sin(vP.x*7.+vP.z*12.+uT*3.)),eau);"})]}}var uo=`float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+3.7)*.27+ns(p*4.3+1.1)*.15+ns(p*8.7)*.08;}`,fo="vec3 refl(float e){return mix(uHor,uTop,pow(clamp(e,0.,1.),.6));}",_i,Ye,Qn,xo,sr,Zi,Vl,rr,En,vo,_s,xs={},Un,Kf=[],vs,hn,jn,ar,_o;var Rh=!0,Pi={},po=[],ys=2,Mo=0,Qf=0,mo=0,Tn=0,yo=[],cr=[];var Hl=new ve,Wl=new wn,Xl=new Bn,jf=new _e;function Nx(i){_i=new Dl({canvas:i,antialias:!0,powerPreference:"high-performance"}),_i.toneMapping=Qr,_i.toneMappingExposure=1.02,_i.shadowMap.enabled=!0,_i.shadowMap.type=hs,Ye=new Cr,Ye.fog=new Er("#fca",45,185),Qn=new Mn(62,.5,.1,900),Lx(),En=new Zs("#fff",3),En.castShadow=!0,En.shadow.mapSize.set(2048,2048),Object.assign(En.shadow.camera,{left:-26,right:26,top:26,bottom:-22,near:1,far:120}),En.shadow.bias=-.0012,En.shadow.normalBias=.04,Ye.add(En,En.target),vo=new Jr("#fff","#874",1.5),_s=new Zs("#fff",1),Ye.add(vo,_s,_s.target),xo=new Re(new ui(500,32,20),new rn({side:cn,depthWrite:!1,depthTest:!1,uniforms:Pe,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}",fragmentShader:Kn+uo+fo+`varying vec3 d;
  void main(){vec3 v=normalize(d);float e=v.y+.095,az=atan(v.x,-v.z)-uBend.x*55.;if(uVr>.5)az=mod(az+uCap+4.36,6.2832)-4.36;
   vec3 c=refl(e*2.1);float s=max(dot(v,uSun),0.);
   float n=0.,l=0.,m=smoothstep(.0,.13,e);if(e>0.){vec2 p=v.xz/(v.y+.27)*1.25+vec2(uT*.012,0.);n=fbm(p);l=fbm(p+uSun.xz*vec2(.16,.2));}
   float k=smoothstep(.5-.25*uPluie,.76-.25*uPluie,n)*m;vec3 nu=mix(mix(uTop,uHor,.5)*.8,uSunC*1.1+uHor*.25,clamp((n-l)*3.2+.42+.4*pow(s,12.),0.,1.));nu=mix(nu,vec3(.2,.22,.29)*(1.-.6*uNuit),uPluie*.8);c=mix(c,nu,k*.9);
   c+=uSunC*(pow(s,900.)*9.+smoothstep(.9991,.99925,s)*3.+pow(s,90.)*.42+pow(s,9.)*.1)*(1.-.85*uPluie)*(1.-.5*k);
   c+=uFlash*vec3(.75,.8,1.)*(.4+n);
   vec2 gg=vec2(az,e)*95.,g=floor(gg);float hz=h2(g+7.);vec2 of=.3+.4*vec2(h2(g+1.),h2(g+3.));float st=step(.955,hz)*smoothstep(.13+.1*h2(g+5.),0.,length(gg-g-of));c+=st*1.5*uNuit*smoothstep(.12,.4,e)*(1.-k)*(.55+.45*sin(uT*2.+g.x*3.));
   float a=abs(az+(uVr>.5?-.62:.13)),vol=.205/(1.+pow(a*6.2,1.45));vol=min(vol,.168+.006*sin(az*90.))+.004*ns(vec2(az*60.,1.));
   float r1=.05+.028*ns(vec2(az*7.+9.,2.))+.012*ns(vec2(az*28.,4.)),r2=.024+.022*ns(vec2(az*13.+2.,8.))+.006*ns(vec2(az*70.,5.));
   vec3 br=mix(uHor,uTop,.45);float px=.0018;
   vec3 cv=mix(uHor*.95,mix(uTop,uHor,.3)*.6,smoothstep(0.,.17,e));cv*=1.-.13*ns(vec2(az*55.+e*30.,e*12.));c=mix(c,cv,smoothstep(px,-px,e-vol));
   float me=0.;if(uB.y>.5){me=uVr>.5?smoothstep(1.35,1.1,abs(az+1.6)):smoothstep(-.1,.02,az);r1=mix(r1,-.1,me);r2=mix(r2,-.1,me);}
   c=mix(c,mix(uHor*.92,mix(uTop,vec3(.14,.32,.2),.68)*.7,smoothstep(0.,.07,e)),smoothstep(px,-px,e-r1));
   c=mix(c,mix(uHor*.9,vec3(.09,.24,.12)*(1.-.6*uNuit)+uHor*.14,smoothstep(0.,.045,e)),smoothstep(px,-px,e-r2));
   if(me>0.){vec3 ea=mix(vec3(.02,.3,.42),uHor,.35)*(1.-.5*uNuit);float hx=uVr>.5?.03:.052;ea+=uSunC*smoothstep(.1,0.,abs(uVr>.5?mod(az-uCap-atan(uSun.x,-uSun.z)+3.1416,6.2832)-3.1416:az-uSun.x)*(1.+3.*max(0.,e)))*(.35+.65*ns(vec2(az*160.,e*900.+uT*1.5)))*.9*(1.-uPluie);ea=mix(uHor,ea,smoothstep(-.01,.045,e)*.9);c=mix(c,ea,smoothstep(.0012,-.0012,e-hx)*me);}
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`})),xo.renderOrder=-10,xo.frustumCulled=!1,Ye.add(xo);{let o=new Ke(1,1,150,70),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l)*2,h=a.getY(l)+.5;a.setXYZ(l,Math.sign(c)*(Math.abs(c)*14+Math.pow(Math.abs(c),3)*46),0,12-Math.pow(h,1.5)*205)}for(let l=0;l<a.count;l++)o.attributes.normal.setXYZ(l,0,1,0);sr=new Re(o,Ii(new Qe({roughness:.95}),{key:"sol",vdecl:Gl+`varying vec3 vW;
`,fdecl:Gl+uo+fo+`varying vec3 vW;
`,normal:"vec2 pw=vec2(position.x,(modelMatrix*vec4(position,1.)).z);float h0=HH(pw);{float hx=HH(pw+vec2(.12,0.)),hz=HH(pw+vec2(0.,.5));objectNormal=normalize(vec3(h0-hx,.12,(h0-hz)*.24));}",begin:"transformed.y=h0;vW=vec3(pw.x,h0,pw.y);",color:`float a=ea(vW.xz),gr=ns(vW.xz*3.)*.6+ns(vW.xz*11.)*.4;vec3 co=mix(uA,uB2,gr);co*=.86+.28*ns(vW.xz*.35);
       float k=fract(kt(vW.xz)),pl=0.;if(uB.x>.5&&a>.5){pl=smoothstep(.03,.07,k)*(1.-smoothstep(.72,.78,k));co=mix(mix(uA,vec3(.24,.17,.09),.35),co,smoothstep(.8,.95,k)*.6);}
       if(uB.y>.5&&vW.y<-.35)co=mix(vec3(.72,.64,.5),vec3(.45,.4,.35),ns(vec2(vW.x*.7+vW.z,vW.y)*1.7));
       co=mix(vec3(.64,.5,.35)*(.8+.4*gr),co,smoothstep(.05,.75,a+.5*(gr-.5)));diffuseColor.rgb=co;`,sortie:"if(pl>0.){vec3 vd=normalize(vViewPosition);float fr=pow(1.-clamp(vd.y+.05,0.,1.),2.);float rp=ns(vW.xz*vec2(3.,1.3)+vec2(uT*.35,uT*.2))-.5;vec3 rc=mix(mix(refl(.75+rp*.35),vec3(.3,.62,.72)*(1.-.8*uNuit),.5),uHor,fr*.4);float gl=pow(max(0.,1.-abs(vW.x-cameraPosition.x-(cameraPosition.z-vW.z)*uSun.x*1.05+rp*2.5)/(1.6+(cameraPosition.z-vW.z)*.05)),2.);outgoingLight=mix(outgoingLight,rc*.82+uSunC*gl*.7,pl*.86);}"})),sr.receiveShadow=!0,sr.frustumCulled=!1,Ye.add(sr)}{let s=new Ke(qf*2,1,6,70),r=s.attributes.position;for(let a=0;a<r.count;a++)r.setXYZ(a,r.getX(a),0,11-Math.pow(r.getY(a)+.5,1.5)*200);for(let a=0;a<r.count;a++)s.attributes.normal.setXYZ(a,0,1,0);Zi=new Re(s,Ii(new Qe({roughness:.62}),{key:"route",vdecl:`varying vec3 vW;
`,fdecl:uo+fo+`varying vec3 vW;
`,begin:"transformed.y=.012;vW=(modelMatrix*vec4(position,1.)).xyz;",color:`float dz=-vW.z,fw=fwidth(vW.x)*1.2+.004,fz=fwidth(dz)+.02;if(dz>uFin+9.)discard;float n1=ns(vW.xz*vec2(1.1,.5)),n2=ns(vW.xz*22.);vec3 co=vec3(.118,.108,.128)*(.78+.5*n1)*(.86+.28*n2);co=mix(co,vec3(.07,.062,.078),smoothstep(.62,.64,ns(vec2(vW.x*.9+4.,dz*.12)))*.55);co*=1.-.18*smoothstep(.35,0.,abs(abs(vW.x)-1.5));
      #define BA(x0,w) (1.-smoothstep(w-fw,w+fw,abs(vW.x-(x0))))
      float us=.62+.38*smoothstep(.25,.5,ns(vW.xz*7.));float bd=max(BA(-2.26,.05),BA(2.26,.05));float ti=smoothstep(.5-fz*.2,.5+fz*.2,abs(fract(dz/7.)-.5)*2.);co=mix(co,vec3(.86,.82,.76),bd*us*.9);co=mix(co,vec3(.86,.82,.76),BA(-.75,.045)*ti*us*.85);co=mix(co,vec3(.95,.62,.14),BA(.75,.055)*ti*us*.95);
      co=mix(co,vec3(.5,.4,.29),smoothstep(.12,-.02,2.45-abs(vW.x)+.12*(n1-.5)));diffuseColor.rgb=co*(1.-.35*uPluie);`,sortie:`float lo=clamp((cameraPosition.z-vW.z)/60.,0.,1.),gl=pow(max(0.,1.-abs(vW.x-cameraPosition.x-(cameraPosition.z-vW.z)*uSun.x)/(1.5+2.5*lo)),2.);outgoingLight+=uSunC*gl*lo*(.2+.25*n2)*(1.-uPluie);float fl=smoothstep(.45,.62,ns(vW.xz*vec2(.9,.4)+5.))*uPluie;outgoingLight=mix(outgoingLight,refl(.35+.3*n1)*.55,fl*.75);
      float ph=smoothstep(2.3,0.,abs(vW.x-uPhare.x)/(.35+.07*uPhare.y*0.+.1*max(0.,-(vW.z-uPhare.y))))*smoothstep(0.,-3.,vW.z-uPhare.y)*smoothstep(-26.,-5.,vW.z-uPhare.y);outgoingLight+=diffuseColor.rgb*vec3(1.,.8,.5)*ph*(uNuit*4.6+uPluie*2.2);`}));let o=Zi.material.onBeforeCompile;Zi.material.onBeforeCompile=a=>{o(a),a.fragmentShader=`uniform vec2 uPhare;
`+a.fragmentShader},Zi.receiveShadow=!0,Zi.frustumCulled=!1,Ye.add(Zi)}{let s=[],r=[];for(let c=0;c<6;c++){let h=c*1.05+.3,u=Math.cos(h),f=Math.sin(h),d=.028,p=.07+.05*(c%3),M=.75+.25*He(c),m=-f*d,g=u*d,v=(T,S)=>[u*p+u*.34*T*T+m*S*(1-T*.9),M*T*(1-.12*T),f*p+f*.34*T*T+g*S*(1-T*.9)];for(let T=0;T<3;T++){let S=T/3,R=(T+1)/3,w=[v(S,-1),v(S,1),v(R,-1),v(R,1)];for(let x of T<2?[0,1,2,1,3,2]:[0,1,2])s.push(...w[x])}}let o=new cs;o.setAttribute("position",new fe(s,3));let a=6500,l=new Float32Array(a*4);for(let c=0;c<a;c++){let h=He(c,9)<.5?-1:1,u=He(c,1);l.set([h*(3.05+Math.pow(u,1.5)*27),He(c,2)*120,He(c,3)*6.28,.7+.6*He(c,4)],c*4)}o.setAttribute("ia",new hi(l,4)),o.instanceCount=a,Vl=new Re(o,new rn({side:on,uniforms:Pe,vertexShader:Kn+Gl+`attribute vec4 ia;varying float vy,vz,vr;void main(){float z=ia.y+120.*ceil((uDist-9.-ia.y)/120.);vec3 w=vec3(ia.x,0.,-z);float h=HH(w.xz),a=ea(w.xz);float sc=ia.w*uHh;if(uB.x<.5)sc*=.55+.75*fract(ia.z*7.);if(uB.x>.5){float k=fract(kt(w.xz));sc*=a<.6?.42:1.;if(a>.6&&(k<.05||k>.78))sc*=.45;}else if(a<.7)sc*=.5;if(h<-.25||z>uFin+6.)sc=0.;
      float c=cos(ia.z),s=sin(ia.z);vec3 p=vec3(position.x*c-position.z*s,position.y,position.x*s+position.z*c)*vec3(1.25,1.,1.25)*sc;float vt=sin(uT*1.9+w.x*.35-w.z*.22)+.5*sin(uT*4.3+w.x+w.z);p.x+=position.y*position.y*.16*vt*sc;vy=position.y;vr=fract(ia.z*3.7);vec4 mvPosition=viewMatrix*vec4(w+p+vec3(0.,h,0.),1.);vz=-mvPosition.z;${go}gl_Position=projectionMatrix*mvPosition;}`,fragmentShader:Kn+`varying float vy,vz,vr;void main(){vec3 c=mix(uH1*.42,mix(uH1,uH2,.35+.65*vr),smoothstep(0.,.9,vy));c=c*(uTop*.55+uHor*.45)*1.15+c*uSunC*(.25+.95*vy*vy);c*=1.-.45*uPluie;c=mix(c,uHor,smoothstep(uFog.x,uFog.y,vz));gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),Vl.frustumCulled=!1,Ye.add(Vl)}{let s=new Ke(1,1,90,110),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,l=r.getY(o)+.5;r.setXYZ(o,5+Math.pow(a,1.7)*260,0,14-Math.pow(l,1.7)*250)}rr=new Re(s,new rn({uniforms:Pe,vertexShader:Kn+`varying vec3 w,nn;varying float vz,cr;void on(vec2 d,float l,float am,float sp,inout vec3 p,inout vec3 n,vec2 o){float k=6.2832/l,f=k*dot(d,o)-uT*sp,c=cos(f),s=sin(f);p+=vec3(d.x*am*c,am*s,d.y*am*c);n-=vec3(d.x*k*am*c,0.,d.y*k*am*c);}
      void main(){vec3 o=(modelMatrix*vec4(position,1.)).xyz,p=o;vec3 n=vec3(0.,1.,0.);on(normalize(vec2(-1.,.35)),17.,.6,1.25,p,n,o.xz);on(normalize(vec2(-.7,-.6)),9.,.26,1.7,p,n,o.xz);on(normalize(vec2(-.9,.1)),4.6,.1,2.4,p,n,o.xz);cr=p.y-o.y;w=p;nn=n;vec4 mvPosition=viewMatrix*vec4(p,1.);vz=-mvPosition.z;${go}gl_Position=projectionMatrix*mvPosition;}`,fragmentShader:Kn+Gl+uo+fo+`varying vec3 w,nn;varying float vz,cr;void main(){vec3 n=normalize(nn+vec3(ns(w.xz*1.7+uT*.8)-.5,0.,ns(w.xz*1.9-uT*.7)-.5)*.55),v=normalize(cameraPosition-w);float bo=ea(w.xz)-(3.2+.7*sin(w.z*.06));vec3 c=mix(vec3(.05,.62,.6),vec3(.015,.2,.36),smoothstep(0.,38.,bo));c*=mix(vec3(1.),uHor,.45)*(1.-.72*uNuit);float fr=.04+.96*pow(1.-max(dot(n,v),0.),4.);vec3 rf=reflect(-v,n);c=mix(c,refl(abs(rf.y)*1.3),fr*.75);c+=uSunC*pow(max(dot(rf,uSun),0.),70.)*2.2*(1.-uPluie);
      float mo=ns(w.xz*1.3+uT*.3)*.6+ns(w.xz*3.7-uT*.4)*.4;float ec=smoothstep(.5,.7,mo+.35*smoothstep(7.,0.,bo+1.6*sin(uT*.9+w.z*.12)))*smoothstep(8.,1.,bo)+smoothstep(.45,.8,cr)*smoothstep(.45,.65,mo);c=mix(c,mix(vec3(1.),uHor,.4)*(1.-.6*uNuit),clamp(ec,0.,1.)*.92);c=mix(c,uHor,smoothstep(uFog.x+15.,uFog.y+40.,vz));gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),rr.position.y=-2.7,rr.frustumCulled=!1,Ye.add(rr)}let t={palm:44,arbre:44,bush:34,palm2:60,arbre2:70,bush2:40,hut:10,shrine:14,penjor:14,flag:14,dog:14,queue:14,hen:14,monkey:14,hole:14,canang:14,bike:8,nut:40};for(let s in t){let r=new Ws(Ee[s][0],Ee[s][1],t[s]);r.count=0,r.frustumCulled=!1,r.castShadow=s!=="hole"&&!s.endsWith("2"),r.receiveShadow=!["palm","arbre","bush","penjor","flag"].includes(s),r.instanceMatrix.setUsage(ih),xs[s]=r,Ye.add(r)}Un=new In;let e=new Re(Ee.pilote(Ee.moi,!0,!1).fin(),_n(.42));e.castShadow=e.receiveShadow=!0,Un.add(e),vs=new In,vs.position.set(0,1.07,-.44);{let s=new Re(Ee.guidon(je(),Ee.moi,[0,1.07,-.44]).fin(),_n(.42));s.castShadow=!0,vs.add(s)}Un.add(vs);let n=(s,r,o)=>{let a=je();a.add(new Ai(s,r,5,12),o);let l=new Re(a.fin(),_n(.42));return l.castShadow=!0,Un.add(l),l};for(let s of[-1,1])Kf.push({s,a:n(.068,.29,Ee.moi.haut),b:n(.05,.3,Ee.moi.peau)});{let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");r.strokeStyle="#b4735a",r.lineCap="round",r.lineWidth=11,r.beginPath(),r.moveTo(24,16),r.lineTo(24,66),r.arc(64,66,40,Be,0,!0),r.lineTo(104,16),r.stroke(),r.lineWidth=5,r.beginPath(),r.moveTo(43,16),r.lineTo(43,65),r.arc(64,65,21,Be,0,!0),r.lineTo(85,16),r.stroke(),r.fillStyle="#b4735a",r.beginPath(),r.arc(64,36,8,0,7),r.fill();let o=new zn(s);o.colorSpace=Ze;let a=new Re(new Ke(.17,.17),Ii(new Qe({map:o,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-4}),{key:"logo"}));a.position.set(0,1.31,.288),a.rotation.x=-.36,Un.add(a)}{let o=new Ke(1,1,3,8);hn={nx:4,ny:9,p:[],o:[],m:new Re(o,Ii(new Qe({color:"#f2a92e",side:on,roughness:.8}),{key:"foulard",sortie:"outgoingLight+=diffuseColor.rgb*uSunC*.15;"}))};for(let a=0;a<9;a++)for(let l=0;l<4;l++){let c=de((l-1.5)*.06,-a*.02,a*.085);hn.p.push(c),hn.o.push(c.clone())}hn.m.frustumCulled=!1,hn.m.castShadow=!0,Ye.add(hn.m)}Ye.add(Un),jn=new Ws(new Ei(1),Ii(new Qe({roughness:.7}),{key:"ecl"}),90),jn.setColorAt(0,jf),jn.frustumCulled=!1,jn.count=0,Ye.add(jn);{let r=new Ne;r.setAttribute("position",new Je(new Float32Array(260*3),3)),r.setAttribute("co",new Je(new Float32Array(260*4),4)),r.setAttribute("ta",new Je(new Float32Array(260),1)),Pe.uPx={value:1},ar=new Ir(r,new rn({transparent:!0,depthWrite:!1,uniforms:Pe,vertexShader:Kn+`uniform float uPx;attribute vec4 co;attribute float ta;varying vec4 c;void main(){c=co;vec4 mvPosition=viewMatrix*vec4(position,1.);${go}gl_Position=projectionMatrix*mvPosition;gl_PointSize=ta*uPx/max(.5,-mvPosition.z);}`,fragmentShader:`varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,r);gl_FragColor=vec4(c.rgb,c.a*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`})),ar.frustumCulled=!1,ar.renderOrder=5,Ye.add(ar)}{let r=new Float32Array(4200),o=new Float32Array(700*2);for(let l=0;l<700;l++){let c=(He(l,1)-.5)*16,h=He(l,2)*12,u=5-He(l,3)*26;r.set([c,h,u,c,h,u],l*6),o[l*2+1]=1}let a=new Ne;a.setAttribute("position",new Je(r,3)),a.setAttribute("bt",new Je(o,1)),_o=new Pr(a,new rn({transparent:!0,depthWrite:!1,uniforms:Pe,vertexShader:Kn+"attribute float bt;varying float al;void main(){vec3 p=position;p.y=mod(p.y-uT*15.,12.)+bt*.55;p.x+=bt*.05;p.z=mod(p.z+uDist*1.,26.)-21.+bt*-.25;al=(1.-bt*.7);gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(cameraPosition.x,-1.5,cameraPosition.z-6.),1.);}",fragmentShader:Kn+"varying float al;void main(){gl_FragColor=vec4(mix(uHor,vec3(.85,.92,1.),.6),al*.42*uPluie);}"})),_o.frustumCulled=!1,_o.renderOrder=6,Ye.add(_o)}for(let s of["yuga","suma","rumah-jambu"])Ji[s]=Xf({U:Pe,plie:Ii,pieces:je,hash:He,DECL:Kn,BRUIT:uo,CIELF:fo,PLI:go,ROAD:qf},s),Ye.add(Ji[s].G);td("yuga");for(let s of[sr,Zi,Vl,rr])s.visible=!1;addEventListener("resize",()=>{Mo=0})}var an=null,Ji={},td=i=>{if(!(an&&an.nom===i)){an=Ji[i],an.batir();for(let t in Ji)Ji[t].G.visible=t===i}},Eh=(i,t,e,n,s=0,r=1,o=0,a=0,l)=>{if(an&&!l){let h=an.surRoute(t,-n);t=h[0],n=h[1],s+=h[2]}let c=xs[i];c.count>=c.instanceMatrix.count||(Xl.set(o,s,a),Wl.setFromEuler(Xl),Hl.compose(de(t,e,n),Wl,de(r,r,r)),c.setMatrixAt(c.count++,Hl))},Ch=(i,t,e,n,s={})=>{for(let r=0;r<i;r++)cr.push({p:t.clone(),v:de((Math.random()-.5)*n,Math.random()*n*.8+n*.25,(Math.random()-.5)*n+(s.vz||0)),r:Math.random()*6,c:e[r%e.length],s:(s.s||.07)*(.6+Math.random()),t:s.t||1,g:s.g??11});for(;cr.length>90;)cr.shift()},ir=(i,t,e,n,s,r,o=0)=>{yo.length<200&&yo.push({p:i,v:t,c:vn(e),a:n,s,t:r,t0:r,g:o})};function Dx(i,t,e){Mo=t,Qf=e,ys=Math.min(ys||9,2,devicePixelRatio||1),_i.setPixelRatio(ys),_i.setSize(t,e,!1),Qn.aspect=t/e,Pe.uPx.value=e*ys*.8}var lr=0,Zf=0,Ph=!1;function Jf(i){lr=i,ys=[2,1.35,1,1][i];for(let t of an.herbes)t.userData.n??=t.geometry.instanceCount,t.geometry.instanceCount=i>1?t.userData.n>>1:t.userData.n;Rh=i<3,En.castShadow=Rh,Mo=0}function Ux(i,t,e,n,s,r,o){if((n!==Mo||s!==Qf)&&Dx(i,n,s),Tn<2.5)po=[];else if(!Ph&&!ed&&r>0&&r<.2&&(po.push(r),po.length>70)){let A=po.sort((F,z)=>F-z)[35];po=[],lr||(Zf=A),lr===2&&A>Zf*.88?(Jf(0),Ph=!0):A>.024&&lr<3&&Jf(lr+1)}Tn+=r;let a=or(t.clock/e.t),l=Rx(a),c=t.dist,h=or((e.len-20-c)/170),u=-c;if(Pi.g!==t){Pi={g:t,nuts:0,hits:0,off:0,inv:0},Yi=$f[1],yo=[],cr=[],Pe.uB.value.set(Yi.ter,Yi.fal),Pe.uA.value.set(Yi.sol[0]),Pe.uB2.value.set(Yi.sol[1]),Pe.uH1.value.set(Yi.herbe[0]),Pe.uH2.value.set(Yi.herbe[1]),Pe.uHh.value=Yi.h,Pe.uVr.value=1,Pe.uFin.value=e.len;for(let A of hn.p)A.z+=0;hn.neuf=1}td(e.u);let f=an.place(c,t.px*Ah);Pe.uCap.value=f.t;let d=t.lv===2&&!o?Bl(.24,.32,c/e.len)*(1-Bl(.58,.7,c/e.len)):0;Pe.uPluie.value=d,_o.visible=d>.02;let p=d>.6&&Math.sin(Tn*.9)>.965?Math.random()*.9:0;if(Pe.uFlash.value+=(p-Pe.uFlash.value)*.5,d){let A=vn("#6f7a86").multiplyScalar(1-.5*a);l.hor.lerp(A,d*.62),l.top.lerp(vn("#39434f"),d*.7),l.f*=1-.72*d}Pe.uT.value=Tn%1e3,Pe.uDist.value=c,Pe.uTop.value.copy(l.top),Pe.uHor.value.copy(l.hor),Pe.uSunC.value.copy(l.sun).multiplyScalar(or(1.15-.75*Math.max(0,(a-.8)*5)));let M=Bl(.55,.95,a);Pe.uNuit.value=M,Pe.uBend.value.set(0,0),Ye.fog.color.copy(l.hor),Ye.fog.near=45-15*d,Ye.fog.far=185-40*d,Pe.uFog.value.set(Ye.fog.near,Ye.fog.far);let m=.3-.37*a,g=-1.33-f.t;Pe.uSun.value.set(Math.sin(g),m,-Math.cos(g)).normalize(),En.color.copy(l.sun),En.intensity=l.f*1.15,vo.color.copy(l.top).lerp(l.hor,.55),vo.groundColor.copy(l.gr),vo.intensity=2.5-1.15*M+Pe.uFlash.value*4,_s.color.copy(l.hor).lerp(vn("#e6e4ff"),.35+.4*M),_s.intensity=1.75-.95*M;let v=t.px*Ah,T=Math.round(u/1)*1;En.target.position.set(v,0,u-8),En.target.position.set(v,0,u-13),En.position.set(v+Math.sin(g)*48,14+26*Math.max(.16,m),u-13-Math.cos(g)*48),_s.target.position.set(v,0,u),_s.position.set(v-5,8,u+12);let S=Bl(0,1.5,t.done||0);t.hits>Pi.hits&&(mo=1),mo=Math.max(0,mo-r*2.6);let R=t.v/34,w=mo*mo;Qn.fov=(o?58:60)+R*4+(n/s>.6?3:0),Qn.position.set(v*.62+w*.22*Math.sin(Tn*61),3.75+w*.16*Math.sin(Tn*47)+.018*Math.sin(Tn*17)*R,u+6.9+6.5*S),Qn.position.y+=.2*S,Qn.rotation.set(-.215+.07*S+w*.02*Math.sin(Tn*53),0,-t.lean*.22),o?Qn.setViewOffset(n,s,0,s*.2,n,s):Qn.clearViewOffset(),Qn.updateProjectionMatrix(),xo.position.copy(Qn.position),sr.position.z=Math.floor(u/3)*3,Zi.position.z=u,rr.position.z=Math.floor(u/2)*2,Pe.uPhare.value.set(v,u-1);for(let A in xs)xs[A].count=0;for(let A of an.deco){let[F,z]=an.versCadre(A.x,A.y);z>u+9||z<u-150||Math.abs(F-v)>12+(u+14-z)*.75||Eh(A.n+(z<u-42&&xs[A.n+"2"]?"2":""),F,A.h-.04,z,A.r+f.t,A.s,0,0,!0)}for(let A of t.ob){if(A.gone)continue;let F=(A.d-c)*(A.k==="bike"?1.8:1);if(F<-7||F>170)continue;let z=t.time*7+A.d,J=(A.l-1)*Ah,q=.012,K=u-F,V=A.f?.55:-.55,st=1,ut=0,At=0;if(A.k==="nut")q=.2+.09*Math.sin(z*.6),V=t.time*2.4+A.d;else if(A.k==="hen")J+=Math.sin(z*.35)*.3,V=Math.cos(z*.35)>0?1.1:-1.1,q+=Math.abs(Math.sin(z))*.09,ut=.16*Math.sin(z*2);else if(A.k==="monkey")q+=Math.abs(Math.sin(z*.4))*.2,At=.09*Math.sin(z*.4),V*=.4;else if(A.k==="hole")V=A.f?0:Be,st=1;else if(A.k==="canang")V=.4,F<45&&Math.random()<r*9&&ir(de(J+.3,.72,K),de(.1*Math.random(),.5,.15),"#e9e2ea",.32,.5,1.5);else if(A.k==="bike")V=0,At=.04*Math.sin(z*.5),F<120&&Fx(J,1.18,K+.75,"#fff0c4",.5+.5*M+.4*d,1.5+1.8*M+d);else if(A.k==="dog"){V*=.8,q+=Math.abs(Math.sin(z*.5))*.03;let Nt=Math.cos(V),Z=Math.sin(V);Eh("queue",J-Z*.55,.64,K-Nt*.55,V+.7*Math.sin(z*1.5))}Eh(A.k,J,q,K,V,st,ut,At)}for(let A in xs)xs[A].instanceMatrix.needsUpdate=!0;let x=de(v,.5,u-.4);if(t.nuts>Pi.nuts){Ch(12,de(v,.7,u-.7),["#f7f2ee","#fffaf0","#6b4427","#5fae3a"],5,{s:.085,t:.8,vz:-t.v*.75});for(let A=0;A<12;A++)ir(de(v,.7,u-.7),de((Math.random()-.5)*4,1+Math.random()*3,-t.v*.8+(Math.random()-.5)*3),A%2?"#d8f6ff":"#ffe29a",.95,.2,.55,7)}if(t.hits>Pi.hits){let A=t.ob.filter(z=>!z.gone&&Math.abs(z.d-c)<3&&z.k!=="nut")[0],F=A&&A.k;Ch(F==="hen"?26:12,x,F==="hen"?["#e8934a","#c4552f","#fff3e2"]:F==="hole"?["#5b5058","#7d6c5c"]:["#cbb693","#fff3c9"],F==="hen"?5.5:4,{s:F==="hen"?.09:.07,t:1.3,g:F==="hen"?2.6:11,vz:-4});for(let z=0;z<22;z++)ir(de(v+(Math.random()-.5),.2,u),de((Math.random()-.5)*5,1+Math.random()*3.2,-t.v+(Math.random()-.5)*5),F==="hole"?"#d3e8f0":"#e6d3b4",.42,.42,.7,F==="hole"?9:1)}if(t.off>Pi.off&&Ch(26,x,["#fff8ee","#ffc933","#ee4a83","#7a78dc","#a9d162"],5,{s:.075,t:1.5,g:3,vz:-5}),Pi.nuts=t.nuts,Pi.hits=t.hits,Pi.off=t.off,t.v>8&&Math.random()<r*(d?60:16)&&ir(de(v+(Math.random()-.5)*.3,.34,u+.6),de((Math.random()-.5)*1.2,.5+Math.random()*(d?1.6:.5),d?1:.2),d?"#cfe3ee":"#d8bf98",d?.4:.16,d?.22:.5,.45,d?6:-.2),M>.2&&Math.random()<r*26*M){let A=Math.random()<.5?-1:1;ir(de(A*(3+Math.random()*6),.7+Math.random()*1.8,u-8-Math.random()*30),de(Math.random()-.5,.25*(Math.random()-.3),Math.random()-.5),"#e9ff8a",1,.32,2.4)}!M&&!d&&Math.random()<r*5&&ir(de((Math.random()-.5)*9,3+Math.random()*2,u-12-Math.random()*16),de(.5,-.6,.4),Math.random()<.5?"#ff9ac0":"#fff3d8",.95,.17,4);{let A=an.surRoute(0,c+3)[2],F=an.surRoute(0,c-3)[2];an.cap2=(an.cap2??0)+((F-A)/6*t.v*.22-(an.cap2??0))*Math.min(1,r*6)}let b=t.inv>0&&Math.floor(t.time*14)%2;Un.visible=!b||t.inv>1,Un.position.set(v,.012+.012*Math.sin(Tn*23)*R+w*.16*Math.abs(Math.sin(Tn*16)),u);let N=or(an.cap2??0,-.3,.3);Un.rotation.set(0,-t.lean*.55+f.dt,-t.lean*1.35-N+w*.13*Math.sin(Tn*24),"YXZ"),vs.rotation.y=-t.lean*1.3,vs.updateMatrix();for(let A of Kf){let F=de(A.s*.23,1.45,.06),z=de(A.s*.31,0,0).applyMatrix4(vs.matrix),J=z.clone().sub(F),q=Math.min(.64,J.length()),K=.335,V=.33,st=J.normalize(),ut=de(A.s*.9,-.75,.25);ut.addScaledVector(st,-ut.dot(st)).normalize();let At=(q*q+K*K-V*V)/(2*q),Nt=F.clone().addScaledVector(st,At).addScaledVector(ut,Math.sqrt(Math.max(0,K*K-At*At))),Z=(gt,Ut,qt)=>{gt.position.copy(Ut).add(qt).multiplyScalar(.5),gt.quaternion.setFromUnitVectors(de(0,1,0),qt.clone().sub(Ut).normalize())};Z(A.a,F,Nt),Z(A.b,Nt,z)}Un.updateMatrixWorld();{let{nx:A,ny:F,p:z,o:J,m:q}=hn,K=Math.min(r,.033),V=Nt=>de((Nt-1.5)*.04,1.58,.2).applyMatrix4(Un.matrixWorld);if(hn.neuf||z[0].distanceTo(V(0))>6){hn.neuf=0,hn.d=t.dist,hn.x=v;for(let Nt=0;Nt<F;Nt++)for(let Z=0;Z<A;Z++)z[Nt*A+Z].copy(V(Z)).add(de(0,-.02*Nt,.08*Nt)),J[Nt*A+Z].copy(z[Nt*A+Z])}let st=t.dist-(hn.d??t.dist);hn.d=t.dist;let ut=(v-(hn.x??v))*.82;hn.x=v;for(let Nt=0;Nt<z.length;Nt++)z[Nt].z-=st,J[Nt].z-=st,z[Nt].x+=ut,J[Nt].x+=ut;for(let Nt=A;Nt<z.length;Nt++){let Z=z[Nt],gt=Z.clone().sub(J[Nt]).multiplyScalar(.93);J[Nt].copy(Z);let Ut=Math.floor(Nt/A);Z.add(gt),Z.y+=(-7+4.5*R+2.5*Math.sin(Tn*9-Ut))*K*K,Z.z+=(2+15*R)*K*K,Z.x+=1.6*Math.sin(Tn*7-Ut*.8)*R*K*K}for(let Nt=0;Nt<5;Nt++){for(let gt=0;gt<A;gt++)z[gt].copy(V(gt));let Z=(gt,Ut,qt)=>{let Lt=z[Ut].clone().sub(z[gt]),ie=Lt.length()||1e-4;Lt.multiplyScalar((ie-qt)/ie),gt<A?z[Ut].sub(Lt):(z[gt].addScaledVector(Lt,.5),z[Ut].addScaledVector(Lt,-.5))};for(let gt=0;gt<F;gt++)for(let Ut=0;Ut<A;Ut++){let qt=gt*A+Ut;gt<F-1&&Z(qt,qt+A,.085),Ut<A-1&&gt&&Z(qt,qt+1,.042+.006*gt)}}let At=q.geometry.attributes.position;z.forEach((Nt,Z)=>At.setXYZ(Z,Nt.x,Nt.y,Nt.z)),At.needsUpdate=!0,q.geometry.computeVertexNormals(),q.visible=Un.visible}let E=0;cr=cr.filter(A=>{if(A.t-=r,A.v.y-=A.g*r,A.p.addScaledVector(A.v,r),A.p.y<.06&&A.v.y<0&&(A.p.y=.06,A.v.y*=-.35,A.v.x*=.7,A.v.z*=.6),A.t<=0)return!1;Xl.set(A.r+Tn*7,A.r*2+Tn*5,0),Wl.setFromEuler(Xl);let F=A.s*Math.min(1,A.t*3);return Hl.compose(A.p,Wl,de(F,F,F)),jn.setMatrixAt(E,Hl),jn.setColorAt(E++,jf.set(A.c)),!0}),jn.count=E,jn.instanceMatrix.needsUpdate=!0,jn.instanceColor&&(jn.instanceColor.needsUpdate=!0);let O=ar.geometry.attributes;E=0;let G=(A,F,z,J)=>{E>=260||(O.position.setXYZ(E,A.x,A.y,A.z),O.co.setXYZW(E,F.r,F.g,F.b,z),O.ta.setX(E++,J))};yo=yo.filter(A=>{if(A.t-=r,A.t<=0)return!1;A.v.y-=A.g*r,A.p.addScaledVector(A.v,r);let F=A.t/A.t0;return G(A.p,A.c,A.a*Math.min(1,F*2.5)*Math.min(1,(1-F)*8+.15),A.s*(1.6-.6*F)),!0});for(let A of Ih)G(A.p,A.c,A.a,A.s);Ih.length=0,M>.05&&Un.visible&&G(de(v,.72,u+.98),vn("#ff4a2a"),.4*M,1.1),ar.geometry.setDrawRange(0,E),O.position.needsUpdate=O.co.needsUpdate=O.ta.needsUpdate=!0,_i.render(Ye,Qn)}var Ih=[],Fx=(i,t,e,n,s,r)=>{if(an){let o=an.surRoute(i,-e);i=o[0],e=o[1]}Ih.push({p:de(i,t,e),c:vn(n),a:Math.min(1,s),s:r})},ed=!1;window.Monde={init(i){try{Nx(i),i.addEventListener("webglcontextlost",t=>{t.preventDefault(),window.Monde.ok=!1}),window.Monde.ok=!0}catch(t){console.warn("3D indisponible",t),window.Monde.ok=!1}return window.Monde.ok},dessine:Ux,police(){},route:i=>Ji[i],prepare:i=>Ji[i]&&Ji[i].batir(),fixe(i){ed=!0,i&&(ys=i,Mo=0)},info:()=>({niveau:lr,verrou:Ph,dpr:ys,ombres:Rh,appels:_i.info.render.calls,tri:_i.info.render.triangles})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
